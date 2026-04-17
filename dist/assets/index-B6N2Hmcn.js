(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function r(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=r(a);fetch(a.href,l)}})();const b=document.querySelector("#app"),c={guildName:"胜利女神",guildUid:"228",activityName:"日常补给抽取",mode:"工会活动抽奖"};b.innerHTML=`
  <div class="bg-overlay"></div>
  <div class="bg-grid"></div>
  <div class="scanline"></div>

  <main class="container">
    <header class="hero panel panel-hud">
      <div class="hero-topline">
        <div>
          <h1>胜利女神工会抽奖终端</h1>
          <p class="hero-en">Guild Lucky Draw Terminal</p>
        </div>
        <div class="status-tags">
          <span class="tag">GUILD EVENT</span>
          <span class="tag">SUPPLY DRAW</span>
          <span class="tag">TERMINAL READY</span>
        </div>
      </div>
      <div class="hero-meta">
        <span>工会名称：${c.guildName}</span>
        <span>工会 UID：${c.guildUid}</span>
        <span class="status-online">系统状态：SYSTEM ONLINE</span>
      </div>
      <p class="hero-tip">指挥系统已连接，等待执行本轮成员抽取</p>
    </header>

    <section class="panel info-panel panel-hud">
      <div class="panel-header">
        <h2>工会信息面板</h2>
        <span class="hint">Guild Data</span>
      </div>
      <div class="info-grid">
        <div class="info-row"><span>公会名称</span><strong>${c.guildName}</strong></div>
        <div class="info-row"><span>UID</span><strong>${c.guildUid}</strong></div>
        <div class="info-row"><span>模式</span><strong>${c.mode}</strong></div>
        <div class="info-row"><span>状态</span><strong class="status-online">ONLINE</strong></div>
        <div class="info-row info-activity"><span>当前活动</span><strong>${c.activityName}</strong></div>
      </div>
    </section>

    <section class="panel input-panel panel-hud">
      <div class="panel-header">
        <h2>候选成员池</h2>
        <span class="hint">每行录入一名成员，可填写昵称 / UID / 自定义编号</span>
      </div>
      <textarea
        id="nameListInput"
        placeholder="示例：&#10;Commander_A01&#10;228-119&#10;昵称-白夜&#10;..."
        aria-label="名单输入框"
      ></textarea>
      <div class="row">
        <button id="saveListBtn" class="btn btn-primary">保存成员池并去重</button>
        <button id="clearListBtn" class="btn btn-secondary">清空成员池</button>
      </div>
    </section>

    <section class="panel control-panel panel-hud">
      <div class="panel-header">
        <h2>抽取参数设置</h2>
        <span class="hint">Supply Draw Parameters</span>
      </div>

      <div class="stats" id="statsBox">
        <div class="stat-item">
          <span class="label">成员总数</span>
          <strong id="totalCount">0</strong>
        </div>
        <div class="stat-item">
          <span class="label">当前可抽数</span>
          <strong id="availableCount">0</strong>
        </div>
        <div class="stat-item">
          <span class="label">已中签数</span>
          <strong id="winnerCount">0</strong>
        </div>
      </div>

      <div class="row wrap">
        <label for="drawCount">本轮抽取人数</label>
        <input
          id="drawCount"
          type="number"
          min="1"
          step="1"
          value="1"
          aria-label="抽取人数"
        />
        <div class="quick-counts" role="group" aria-label="快速选择抽取人数">
          <button class="btn btn-ghost quick-count-btn" data-count="1">1人</button>
          <button class="btn btn-ghost quick-count-btn" data-count="3">3人</button>
          <button class="btn btn-ghost quick-count-btn" data-count="5">5人</button>
        </div>
      </div>

      <div class="row wrap">
        <label class="switch-item">
          <input type="radio" name="repeatMode" value="noRepeat" checked />
          <span>不可重复中签（默认）</span>
        </label>
        <label class="switch-item">
          <input type="radio" name="repeatMode" value="allowRepeat" />
          <span>允许重复中签</span>
        </label>
      </div>

      <div class="row">
        <button id="drawBtn" class="btn btn-primary btn-draw">开始补给抽取</button>
        <button id="resetResultBtn" class="btn btn-secondary">重置抽取记录</button>
        <button id="exportBtn" class="btn btn-secondary">导出中签名单</button>
      </div>
    </section>

    <section class="panel result-panel panel-hud">
      <div class="panel-header">
        <h2>本轮中签成员</h2>
        <span class="hint">Draw Result</span>
      </div>
      <p id="resultTip" class="result-tip">执行抽取后，此处将显示本轮中签成员列表。</p>
      <ul id="resultList" class="result-list" aria-live="polite"></ul>
    </section>
  </main>
`;const g="lucky_draw_state_v1",i={allEntries:[],winners:[]},n={input:document.getElementById("nameListInput"),saveListBtn:document.getElementById("saveListBtn"),clearListBtn:document.getElementById("clearListBtn"),drawCount:document.getElementById("drawCount"),drawBtn:document.getElementById("drawBtn"),resetResultBtn:document.getElementById("resetResultBtn"),exportBtn:document.getElementById("exportBtn"),resultTip:document.getElementById("resultTip"),resultList:document.getElementById("resultList"),totalCount:document.getElementById("totalCount"),availableCount:document.getElementById("availableCount"),winnerCount:document.getElementById("winnerCount"),quickCountBtns:Array.from(document.querySelectorAll(".quick-count-btn")),repeatModeRadios:Array.from(document.querySelectorAll("input[name='repeatMode']"))};let w=!1;function m(){const t=n.repeatModeRadios.find(e=>e.checked);return t?t.value:"noRepeat"}function y(t){const e=t.split(/\r?\n/).map(r=>r.trim()).filter(r=>r.length>0);return Array.from(new Set(e))}function h(){if(m()==="allowRepeat")return[...i.allEntries];const t=new Set(i.winners);return i.allEntries.filter(e=>!t.has(e))}function f(){const t=Number.parseInt(n.drawCount.value,10);return!Number.isFinite(t)||t<=0?1:t}function E(t,e,r){if(t.length===0||e<=0)return[];if(r){const a=[];for(let l=0;l<e;l+=1){const u=Math.floor(Math.random()*t.length);a.push(t[u])}return a}const s=[...t];for(let a=s.length-1;a>0;a-=1){const l=Math.floor(Math.random()*(a+1));[s[a],s[l]]=[s[l],s[a]]}return s.slice(0,Math.min(e,s.length))}function p(){const t=h().length;n.totalCount.textContent=String(i.allEntries.length),n.availableCount.textContent=String(t),n.winnerCount.textContent=String(i.winners.length)}function v(t){if(n.resultList.innerHTML="",!t.length){n.resultTip.textContent="执行抽取后，此处将显示本轮中签成员列表。";return}n.resultTip.textContent=`结果确认：本轮已锁定 ${t.length} 位中签成员`,t.forEach((e,r)=>{const s=document.createElement("li");s.className="winner-item",s.innerHTML=`
      <div class="idx">No.${String(r+1).padStart(2,"0")}</div>
      <div class="name">${L(e)}</div>
      <span class="winner-badge">SELECTED</span>
    `,n.resultList.appendChild(s)})}function L(t){return t.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function o(t,e=!1){const r=document.querySelector(".notice");r&&r.remove();const s=document.createElement("div");s.className=`notice${e?" error":""}`,s.textContent=t,document.querySelector(".result-panel").appendChild(s),window.setTimeout(()=>{s.remove()},2600)}function d(){const t={allEntries:i.allEntries,winners:i.winners,drawCount:f(),repeatMode:m(),rawInput:n.input.value};localStorage.setItem(g,JSON.stringify(t))}function B(){try{const t=localStorage.getItem(g);if(!t)return;const e=JSON.parse(t);if(i.allEntries=Array.isArray(e.allEntries)?e.allEntries:[],i.winners=Array.isArray(e.winners)?e.winners:[],n.input.value=typeof e.rawInput=="string"?e.rawInput:i.allEntries.join(`
`),n.drawCount.value=Number.isFinite(e.drawCount)?String(e.drawCount):"1",e.repeatMode==="allowRepeat"){const r=n.repeatModeRadios.find(s=>s.value==="allowRepeat");r&&(r.checked=!0)}}catch{localStorage.removeItem(g)}}function C(){const t=y(n.input.value);if(!t.length){i.allEntries=[],i.winners=[],p(),v([]),d(),o("成员池为空，已清空历史数据。");return}if(i.allEntries=t,m()==="noRepeat"){const e=new Set(i.allEntries);i.winners=i.winners.filter(r=>e.has(r))}p(),d(),o(`成员池已保存并去重，共 ${t.length} 人。`)}function I(){n.input.value="",i.allEntries=[],i.winners=[],p(),v([]),d(),o("成员池已清空。")}function R(t){return new Promise(e=>window.setTimeout(e,t))}async function S(){if(w)return;const t=f(),e=m()==="allowRepeat",r=h();if(!i.allEntries.length){o("请先录入并保存成员池。",!0);return}if(!r.length){o("当前可抽成员为空，请重置记录或切换允许重复中签。",!0);return}!e&&t>r.length&&o(`当前最多还能抽 ${r.length} 人，已按最大值抽取。`),w=!0,n.drawBtn.disabled=!0,n.drawBtn.classList.add("is-drawing"),n.drawBtn.textContent="抽取执行中...",n.resultTip.textContent="终端演算中，请稍候...",await R(1200);const s=E(r,t,e);if(!s.length){o("本轮未抽取到有效结果。",!0),w=!1,n.drawBtn.disabled=!1,n.drawBtn.classList.remove("is-drawing"),n.drawBtn.textContent="开始补给抽取";return}i.winners=[...i.winners,...s],v(s),p(),d(),o("终端提示：锁定完成，结果已确认。"),w=!1,n.drawBtn.disabled=!1,n.drawBtn.classList.remove("is-drawing"),n.drawBtn.textContent="开始补给抽取"}function N(){i.winners=[],p(),v([]),d(),o("抽取记录已重置。")}function x(){if(!i.winners.length){o("暂无可导出的中签名单。",!0);return}const t=m()==="allowRepeat"?"允许重复中签":"不可重复中签",r=["胜利女神工会抽奖终端 / 中签名单导出",`公会名称：${c.guildName}`,`公会 UID：${c.guildUid}`,`当前活动：${c.activityName}`,`导出时间：${new Date().toLocaleString()}`,`抽奖模式：${t}`,`中签总条目：${i.winners.length}`,"","中签名单：",...i.winners.map((l,u)=>`${u+1}. ${l}`)].join(`
`),s=new Blob([r],{type:"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(s),a.download=`lucky-draw-winners-${Date.now()}.txt`,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(a.href)}function A(){n.saveListBtn.addEventListener("click",C),n.clearListBtn.addEventListener("click",I),n.drawBtn.addEventListener("click",S),n.resetResultBtn.addEventListener("click",N),n.exportBtn.addEventListener("click",x),n.drawCount.addEventListener("change",()=>{const t=f();n.drawCount.value=String(t),d()}),n.quickCountBtns.forEach(t=>{t.addEventListener("click",()=>{const e=Number.parseInt(t.dataset.count,10);Number.isFinite(e)&&e>0&&(n.drawCount.value=String(e),d())})}),n.repeatModeRadios.forEach(t=>{t.addEventListener("change",()=>{p(),d()})})}function M(){B(),p(),v([]),A()}M();
