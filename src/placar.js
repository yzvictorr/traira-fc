// quem ganhou, para o ranking da resenha: null enquanto não acabou, [] se ninguém venceu. É jogo de time: quem venceu ganha junto
const JOGO_CONTA = "comprado";
function resultado(S) {
  if (S.phase !== "fim") return null; const nome = pid => (S.players.find(p => p.pid === pid) || {}).name;
  if (S.settings.modo === "comprado") return !S.win || S.win.side === "ninguem" ? [] : S.win.rank.map(r => ({ pid: r.pid, nome: nome(r.pid), venceu: !!r.won }));
  return S.players.filter(p => !p.wait).map(p => ({ pid: p.pid, nome: p.name, venceu: S.role[p.pid] ? !S.salvo : !!S.salvo }));
}
