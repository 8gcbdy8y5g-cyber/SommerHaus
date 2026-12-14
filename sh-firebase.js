// SommerHaus Web-App: Anmeldung und gemeinsamer Speicher über Firebase.
// Die App selbst (index.html) ist dieselbe wie in Claude. Diese Datei stellt ihr
// denselben Speicher-Zugriff bereit (collection, doc, onSnapshot, add, update, set, delete),
// nur eben mit Firebase Firestore statt dem Claude-Speicher.
import { firebaseConfig } from './firebase-config.js';

const V = '10.12.2';
const BASE = 'https://www.gstatic.com/firebasejs/' + V + '/';

const css = `
.shl{position:fixed;inset:0;z-index:100;background:var(--bg);display:grid;place-items:center;padding:24px 16px;overflow:auto}
.shl[hidden]{display:none!important}
.shl{transition:opacity .35s ease}
.shl.out{opacity:0;pointer-events:none}
.shl-wait{display:flex;align-items:center;justify-content:center;gap:10px;color:var(--fg2);font-size:15px}
.shl-wait[hidden]{display:none}
.shl-spin{width:18px;height:18px;border-radius:50%;border:2.5px solid var(--fill);border-top-color:var(--accent);animation:shlspin .8s linear infinite}
@keyframes shlspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.shl{transition:none}.shl-spin{animation-duration:2.4s}}
.shl-box{width:100%;max-width:360px;display:grid;gap:16px;text-align:center}
.shl-box .logo{width:88px;height:88px;margin:0 auto;border-radius:22px;box-shadow:0 2px 6px rgba(90,62,54,.18)}
.shl-box h1{justify-content:center;font-size:32px}
.shl-box p{color:var(--fg2);font-size:15px;margin:0}
.shl-form{display:grid;gap:10px;text-align:left}
.shl-form input{font:inherit;font-size:16px;border:0;border-radius:12px;background:var(--card);color:var(--fg);padding:14px 16px;min-height:50px;width:100%}
.shl-form input:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.shl-form button{min-height:50px;border-radius:999px;font-size:16px}
.shl-err{color:var(--red)!important;font-weight:500}
.shl-link{border:0;background:none;color:var(--accent);font:inherit;font-size:14px;font-weight:600;cursor:pointer;min-height:40px}
.sh-extra{display:grid;gap:8px}
.shl-keep{display:flex;align-items:center;gap:10px;font-size:15px;color:var(--fg);padding:4px 4px 2px;cursor:pointer}
.shl-keep input{width:22px;height:22px;min-height:0;margin:0;accent-color:var(--accent);flex:none}
`;

const LOGO = '<svg class="logo" viewBox="0 0 256 256" aria-hidden="true"><rect width="256" height="256" rx="57" fill="#F7F1E8"/><g transform="translate(-7.68 -7.68) scale(1.06)"><path d="M66.00 198.00 L66.00 128.00 L77.71 116.29 L77.71 198.00 Z" fill="#5A3E36" stroke="#5A3E36" stroke-width="4" stroke-linejoin="round"/><path d="M84.71 198.00 L84.71 109.29 L96.43 97.57 L96.43 198.00 Z" fill="#5A3E36" stroke="#5A3E36" stroke-width="4" stroke-linejoin="round"/><path d="M103.43 198.00 L103.43 90.57 L115.14 78.86 L115.14 198.00 Z" fill="#5A3E36" stroke="#5A3E36" stroke-width="4" stroke-linejoin="round"/><path d="M122.14 198.00 L122.14 71.86 L128.00 66.00 L133.86 71.86 L133.86 198.00 Z" fill="#C4502A" stroke="#C4502A" stroke-width="4" stroke-linejoin="round"/><path d="M140.86 198.00 L140.86 78.86 L152.57 90.57 L152.57 198.00 Z" fill="#5A3E36" stroke="#5A3E36" stroke-width="4" stroke-linejoin="round"/><path d="M159.57 198.00 L159.57 97.57 L171.29 109.29 L171.29 198.00 Z" fill="#5A3E36" stroke="#5A3E36" stroke-width="4" stroke-linejoin="round"/><path d="M178.29 198.00 L178.29 116.29 L190.00 128.00 L190.00 198.00 Z" fill="#5A3E36" stroke="#5A3E36" stroke-width="4" stroke-linejoin="round"/></g></svg>';

function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }

const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
const screen = el(`<div class="shl" id="shLogin">
  <div class="shl-box">
    ${LOGO}
    <h1><span>Sommer<b>Haus</b></span></h1>
    <div class="shl-wait" id="shWait" role="status"><span class="shl-spin" aria-hidden="true"></span><span id="shWaitT">Wird geöffnet …</span></div>
    <p id="shMsg" hidden>Bitte melde dich an.</p>
    <form class="shl-form" id="shForm" autocomplete="on" hidden>
      <input id="shEmail" type="email" autocomplete="username" placeholder="E-Mail" required>
      <input id="shPass" type="password" autocomplete="current-password" placeholder="Passwort" required>
      <label class="shl-keep"><input type="checkbox" id="shKeep" checked> Angemeldet bleiben</label>
      <button type="submit" class="btn primary" id="shGo">Anmelden</button>
    </form>
    <button type="button" class="shl-link" id="shReset" hidden>Passwort vergessen?</button>
  </div>
</div>`);
document.body.appendChild(screen);
const msg = (t, err) => { const m = document.getElementById('shMsg'); m.hidden = false; m.textContent = t; m.className = err ? 'shl-err' : ''; };
// Start: erst „wird geöffnet“, dann entweder das Anmeldefenster oder ein weicher Übergang in die App.
function showForm() {
  document.getElementById('shWait').hidden = true;
  document.getElementById('shForm').hidden = false;
  document.getElementById('shReset').hidden = false;
  screen.hidden = false; screen.classList.remove('out');
}
function leave() {
  if (screen.hidden) return;
  document.getElementById('shWaitT').textContent = 'Angemeldet. Einen Moment …';
  document.getElementById('shWait').hidden = false;
  document.getElementById('shForm').hidden = true; document.getElementById('shReset').hidden = true; document.getElementById('shMsg').hidden = true;
  requestAnimationFrame(() => screen.classList.add('out'));
  setTimeout(() => { screen.hidden = true; }, 380);
}

if (!firebaseConfig || String(firebaseConfig.apiKey).includes('HIER_EINTRAGEN')) {
  document.getElementById('shWait').hidden = true;
  document.getElementById('shForm').hidden = true;
  document.getElementById('shReset').hidden = true;
  msg('Firebase ist noch nicht eingerichtet. Trag die Zugangsdaten in firebase-config.js ein (siehe Anleitung).', true);
  throw new Error('firebase-config fehlt');
}

const [{ initializeApp }, A, F] = await Promise.all([
  import(BASE + 'firebase-app.js'), import(BASE + 'firebase-auth.js'), import(BASE + 'firebase-firestore.js')
]);
const app = initializeApp(firebaseConfig);
const auth = A.getAuth(app);
let fs;
try {
  fs = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
} catch (e) { fs = F.getFirestore(app); }

// Speicher-Zugriff im selben Format wie in Claude
function snapDocs(s) { return { docs: s.docs.map(d => ({ id: d.id, data: () => d.data() })) }; }
function snapDoc(d) { return { id: d.id, exists: d.exists(), data: () => d.data() }; }
function docApi(ref) {
  return {
    get: () => F.getDoc(ref).then(snapDoc),
    set: o => F.setDoc(ref, o),
    update: o => F.updateDoc(ref, o),
    delete: () => F.deleteDoc(ref),
    onSnapshot: (cb, err) => F.onSnapshot(ref, d => cb(snapDoc(d)), err)
  };
}
function colApi(path) {
  const ref = F.collection(fs, path);
  return {
    get: () => F.getDocs(ref).then(snapDocs),
    add: o => F.addDoc(ref, o),
    doc: id => docApi(F.doc(fs, path, id)),
    onSnapshot: (cb, err) => F.onSnapshot(ref, s => cb(snapDocs(s)), err),
    // Nur Einträge ab einem Wert beobachten (spart Lesezugriffe bei wachsenden Listen)
    since: (field, min) => ({ onSnapshot: (cb, err) => F.onSnapshot(F.query(ref, F.where(field, '>=', min)), s => cb(snapDocs(s)), err) })
  };
}
const db = Object.freeze({ collection: colApi, doc: path => docApi(F.doc(fs, path)) });

// Einstellungen: Abmelden und Datenimport
function addSettings() {
  const box = document.querySelector('#namesForm .sheet-in');
  if (!box || document.getElementById('shExtra')) return;
  const extra = el(`<div class="stack sh-extra" id="shExtra">
    <p class="fhead" style="margin:0 0 0 4px">Konto</p>
    <div class="fgroup">
      <div class="frow"><span class="fl">Angemeldet</span><span id="shWho" style="flex:1;text-align:right;color:var(--fg2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span></div>
      <button type="button" class="frow act" id="shImport">Daten importieren (JSON)</button>
      <button type="button" class="frow act danger" id="shOut">Abmelden</button>
    </div>
    <input type="file" id="shFile" accept="application/json,.json" hidden>
    <p class="fnote" style="margin-top:0">Der Import übernimmt einmalig die Daten aus der Claude-Version. Bereits vorhandene Einträge mit derselben Kennung werden überschrieben.</p>
  </div>`);
  box.appendChild(extra);
  document.getElementById('shOut').addEventListener('click', () => A.signOut(auth).then(() => location.reload()));
  document.getElementById('shImport').addEventListener('click', () => document.getElementById('shFile').click());
  document.getElementById('shFile').addEventListener('change', async ev => {
    const f = ev.target.files && ev.target.files[0]; if (!f) return;
    const btn = document.getElementById('shImport');
    try {
      const data = JSON.parse(await f.text());
      const writes = [];
      for (const col of ['tasks', 'events', 'shopping', 'shopLists', 'settings']) {
        const docs = data[col] || {};
        for (const id of Object.keys(docs)) writes.push([col, id, docs[id]]);
      }
      for (let i = 0; i < writes.length; i += 400) {
        const b = F.writeBatch(fs);
        writes.slice(i, i + 400).forEach(([c, id, o]) => b.set(F.doc(fs, c, id), o));
        await b.commit();
      }
      btn.textContent = writes.length + ' Einträge importiert';
    } catch (e) {
      btn.textContent = 'Import fehlgeschlagen: ' + (e.code || e.message || 'Fehler');
    }
    ev.target.value = '';
  });
}

try { if (localStorage.getItem('sommerhaus-keep') === '0') document.getElementById('shKeep').checked = false; } catch (e) {}

// Face ID wurde am 22.10. wieder entfernt: alte Einstellung auf diesem Gerät aufräumen.
try { ['sommerhaus-lock', 'sommerhaus-lock-cred', 'sommerhaus-lock-asked'].forEach(k => localStorage.removeItem(k)); } catch (e) {}

let resolved = false;
A.onAuthStateChanged(auth, user => {
  if (user) {
    leave();
    addSettings();
    const w = document.getElementById('shWho'); if (w) w.textContent = user.email || '';
    if (!resolved) { resolved = true; window.__shResolve(db); }
  } else {
    showForm();
    msg('Bitte melde dich an.');
  }
});

document.getElementById('shForm').addEventListener('submit', async ev => {
  ev.preventDefault();
  const go = document.getElementById('shGo'); go.disabled = true; msg('Anmeldung läuft …');
  try {
    const keep = document.getElementById('shKeep').checked;
    try { localStorage.setItem('sommerhaus-keep', keep ? '1' : '0'); } catch (e) {}
    await A.setPersistence(auth, keep ? A.browserLocalPersistence : A.browserSessionPersistence);
    await A.signInWithEmailAndPassword(auth, document.getElementById('shEmail').value.trim(), document.getElementById('shPass').value);
  } catch (e) {
    const c = e.code || '';
    msg(c.includes('invalid') || c.includes('wrong') || c.includes('user-not-found')
      ? 'E-Mail oder Passwort stimmt nicht.'
      : c.includes('network') ? 'Keine Verbindung. Prüfe das Internet und versuch es nochmal.'
      : c.includes('too-many') ? 'Zu viele Versuche. Warte ein paar Minuten.'
      : 'Anmeldung fehlgeschlagen (' + c + ').', true);
  }
  go.disabled = false;
});
document.getElementById('shReset').addEventListener('click', async () => {
  const mail = document.getElementById('shEmail').value.trim();
  if (!mail) { msg('Trag zuerst deine E-Mail ein.', true); return; }
  try { await A.sendPasswordResetEmail(auth, mail); msg('Mail zum Zurücksetzen ist unterwegs an ' + mail + '.'); }
  catch (e) { msg('Konnte keine Mail senden (' + (e.code || 'Fehler') + ').', true); }
});
