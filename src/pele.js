window.PINTA_NOVO=function(D){
  if(!D.querySelector(".refletor")){var l="";for(var i=0;i<6;i++)l+='<circle cx="'+(18+i%3*30)+'" cy="'+(18+(i>2?28:0))+'" r="11" fill="#fffbd6" stroke="#0b1420" stroke-width="4"/>';var s='viewBox="0 0 96 74" aria-hidden="true"><rect x="2" y="2" width="92" height="60" rx="6" fill="#2b3f50" stroke="#0b1420" stroke-width="4"/>'+l+"</svg>";
    D.body.insertAdjacentHTML("afterbegin",'<svg class="refletor e" '+s+'<svg class="refletor d" '+s)}
  var jogo=typeof S!=="undefined"&&S&&S.phase!=="lobby";var q=D.querySelector(".sombra");
  if(jogo&&!q)D.body.insertAdjacentHTML("afterbegin",'<svg class="sombra" viewBox="0 0 340 130" aria-hidden="true"><path fill="#07140c" d="M4 20C30 34 44 48 58 58C92 30 150 14 212 24C262 32 306 52 334 68C330 76 322 80 310 82L326 90C290 108 240 118 196 112C150 110 96 98 58 74C46 86 30 102 4 114C16 84 16 48 4 20ZM150 22C164 2 192 0 210 6L204 26ZM170 110C178 126 196 130 214 126L206 108Z"/></svg>');if(!jogo&&q)q.remove();
};
// pele: o visual novo do jogo. Vale no modo em que ela foi desenhada (PELE_BASE); no outro modo de luz fica o visual antigo.
(function () {
  const H = document.documentElement, B = window.PELE_BASE;
  const liga = () => H.classList.toggle("nova", !B || H.classList.contains("light") === (B === "light"));
  liga(); new MutationObserver(() => { const a = H.classList.contains("nova"), b = !B || H.classList.contains("light") === (B === "light"); if (a !== b) liga(); }).observe(H, { attributes: true, attributeFilter: ["class"] });
  let oc = 0; const pinta = () => { oc = 0; if (H.classList.contains("nova") && window.PINTA_NOVO) try { PINTA_NOVO(document); } catch (e) { console.error("pele", e); } };
  new MutationObserver(() => { if (!oc) { oc = 1; (document.hidden ? setTimeout : requestAnimationFrame)(pinta, 16); } }).observe(document.body, { childList: true, subtree: true }); pinta();
})();
