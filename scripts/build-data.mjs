/**
 * 把 data/*.json 打包成 data/data.js（window.APP_DATA）。
 * 原因：index.html 双击（file:// 协议）下 fetch() 与 ES 模块会被浏览器拦截，
 * 用 data.js 内联数据即可离线双击运行。
 *
 * 用法：在项目根目录执行  node scripts/build-data.mjs
 * 每次改动 data/*.json 后需重新执行，以同步 data/data.js。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'data');

function readJSON(name) {
  return JSON.parse(fs.readFileSync(path.join(dataDir, name), 'utf-8'));
}

const fg = readJSON('functionalGroups.json');
const subs = readJSON('substances.json');
const rx = readJSON('reactions.json');
const lv = readJSON('levels.json');

const bundle = {
  functionalGroups: fg.functionalGroups,
  substances: subs.substances,
  reactions: rx.reactions,
  reactionTypes: rx.reactionTypes,
  levels: lv.levels,
};

const out = 'window.APP_DATA = ' + JSON.stringify(bundle, null, 2) + ';\n';
fs.writeFileSync(path.join(dataDir, 'data.js'), out, 'utf-8');
console.log('已生成 data/data.js');
