import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const example = {
  title: 'FOAT motion', width: 960, height: 540,
  scenes: [
    { id: 'intro', duration: 2, objects: [
      { id: 'title', text: 'FOAT', color: '#ffffff', fontSize: 64,
        from: { x: 60, y: 180, opacity: 0 }, to: { x: 160, y: 180, opacity: 1 } },
    ] },
    { id: 'outro', duration: 2, objects: [
      { id: 'closing', text: '万物熔炉', color: '#ffb454', fontSize: 56,
        from: { x: 160, y: 260, opacity: 0 }, to: { x: 160, y: 180, opacity: 1 } },
    ] },
  ],
};

export function validate(project) {
  const fail = message => { throw new Error(message); };
  if (!project || typeof project.title !== 'string') fail('title must be a string');
  for (const key of ['width', 'height']) {
    if (!Number.isFinite(project[key]) || project[key] <= 0) fail(`${key} must be positive`);
  }
  if (!Array.isArray(project.scenes) || !project.scenes.length) fail('scenes must be nonempty');
  const scenes = new Set();
  const objects = new Set();
  const checkId = (id, ids) => {
    if (typeof id !== 'string' || !/^[A-Za-z][\w-]*$/.test(id) || ids.has(id)) fail(`Invalid or duplicate id: ${id}`);
    ids.add(id);
  };
  for (const scene of project.scenes) {
    checkId(scene.id, scenes);
    if (!Number.isFinite(scene.duration) || scene.duration <= 0) fail(`Invalid duration: ${scene.id}`);
    if (!Array.isArray(scene.objects) || !scene.objects.length) fail(`Missing objects: ${scene.id}`);
    for (const object of scene.objects) {
      checkId(object.id, objects);
      if (typeof object.text !== 'string' || !/^#[\da-f]{6}$/i.test(object.color)) fail(`Invalid text/color: ${object.id}`);
      if (!Number.isFinite(object.fontSize) || object.fontSize <= 0) fail(`Invalid fontSize: ${object.id}`);
      for (const pose of [object.from, object.to]) {
        if (!pose || !['x', 'y', 'opacity'].every(key => Number.isFinite(pose[key]))) fail(`Invalid pose: ${object.id}`);
        if (pose.opacity < 0 || pose.opacity > 1) fail(`Invalid opacity: ${object.id}`);
      }
    }
  }
  if (!Number.isFinite(project.scenes.reduce((sum, scene) => sum + scene.duration, 0))) fail('Total duration must be finite');
  return project;
}

function player() {
  const project = JSON.parse(document.getElementById('source').textContent);
  const stage = document.getElementById('stage');
  const seek = document.getElementById('seek');
  const toggle = document.getElementById('play');
  const clock = document.getElementById('clock');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const labels = {};
  const objects = new Map();
  let duration = 0;
  let time = 0;
  let playing = false;
  let frame;
  let previous;
  for (const scene of project.scenes) {
    labels['scene:' + scene.id] = duration;
    duration += scene.duration;
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.dataset.sceneId = scene.id;
    stage.append(group);
    for (const object of scene.objects) {
      const element = document.createElementNS(stage.namespaceURI, 'text');
      element.dataset.omId = object.id;
      element.setAttribute('fill', object.color);
      element.setAttribute('font-size', object.fontSize);
      element.textContent = object.text;
      group.append(element);
      objects.set(object.id, element);
    }
  }
  stage.setAttribute('viewBox', `0 0 ${project.width} ${project.height}`);
  stage.style.aspectRatio = `${project.width} / ${project.height}`;
  seek.max = duration;
  document.title = project.title;
  function render() {
    for (const [index, scene] of project.scenes.entries()) {
      const start = labels['scene:' + scene.id];
      const active = time >= start && (time < start + scene.duration || index === project.scenes.length - 1);
      stage.children[index].style.display = active ? '' : 'none';
      const progress = reduced.matches ? 1 : Math.min(1, Math.max(0, (time - start) / scene.duration));
      for (const object of scene.objects) {
        const element = objects.get(object.id);
        const interpolate = key => object.from[key] + (object.to[key] - object.from[key]) * progress;
        element.setAttribute('transform', `translate(${interpolate('x')} ${interpolate('y')})`);
        element.setAttribute('opacity', interpolate('opacity'));
      }
    }
    seek.value = time;
    clock.textContent = `${time.toFixed(2)} / ${duration.toFixed(2)} s`;
    toggle.textContent = playing ? '暂停' : '播放';
  }
  function jump(value) {
    if (!Number.isFinite(value)) throw new Error('seek requires finite seconds');
    time = Math.max(0, Math.min(duration, value));
    previous = undefined;
    if (time === duration) playing = false;
    render();
  }
  function tick(now) {
    if (!playing) return;
    if (previous !== undefined) time = Math.min(duration, time + (now - previous) / 1000);
    previous = now;
    if (time === duration) playing = false;
    render();
    if (playing) frame = requestAnimationFrame(tick);
  }
  function play() {
    if (playing) return;
    if (time === duration) time = 0;
    playing = true;
    previous = undefined;
    render();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }
  function pause() { playing = false; cancelAnimationFrame(frame); render(); }
  toggle.addEventListener('click', () => playing ? pause() : play());
  seek.addEventListener('input', () => jump(Number(seek.value)));
  reduced.addEventListener('change', render);
  window.foatMotion = { seek: jump, play, pause, labels, duration,
    get time() { return time; }, get paused() { return !playing; },
    getObject: id => objects.get(id),
  };
  render();
}

export function exportHtml(project) {
  validate(project);
  const source = JSON.stringify(project).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>FOAT motion</title><style>
body{margin:0;background:#151820;color:#fff;font:16px system-ui;padding:24px}
main{max-width:960px;margin:auto}svg{display:block;width:100%;background:#202632}
nav{display:flex;align-items:center;gap:16px;margin-top:16px}input{flex:1;min-width:0}button{font:inherit}output{white-space:nowrap}
</style><main><svg id="stage" role="img" aria-label="动效画面"></svg>
<nav aria-label="播放控制"><button id="play">播放</button><input id="seek" aria-label="时间（秒）" type="range" min="0" step="0.001" value="0"><output id="clock"></output></nav></main>
<script id="source" type="application/json">${source}</script>
<script>(${player.toString()})();</script></html>\n`;
}

function main(args) {
  const [command, input, output, sceneId, objectId, patchJson] = args;
  if (command === 'example' && args.length === 2) {
    writeFileSync(input, JSON.stringify(example, null, 2) + '\n');
  } else if (command === 'export' && args.length === 3) {
    if (resolve(input) === resolve(output)) throw new Error('Source and output must differ');
    writeFileSync(output, exportHtml(readProject(input)));
  } else if (command === 'edit' && args.length === 6) {
    const project = readProject(input);
    const object = project.scenes.find(scene => scene.id === sceneId)?.objects.find(item => item.id === objectId);
    if (!object) throw new Error(`Object not found: ${sceneId}/${objectId}`);
    const patch = JSON.parse(patchJson);
    if (!patch || Array.isArray(patch) || typeof patch !== 'object' || Object.keys(patch).some(key => !['text', 'color', 'fontSize', 'from', 'to'].includes(key))) {
      throw new Error('Patch accepts text, color, fontSize, from, to only; poses replace the entire pose');
    }
    Object.assign(object, patch);
    validate(project);
    writeFileSync(output, JSON.stringify(project, null, 2) + '\n');
  } else {
    throw new Error('Usage: node scripts/motion-export.mjs example <source.json> | export <source.json> <film.html> | edit <source.json> <edited.json> <scene-id> <object-id> <patch-json>');
  }
}

function readProject(path) {
  return validate(JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
