import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const source = {
  repository: 'alchaincyf/huashu-bird-sticker',
  revision: '729d372f553a594ade354d0771aef5217237f6d7',
  evidence: 'design/alchaincyf-distillation.md',
  files: ['docs/how-the-stickers-are-made.md', 'data/README.md'],
};
const digest = value => createHash('sha256').update(value).digest('hex');
const readJson = path => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/u, ''));
const text = value => typeof value === 'string' && value.trim().length > 0;
const safeId = value => typeof value === 'string' && /^[a-z0-9][a-z0-9_-]*$/u.test(value);
const markdown = value => String(value).replace(/[\\`*_{}[\]()#+.!|<>~-]/gu, '\\$&').replace(/[\r\n]+/gu, ' ');

function main(args) {
  if (args[0] === '--self-test' && args.length === 1) return selfTest();
  const [command, input, output, reviewPath] = args;
  requireValue((command === 'build' && args.length === 3) || (command === 'publish' && args.length === 4),
    'Usage: node scripts/sticker-catalog.mjs build <assets.json> <new-output-dir> | publish <assets.json> <new-output-dir> <review.json> | --self-test');
  const prepared = prepare(resolve(input));
  if (command === 'publish') validateReview(readJson(reviewPath), prepared);
  const target = resolve(output);
  requireValue(!existsSync(target), `Output already exists: ${target}`);
  mkdirSync(join(target, 'images'), { recursive: true });
  for (const asset of prepared.assets) writeFileSync(join(target, asset.image), asset.bytes);
  const catalog = {
    schemaVersion: 1, id: prepared.data.id, title: prepared.data.title,
    version: prepared.data.version, status: command === 'publish' ? 'published' : 'draft',
    source, fingerprint: prepared.fingerprint, aliases: prepared.aliases,
    assets: prepared.assets.map(({ bytes, ...asset }) => asset),
  };
  writeFileSync(join(target, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
  writeFileSync(join(target, 'catalog.md'), renderCatalog(catalog));
  if (command === 'build') {
    writeFileSync(join(target, 'review.json'), JSON.stringify({
      fingerprint: prepared.fingerprint, reviewer: '', decision: 'pending',
      assets: prepared.assets.map(asset => ({ id: asset.id, identity: false, style: false, rights: false, notes: '' })),
    }, null, 2) + '\n');
  } else {
    writeFileSync(join(target, 'review.json'), JSON.stringify(readJson(reviewPath), null, 2) + '\n');
  }
  return { status: catalog.status, output: target, fingerprint: prepared.fingerprint, assets: catalog.assets.length };
}

function requireValue(valid, message) {
  if (!valid) throw new Error(message);
}

function validateRights(rights, label) {
  requireValue(rights && text(rights.owner) && text(rights.license) && text(rights.evidence)
    && text(rights.attribution) && rights.redistribution === true,
  `${label}: require owner, license, evidence, attribution and redistribution=true`);
}

function prepare(input) {
  const data = readJson(input);
  requireValue(data?.schemaVersion === 1 && safeId(data.id) && text(data.title) && text(data.version),
    'Require schemaVersion=1, lowercase safe id, title and version');
  requireValue(Array.isArray(data.assets) && data.assets.length > 0, 'assets must be a nonempty array');
  const identifiers = new Set();
  const aliases = {};
  const assets = data.assets.map(asset => {
    requireValue(safeId(asset?.id) && !identifiers.has(asset.id), 'Invalid or duplicate asset id');
    identifiers.add(asset.id);
    requireValue(text(asset.name) && text(asset.version) && text(asset.file), `${asset.id}: require name, version and local file`);
    requireValue(asset.approved === true, `${asset.id}: asset must be locally approved`);
    validateRights(asset.rights, asset.id);
    for (const kind of ['identity', 'style']) {
      const references = asset.references?.[kind];
      requireValue(Array.isArray(references) && references.length > 0, `${asset.id}: require separate ${kind} references`);
      for (const reference of references) {
        requireValue(text(reference?.source) && text(reference.notes) && text(reference.rights),
          `${asset.id}: ${kind} reference requires source, notes and rights (reference rights do not license the asset)`);
      }
    }
    requireValue(Array.isArray(asset.previous), `${asset.id}: previous must be an array of {id, version}`);
    for (const previous of asset.previous) {
      requireValue(safeId(previous?.id) && text(previous.version), `${asset.id}: invalid previous identity`);
      const key = `${previous.version}:${previous.id}`;
      requireValue(!Object.hasOwn(aliases, key), `Duplicate old identity: ${key}`);
      aliases[key] = { id: asset.id, version: asset.version };
    }
    const file = resolve(dirname(input), asset.file);
    const extension = extname(file).toLowerCase();
    const bytes = readFileSync(file);
    const validImage = (extension === '.png' && bytes.length >= 33 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && bytes.toString('ascii', 12, 16) === 'IHDR')
      || (['.jpg', '.jpeg'].includes(extension) && bytes.length > 4 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255)
      || (extension === '.webp' && bytes.length > 12 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP');
    requireValue(validImage, `${asset.id}: expected a local PNG, JPEG or WebP image with matching header`);
    return { id: asset.id, name: asset.name, version: asset.version, image: `images/${asset.id}${extension}`,
      sha256: digest(bytes), rights: asset.rights, references: asset.references, previous: asset.previous, bytes };
  });
  for (const asset of assets) {
    requireValue(!Object.hasOwn(aliases, `${asset.version}:${asset.id}`), `Old identity collides with current identity: ${asset.id}`);
  }
  const fingerprint = digest(JSON.stringify({ data, images: assets.map(asset => asset.sha256), source }));
  return { data, assets, aliases, fingerprint };
}

function validateReview(review, prepared) {
  requireValue(review?.fingerprint === prepared.fingerprint, 'Review is stale or belongs to different inputs');
  requireValue(review.decision === 'approved' && text(review.reviewer), 'Publication requires approved decision and named reviewer');
  requireValue(Array.isArray(review.assets) && review.assets.length === prepared.assets.length, 'Review must cover every asset');
  const reviewed = new Set();
  for (const row of review.assets) {
    requireValue(prepared.assets.some(asset => asset.id === row?.id) && !reviewed.has(row.id)
      && row.identity === true && row.style === true && row.rights === true,
    'Every asset needs unique identity, style and rights approvals');
    reviewed.add(row.id);
  }
}

function renderCatalog(catalog) {
  const lines = [`# ${markdown(catalog.title)}`, '', `Version: ${markdown(catalog.version)} · ${catalog.status}`, ''];
  for (const asset of catalog.assets) {
    lines.push(`## ${markdown(asset.name)}`, '', `![${markdown(asset.name)}](${asset.image})`, '',
      `ID: ${asset.id} · Version: ${markdown(asset.version)}`, '',
      `Owner: ${markdown(asset.rights.owner)} · License: ${markdown(asset.rights.license)}`, '',
      `Attribution: ${markdown(asset.rights.attribution)}`, '', `Rights evidence: ${markdown(asset.rights.evidence)}`, '');
    for (const kind of ['identity', 'style']) {
      lines.push(`### ${kind === 'identity' ? 'Identity references' : 'Style references'}`, '');
      for (const reference of asset.references[kind]) lines.push(`- ${markdown(reference.source)} — ${markdown(reference.notes)}; reference rights: ${markdown(reference.rights)}`);
      lines.push('');
    }
    for (const previous of asset.previous) lines.push(`- Previous: ${markdown(previous.version)}:${previous.id} → ${markdown(asset.version)}:${asset.id}`);
    lines.push('');
  }
  lines.push(`Method source: ${source.repository}@${source.revision}`, '', 'Reference rights and asset redistribution rights are recorded separately.', '');
  return lines.join('\n');
}

function selfTest() {
  const root = mkdtempSync(join(tmpdir(), 'foat-sticker-'));
  const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64');
  writeFileSync(join(root, 'owned.png'), image);
  const data = { schemaVersion: 1, id: 'test', title: 'Local controlled catalog', version: '2', assets: [{
    id: 'bird', name: 'Controlled pixel', version: '2', file: 'owned.png', approved: true,
    rights: { owner: 'Local test author', license: 'CC0-1.0', evidence: 'Generated local test fixture', attribution: 'Local test author', redistribution: true },
    references: { identity: [{ source: 'Local fixture', notes: 'Single pixel identity fixture', rights: 'Locally controlled' }],
      style: [{ source: 'Local fixture', notes: 'Monochrome', rights: 'Locally controlled' }] },
    previous: [{ id: 'old-bird', version: '1' }],
  }] };
  const input = join(root, 'assets.json');
  writeFileSync(input, JSON.stringify(data));
  main(['build', input, join(root, 'draft')]);
  const reviewPath = join(root, 'draft', 'review.json');
  assert.throws(() => main(['publish', input, join(root, 'blocked'), reviewPath]), /approved decision/u);
  assert.equal(existsSync(join(root, 'blocked')), false);
  const review = readJson(reviewPath);
  review.reviewer = 'Local test reviewer';
  review.decision = 'approved';
  Object.assign(review.assets[0], { identity: true, style: true, rights: true });
  writeFileSync(reviewPath, JSON.stringify(review));
  main(['publish', input, join(root, 'release'), reviewPath]);
  const catalog = readJson(join(root, 'release', 'catalog.json'));
  assert.equal(catalog.status, 'published');
  assert.deepEqual(catalog.aliases['1:old-bird'], { id: 'bird', version: '2' });
  assert.deepEqual(readFileSync(join(root, 'release', catalog.assets[0].image)), image);
  assert.match(readFileSync(join(root, 'release', 'catalog.md'), 'utf8'), /images\/bird.png/u);
  writeFileSync(join(root, 'owned.png'), Buffer.concat([image, Buffer.from('changed')]));
  assert.throws(() => main(['publish', input, join(root, 'stale'), reviewPath]), /stale/u);
  writeFileSync(join(root, 'owned.png'), image);
  data.assets[0].rights.redistribution = false;
  writeFileSync(input, JSON.stringify(data));
  assert.throws(() => main(['build', input, join(root, 'unlicensed')]), /redistribution/u);
  data.assets[0].rights.redistribution = true;
  data.assets[0].previous.push({ id: 'bird', version: '2' });
  writeFileSync(input, JSON.stringify(data));
  assert.throws(() => main(['build', input, join(root, 'collision')]), /collides/u);
  return { status: 'passed', checks: ['draft', 'pending-review-blocked', 'publish', 'alias', 'copied-image', 'markdown-image', 'stale-review-blocked', 'rights-blocked', 'alias-collision-blocked'], artifacts: root };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(main(process.argv.slice(2)), null, 2));
  } catch (error) {
    console.error(JSON.stringify({ status: 'error', error: error.message }));
    process.exitCode = 1;
  }
}
