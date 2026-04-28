(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URL(``+new URL(`DSC_0423-BN5hU691.JPG`,import.meta.url).href,``+import.meta.url).href,t=new URL(``+new URL(`DSC_0404-Bb6PKG8h.JPG`,import.meta.url).href,``+import.meta.url).href,n=new URL(``+new URL(`IMG_2504-Bc8d_d4J.jpeg`,import.meta.url).href,``+import.meta.url).href,r=[{key:`inside`,label:`From Inside MLSA`,title:`From Inside MLSA`,cards:[`Broad experience: outreach, operations, events, sponsors, teams.`,`Seen both sides: when things work and when they do not.`,`This is perspective from execution, not observation.`],accent:`mint`,backdrop:e},{key:`what`,label:`What MLSA Is`,title:`What MLSA Is`,cards:[`Bridge: beginners to advanced, classroom to industry.`,`Build: learn, build, find peers who push you.`,`Events are outputs; identity = technical growth and consistent value.`],accent:`cyan`,backdrop:t},{key:`missing`,label:`What's Missing`,title:`What's Missing`,cards:[`Inconsistency: energy peaks at flagship events, then fades.`,`Underused channels: LnDs, podcasts, dev team lack sustained output.`,`Accountability: system, biannual performance reviews, KPIs.`],accent:`blue`,backdrop:n},{key:`vision`,label:`Vision: System over Season`,title:`Vision: System over Season`,cards:[`Recurring monthly checkpoints and visible roadmap.`,`Clear owners and measurable team outputs.`,`Frequent LnDs, reworked Logikal, continuous dev pipeline.`,`Active every month: consistent, purposeful technical momentum.`],accent:`mint`,backdrop:e},{key:`why`,label:`Why Me`,title:`Why Me`,cards:[`Proven: handled pressure and coordinated diverse teams.`,`Practical: execution-focused, outcomes over words.`,`Committed: beyond position, beyond one year.`],accent:`cyan`,backdrop:t},{key:`choice`,label:`The Choice`,title:`The Choice`,cards:[`Option A: stay event-heavy, inconsistent.`,`Option B: structure + heart -> disciplined, growth-driven MLSA.`,`If you believe in continuity with results, I ask for your trust.`],accent:`blue`,backdrop:n}],i=e=>e.split(` `).map((e,t)=>`<span style="--word-delay:${t}">${e}</span>`).join(` `),a=document.querySelector(`#app`);if(!a)throw Error(`App container not found.`);a.innerHTML=`
  <header class="topbar">
    <div class="brand">From Inside MLSA</div>
    <div class="hint">Use scroll or arrow keys</div>
  </header>
  <nav class="progress" aria-label="Slide progress">
    ${r.map((e,t)=>`<button class="dot${t===0?` active`:``}" data-target="${e.key}" aria-label="Go to ${e.label}"></button>`).join(``)}
  </nav>
  <main id="deck">
    ${r.map(e=>`
      <section id="${e.key}" class="slide">
        <div class="slide-shell accent-${e.accent}">
          <img src="${e.backdrop}" alt="" class="cinema-backdrop" aria-hidden="true" />
          <div class="backdrop-overlay"></div>
          <div class="ambient ambient-a"></div>
          <div class="ambient ambient-b"></div>
          <div class="copy">
            <p class="eyebrow">${e.label}</p>
            <h2>${i(e.title)}</h2>
            ${e.subtitle?`<p class="subtitle">${e.subtitle}</p>`:``}
            <div class="card-grid">
              ${e.cards.map((e,t)=>`
                <article class="info-card delay-${t+1}">
                  <span class="index">0${t+1}</span>
                  <p>${e}</p>
                </article>
              `).join(``)}
            </div>
          </div>
          <div class="visual-stack" aria-hidden="true">
            <div class="float-block float-1"></div>
            <div class="float-block float-2"></div>
            <div class="float-block float-3"></div>
            <div class="grid-glow"></div>
          </div>
        </div>
      </section>`).join(``)}
  </main>
`;var o=document.querySelector(`#deck`),s=Array.from(document.querySelectorAll(`.dot`)),c=Array.from(document.querySelectorAll(`.slide`)),l=e=>{s.forEach(t=>{t.classList.toggle(`active`,t.dataset.target===e)})};if(s.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.target;t&&document.getElementById(t)?.scrollIntoView({behavior:`smooth`,block:`start`})})}),o){let e=new IntersectionObserver(e=>{e.forEach(e=>{if(e.target instanceof HTMLElement&&(e.target.classList.toggle(`active`,e.isIntersecting),e.isIntersecting)){let{id:t}=e.target;t&&l(t)}})},{threshold:.65,root:o});c.forEach(t=>e.observe(t))}window.addEventListener(`keydown`,e=>{if(!o||![`ArrowDown`,`ArrowUp`,`PageDown`,`PageUp`,` `].includes(e.key))return;e.preventDefault();let t=c.findIndex(e=>{let t=e.getBoundingClientRect();return t.top>=0&&t.top<window.innerHeight*.5}),n=t===-1?0:t,r=n;r=e.key===`ArrowDown`||e.key===`PageDown`||e.key===` `?Math.min(n+1,c.length-1):Math.max(n-1,0),c[r]?.scrollIntoView({behavior:`smooth`,block:`start`})});