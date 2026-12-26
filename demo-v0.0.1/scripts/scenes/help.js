/** 说明浮层内容 */
export function helpHTML() {
  return `
    <div class="overlay">
      <section class="dialog" role="dialog" aria-modal="true" aria-label="玩法说明">
        <h2>怎么玩</h2>
        <p class="dialog-sub">每关给一组起始分子和一个目标产物，你要自己找出合成路线。</p>
        <ol class="help-list">
          <li>在结构式上点选<strong>两个官能团</strong>——可以来自两个分子，也可以在同一分子上。</li>
          <li>选满两个后，下方弹出<strong>反应面板</strong>，里面列着九类反应。</li>
          <li>判断这对官能团能发生哪一类反应并点选；成立就生成产物，记入右侧路线。</li>
        </ol>
        <div class="help-block">
          <b>选错不惩罚：</b>这两个官能团不发生反应、或选错反应类型，都只给一行提示，不扣步、不断链，可以无限重试。<br />
          <b>撤销：</b>题板左侧「撤销上一步」可回退产物与路线记录。<br />
          <b>条件不作判定：</b>你不用记温度、试剂，只需判断反应类型；每步成功后会在路线里补一行教材真实条件，供你回顾。
        </div>
        <div class="dialog-actions">
          <button class="btn btn--primary" type="button" data-action="close-help">知道了</button>
        </div>
      </section>
    </div>`;
}
