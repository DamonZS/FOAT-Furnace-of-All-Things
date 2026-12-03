import { execFileSync } from 'node:child_process';
import { createHash, randomInt } from 'node:crypto';
import { cpSync, createReadStream, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const print = (value) => console.log(JSON.stringify(value, null, 2));
const splits = ['dev', 'holdout'];
const imageExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif'];
const videoExtensions = ['.mp4', '.mov', '.webm'];
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function requireValue(valid, message) {
  if (!valid) throw new Error(message);
}

function indexRows(rows, name) {
  requireValue(Array.isArray(rows), `${name} must be an array`);
  const indexed = new Map();
  for (const row of rows) {
    requireValue(typeof row?.id === 'string' && /^[a-z0-9][a-z0-9_-]*$/i.test(row.id), `${name} has an invalid id`);
    requireValue(row.id === row.id.toLowerCase(), `${name} id must be lowercase: ${row.id}`);
    requireValue(!indexed.has(row.id), `${name} has duplicate id ${row.id}`);
    indexed.set(row.id, row);
  }
  return indexed;
}

async function collect(input) {
  const root = resolve(input);
  requireValue(statSync(root, { throwIfNoEntry: false })?.isDirectory(), 'collect needs a source directory');
  const files = readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();
  const samples = [];
  for (const path of files) {
    const extension = extname(path).toLowerCase();
    if (!imageExtensions.includes(extension) && !videoExtensions.includes(extension)) continue;

    const kind = imageExtensions.includes(extension) ? 'image' : 'video';
    const hash = createHash('sha256');
    let image = null;
    if (kind === 'image') {
      const bytes = readFileSync(path);
      hash.update(bytes);
      image = readImageDimensions(bytes);
    } else {
      for await (const chunk of createReadStream(path)) hash.update(chunk);
    }
    samples.push({
      id: `media-${samples.length + 1}`,
      source: relative(root, path).replaceAll('\\', '/'),
      kind,
      format: image?.format ?? null,
      imagePixels: image ? { width: image.width, height: image.height } : null,
      sha256: hash.digest('hex'),
      group: null,
      split: null,
    });
  }
  requireValue(samples.length > 0, 'no supported images or videos found');
  print({ sourceRoot: root, samples, observations: [], rules: [] });
}

function collectRepo(input, paths) {
  const root = execFileSync('git', ['-C', resolve(input), 'rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
  const revision = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD^{commit}'], { encoding: 'utf8' }).trim();
  const tree = execFileSync('git', ['-C', root, 'ls-tree', '-r', '--full-tree', '-z', revision, '--', ...paths], { encoding: 'utf8' });
  const samples = [];
  for (const entry of tree.split('\0')) {
    const match = /^100\d{3} blob ([0-9a-f]+)\t([\s\S]+)$/.exec(entry);
    if (!match) continue;
    const [, gitBlob, filePath] = match;
    samples.push({
      id: `repo-${samples.length + 1}`,
      source: `${revision}:${filePath}`,
      path: filePath,
      gitBlob,
      group: null,
      split: null,
    });
  }
  requireValue(samples.length > 0, 'no tracked regular files matched the requested paths');
  print({ sourceRoot: root, revision, samples, observations: [], rules: [] });
}

function reportTable(input) {
  const metrics = indexRows(readJson(input), 'metrics');
  requireValue(metrics.size > 0, 'report-table needs at least one metric');
  const rows = [...metrics.values()].map(({ id, label, value, unit, basis, source, sampleSize, verified }) => {
    for (const [field, text] of Object.entries({ label, unit, basis, source })) {
      requireValue(typeof text === 'string' && text.trim(), `${id} needs ${field}`);
    }
    requireValue(value === null || Number.isFinite(value), `${id} needs a numeric or null value`);
    requireValue(sampleSize === null || (Number.isSafeInteger(sampleSize) && sampleSize >= 0), `${id} needs a non-negative or null sampleSize`);
    requireValue(typeof verified === 'boolean' && (value !== null || !verified), `${id} has an invalid verified status`);
    return [id, label, value ?? '未知', unit, basis, sampleSize ?? '未知', source, verified ? '已核对' : '待核对']
      .map((cell) => String(cell).trim().replaceAll('|', '&#124;').replace(/\r\n|\r|\n/g, ' '))
      .join(' | ');
  });
  console.log(['| 编号 | 指标 | 读数 | 单位 | 口径 | 样本数 | 来源 | 状态 |', '| --- | --- | --- | --- | --- | --- | --- | --- |', ...rows.map((row) => `| ${row} |`)].join('\n'));
}

function readImageDimensions(bytes) {
  if (bytes.length >= 24 && bytes.subarray(0, 8).equals(pngSignature) && bytes.toString('ascii', 12, 16) === 'IHDR') {
    return { format: 'png', width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;

  let offset = 2;
  while (bytes[offset] === 0xff) {
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset++];
    if (marker === 0xda || marker === 0xd9 || offset + 2 > bytes.length) break;
    const length = bytes.readUInt16BE(offset);
    if (length < 2 || offset + length > bytes.length) break;
    const frameHeader = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (frameHeader && length >= 8) {
      return { format: 'jpeg', width: bytes.readUInt16BE(offset + 5), height: bytes.readUInt16BE(offset + 3) };
    }
    offset += length;
  }
  return null;
}

function validateEvidence(manifest) {
  const samples = indexRows(manifest.samples, 'samples');
  const observations = indexRows(manifest.observations, 'observations');
  const rules = indexRows(manifest.rules, 'rules');
  const groups = new Map();
  const hashes = new Map();
  const counts = { dev: 0, holdout: 0 };

  for (const { id, group, split, source, sha256 } of samples.values()) {
    requireValue(typeof group === 'string' && group.trim() && splits.includes(split) && typeof source === 'string' && source.trim(), `${id} needs group, split and source`);
    requireValue(!groups.has(group) || groups.get(group) === split, `${group} appears in dev and holdout`);
    if (sha256 !== undefined) {
      requireValue(typeof sha256 === 'string' && /^[a-f0-9]{64}$/.test(sha256), `${id} has an invalid sha256`);
      requireValue(!hashes.has(sha256) || hashes.get(sha256) === group, `${id} duplicates a file assigned to another group`);
      hashes.set(sha256, group);
    }
    groups.set(group, split);
    counts[split] += 1;
  }
  for (const { id, sample, location, status } of observations.values()) {
    requireValue(samples.has(sample) && typeof location === 'string' && location.trim(), `${id} needs a known sample and location`);
    requireValue(['observed', 'measured', 'inferred', 'confirmed', 'unknown'].includes(status), `${id} has an invalid evidence status`);
  }
  for (const { id, scope, evidence, assertion } of rules.values()) {
    requireValue(['page', 'system'].includes(scope) && Array.isArray(evidence) && evidence.length > 0 && typeof assertion === 'string' && assertion.trim(), `${id} needs scope, evidence and assertion`);
    const supportedGroups = new Set();
    for (const evidenceId of evidence) {
      const observation = observations.get(evidenceId);
      requireValue(observation, `${id} references unknown observation ${evidenceId}`);
      const sample = samples.get(observation.sample);
      requireValue(sample.split === 'dev', `${id} uses holdout evidence ${evidenceId}`);
      if (['observed', 'measured', 'confirmed'].includes(observation.status)) supportedGroups.add(sample.group);
    }
    requireValue(supportedGroups.size >= (scope === 'system' ? 2 : 1), `${id} lacks verified evidence across the required sample groups`);
  }
  return { samples: counts, observations: observations.size, rules: rules.size };
}

function bundle(input, output) {
  const manifest = readJson(input);
  const summary = validateEvidence(manifest);
  const isGeneral = manifest.distillation !== undefined;
  requireValue(!isGeneral || manifest.design === undefined, 'bundle accepts either distillation or design metadata');
  const metadata = isGeneral ? manifest.distillation : manifest.design;
  const { name, description, scope, title = name, assets = [] } = metadata ?? {};
  requireValue(typeof name === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) && name.length <= 64, 'bundle needs a lowercase skill name');
  requireValue(typeof description === 'string' && description.trim() && typeof scope === 'string' && scope.trim(), 'bundle needs description and scope');
  requireValue(typeof title === 'string' && title.trim() && !/[\r\n]/.test(title), 'bundle title must be a single line');
  requireValue(manifest.rules.length > 0, 'bundle needs at least one evidence-backed rule');
  const implementation = bundleAssets(assets, dirname(resolve(input)));
  const documentName = isGeneral ? 'RULES.md' : 'DESIGN.md';
  const documentTitle = isGeneral ? '蒸馏规则' : '设计规则';
  const scopeLabels = isGeneral ? { system: '跨场景规则', page: '单场景规则' } : { system: '跨页面规则', page: '页面或场景规则' };

  const details = [
    ['appliesWhen', '适用条件'],
    ['decision', isGeneral ? '执行办法' : '设计选择'],
    ['tradeoff', '代价与边界'],
    ['keep', '必须保留'],
    ['adapt', '允许替换'],
  ];
  const samples = new Map(manifest.samples.map((sample) => [sample.id, sample]));
  const observations = new Map(manifest.observations.map((observation) => [observation.id, observation]));
  const rules = manifest.rules.map((rule) => {
    const ruleFields = details.map(([field, label]) => {
      requireValue(typeof rule[field] === 'string' && rule[field].trim(), `${rule.id} needs ${field} to bundle`);
      return `- **${label}** ${rule[field].trim()}`;
    });
    const evidence = rule.evidence.map((id) => {
      const { sample, location, status, finding } = observations.get(id);
      return `${id}（${samples.get(sample).source}，${location}，${status}）${finding ? ` ${finding}` : ''}`;
    });
    return [
      `## ${rule.id}`,
      '',
      `- **范围** ${scopeLabels[rule.scope]}`,
      ...ruleFields,
      `- **验收** ${rule.assertion.trim()}`,
      `- **证据** ${evidence.join('、')}`,
    ].join('\n');
  });
  const directory = resolve(output);
  const skill = [
    '---', `name: ${name}`, `description: ${JSON.stringify(description.trim())}`, '---', '',
    `# ${title.trim()}`, '', scope.trim(), '',
    `1. 读取 [${documentTitle}](${documentName})，根据目标任务选择适用条目。`,
    '2. 先确认必须保留的关系，再将允许替换的元素映射到目标项目。',
    isGeneral ? '3. 在代表任务中执行规则并核对实际产物，记录通过、失败和未验项。' : '3. 按规则验收实际渲染和任务结果，记录通过、失败和未验项。',
    '',
    ...(implementation.length ? ['## 实现文件', '', ...implementation.map(({ filename, usage }) => `- [${filename}](assets/${filename}) ${usage}`), ''] : []),
  ].join('\n');
  const ruleDocument = [`# ${title.trim()} ${documentTitle}`, '', scope.trim(), '', ...rules.flatMap((rule) => [rule, ''])].join('\n');
  mkdirSync(directory);
  writeFileSync(join(directory, 'SKILL.md'), skill);
  writeFileSync(join(directory, documentName), ruleDocument);
  if (implementation.length) {
    const assetsDirectory = join(directory, 'assets');
    mkdirSync(assetsDirectory);
    for (const { filename, bytes } of implementation) writeFileSync(join(assetsDirectory, filename), bytes);
  }
  print({ directory, ...summary, assets: implementation.length });
}

function bundleAssets(assets, base) {
  requireValue(Array.isArray(assets), 'design assets must be an array');
  const names = new Set();
  return assets.map((asset) => {
    requireValue(typeof asset?.path === 'string' && asset.path.trim() && typeof asset.usage === 'string' && asset.usage.trim(), 'each design asset needs path and usage');
    const inputPath = resolve(base, asset.path);
    const filename = basename(inputPath);
    requireValue(/^[a-z0-9][a-z0-9._-]*$/i.test(filename) && !names.has(filename.toLowerCase()), `invalid or duplicate asset filename ${filename}`);
    requireValue(statSync(inputPath, { throwIfNoEntry: false })?.isFile(), `missing bundle asset ${asset.path}`);
    names.add(filename.toLowerCase());
    return { filename, usage: asset.usage.trim(), bytes: readFileSync(inputPath) };
  });
}

function pair(casesFile, baselineRoot, candidateRoot, outputRoot) {
  const cases = indexRows(readJson(casesFile), 'cases');
  requireValue(splits.every((split) => [...cases.values()].some((entry) => entry.split === split)), 'cases must include dev and holdout');
  const roots = { baseline: resolve(baselineRoot), candidate: resolve(candidateRoot) };
  const output = resolve(outputRoot);
  const key = [];
  for (const { id, split, requiredChecks } of cases.values()) {
    requireValue(splits.includes(split), `${id} has an invalid split`);
    requireValue(Array.isArray(requiredChecks) && requiredChecks.length > 0 && requiredChecks.every((name) => typeof name === 'string' && name.trim()) && new Set(requiredChecks).size === requiredChecks.length, `${id} needs distinct required checks`);
    for (const root of Object.values(roots)) {
      requireValue(statSync(join(root, id), { throwIfNoEntry: false })?.isDirectory(), `missing artifact directory ${join(root, id)}`);
    }
    key.push({ id, split, requiredChecks, candidate: randomInt(2) === 0 ? 'A' : 'B' });
  }

  mkdirSync(output);
  for (const { id, candidate } of key) {
    const casePath = join(output, 'review', id);
    mkdirSync(casePath, { recursive: true });
    cpSync(join(roots.candidate, id), join(casePath, candidate), { recursive: true });
    cpSync(join(roots.baseline, id), join(casePath, candidate === 'A' ? 'B' : 'A'), { recursive: true });
  }
  const checksForReview = key.map(({ id, requiredChecks }) => ({ id, requiredChecks }));
  writeFileSync(join(output, 'review', 'cases.json'), JSON.stringify(checksForReview, null, 2));
  writeFileSync(join(output, 'key.json'), JSON.stringify(key, null, 2));
  print({ cases: key.length, review: join(output, 'review'), privateKey: join(output, 'key.json') });
}

function tally(keyFile, verdictsFile) {
  const key = indexRows(readJson(keyFile), 'key');
  const verdicts = indexRows(readJson(verdictsFile), 'verdicts');
  requireValue(key.size === verdicts.size && key.size > 0, 'each case needs exactly one verdict');
  const scores = Object.fromEntries(splits.map((split) => [split, { wins: 0, losses: 0, ties: 0 }]));
  const gateFailures = [];
  const caseResults = [];
  for (const [caseId, { id, split, requiredChecks, candidate }] of key) {
    requireValue(splits.includes(split) && ['A', 'B'].includes(candidate) && Array.isArray(requiredChecks) && requiredChecks.length > 0, `${id} has an invalid key`);
    const verdict = verdicts.get(caseId);
    requireValue(verdict && ['A', 'B', 'tie'].includes(verdict.winner) && Array.isArray(verdict.checks), `${id} needs an A/B/tie verdict and checks`);
    const baseline = candidate === 'A' ? 'B' : 'A';
    const checked = new Set();
    for (const check of verdict.checks) {
      requireValue(typeof check?.name === 'string' && check.name.trim() && typeof check.A === 'boolean' && typeof check.B === 'boolean' && !checked.has(check.name), `${id} has an invalid check`);
      checked.add(check.name);
      if (!check[candidate] && (requiredChecks.includes(check.name) || check[baseline])) gateFailures.push({ id, check: check.name });
    }
    requireValue(requiredChecks.every((name) => checked.has(name)), `${id} is missing a required check`);
    const result = verdict.winner === 'tie' ? 'ties' : verdict.winner === candidate ? 'wins' : 'losses';
    scores[split][result] += 1;
    caseResults.push({ id, split, result: result === 'ties' ? 'tie' : result === 'wins' ? 'win' : 'loss' });
  }
  requireValue(splits.every((split) => Object.values(scores[split]).some(Boolean)), 'verdicts must include dev and holdout');
  const keep = scores.dev.wins > scores.dev.losses && scores.holdout.wins >= scores.holdout.losses && gateFailures.length === 0;
  print({ decision: keep ? 'keep' : 'revert', scores, gateFailures, cases: caseResults });
  if (!keep) process.exitCode = 2;
}

function webFindings(report) {
  const { viewport, reducedMotion, findings } = report;
  requireValue(viewport && [viewport.width, viewport.height, viewport.dpr].every((value) => Number.isFinite(value) && value > 0)
    && typeof reducedMotion === 'boolean' && Array.isArray(findings), 'expected a review-web report');
  const counts = new Map();
  for (const finding of findings) {
    const { check, target } = finding ?? {};
    requireValue(typeof check === 'string' && check.trim() && typeof target === 'string' && target.trim(), 'web finding needs a check and target');
    const key = JSON.stringify([check, target]);
    const count = (counts.get(key)?.count ?? 0) + 1;
    counts.set(key, { check, target, count });
  }
  return counts;
}

function compareWeb(beforeFile, afterFile) {
  const before = readJson(beforeFile);
  const after = readJson(afterFile);
  const baseline = webFindings(before);
  const candidate = webFindings(after);
  requireValue(['width', 'height', 'dpr'].every((field) => before.viewport[field] === after.viewport[field])
    && before.reducedMotion === after.reducedMotion, 'web reports need matching viewport and motion settings');

  const delta = { resolved: [], remaining: [], added: [] };
  for (const key of new Set([...baseline.keys(), ...candidate.keys()])) {
    const { check, target } = baseline.get(key) ?? candidate.get(key);
    const previous = baseline.get(key)?.count ?? 0;
    const current = candidate.get(key)?.count ?? 0;
    if (previous > current) delta.resolved.push({ check, target, count: previous - current });
    if (current > previous) delta.added.push({ check, target, count: current - previous });
    if (previous && current) delta.remaining.push({ check, target, count: Math.min(previous, current) });
  }
  print({ viewport: after.viewport, reducedMotion: after.reducedMotion, ...delta });
}

function measure(file) {
  const { metric, unit, runs } = readJson(file);
  requireValue(typeof metric === 'string' && metric.trim() && typeof unit === 'string' && unit.trim(), 'measurement needs metric and unit');
  requireValue(Array.isArray(runs) && runs.length > 0, 'measurement needs paired runs');
  for (const [index, run] of runs.entries()) {
    requireValue([run?.baseline, run?.candidate].every(Number.isFinite), `run ${index + 1} needs finite baseline and candidate values`);
  }
  print({
    metric,
    unit,
    pairs: runs.length,
    baseline: percentiles(runs.map((run) => run.baseline)),
    candidate: percentiles(runs.map((run) => run.candidate)),
    candidateMinusBaseline: percentiles(runs.map((run) => run.candidate - run.baseline)),
  });
}

function percentiles(values) {
  values.sort((left, right) => left - right);
  return Object.fromEntries([50, 75, 95].map((percent) => {
    const position = (values.length - 1) * (percent / 100);
    const lower = Math.floor(position);
    const upper = Math.ceil(position);
    return [`p${percent}`, values[lower] + (values[upper] - values[lower]) * (position - lower)];
  }));
}

function capabilityIndex() {
  const references = new URL('../references/', import.meta.url);
  const catalogFile = 'capability-catalog.md';
  const catalog = readFileSync(new URL(catalogFile, references), 'utf8');
  const capabilities = [];
  const entryPattern = /^### (.+)\r?\n<!-- capability ([a-z0-9-]+) ([a-z,]+)(?: ([a-z,]+) ([a-z,]+))? -->\r?\n(?:\r?\n)*([^\r\n]+)/gm;
  for (const group of catalog.split(/^## /m).slice(1)) {
    const [category] = group.split(/\r?\n/, 1);
    for (const [, name, id, tags, elements, interactions, guidance] of group.matchAll(entryPattern)) {
      capabilities.push({
        id, name, tasks: tags.split(','), category, guidance, reference: `references/${catalogFile}`,
        ...(elements && { elements: elements.split(','), interactions: interactions.split(',') }),
      });
    }
  }

  for (const [, file] of catalog.matchAll(/^<!-- capability-table ([a-z0-9-]+\.md) -->$/gm)) {
    const patterns = readFileSync(new URL(file, references), 'utf8');
    let category;
    for (const line of patterns.split(/\r?\n/)) {
      const heading = /^## (.+)$/.exec(line);
      if (heading) category = heading[1];
      if (!/^\| UI-\d+ \|/.test(line)) continue;
      const fields = line.split('|').slice(1, -1).map((field) => field.trim());
      requireValue(fields.length === 7 && fields.every(Boolean), `invalid capability row in ${file}`);
      const [id, name, tags, guidance, verification, elements, interactions] = fields;
      capabilities.push({
        id: id.toLowerCase(), name, tasks: tags.split(','), category, guidance, verification, reference: `references/${file}`,
        elements: elements.split(','), interactions: interactions.split(','),
      });
    }
  }
  return indexRows(capabilities, 'capabilities');
}

function listCapabilities(tasks) {
  const catalog = [...capabilityIndex().values()];
  const knownTasks = new Set(catalog.flatMap((entry) => entry.tasks));
  for (const task of tasks) requireValue(knownTasks.has(task), `unknown task ${task}. Use ${[...knownTasks].join(', ')} or omit the task to list all.`);
  const matched = catalog.filter((entry) => !tasks.length || tasks.some((task) => entry.tasks.includes(task)));
  print(matched.map(({ id, name, tasks, category }) => ({ id, name, tasks, category })));
}

function selectCapabilities(ids) {
  const catalog = capabilityIndex();
  const selected = [...new Set(ids.flatMap((argument) => argument.toLowerCase().split(/[,，\s]+/).filter(Boolean)))];
  requireValue(selected.length > 0, 'provide at least one capability id');
  print(selected.map((id) => {
    requireValue(catalog.has(id), `unknown capability ${id}. Run capabilities to list available ids.`);
    return catalog.get(id);
  }));
}

function matchUi(file) {
  const { targets } = readJson(file) ?? {};
  const requested = indexRows(targets, 'UI targets');
  requireValue(requested.size > 0, 'provide at least one UI target');

  const capabilities = [...capabilityIndex().values()].filter((entry) => entry.elements);
  const taskTags = new Set(capabilities.flatMap((entry) => entry.tasks));
  const elementTags = new Set(capabilities.flatMap((entry) => entry.elements));
  const interactionTags = new Set(capabilities.flatMap((entry) => entry.interactions));
  const results = [...requested.values()].map(({ id, task, element, interactions }) => {
    requireValue(taskTags.has(task), `${id}: unknown UI task ${task}`);
    requireValue(elementTags.has(element), `${id}: unknown UI element ${element}`);
    requireValue(Array.isArray(interactions) && interactions.length > 0, `${id}: provide one or more interactions`);
    const actions = [...new Set(interactions)];
    for (const action of actions) requireValue(interactionTags.has(action), `${id}: unknown UI interaction ${action}`);

    const matches = [];
    const conditional = [];
    const covered = new Set();
    for (const entry of capabilities) {
      if (!entry.tasks.includes(task) || !entry.elements.includes(element)) continue;
      const matchedInteractions = actions.filter((action) => entry.interactions.includes(action));
      const candidate = { id: entry.id, name: entry.name, matchedInteractions, interactions: entry.interactions };
      if (matchedInteractions.length) {
        matches.push(candidate);
        for (const action of matchedInteractions) covered.add(action);
      } else {
        conditional.push(candidate);
      }
    }
    matches.sort((left, right) => right.matchedInteractions.length - left.matchedInteractions.length);
    const unmatchedInteractions = actions.filter((action) => !covered.has(action));
    return { id, task, element, interactions: actions, matches, conditional, unmatchedInteractions };
  });
  print({ targets: results });
}

const [command, ...args] = process.argv.slice(2);
try {
  if (command === 'collect' && args.length === 1) await collect(...args);
  else if (command === 'collect-repo' && args.length >= 2) collectRepo(args[0], args.slice(1));
  else if (command === 'report-table' && args.length === 1) reportTable(...args);
  else if (command === 'audit' && args.length === 1) print(validateEvidence(readJson(args[0])));
  else if (command === 'bundle' && args.length === 2) bundle(...args);
  else if (command === 'pair' && args.length === 4) pair(...args);
  else if (command === 'tally' && args.length === 2) tally(...args);
  else if (command === 'compare-web' && args.length === 2) compareWeb(...args);
  else if (command === 'measure' && args.length === 1) measure(...args);
  else if (command === 'capabilities') listCapabilities(args);
  else if (command === 'select-capabilities' && args.length > 0) selectCapabilities(args);
  else if (command === 'match-ui' && args.length === 1) matchUi(args[0]);
  else throw new Error('Usage: distill.mjs collect <source-dir> | collect-repo <repo-dir> <path> [...] | audit <manifest.json> | bundle <manifest.json> <new-output-dir> | pair <cases.json> <baseline-dir> <candidate-dir> <new-output-dir> | tally <key.json> <verdicts.json> | compare-web <before.json> <after.json> | measure <runs.json> | report-table <metrics.json> | capabilities [task ...] | select-capabilities <id> [...] | match-ui <requirements.json>');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
