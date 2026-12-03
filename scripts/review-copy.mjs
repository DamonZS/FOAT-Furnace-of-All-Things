import { readFileSync } from 'node:fs';

const quantity = /(?<![\p{Script=Latin}\d_.+−-])(?<!\d,)[+−-]?(?:\d{1,3}(?:,\d{3})+|\d+|(?=\.\d))(?:\.\d+)?[ \t\u00a0]*(?:%|％|°[CF](?![\p{Script=Latin}\d_])|℃|℉|毫秒|秒钟|秒|分钟|小时|天|周|个月|年|公里|千米|厘米|毫米|米|千克|公斤|克|元|[A-Za-zµ]+(?![\p{Script=Latin}\d_]))/gu;
const latinUnits = new Set('ns us µs ms s sec secs min mins h hr hrs day days week weeks month months year years mm cm m km mg g kg ml mL L l Hz kHz MHz GHz B KB MB GB TB KiB MiB GiB TiB px pt em rem dpi fps W kW V A mA Wh kWh USD EUR CNY'.split(' '));
const link = /\[([^\[\]`\\]*)\]\([ \t]*(?:<([^<>\s\\`]+)>|([^()<>\s\\`]+))[ \t]*\)/y;

function extract(text) {
  const counts = { quantities: new Map(), inlineCode: new Map(), linkDestinations: new Map() };
  const add = (kind, value) => counts[kind].set(value, (counts[kind].get(value) ?? 0) + 1);
  let fence;

  for (const line of text.split(/\r\n|\r|\n/u)) {
    const delimiter = /^ {0,3}(`{3,}|~{3,})(.*)$/u.exec(line);
    if (fence) {
      if (delimiter && delimiter[1][0] === fence[0] && delimiter[1].length >= fence.length && !delimiter[2].trim()) fence = undefined;
      continue;
    }
    if (delimiter && (delimiter[1][0] === '~' || !delimiter[2].includes('`'))) {
      fence = delimiter[1];
      continue;
    }
    if (/^(?: {4}|\t)/u.test(line)) continue;

    let prose = '';
    const runs = [...line.matchAll(/`+/gu)];
    let runIndex = 0;
    for (let index = 0; index < line.length;) {
      while (runs[runIndex]?.index < index) runIndex++;
      link.lastIndex = index;
      const match = line[index] === '[' && line[index - 1] !== '!' ? link.exec(line) : null;
      if (line[index] === '\\' && /[!-/:-@\[-`{-~]/u.test(line[index + 1] ?? '')) {
        prose += line[index + 1];
        index += 2;
      } else if (line[index] === '`') {
        const width = runs[runIndex].index + runs[runIndex][0].length - index;
        const start = index + width;
        let closingIndex = runIndex + 1;
        while (closingIndex < runs.length && runs[closingIndex][0].length !== width) closingIndex++;
        const closing = runs[closingIndex];
        if (closing) add('inlineCode', line.slice(start, closing.index));
        prose += '\n';
        index = closing ? closing.index + width : start;
      } else if (match) {
        add('linkDestinations', match[2] ?? match[3]);
        prose += `${match[1]}\n`;
        index = link.lastIndex;
      } else {
        prose += line[index++];
      }
    }
    for (const [value] of prose.matchAll(quantity)) {
      const unit = /[A-Za-zµ]+$/u.exec(value)?.[0];
      if (!unit || /°[CF]$/u.test(value) || latinUnits.has(unit)) add('quantities', value);
    }
  }
  return counts;
}

function readText(path) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path));
  } catch (error) {
    throw new Error(`${path}: ${error.code ?? 'invalid UTF-8'}`);
  }
}

function main(paths) {
  if (paths.length !== 2) throw new Error('Usage: node scripts/review-copy.mjs <original> <revised>');
  const [original, revised] = paths.map(path => extract(readText(path)));
  const findings = {};
  let hasFindings = false;
  for (const [kind, before] of Object.entries(original)) {
    const after = revised[kind];
    const added = [];
    const removed = [];
    for (const value of [...new Set([...before.keys(), ...after.keys()])].sort()) {
      const count = (after.get(value) ?? 0) - (before.get(value) ?? 0);
      if (count > 0) added.push({ value, count });
      if (count < 0) removed.push({ value, count: -count });
    }
    findings[kind] = { added, removed };
    if (added.length || removed.length) hasFindings = true;
  }
  return { status: hasFindings ? 'findings' : 'no-findings', findings };
}

try {
  console.log(JSON.stringify(main(process.argv.slice(2)), null, 2));
} catch (error) {
  console.log(JSON.stringify({ status: 'input-error', error: error.message }, null, 2));
  process.exitCode = 1;
}
