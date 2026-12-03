import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const revision = '8944932e35597bbcaf52b807e506c3900d0557c1';
const framework = `https://github.com/alchaincyf/nuwa-skill/blob/${revision}/references/extraction-framework.md`;
const statuses = ['observed', 'inferred', 'gap', 'counterexample'];
const schema = {
  title: '决策手册标题',
  sources: [{ id: 's1', reference: '原始文件路径或 URL', version: '固定版本或采集日期', authorization: '使用授权依据' }],
  evidence: [{ id: 'e1', source: 's1', locator: '页码、行号或时间码', status: 'observed', text: '可复核的事实或明确标记的推断/缺口/反例', context: '独立案例及场景' }],
  insights: [{
    id: 'i1', title: '具体决策规则', status: 'observed', change: 'deepened',
    prior: '提炼前的判断', when: '触发条件', action: '可执行动作',
    outcome: '预期收益及其边界', tradeoff: '代价', unless: '不适用条件',
    overturn: '什么新信息将推翻结论', references: ['e1'],
  }],
};

function main() {
  const [command, input, output, ...extra] = process.argv.slice(2);
  if (command === '--help' || command === 'schema') {
    console.log('Usage: node scripts/distill-thinking.mjs build <input.json> <output.md>\n       node scripts/distill-thinking.mjs schema');
    console.log('All fields shown are required non-empty strings, except arrays. IDs must be unique lowercase slugs.');
    console.log('status: observed | inferred | gap | counterexample; change: overturned | deepened | added | confirmed');
    console.log('references contains evidence IDs; observed insights require observed support. Sources require an explicit authorization basis.');
    console.log('The CLI validates declarations and reference integrity; it does not verify source truth or permissions.');
    console.log(JSON.stringify(schema, null, 2));
    return;
  }
  requireValue(command === 'build' && input && output && extra.length === 0,
    'Usage: node scripts/distill-thinking.mjs build <input.json> <output.md> (or schema)');
  requireValue(resolve(input) !== resolve(output), 'output must differ from input');
  const bytes = readFileSync(input);
  const data = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, ''));
  validate(data);
  const markdown = render(data, createHash('sha256').update(bytes).digest('hex'));
  mkdirSync(dirname(resolve(output)), { recursive: true });
  writeFileSync(output, markdown, 'utf8');
  console.log(JSON.stringify({ output: resolve(output), sources: data.sources.length, evidence: data.evidence.length, insights: data.insights.length }));
}

function requireValue(valid, message) {
  if (!valid) throw new Error(message);
}

function requireText(row, fields, label) {
  for (const field of fields) {
    requireValue(typeof row?.[field] === 'string' && row[field].trim(), `${label}.${field} must be a non-empty string`);
  }
}

function indexRows(rows, label) {
  requireValue(Array.isArray(rows) && rows.length > 0, `${label} must be a non-empty array`);
  const indexed = new Map();
  for (const row of rows) {
    requireValue(typeof row?.id === 'string' && /^[a-z0-9][a-z0-9_-]*$/.test(row.id), `${label} has an invalid id`);
    requireValue(!indexed.has(row.id), `${label} has duplicate id ${row.id}`);
    indexed.set(row.id, row);
  }
  return indexed;
}

function validate(data) {
  requireText(data, ['title'], 'input');
  const sources = indexRows(data.sources, 'sources');
  const evidence = indexRows(data.evidence, 'evidence');
  indexRows(data.insights, 'insights');
  for (const source of sources.values()) {
    requireText(source, ['reference', 'version', 'authorization'], source.id);
  }
  for (const item of evidence.values()) {
    requireText(item, ['source', 'locator', 'text', 'context'], item.id);
    requireValue(sources.has(item.source), `${item.id} references unknown source ${item.source}`);
    requireValue(statuses.includes(item.status), `${item.id} has invalid status`);
  }
  for (const insight of data.insights) {
    requireText(insight, ['title', 'prior', 'when', 'action', 'outcome', 'tradeoff', 'unless', 'overturn'], insight.id);
    requireValue(statuses.includes(insight.status), `${insight.id} has invalid status`);
    requireValue(['overturned', 'deepened', 'added', 'confirmed'].includes(insight.change), `${insight.id} has invalid change`);
    requireValue(Array.isArray(insight.references) && insight.references.length > 0, `${insight.id} needs evidence references`);
    requireValue(new Set(insight.references).size === insight.references.length, `${insight.id} has duplicate references`);
    for (const reference of insight.references) {
      requireValue(evidence.has(reference), `${insight.id} references unknown evidence ${reference}`);
    }
    const support = insight.references.map((reference) => evidence.get(reference));
    if (insight.status === 'observed' || insight.status === 'counterexample') {
      requireValue(support.some((item) => item.status === insight.status), `${insight.id} needs ${insight.status} evidence`);
    }
  }
}

function text(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replace(/[\\`*_{}\[\]()#+.!|~-]/g, '\\$&').replace(/\r\n|\r|\n/g, '<br>');
}

function render(data, digest) {
  const lines = [
    `# ${text(data.title)}`, '',
    '## 方法与证据边界', '',
    '- FOAT 来源登记：design/alchaincyf-distillation.md · nuwa-skill。',
    `- 固定方法来源：[提炼方法论](${framework})。`,
    `- 输入文件 SHA-256：\`${digest}\`。`,
    '- 本产物整理用户提供的授权来源、证据和决策条件；没有自动访问或核验原文。',
    '- observed 为提交者记录的观察；inferred 为推断；gap 为待补信息；counterexample 为反例。',
    '- 单案例保留为案例规则；跨场景证据仅作为迁移候选，不自动认定为通用心智模型。',
    '- confirmed 标记纯证实项，供后续压缩；矛盾证据并列保留，不自动调和。', '',
    '## 决策手册', '',
  ];
  for (const insight of data.insights) {
    lines.push(`### ${insight.id} · ${text(insight.title)}`, '',
      `- 状态：${insight.status}；增量：${insight.change}。`,
      `- 先验：${text(insight.prior)}`,
      `- 触发条件：${text(insight.when)}`,
      `- 执行动作：${text(insight.action)}`,
      `- 预期结果：${text(insight.outcome)}`,
      `- 代价：${text(insight.tradeoff)}`,
      `- 不适用条件：${text(insight.unless)}`,
      `- 推翻条件：${text(insight.overturn)}`,
      `- 依据：${insight.references.map((reference) => `[${reference}](#evidence-${reference})`).join('、')}`, '');
    if (insight.status === 'gap') lines.push('信息不足：先补齐依据，再执行此候选决策。', '');
    if (insight.status === 'inferred') lines.push('推断规则：使用前需验证触发条件与预期结果。', '');
    if (insight.status === 'counterexample') lines.push('反例：用于限制规则适用范围，不作为正向操作建议。', '');
  }
  lines.push('## 可追溯附录', '', '### 来源与授权声明', '');
  for (const source of data.sources) {
    lines.push(`<a id="source-${source.id}"></a>`, '', `#### ${source.id}`, '',
      `- 原始来源：${text(source.reference)}`,
      `- 版本：${text(source.version)}`,
      `- 授权依据（提交者声明）：${text(source.authorization)}`, '');
  }
  lines.push('### 证据、缺口及反例', '');
  for (const item of data.evidence) {
    const usedBy = data.insights.filter((insight) => insight.references.includes(item.id)).map((insight) => insight.id);
    lines.push(`<a id="evidence-${item.id}"></a>`, '', `#### ${item.id} · ${item.status}`, '',
      `- 来源：[${item.source}](#source-${item.source})；定位：${text(item.locator)}`,
      `- 场景：${text(item.context)}`,
      `- 记录：${text(item.text)}`,
      `- 对应决策：${usedBy.length ? usedBy.join('、') : '未采用；保留供复核'}`, '');
  }
  return `${lines.join('\n')}\n`;
}

try {
  main();
} catch (error) {
  console.error(`distill-thinking: ${error.message}`);
  process.exitCode = 1;
}
