import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';

const sourceRoot = 'https://github.com/alchaincyf/huashu-design/blob/59065698ad63f87ea1532c126c87f488d4f93fd6';
const usage = 'node scripts/design-directions.mjs <directions.json> | --example | --help';

function main(args) {
  if (args.length !== 1) throw new Error(`Usage: ${usage}`);
  if (args[0] === '--help') return {
    usage,
    input: 'Use --example for the complete v1 schema. All shown fields are required. Supply at least two candidates with unique ids and the same briefId.',
    capture: 'captureFile resolves relative to the input JSON; contains scripts/capture-layout.js output. Match semantic region ids across candidates. Extra capture fields are preserved.',
    palette: 'Measured opaque RGB colors with positive area shares, accompanied by source and method. Shares are normalized during comparison.',
    hierarchy: 'Ordered semantic region ids, first = intended first reading point; every captured region appears exactly once.',
    acceptance: 'Nonempty criterion/check entries are plans, emitted as pending; this command does not run browser acceptance.',
    output: 'JSON on stdout; exit 0 = artifact produced (including findings), exit 1 = input error. Redirect stdout to save the artifact.',
  };
  if (args[0] === '--example') return example();
  const inputPath = resolve(args[0]);
  const input = readJson(inputPath);
  validateInput(input);
  const candidates = input.candidates.map(candidate => {
    const path = resolve(dirname(inputPath), candidate.captureFile);
    const bytes = readFileSync(path);
    const capture = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/u, ''));
    validateCapture(capture, candidate);
    return {
      ...candidate,
      acceptance: candidate.acceptance.map(item => ({ ...item, status: 'pending' })),
      evidence: { path, sha256: createHash('sha256').update(bytes).digest('hex'), capture },
    };
  });
  const comparisons = candidates.flatMap((candidate, index) =>
    candidates.slice(index + 1).map(other => compare(candidate, other)));
  return {
    schemaVersion: 1,
    status: comparisons.some(pair => pair.flag !== 'layout-distinct') ? 'review-required' : 'compared',
    brief: input.brief,
    sources: [`${sourceRoot}/references/workflow.md`, `${sourceRoot}/scripts/design_lint.py`],
    method: {
      layout: 'Mean absolute change in x/viewportWidth, y/viewportHeight, width/viewportWidth, height/viewportHeight for matched semantic regions.',
      palette: 'Symmetric area-weighted nearest RGB Euclidean distance, normalized by 255*sqrt(3).',
      thresholds: { layoutMeanDelta: 0.02, paletteDistance: 0.06 },
      boundary: 'FOAT heuristics, not upstream screenshot edge correlation or OKLab thresholds. Measures only supplied regions/colors; cannot establish visual quality or prove recolor-only. Capture provenance is supplied by the caller, not independently verified.',
    },
    candidates,
    comparisons,
  };
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/u, ''));
}

function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function text(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function texts(value) {
  return Array.isArray(value) && value.length > 0 && value.every(text);
}

function validateInput(input) {
  requireValue(input?.schemaVersion === 1, 'schemaVersion must be 1');
  requireValue(input.brief && ['id', 'audience', 'task', 'context'].every(key => text(input.brief[key])) && texts(input.brief.constraints), 'brief requires id, audience, task, context and nonempty constraints');
  requireValue(Array.isArray(input.candidates) && input.candidates.length >= 2, 'At least two candidates required');
  const ids = new Set();
  for (const candidate of input.candidates) {
    requireValue(candidate && ['id', 'name', 'briefId', 'rationale', 'captureFile', 'captureSource', 'state'].every(key => text(candidate[key])), 'Candidate requires id, name, briefId, rationale, captureFile, captureSource and state');
    requireValue(!ids.has(candidate.id), `Duplicate candidate id: ${candidate.id}`);
    ids.add(candidate.id);
    requireValue(candidate.briefId === input.brief.id, `${candidate.id}: briefId differs from shared brief`);
    requireValue(texts(candidate.hierarchy) && new Set(candidate.hierarchy).size === candidate.hierarchy.length, `${candidate.id}: hierarchy must contain unique region ids`);
    requireValue(texts(candidate.tradeoffs), `${candidate.id}: tradeoffs required`);
    requireValue(Array.isArray(candidate.acceptance) && candidate.acceptance.length > 0 && candidate.acceptance.every(item => item && text(item.criterion) && text(item.check)), `${candidate.id}: acceptance requires criterion and check`);
    requireValue(candidate.palette && text(candidate.palette.source) && text(candidate.palette.method), `${candidate.id}: palette source and method required`);
    const colors = candidate.palette.colors;
    requireValue(Array.isArray(colors) && colors.length > 0 && colors.every(color => color && Array.isArray(color.rgb) && color.rgb.length === 3 && color.rgb.every(channel => Number.isFinite(channel) && channel >= 0 && channel <= 255) && Number.isFinite(color.share) && color.share > 0 && color.share <= 1), `${candidate.id}: palette colors require rgb[3] in 0..255 and share in (0,1]`);
  }
}

function validateCapture(capture, candidate) {
  const viewport = capture?.viewport;
  requireValue(viewport && ['width', 'height', 'dpr'].every(key => Number.isFinite(viewport[key]) && viewport[key] > 0) && ['scrollX', 'scrollY'].every(key => Number.isFinite(viewport[key])), `${candidate.id}: capture requires positive viewport width/height/dpr and finite scrollX/scrollY`);
  requireValue(Array.isArray(capture.regions) && capture.regions.length > 0, `${candidate.id}: captured regions required`);
  const ids = new Set();
  for (const region of capture.regions) {
    requireValue(region && text(region.id) && !ids.has(region.id) && region.matches === 1, `${candidate.id}: regions must have unique ids and exactly one match`);
    ids.add(region.id);
    requireValue(region.rect && ['x', 'y', 'width', 'height'].every(key => Number.isFinite(region.rect[key])) && region.rect.width > 0 && region.rect.height > 0, `${candidate.id}/${region.id}: nonempty finite rect required`);
  }
  requireValue(ids.size === candidate.hierarchy.length && candidate.hierarchy.every(id => ids.has(id)), `${candidate.id}: hierarchy must cover exactly the captured regions`);
}

function paletteDistance(first, second) {
  const oneWay = (from, to) => from.reduce((sum, color) => sum + color.share * Math.min(...to.map(other =>
    Math.hypot(...color.rgb.map((channel, index) => channel - other.rgb[index])) / (255 * Math.sqrt(3)))), 0) / from.reduce((sum, color) => sum + color.share, 0);
  return (oneWay(first, second) + oneWay(second, first)) / 2;
}

function compare(first, second) {
  const before = first.evidence.capture;
  const after = second.evidence.capture;
  const reasons = [];
  if (first.state !== second.state) reasons.push('Different captured states');
  if (['width', 'height', 'dpr', 'scrollX', 'scrollY'].some(key => before.viewport[key] !== after.viewport[key])) reasons.push('Different viewport or scroll position');
  const otherRegions = new Map(after.regions.map(region => [region.id, region]));
  if (before.regions.length !== after.regions.length || before.regions.some(region => !otherRegions.has(region.id))) reasons.push('Different semantic region sets; align sampling before comparison');
  const base = { candidates: [first.id, second.id], evidence: [first.evidence.sha256, second.evidence.sha256] };
  if (reasons.length) return { ...base, flag: 'not-comparable', reasons, layout: null, palette: null };
  const regions = before.regions.map(region => {
    const other = otherRegions.get(region.id);
    const delta = Object.fromEntries(['x', 'y', 'width', 'height'].map(key => [key,
      Math.abs(region.rect[key] - other.rect[key]) / before.viewport[['x', 'width'].includes(key) ? 'width' : 'height']]));
    return { id: region.id, before: region.rect, after: other.rect, normalizedDelta: delta,
      meanDelta: Object.values(delta).reduce((sum, value) => sum + value, 0) / 4 };
  });
  const meanDelta = regions.reduce((sum, region) => sum + region.meanDelta, 0) / regions.length;
  const distance = paletteDistance(first.palette.colors, second.palette.colors);
  const similarLayout = meanDelta <= 0.02;
  const changedPalette = distance >= 0.06;
  return {
    ...base,
    flag: similarLayout ? (changedPalette ? 'recolor-only-suspected' : 'similar-directions') : 'layout-distinct',
    layout: { meanDelta, similar: similarLayout, regions },
    palette: { distance, changed: changedPalette, before: first.palette, after: second.palette },
    hierarchy: { before: first.hierarchy, after: second.hierarchy, changed: first.hierarchy.some((id, index) => id !== second.hierarchy[index]), status: 'declared-intent-not-measured-reading-order' },
    review: similarLayout ? 'Inspect screenshots, typography and interactions before treating these as distinct directions.' : 'Measured regional geometry differs; verify the intended hierarchy and task acceptance in the browser.',
  };
}

function example() {
  return {
    schemaVersion: 1,
    brief: { id: 'orders', audience: 'Order operators', task: 'Find and handle overdue orders', context: 'Desktop order dashboard', constraints: ['Keep the order list and overview accessible'] },
    candidates: ['overview-first', 'queue-first'].map((id, index) => ({
      id, name: id, briefId: 'orders',
      hierarchy: index ? ['queue', 'overview'] : ['overview', 'queue'],
      rationale: index ? 'Prioritize handling overdue work' : 'Show workload before entering the queue',
      tradeoffs: [index ? 'Summary receives less space' : 'Queue begins lower on the page'],
      acceptance: [{ criterion: 'Overdue orders can be located and opened', check: 'Run the same overdue-order task in both prototypes and record steps and errors' }],
      captureFile: `${id}.capture.json`, captureSource: `Browser capture of ${id} prototype; replace with actual URL and capture time`, state: 'loaded-default',
      palette: { source: 'Replace with screenshot path and sample record', method: 'Replace with measured sampling method', colors: [{ rgb: [240, 240, 240], share: 0.8 }, { rgb: [20, 60, 180], share: 0.2 }] },
    })),
  };
}

try {
  console.log(JSON.stringify(main(process.argv.slice(2)), null, 2));
} catch (error) {
  console.log(JSON.stringify({ status: 'input-error', error: error.message }, null, 2));
  process.exitCode = 1;
}
