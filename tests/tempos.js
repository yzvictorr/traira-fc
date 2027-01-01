/* dois tempos: jogadas, cobertura, surdina e o que cada pessoa enxerga. node tests/tempos.js */
const E = require("./carrega.js"), ok = (c, m) => { if (!c) throw new Error(m); };
function nova(n, lan) {
  const S = E.newGame("TEST", "p0", "Ana"); for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, 0);
  E.applyAction(S, { t: "set", k: "lan", v: lan }, "p0", 0); E.applyAction(S, { t: "start" }, "p0", 0); let t = 10;
  S.players.forEach(p => E.applyAction(S, { t: "ready" }, p.pid, t)); const tec = S.players.find(p => p.role === "tecnico"), L = S.players.filter(p => p !== tec), B = L.filter(p => p.role === "vendido"), ids = [B[0].pid]; for (const p of L.filter(p => p.role !== "vendido")) if (ids.length < E.SIZES[Math.min(10, L.length)][0] && !ids.some(i => L.find(x => x.pid === i).pos === p.pos)) ids.push(p.pid);
  ok(E.applyAction(S, { t: "pick", ids }, tec.pid, t), "escala"); L.forEach(p => E.applyAction(S, { t: "vote", v: 1 }, p.pid, t)); ok(S.g.step === "play", "joga");
  return { S, v: B[0].pid, o: ids.slice(1), t };
}
let cara = 0, cob = 0, sur = 0; const N = 600;
for (let i = 0; i < N; i++) for (const [modo, cobre] of [["entregar", 0], ["entregar", 1], ["surdina", 1]]) {
  const { S, v, o, t } = nova(10, 1); E.applyAction(S, { t: "card", v: modo }, v, t); ok(!E.applyAction(S, { t: "card", v: "cobrir", pid: o[0] }, o[0], t), "não cobre a si mesmo");
  o.forEach((p, k) => E.applyAction(S, k === 0 && cobre ? { t: "card", v: "cobrir", pid: v } : { t: "card", v: "entregar" }, p, t)); // ficha limpa pedindo para entregar joga sério
  ok(S.g.step === "play" && S.g.tempo === 2, "2º tempo"); const n = S.g.inter; ok(n <= 1, "ficha limpa não entrega"); if (modo === "surdina") sur += n; else if (cobre) cob += n; else cara += n;
  const V = E.view(S, o[0]); ok(!V.g.ja && !V.g.jog && !V.g.euja, "vazou a jogada");
  E.applyAction(S, { t: "card", v: "entregar" }, v, t); o.forEach(p => E.applyAction(S, { t: "card", v: "ganhar" }, p, t)); const R = S.g.res[0];
  ok(R.raw === 1 && R.lost, "só uma entrega por jogo"); ok(R.cards[v] === "entregar", "registro"); if (modo === "surdina" && n) ok(!R.sets.length && R.sp === 1, "surdina não deixa setor"); else ok(R.sets.length === 1, "na cara deixa setor");
  ok(!E.view(S, o[0]).g.res[0].jog, "vazou no resultado");
}
ok(cara === N && Math.abs(cob / N - .5) < .1 && Math.abs(sur / N - .5) < .1, `chances ${cara / N} ${cob / N} ${sur / N}`);
{ const { S, v, o, t } = nova(10, 0); E.applyAction(S, { t: "card", v: "entregar" }, v, t); o.forEach(p => E.applyAction(S, { t: "card", v: "ganhar" }, p, t)); ok(S.g.step === "match" && S.g.res[0].lost && !S.g.res[0].jog, "desligado, joga como antes"); }
console.log("ok: dois tempos", { cara: cara / N, comCobertura: cob / N, surdina: sur / N });
