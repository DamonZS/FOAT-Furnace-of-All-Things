import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { parseArgs } from 'node:util';

const source = 'https://github.com/alchaincyf/huashu-art-motion/blob/9febcecee7e146cc2785beead188a5ae0e21eb65/scripts/analyze/breakdown.py';
const usage = `node scripts/motion-evidence.mjs --video input.mp4 --out evidence [--thresh 5] [--debounce 12]
FFMPEG_PATH overrides FFmpeg discovery (PATH, then Python imageio_ffmpeg).
Output directory must be empty. Threshold: mean absolute grayscale difference (0–255).
Debounce: minimum separation in decoded frames; candidates require separation > debounce.
Timestamps are decoded presentation times relative to the first frame, not frame/fps.
Cuts are unverified candidates: motion/flashes can trigger them; equal-luminance cuts can be missed.`;

async function main() {
  const options = readOptions();
  if (!options) return;
  const ffmpeg = findFfmpeg();
  const { frames, differences } = await decode(ffmpeg, options.video);
  const candidates = [];
  let previousDifference = 0;
  for (let index = 0; index < differences.length; index++) {
    const frame = index + 1;
    const difference = differences[index];
    if (difference > options.threshold && previousDifference <= options.threshold
      && (!candidates.length || frame - candidates.at(-1).frame > options.debounce)) {
      candidates.push({ frame, seconds: frames[frame].seconds, difference, status: 'needs-review' });
    }
    previousDifference = difference;
  }
  mkdirSync(join(options.out, 'stills'), { recursive: true });
  const boundaries = [0, ...candidates.map(candidate => candidate.frame), frames.length];
  const stills = [];
  for (let index = 0; index < boundaries.length - 1; index++) {
    const startFrame = boundaries[index];
    const endFrameExclusive = boundaries[index + 1];
    const frame = Math.max(startFrame, endFrameExclusive - 3);
    const file = `stills/segment-${String(index + 1).padStart(3, '0')}.png`;
    const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-nostdin',
      '-i', options.video, '-map', '0:v:0', '-vf', `select=eq(n\\,${frame})`,
      '-fps_mode', 'passthrough', '-frames:v', '1', '-update', '1', join(options.out, file)], { encoding: 'utf8' });
    if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
    if (!statSync(join(options.out, file)).size) throw new Error(`Empty still: ${file}`);
    stills.push({ startFrame, endFrameExclusive, frame, seconds: frames[frame].seconds, file });
  }
  const report = {
    schemaVersion: 1,
    input: options.video,
    source,
    ffmpeg,
    analysis: { width: 192, height: 108, pixelFormat: 'gray', threshold: options.threshold,
      debounceFrames: options.debounce, frameIndexBase: 0,
      timestampOrigin: 'first decoded frame', differenceUnit: 'mean absolute gray difference (0–255)' },
    video: { width: frames[0].width, height: frames[0].height, frameCount: frames.length,
      firstPtsSeconds: frames[0].ptsSeconds, lastFrameSeconds: frames.at(-1).seconds },
    differences: differences.map((difference, index) => ({ frame: index + 1,
      seconds: frames[index + 1].seconds, difference })),
    candidates,
    stills,
    limitations: ['Candidates need visual review; motion and flashes can produce false positives.',
      'Grayscale differences can miss equal-luminance cuts; threshold and debounce are clip-dependent.',
      'Stills represent candidate intervals, not confirmed shots. No beat or transition-type inference.'],
  };
  writeFileSync(join(options.out, 'motion-evidence.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(`${frames.length} frames, ${candidates.length} cut candidates, ${stills.length} stills -> ${options.out}`);
}

function readOptions() {
  const { values } = parseArgs({ options: { video: { type: 'string' }, out: { type: 'string' },
    thresh: { type: 'string', default: '5' }, debounce: { type: 'string', default: '12' },
    help: { type: 'boolean' } } });
  if (values.help) { console.log(usage); return; }
  if (!values.video || !values.out) throw new Error(usage);
  const threshold = Number(values.thresh);
  const debounce = Number(values.debounce);
  if (!values.thresh.trim() || !Number.isFinite(threshold) || threshold < 0 || threshold > 255
    || !values.debounce.trim() || !Number.isSafeInteger(debounce) || debounce < 0) {
    throw new Error('thresh must be 0–255; debounce must be a nonnegative integer.');
  }
  const video = resolve(values.video);
  const out = resolve(values.out);
  if (!statSync(video).isFile()) throw new Error('video must be a file.');
  try {
    if (readdirSync(out).length) throw new Error('Output directory must be empty.');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  return { video, out, threshold, debounce };
}

function findFfmpeg() {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  if (spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' }).status === 0) return 'ffmpeg';
  for (const python of ['python', 'python3']) {
    const result = spawnSync(python, ['-c', 'import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())'], { encoding: 'utf8' });
    if (result.status === 0 && result.stdout.trim()) return result.stdout.trim();
  }
  throw new Error('FFmpeg unavailable. Set FFMPEG_PATH to an installed executable.');
}

function decode(ffmpeg, video) {
  return new Promise((resolveDecode, reject) => {
    const child = spawn(ffmpeg, ['-hide_banner', '-loglevel', 'info', '-nostdin', '-copyts', '-i', video,
      '-map', '0:v:0', '-vf', 'showinfo,scale=192:108,format=gray', '-fps_mode', 'passthrough',
      '-f', 'rawvideo', '-pix_fmt', 'gray', 'pipe:1']);
    const frames = [];
    const differences = [];
    const frameBytes = 192 * 108;
    let pending = Buffer.alloc(0);
    let previous;
    let stderr = '';
    let diagnostic = '';
    let decodedCount = 0;
    child.on('error', reject);
    child.stderr.on('data', chunk => {
      diagnostic = (diagnostic + chunk.toString()).slice(-4000);
      stderr += chunk.toString();
      const lines = stderr.split(/\r?\n/u);
      stderr = lines.pop();
      for (const line of lines) {
        const match = /\bn:\s*(\d+)\s+pts:\s*\S+\s+pts_time:\s*([\d.eE+-]+).*?\bs:(\d+)x(\d+)/u.exec(line);
        if (match) frames.push({ frame: Number(match[1]), ptsSeconds: Number(match[2]),
          width: Number(match[3]), height: Number(match[4]) });
      }
    });
    child.stdout.on('data', chunk => {
      pending = Buffer.concat([pending, chunk]);
      let offset = 0;
      while (pending.length - offset >= frameBytes) {
        const current = pending.subarray(offset, offset + frameBytes);
        if (previous) {
          let total = 0;
          for (let pixel = 0; pixel < frameBytes; pixel++) total += Math.abs(current[pixel] - previous[pixel]);
          differences.push(total / frameBytes);
        }
        previous = Buffer.from(current);
        decodedCount++;
        offset += frameBytes;
      }
      pending = Buffer.from(pending.subarray(offset));
    });
    child.on('close', code => {
      if (code !== 0) return reject(new Error(`FFmpeg decode failed: ${diagnostic}`));
      if (!decodedCount || pending.length || frames.length !== decodedCount
        || frames.some((frame, index) => frame.frame !== index || !Number.isFinite(frame.ptsSeconds))) {
        return reject(new Error('Missing video frames or presentation timestamps.'));
      }
      for (const frame of frames) frame.seconds = Number((frame.ptsSeconds - frames[0].ptsSeconds).toFixed(6));
      resolveDecode({ frames, differences });
    });
  });
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
