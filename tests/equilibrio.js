/* Mede o equilíbrio do Jogo Comprado: bots que deduzem, votam, usam as funções e mentem.
   node tests/equilibrio.js [partidas] [de] [até]. Mostra a % de vitória dos vendidos por número de pessoas.
   "atento" cruza tudo o que é público; "casual" presta menos atenção. */
const E = require("./carrega.js"), N = +process.argv[2] || 300, DE = +process.argv[3] || 4, ATE = +process.argv[4] || 10;
const rn = Math.random, pick = L => L[Math.floor(rn() * L.length)], comb = (L, k) => k === 0 ? [[]] : L.length < k ? [] : comb(L.slice(1), k - 1).map(c => [L[0], ...c]).concat(comb(L.slice(1), k));
function jogo(n, o) {
  const S = E.newGame("TEST", "p0", "Ana"); for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, 0);
  for (const k in o.set || {}) E.applyAction(S, { t: "set", k, v: o.set[k] }, "p0", 0);
  E.applyAction(S, { t: "start" }, "p0", 0);
  const PL = {}; S.players.forEach(p => PL[p.pid] = p); const tec = S.players.find(p => p.role === "tecnico"), L = S.players.filter(p => p !== tec).map(p => p.pid), bad = L.filter(id => PL[id].role === "vendido"), nb = bad.length, sujo = id => PL[id].role === "vendido", set = id => E.POS[PL[id].pos].s;
  const HS = comb(L, nb).map(h => new Set(h)), W = HS.map(() => 1), q = .7, mult = f => HS.forEach((h, i) => W[i] *= Math.max(1e-6, f(h)));
  const prob = f => { let a = 0, b = 0; HS.forEach((h, i) => { const w = Math.pow(W[i], o.at); b += w; if (f(h)) a += w; }); return b ? a / b : 0; };
  const limpo = (team, eu) => { let a = 0, b = 0; const lim = S.g.m === 3 && L.length >= 7 ? 2 : 1; HS.forEach((h, i) => { if (eu && h.has(eu)) return; const w = Math.pow(W[i], o.at); b += w; if (team.filter(x => h.has(x)).length < lim) a += w; }); return b ? a / b : 0; };
  const alega = (quem, teste) => mult(h => h.has(quem) ? .5 : teste(h) ? 1 : .02); let t = 1000, g = 0, vistos = 0, man = 0;
  const temJ = E.AJUSTE[Math.min(10, L.length)].juiz, jaJ = m => S.g.juiz && S.g.juiz.m && S.g.juiz.m - 1 < m; // aproximação a favor do time
  const times = () => { const T = comb(L, E.SIZES[Math.min(10, L.length)][S.g.m]).filter(c => new Set(c.map(x => PL[x].pos)).size === c.length); return T.length > 60 ? T.sort(() => rn() - .5).slice(0, 60) : T; };
  while (S.phase === "game" && g++ < 900) {
    const G = S.g; t += 1000; const w = G.res.filter(r => !r.lost).length, d = G.res.length - w;
    if (G.res.length > vistos) { const R = G.res[vistos++], raw = R.ent + (R.saved ? 1 : 0);
      mult(h => { const c = R.team.filter(x => h.has(x)); let s = 0; const jz = temJ && !jaJ(R.m) && [...h].some(x => !R.team.includes(x)) ? .25 : 0; if (jz && raw) comb(c, raw - 1).forEach(D => s += jz * Math.pow(q, raw - 1) * Math.pow(1 - q, c.length - raw + 1)); comb(c, raw).forEach(D => { let p = (1 - jz) * Math.pow(q, raw) * Math.pow(1 - q, c.length - raw); if (R.sets.length && !R.saved && !R.sp && !D.every(x => R.sets.includes(set(x)))) p = 0; s += p; }); return s; }); }
    if ((G.heads || []).length > man) { const h = G.heads[man++], ja = G.heads.slice(0, -1).filter(x => x.lie).length, l = .35; mult(H => (h.ids.some(id => H.has(id)) ? 1 : 0) === h.say ? 1 - l : l); }
    if (G.step === "role") L.concat(tec.pid).forEach(p => E.applyAction(S, { t: "ready" }, p, t));
    else if (G.step === "news") L.concat(tec.pid).forEach(p => { const c = L.filter(x => x !== p).sort(() => rn() - .5).slice(0, 2); E.applyAction(S, { t: "news", ids: c, lie: sujo(p) && rn() < .6 }, p, t); });
    else if (G.step === "meeting") {
      const R = G.res[G.res.length - 1];
      L.forEach(p => { if (PL[p].used) return; const s = set(p), out = L.filter(x => x !== p), sus = out.slice().sort((a, b) => prob(h => h.has(b)) - prob(h => h.has(a)) || rn() - .5);
        if (s === "d" && (R.lost || rn() < .3)) { const a = sus.find(x => R.team.includes(x)); if (a && E.applyAction(S, { t: "power", k: "mar", pid: a }, p, t)) { const v = sujo(p) ? (sujo(a) ? 0 : R.lost ? 1 : 0) : R.cards[a] === "entregar" ? 1 : 0; mult(h => h.has(p) ? .5 : v ? (h.has(a) ? 1 : .02) : (h.has(a) ? 1 - q : 1)); } }
        if (s === "m" && rn() < .6) { const ids = sus.slice(0, 2); if (E.applyAction(S, { t: "power", k: "lei", ids }, p, t)) { const v = sujo(p) ? !ids.some(sujo) : ids.some(sujo); alega(p, h => ids.some(x => h.has(x)) === v); } } });
      if (L.some(x => PL[x].role === "olheiro")) HS.forEach((h, i) => { if ([...h].every(sujo)) W[i] *= 1.4; }); // o olheiro dá indiretas
      L.concat(tec.pid).forEach(p => E.applyAction(S, { t: "ready" }, p, t));
    }
    else if (G.step === "pick") { const T = times().map(c => [c, limpo(c) + rn() * .08]).sort((a, b) => b[1] - a[1]); if (!E.applyAction(S, { t: "pick", ids: T[0][0] }, tec.pid, t)) throw "pick"; }
    else if (G.step === "vote") { const tm = G.team.slice(), nd = tm.filter(sujo).length, rj = G.rejects, T = times(); L.forEach(p => { let v; if (sujo(p)) v = nd ? 1 : rj === 4 ? 0 : rn() < .5 ? 1 : 0; else if (rj >= 3) v = 1; else if (PL[p].role === "olheiro" && rn() < .6) v = nd ? 0 : 1; else v = limpo(tm, p) >= .75 * Math.max(...T.map(c => limpo(c, p))) ? 1 : 0; E.applyAction(S, { t: "vote", v }, p, t); }); }
    else if (G.step === "play") { if (temJ && !G.juiz && !G.team.some(sujo) && (w === 2 || rn() < .6)) E.applyAction(S, { t: "power", k: "juiz" }, bad[0], t); const lim = G.m === 3 && L.length >= 7 ? 2 : 1, D = G.team.filter(sujo), crit = w === 2 || d === 2;
      G.team.forEach(p => { if (sujo(p) || PL[p].used) return; if (set(p) === "g" && (d || rn() < .4)) E.applyAction(S, { t: "power", k: "par" }, p, t); if (set(p) === "a" && (d || rn() < .4)) E.applyAction(S, { t: "power", k: "pen" }, p, t); });
      if (G.tempo) { // dois tempos: no 1º decide se vai entregar; no 2º insiste se falhou. Time cobre quem parece mais suspeito
        const chave = G.m + "," + G.res.length; if (S._q !== chave || G.tempo === 1) { S._q = chave; S._v = {}; D.forEach(p => S._v[p] = D.length >= lim && rn() < (crit ? 1 : D.length > lim ? o.ent * .7 : o.ent)); }
        const su = o.su == null ? .5 : o.su;
        G.team.slice().forEach(p => { let a = { v: "ganhar" }; const alvo = G.team.filter(x => x !== p).sort((a, b) => prob(h => h.has(b)) - prob(h => h.has(a)) || rn() - .5)[0];
          if (sujo(p)) { if (S._v[p] && !(G.ja || {})[p]) a = { v: rn() < su ? "surdina" : "entregar" }; else if (rn() < .6) a = { v: "cobrir", pid: alvo }; if (a.v === "surdina" && !E.AJUSTE[Math.min(10, L.length)].dica) a.v = "entregar"; }
          else if (alvo && rn() < (o.cob == null ? .8 : o.cob)) a = { v: "cobrir", pid: alvo };
          E.applyAction(S, Object.assign({ t: "card" }, a), p, t); });
      } else G.team.slice().forEach(p => E.applyAction(S, { t: "card", v: sujo(p) && D.length >= lim && rn() < (crit ? 1 : D.length > lim ? o.ent * .7 : o.ent) ? "entregar" : "ganhar" }, p, t)); }
    else if (G.step === "match") t = G.dl;
    else if (G.step === "delacao") { const c = L.filter(x => !sujo(x)).sort(() => rn() - .5); E.applyAction(S, { t: "delata", pid: c[0] }, bad[0], t); }
    else if (G.step === "cpi") { let b = -1, m = 0; HS.forEach((h, i) => { const v = Math.pow(W[i], o.at) * (1 + rn() * .1); if (v > b) { b = v; m = i; } }); E.applyAction(S, { t: "cpi", ids: [...HS[m]] }, tec.pid, t); }
    E.gameTick(S, t);
  }
  return { v: S.win.side === "vendidos", cpi: !!S.g.cpi, vira: !!(S.g.cpi && S.win.side === "time"), der: S.g.res.filter(r => r.lost).length / 1, del: !!S.g.del && S.win.side === "vendidos" };
}
function mede(n, o, N) { let v = 0, vira = 0, del = 0, der = 0; for (let i = 0; i < N; i++) { const r = jogo(n, o); v += r.v; vira += r.vira; del += r.del; der += r.der; } return [v, vira, del, der].map(x => Math.round(100 * x / N)); }
const R3 = (n, at, N) => [.5, .75, 1].map(ent => mede(n, { at, ent }, N)).reduce((a, b) => b[0] > a[0] ? b : a);
module.exports = { mede, jogo, E, R3 };
if (require.main === module) for (let n = DE; n <= ATE; n++) console.log(n + " pessoas", ["atento", "casual"].map(k => { const R = [.5, .75, 1].map(ent => mede(n, { at: k === "atento" ? 1 : .4, ent }, N)), m = R.reduce((a, b) => b[0] > a[0] ? b : a); return `${k}: vendidos ${m[0]}% (CPI virou ${m[1]}%, delação ${m[2]}%, derrotas ${m[3] / 100})`; }).join(" | "));
