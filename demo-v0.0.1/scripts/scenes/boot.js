import { loadCore } from '../dataLoader.js';

function escapeHTML(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 启动场景：加载数据；失败时给出可执行的排查提示 */
export async function runBoot(root, { onReady }) {
  root.innerHTML = `<section class="boot"><p class="boot-text">正在加载物质库、反应规则与关卡…</p></section>`;

  try {
    const data = await loadCore();
    onReady(data);
  } catch (error) {
    root.innerHTML = `
      <section class="boot boot-error">
        <h1>数据加载失败</h1>
        <p class="boot-reason">${escapeHTML(error.message)}</p>
        <p class="boot-tip">本页通过 fetch 读取 data/*.json，需要用本地 HTTP 服务打开；直接双击 index.html 会被浏览器拦截。</p>
        <pre><code>cd demo-v0.0.1
python -m http.server 8000</code></pre>
        <p class="boot-tip">然后访问 http://localhost:8000 ，或使用 TRAE 预览 / 一键部署。</p>
        <button class="btn" type="button" onclick="location.reload()">重新加载</button>
      </section>`;
  }
}
