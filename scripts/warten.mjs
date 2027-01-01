// GitHub startet Zeitpläne oft Stunden zu spät. Deshalb startet der Workflow stündlich, und dieses Skript wartet bis zur Versandzeit.
// 7 Uhr (morning) und 19 Uhr (evening), Berliner Zeit. Gibt mode und key (Datum + mode) an den Workflow weiter; leer heißt: nichts zu tun.
import { appendFileSync } from 'node:fs';
const SLOTS = [['morning', 7 * 60], ['evening', 19 * 60]];
const VORHER = 330, NACHHER = 180; // Minuten: so lange warten (ein Lauf darf höchstens 6 Stunden dauern), so lange noch nachholen

export function berlin(d = new Date()) {
  const f = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const p = Object.fromEntries(f.formatToParts(d).map(x => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}
export function slot(now) {
  for (const [mode, t] of SLOTS) {
    const diff = t - now.min;
    if (diff <= VORHER && diff > -NACHHER) return { mode, wait: Math.max(0, diff), key: now.iso + '-' + mode };
  }
  return null;
}
async function andererWartet() {
  const { GITHUB_TOKEN: t, GITHUB_REPOSITORY: r, GITHUB_RUN_ID: me } = process.env;
  if (!t) return false;
  const a = await fetch(`https://api.github.com/repos/${r}/actions/workflows/erinnerungen.yml/runs?status=in_progress&per_page=50`, { headers: { authorization: 'Bearer ' + t, accept: 'application/vnd.github+json' } });
  if (!a.ok) { console.log('Laufende Läufe nicht lesbar: HTTP ' + a.status); return false; }
  return ((await a.json()).workflow_runs || []).some(x => x.id < +me && x.head_branch === 'main');
}
async function main() {
  const out = (mode, key) => { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `mode=${mode}\nkey=${key}\n`); };
  const m = (process.env.MODE || 'auto').trim();
  if (m !== 'auto') { console.log('Sofort: ' + m); out(m, ''); return; }
  const s = slot(berlin());
  if (!s) { console.log('Keine Versandzeit in Sicht.'); out('', ''); return; }
  if (s.wait && await andererWartet()) { console.log('Ein früherer Lauf wartet schon.'); out('', ''); return; }
  console.log(`${s.key}: noch ${s.wait} Minuten`);
  for (let n = s; n && n.key === s.key && n.wait > 0; n = slot(berlin())) await new Promise(r => setTimeout(r, Math.min(n.wait, 10) * 60e3));
  out(s.mode, s.key);
}
if (process.argv[1] && import.meta.url.endsWith('/' + process.argv[1].split('/').pop())) main().catch(e => { console.error(e.message); process.exit(1); });
