(()=>{
const P={home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',house:'<path d="M3 12l9-8 9 8"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',plane:'<path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',car:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M5 12h14"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',check:'<path d="M5 12l5 5 9-10"/>',chev:'<path d="M9 6l6 6-6 6"/>',pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.2 2.5 3.6 5.5"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',vote:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',pool:'<path d="M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 0-4 0M8 9h8"/>',snow:'<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18"/>',wave:'<path d="M2 12c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 17c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',wallet:'<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l12-4v4"/><circle cx="16.5" cy="13.5" r="1.2"/>',map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',play:'<path d="M7 4l13 8-13 8z"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.5" cy="11" r="1.6"/>',bath:'<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/>',bag:'<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r=".8"/>',park:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 3 2 0-2 0-4 0-6z"/>',wash:'<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7 6h2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
/* ---------- Grundlagen ---------- */
const T=window.TRIP;
const eur=n=>Math.round(n).toLocaleString('de-DE')+' €';
const rng=r=>r[0]===r[1]?eur(r[0]):Math.round(r[0]).toLocaleString('de-DE')+'–'+eur(r[1]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const app=$('#app');
const toastEl=$('#toast');let tt;
const toast=t=>{toastEl.textContent=t;toastEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('on'),3400)};
const key=n=>n.trim().toLowerCase().replace(/\s+/g,' ');
const H=T.haeuser;
/* Befristeter Preis: nach dem Stichtag gilt von selbst der danach genannte */
H.forEach(h=>{if(!h.bis)return;const[d,m,y]=h.bis.split('.').map(Number);if(new Date()<new Date(y,m-1,d+1))return;h.preis=h.nach;
 h.c=h.c.map(([k,t])=>[k,t.replace(/^Der günstige Preis gilt nur bis .*?, danach .*? €\./,'Der Rabattpreis ist am '+h.bis+' abgelaufen, seitdem '+Math.round(h.nach).toLocaleString('de-DE')+' €.')]);h.bis=null});
H.forEach((h,i)=>{h.i=i;h.ph=j=>T.fotos+h.id+'x-'+j+'.jpg';h.th=j=>T.fotos+h.id+'t-'+j+'.jpg'});
const F=T.fluege.liste;F.forEach((f,i)=>{f.id='f'+i;f.end=f.euer[0];f.ex=f.euer[0]-f.base});
const AIRC={Condor:['DE','#e5a50a'],Ryanair:['FR','#073590'],Eurowings:['EW','#a3195b']};
const C=T.autos.liste;const tot=c=>c.segs.reduce((a,b)=>a+b,0);C.forEach((c,i)=>{c.id='c'+i;c.end=tot(c)});
const bestF=F.find(f=>f.best)||F[0],bestC=C.find(c=>c.best)||C[0];
const minH=Math.min(...H.map(h=>h.preis)),maxH=Math.max(...H.map(h=>h.preis));
const addMin=(t,m)=>{let[h,mi]=t.split(':').map(Number);let x=(h*60+mi+m+1440)%1440;x=Math.round(x/5)*5%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
const days=()=>{const t=new Date();t.setHours(0,0,0,0);return Math.max(0,Math.round((new Date(T.von+'T00:00:00')-t)/864e5))};
const dShort=iso=>{const d=new Date(iso+'T00:00:00');return ['So','Mo','Di','Mi','Do','Fr','Sa'][d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'};
const VKEY='ww-stimme-'+T.id;
const loadVote=()=>{try{return JSON.parse(localStorage.getItem(VKEY))}catch(e){return null}};
const st=(t,cls='')=>`<span class="chip ${cls}">${t}</span>`;

/* Flugstrecke und Auto als Zeichnung */
const strecke=(a,b)=>`<div class="rt"><b>${a}</b><i></i>${ic('plane')}<i></i><b>${b}</b></div>`;
const AUTO='<svg class="auto" viewBox="0 0 324 122" aria-hidden="true"><ellipse cx="162" cy="111" rx="150" ry="6" fill="#0a4a7a" opacity=".1"/><path d="M70 17h112" stroke="#073a60" stroke-width="4" stroke-linecap="round"/><path d="M16 88V63c1-9 9-14 21-16l24-22c5-4 10-5 18-5h98c20 0 33 7 54 29l51 8c18 3 26 11 26 25v10c0 5-3 8-8 8H24c-5 0-8-4-8-12z" fill="#0a4a7a"/><path d="M54 47l17-15c3-3 6-4 10-4h35v19z" fill="#cfe2f1"/><path d="M124 28h50c15 0 26 6 40 20h-90z" fill="#cfe2f1"/><path d="M136 28h14l-12 20h-14V38z" fill="#fff" opacity=".45"/><path d="M120 50v44M196 56c4 12 2 28-4 38" stroke="#073a60" stroke-width="2" fill="none" opacity=".7"/><path d="M132 60h14M62 60h14" stroke="#9cc0dc" stroke-width="3" stroke-linecap="round"/><path d="M16 84h292v8c0 5-3 8-8 8H24c-5 0-8-4-8-12z" fill="#0b1b2b" opacity=".55"/><path d="M284 62c12 2 19 6 21 13h-15c-6 0-9-6-6-13z" fill="#fff3ea"/><path d="M16 62h10c3 0 4 10 0 11H16z" fill="#ff7a2f"/><g><circle cx="76" cy="92" r="26" fill="#0b1b2b"/><circle cx="246" cy="92" r="26" fill="#0b1b2b"/><circle cx="76" cy="92" r="13" fill="#dfe6ec"/><circle cx="246" cy="92" r="13" fill="#dfe6ec"/><circle cx="76" cy="92" r="4" fill="#5a6b7c"/><circle cx="246" cy="92" r="4" fill="#5a6b7c"/></g></svg>';

/* ---------- Fragebogen ---------- */
const SEC=[['Grundlagen',4],['Unterkunft',5],['Flüge',3],['Danach',2]];
const Q=[
{k:'Grundlagen · Reisende',t:'Wer fährt mit?',w:['users','Davon hängen Zimmer, Betten und die Zahl der Flüge ab.'],tip:1,sn:'Jede Antwort landet sofort auf der Bordkarte.',
 g:[{ty:'o',it:[['Zu zweit','Bruno und Vanessa','users'],['Mit Louis','Ihr drei','users'],['Große Familie','8 bis 10 Personen','house']],s:[1]}],
 p:a=>({Reisende:{'Zu zweit':'Bruno, Vanessa','Mit Louis':'Bruno, Vanessa, Louis','Große Familie':'8 bis 10 Personen'}[a[0][0]]||'–'})},
{k:'Grundlagen · Zeitraum',t:'Wann soll’s losgehen?',w:['cal','Ich zeige dir nur deine freien Urlaubsfenster. Flexible Tage sparen oft am meisten.'],cal:1,sn:'7 Nächte, passt in deinen Urlaub vom 01. bis 17.05.',
 g:[{l:'Deine freien Wochen 2027',ty:'p',big:1,it:[['25.–28.02.'],['01.–17.05.'],['17.07.–01.08.'],['18.–26.09.']],s:[1]},{l:'Wie fest sind die Daten?',ty:'p',big:1,it:[['Samstag bis Samstag'],['± 3 Tage flexibel'],['Nur ungefährer Monat']],s:[0]}],
 p:a=>{const m={'25.–28.02.':['Do 25.02.27','So 28.02.27'],'01.–17.05.':['Sa 01.05.27','Sa 08.05.27'],'17.07.–01.08.':['Sa 17.07.27','Sa 24.07.27'],'18.–26.09.':['Sa 18.09.27','Sa 25.09.27']}[a[0][0]]||['–','–'];return{Hin:m[0],Zurück:m[1]}}},
{k:'Grundlagen · Ziel',t:'Wohin soll’s gehen?',w:['pin','Steht das Ziel fest, suche ich nur dort. Sonst schlage ich dir drei Ziele vor.'],field:1,sn:'Nächste Frage: Budget. Danach geht’s um die Unterkunft.',
 g:[{ty:'o',it:[['Ziel steht fest','Ich weiß schon, wohin','pin'],['Strand und warm','Hauptsache Sonne','wave'],['Überrasch mich','Drei Vorschläge','search']],s:[0]},{l:'Schon mal dort gewesen',ty:'p',big:1,it:[['Mallorca'],['Girona'],['L’Ametlla de Mar'],['Pescara']],s:[]}],
 p:a=>({Ziel:a[0][0]==='Ziel steht fest'?(S.ziel||'–'):'3 Vorschläge'})},
{k:'Grundlagen · Budget',t:'Wie viel darf es kosten?',w:['wallet','Ich vergleiche immer den Endpreis mit allen Gebühren, nie den Lockpreis.'],sn:'Ab der nächsten Frage geht es um die Unterkunft.',
 g:[{l:'Die Grenze gilt für',ty:'p',it:[['Nur die Unterkunft'],['Die ganze Reise']],s:[1]},{l:'Wie streng?',ty:'p',it:[['Harte Obergrenze'],['Etwas drüber ok, wenn es top ist']],s:[1]},{ty:'f',it:[['Unterkunft max.','2.000 €'],['Flüge max.','800 €'],['Ganze Reise max.','3.500 €']]},{ty:'tip',cls:'phide',it:['wallet','Check24-Guthaben einrechnen?','Du hast noch Reise-Guthaben im Check24-Treueprogramm.','Ja, einrechnen']}],
 p:a=>({Budget:a[0][0]==='Nur die Unterkunft'?'bis 2.000 € Unterkunft':'bis 3.500 € gesamt'})},
{k:'Unterkunft · Größe',t:'Wie groß soll die Unterkunft sein?',w:['house','Ich suche in Airbnb, Booking und Finca-Portalen und prüfe die Zimmer auf den Fotos nach.'],f6:'Unterkunft',sn:'Stimmt etwas nicht, gehst du einfach zurück.',
 g:[{ty:'f',it:[['Schlafzimmer mind.','2'],['Bäder mind.','1'],['Schlafplätze mind.','3']]},{l:'Art',ty:'p',m:1,it:[['Ferienhaus / Finca'],['Wohnung / Apartment'],['Hotel'],['Egal']],s:[0,1]},{l:'Aufteilung',ty:'p',m:1,it:[['Eigenes Elternschlafzimmer'],['Bad pro Familie'],['Getrennte Bereiche'],['Egal']],s:[0]},{l:'Für Kinder',ty:'p',m:1,it:[['Babybett'],['Hochstuhl'],['Pool kindersicher']],s:[]}],
 p:a=>({Unterkunft:(a[1].length?a[1].map(x=>x.split(' ')[0].replace('Ferienhaus','Haus').replace('Wohnung','Whg')).join('/'):'egal')+' · 2 SZ · 1 Bad'})},
{k:'Unterkunft · Pflicht',t:'Was muss die Unterkunft haben?',w:['check','Fehlt eins davon, fliegt sie raus, egal wie schön sie ist.'],f6:'Pflicht',sn:'5 Pflichtpunkte, das ist ein guter Filter.',
 g:[{l:'Pflicht',ty:'p',m:1,it:[['Privater Pool'],['Pool (Anlage ok)'],['Klima in den Schlafzimmern'],['Ruhige Lage'],['Gutes WLAN'],['Große Küche'],['Waschmaschine'],['Parkplatz'],['Esstisch draußen'],['Grill']],s:[0,2,3,4,7]},{l:'Schön, aber kein Muss',ty:'p',m:1,it:[['Meerblick'],['Außenküche'],['Garten für Kinder'],['Ort zu Fuß']],s:[0,3]},{ty:'f',it:[['Autos vor Ort','1']]}],
 p:a=>({Pflicht:a[0].map(x=>({'Privater Pool':'Pool','Pool (Anlage ok)':'Pool','Klima in den Schlafzimmern':'Klima','Ruhige Lage':'ruhig','Gutes WLAN':'WLAN'})[x]||x).slice(0,4).join(', ')||'–'})},
{k:'Unterkunft · Lage',t:'Wie soll es aussehen, und wie weit zum Strand?',w:['pin','Die Fahrzeit zum Strand prüfe ich selbst in Google Maps, nicht laut Inserat.'],f6:'Lage',sn:'Fast geschafft mit der Unterkunft.',
 g:[{l:'Optik',ty:'p',m:1,it:[['Hell und modern'],['Mediterran ok'],['Kein dunkles Holz'],['Rustikal ok']],s:[0,1,2]},{l:'Strand höchstens',ty:'p',it:[['Zu Fuß'],['10 Min. Auto'],['17 Min. Auto'],['25 Min. Auto']],s:[2]},{l:'Flughafen höchstens',ty:'p',it:[['30 Min.'],['45 Min.'],['60 Min.'],['Egal']],s:[2]},{l:'Bewertung mindestens',ty:'p',cls:'phide',it:[['4,7 / 9,0'],['4,5 / 8,5'],['Neue ohne Bewertung ok']],s:[1]}],
 p:a=>({Lage:'Strand bis '+((a[1][0]||'?').replace(' Auto',''))+(a[0].includes('Hell und modern')?', hell':'')})},
{k:'Unterkunft · Portale',t:'Wo soll ich suchen?',w:['search','Ich prüfe jede Unterkunft auf dem Portal mit euren echten Daten: buchbar, Endpreis, Storno.'],f6:'Portale',sn:'Gebucht wird nie ohne dein Go.',
 g:[{l:'Portale',ty:'p',m:1,it:[['Alle'],['Airbnb'],['Booking.com'],['Finca-Portale'],['Check24 Ferienhaus'],['Direkt beim Vermieter']],s:[0]},{l:'Stornieren',ty:'p',it:[['Kostenlos stornierbar'],['Teilweise ok'],['Günstigster Preis, egal']],s:[0]},{l:'Reiserücktritt',ty:'p',it:[['Versicherung vorhanden'],['Noch klären'],['Keine']],s:[0]}],
 p:a=>({Portale:(a[0].join(', ')||'–')+(a[1][0]==='Kostenlos stornierbar'?' · kostenlos storno':'')})},
{k:'Unterkunft · Abstimmung',t:'Wer entscheidet mit?',w:['vote','Erst zeige ich dir jede Unterkunft einzeln, dann kommt die Unterkunfts-Tour mit Karte.'],f6:'Abstimmung',sn:'Abstimmen geht per Link, ohne Konto.',
 g:[{l:'Entscheidung',ty:'p',it:[['Ich entscheide allein'],['Alle stimmen ab'],['Ich, nach Abstimmung']],s:[2]},{l:'Wie viele in der Tour?',ty:'p',it:[['3'],['4 bis 5'],['So viele, wie passen']],s:[0]},{ty:'f',it:[['Wer stimmt ab?','Vanessa, Louis und ich'],['Abstimmung bis','Ende Januar']]}],
 p:a=>({Abstimmung:a[0][0]==='Ich entscheide allein'?'nur Bruno':'alle drei, '+(a[1][0]||'')})},
{k:'Flüge · Abflughäfen',t:'Von wo fliegt ihr los?',w:['plane','Ich vergleiche alle gewählten Flughäfen mit Preis, Zeiten und Anfahrt.'],f6:'Abflug ab',sn:'Ab jetzt geht es um die Flüge.',
 g:[{l:'Flughäfen',ty:'p',m:1,it:[['Düsseldorf (DUS)'],['Dortmund (DTM)'],['Weeze (NRN)'],['Köln/Bonn (CGN)']],s:[0,1,2,3]},{l:'Auch weiter weg?',ty:'p',it:[['Nein'],['Ja, wenn es deutlich spart']],s:[0]},{l:'Flug',ty:'p',it:[['Nur direkt'],['Umstieg ok, wenn viel günstiger']],s:[0]}],
 p:a=>({'Abflug ab':(a[0].map(x=>x.slice(-4,-1)).join(', ')||'–')+(a[2][0]==='Nur direkt'?' · direkt':'')})},
{k:'Flüge · Zeiten',t:'Wann wollt ihr fliegen?',w:['cal','Ich suche zuerst eure Wunschzeiten und zeige daneben, was andere Zeiten sparen.'],f6:'Flugzeiten',sn:'Lockpreis und echter Endpreis stehen später nebeneinander.',
 g:[{l:'Hinflug',ty:'p',it:[['Vormittags (8–12 Uhr)'],['Sehr früh ok'],['Mittags'],['Egal']],s:[0]},{l:'Rückflug',ty:'p',it:[['Nachmittags / abends'],['Vormittags ok'],['Spät abends ok'],['Egal']],s:[0]},{l:'Andere Zeiten zeigen, wenn',ty:'p',it:[['30 € billiger'],['50 € billiger'],['100 € billiger'],['Immer']],s:[1]}],
 p:a=>({Flugzeiten:'hin '+((a[0][0]||'egal').split(' (')[0].toLowerCase())+', zurück '+((a[1][0]||'egal').replace('Nachmittags / abends','abends').toLowerCase())})},
{k:'Flüge · Gepäck',t:'Was nehmt ihr an Gepäck mit?',w:['list','Ich rechne immer mit Gepäck und Sitzplätzen, nicht mit dem Basistarif.'],f6:'Gepäck',sn:'Noch zwei kurze Fragen.',
 g:[{ty:'tip',hot:1,it:['check','Wie letztes Mal','2 Handgepäckkoffer + 1 Koffer 21 kg','gewählt']},{l:'Handgepäckkoffer',ty:'p',it:[['Keiner'],['1'],['2'],['1 pro Person']],s:[2]},{l:'Aufgabegepäck',ty:'p',it:[['Keins'],['1 Koffer'],['1 pro Person']],s:[1]},{l:'Koffer bis',ty:'p',it:[['15 kg'],['20 kg'],['21 kg'],['23 kg']],s:[2]},{l:'Extras',ty:'p',m:1,cls:'phide',it:[['Zusammen sitzen'],['Kindersitz'],['Sportgepäck'],['Umbuchbar']],s:[0]}],
 p:a=>({Gepäck:(a[1][0]||'0')+' Handgepäck + '+(a[2][0]==='Keins'?'kein Koffer':(a[2][0]==='1 Koffer'?'1':'3')+' × '+(a[3][0]||'?'))})},
{k:'Danach · Mietwagen',t:'Braucht ihr ein Auto?',w:['car','Ohne echte Kreditkarte fallen viele Angebote wegen der Kaution weg.'],f6:'Mietwagen',sn:'Letzte Frage kommt gleich.',
 g:[{l:'Wer mietet?',ty:'p',it:[['Ich für uns'],['Jede Familie selbst'],['Ich für alle'],['Kein Auto']],s:[0]},{l:'Größe',ty:'p',it:[['Kompakt / Kompakt-SUV'],['Kombi / großer SUV'],['Van / 7-Sitzer']],s:[0]},{l:'Wünsche',ty:'p',m:1,it:[['Abholung am Flughafen'],['Ohne Selbstbeteiligung'],['Automatik'],['Kindersitz']],s:[0,1]},{l:'Kreditkarte',ty:'p',cls:'phide',it:[['Echte Kreditkarte'],['Nur Debitkarte']],s:[0]}],
 p:a=>({Mietwagen:a[0][0]==='Kein Auto'?'kein Auto':((a[1][0]||'').includes('SUV')?'Kompakt-SUV':(a[1][0]||'–').split(' / ')[0])+(a[2].includes('Abholung am Flughafen')?', Flughafen':'')})},
{k:'Danach · Erfahrungen',t:'Was hat früher gut gepasst?',w:['edit','So sehe ich, wo ihr schon gebucht habt und was gut lief.'],f6:'Erfahrungen',sn:'Danach lege ich los.',
 g:[{l:'Alte Buchungen in Mails suchen?',ty:'p',it:[['Ja, gerne'],['Lieber nicht']],s:[0]},{l:'Gut gebucht über',ty:'p',m:1,it:[['Booking'],['Airbnb'],['Check24'],['Direkt'],['Pauschal']],s:[1,2]},{ty:'txt',l:'Noch etwas, das ich wissen sollte?',ph:'z. B. Ferienhaus war super, Airline X nie wieder'}],
 p:a=>({Erfahrungen:a[1].length?a[1].join(', ')+' gut':'–'})}];
Q.forEach(q=>q.g.forEach(g=>{g.s=g.s||[]}));

const S={sel:Q.map(q=>q.g.map(g=>g.s.slice())),picks:[],me:'',fly:bestF.id,txt:'',ziel:'',vote:loadVote(),sending:false,stand:null,wl:null,wb:'Unterkunft',wsend:false};
const API=T.speicher||'';
async function api(q){const r=await fetch(API+'?'+new URLSearchParams(q));if(!r.ok)throw new Error(r.status);return r.json()}
let standAt=0;function loadStand(force){if(!API||(!force&&Date.now()-standAt<30000))return;standAt=Date.now();
 api({a:'stand'}).then(j=>{if(j&&j.punkte){S.stand=j;const r=location.hash.slice(1)||'home';if(r==='vote'||r==='home')route(true)}}).catch(()=>{})}
function loadWishes(force){if(!API||(S.wl&&!force))return;api({a:'wuensche',reise:T.id}).then(j=>{if(j&&j.wuensche){S.wl=j.wuensche;if((location.hash.slice(1))==='wish')route(true)}}).catch(()=>{})}
function standHTML(){const s=S.stand;if(!s||!s.stimmen)return '';const rows=H.map(h=>({h,p:s.punkte[h.n]||0})).sort((a,b)=>b.p-a.p),mx=Math.max(1,rows[0].p);
 return `<div class="box stand" style="max-width:560px"><span class="k">Zwischenstand · ${s.stimmen} ${s.stimmen===1?'Stimme':'Stimmen'}</span>${rows.map((x,i)=>`<div class="srow"><span class="pnum" style="background:${x.h.col}">${x.h.i+1}</span><b>${esc(x.h.n)}</b><em>${x.p} P.</em><i style="--w:${Math.round(x.p/mx*100)}%;--c:${x.h.col}"></i></div>`).join('')}<span class="sub">Abgestimmt haben: ${s.namen.map(n=>esc(n.name)).join(', ')}</span></div>`}

const ans=i=>Q[i].g.map((g,j)=>g.ty==='o'||g.ty==='p'?S.sel[i][j].map(x=>g.it[x][0]):[]);
const passVals=upto=>{const v={'Abflug ab':'DUS, DTM, NRN, CGN'};for(let i=0;i<Math.min(upto,14);i++)Object.assign(v,Q[i].p(ans(i)));return v};
const IATA={mallorca:'PMI',algarve:'FAO',faro:'FAO',lissabon:'LIS',barcelona:'BCN',girona:'GRO','costa brava':'GRO',teneriffa:'TFS','gran canaria':'LPA',kreta:'HER',rom:'FCO',pescara:'PSR',abruzzen:'PSR',ibiza:'IBZ',menorca:'MAH',madeira:'FNC',malaga:'AGP','costa del sol':'AGP',valencia:'VLC',korsika:'AJA',sardinien:'OLB',sizilien:'CTA',zypern:'PFO'};
const destOf=v=>{const z=key(v.Ziel||'');return z&&z!=='–'&&z!=='3 vorschläge'?(IATA[z]||z.slice(0,3).toUpperCase()):'?'};
const WIN={'25.–28.02.':[2027,1,25,28,25,28],'01.–17.05.':[2027,4,1,17,1,8],'17.07.–01.08.':[2027,6,17,31,17,24],'18.–26.09.':[2027,8,18,26,18,25]};
const passHTML=n=>{const v=passVals(n),q=Q[n-1];const nw=q?Object.keys(q.p(ans(n-1))):[];const six=(q&&q.f6)||(n>14?'Mietwagen':'Abflug ab');const dest=destOf(v);
 return `<div class="pass"><div class="h"><div class="k"><span>Bordkarte · neue Reise</span><span>${Math.min(n,15)-1}/14</span></div><div class="route"><b>DUS</b><i></i>${ic('plane')}<i></i><b class="${dest==='?'?'q':''}">${esc(dest)}</b></div></div>
 <div class="pgrid">${['Reisende','Ziel','Hin','Zurück','Budget',six].map(f=>`<div class="${nw.includes(f)?'new':''}"><span>${f}</span>${v[f]&&v[f]!=='–'?`<b>${esc(v[f])}</b>`:`<b class="e">${f==='Ziel'?'noch offen':'–'}</b>`}</div>`).join('')}</div></div>`};
const secsHTML=n=>{let s1=1;return '<div class="secs">'+SEC.map(([nm,c])=>{const bars=Array.from({length:c},(_,k)=>`<i class="${s1+k<n?'on':s1+k===n?'now':''}"></i>`).join('');const done=Math.max(0,Math.min(c,n-s1));const cur=s1<=n&&n<s1+c?' cur':'';s1+=c;return `<div class="sec${cur}"><span data-s="${nm}">${nm}<em style="font-style:normal">${done}/${c}</em></span><div>${bars}</div></div>`}).join('')+'</div>'};
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const calHTML=()=>{const w=WIN[ans(1)[0][0]];if(!w)return '';const[y,m,a,b,h0,h1]=w;const first=(new Date(y,m,1).getDay()+6)%7,len=new Date(y,m+1,0).getDate();
 let h=`<div class="cal hide-p"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:15px">${MON[m]} ${y}</b><span class="chip ok">dein Urlaub ${String(a).padStart(2,'0')}.–${String(b).padStart(2,'0')}.</span></div><div class="g">`+'Mo Di Mi Do Fr Sa So'.split(' ').map(d=>`<span class="h">${d}</span>`).join('')+'<span></span>'.repeat(first);
 for(let d=1;d<=len;d++)h+=`<span class="${d===h0||d===h1?'ed':d>h0&&d<h1?'in':d>=a&&d<=b?'fr':''}">${d}</span>`;return h+'</div></div>'};
function grpHTML(n,g,j){const sel=S.sel[n-1][j];
 if(g.ty==='f')return `<div class="fields2">${g.it.map(([l,v])=>`<div class="fld"><span>${l}</span><b>${v}</b></div>`).join('')}</div>`;
 if(g.ty==='tip'){const[i,b,s,btn]=g.it;return `<div class="tip ${g.cls||''}" ${g.hot?'style="background:#fff6ef;color:#c4520f"':''}>${ic(i)}<div><b>${b}</b><span>${s}</span></div>${g.hot?`<span class="chip sun">${btn}</span>`:`<button class="btn ghost" data-act="take">${btn}</button>`}</div>`}
 if(g.ty==='txt')return `<div class="grp"><div class="lab">${g.l}</div><textarea id="q${n}-txt" class="ta" placeholder="${g.ph}"></textarea></div>`;
 const items=g.it.map((it,x)=>g.ty==='o'
  ?`<button class="o ${sel.includes(x)?'on':''}" data-g="${j}" data-x="${x}"><div class="ic">${ic(it[2])}</div><div class="t"><b>${it[0]}</b><br><span>${it[1]}</span></div></button>`
  :`<button class="pill ${sel.includes(x)?'on':''}" data-g="${j}" data-x="${x}">${g.m&&sel.includes(x)?ic('check'):''}${it[0]}</button>`).join('');
 if(g.ty==='o')return `<div class="opts">${items}</div>`;
 return `<div class="grp ${g.cls||''}"><div class="lab">${g.l}${g.m?'<small>mehrere möglich</small>':''}</div><div class="pills ${g.big?'':'sm'}">${items}</div></div>`}

function qView(n){
 if(n>14)return doneView();
 const q=Q[n-1],v=passVals(n),dest=destOf(v);
 const gs=q.g.map((g,j)=>grpHTML(n,g,j)+(n===2&&j===0?calHTML():'')+(n===3&&j===0?`<label class="lab" for="ziel">Wohin genau?</label><div class="field">${ic('search')}<input id="ziel" class="zin" value="${esc(S.ziel)}" placeholder="z. B. Mallorca, Algarve, Kreta" autocomplete="off"></div>`:'')).join('');
 return `<div class="qa view"><section class="l">
 <div class="bar1"><a class="back" href="#${n===1?'start':'q'+(n-1)}">${ic('chev')}Zurück</a><div class="logo"><i></i>Wegweiser</div><span class="chip">Frage ${n} von 14</span></div>
 ${secsHTML(n)}
 <div class="mini"><b>DUS</b><i class="d"></i>${ic('plane')}<i class="d"></i><b class="${dest==='?'?'q':''}">${esc(dest)}</b><span>${esc(v.Reisende||'Reisende')}</span></div>
 <div class="kick"><span class="n">${String(n).padStart(2,'0')}</span><span class="k">${q.k}</span></div>
 <h1 class="bc">${q.t}</h1>
 <p class="why">${ic(q.w[0])}<span>${q.w[1]}</span></p>
 <div class="body">${gs}
 ${q.tip?`<div class="tip">${ic('edit')}<div><b>Wie letztes Mal?</b><span>Abflughäfen und Gepäck (2 Handgepäck + 1 Koffer 21 kg) aus der letzten Reise übernehmen.</span></div><button class="btn ghost" data-act="take">Übernehmen</button></div>`:''}</div>
 <div class="foot"><small>Du kannst jederzeit zurück, nichts geht verloren</small><a class="btn sun" href="#q${n+1}">Weiter${ic('chev')}</a></div>
 </section><aside class="r">${passHTML(n)}<div class="side-note">${ic('check')}<span>${q.sn}</span></div></aside></div>`}
function wishText(){const v=passVals(15);return 'Neue Reise im Wegweiser:\n'+Object.entries(v).filter(([k,x])=>x&&x!=='–').map(([k,x])=>'• '+k+': '+x).join('\n')+(S.txt?'\n• Noch wichtig: '+S.txt:'')}
function doneView(){const v=passVals(15),dest=destOf(v);
 return `<div class="qa view"><section class="l">
 <div class="bar1"><a class="back" href="#q14">${ic('chev')}Zurück</a><div class="logo"><i></i>Wegweiser</div><span class="chip ok">Fertig</span></div>
 ${secsHTML(15)}
 <div class="mini"><b>DUS</b><i class="d"></i>${ic('plane')}<i class="d"></i><b>${esc(dest)}</b><span>${esc(v.Reisende||'')}<br>${esc(v.Hin||'')}</span></div>
 <div class="kick"><span class="n" style="background:#e3f6ee;color:#0d7a50">✓</span><span class="k">Alles beantwortet</span></div>
 <h1 class="bc">Fast geschafft!</h1>
 <p class="why">${ic('check')}<span>Schick deine Wünsche an Bruno. Danach suche ich in Airbnb, Booking und Check24 und prüfe jedes Angebot live für eure Daten.</span></p>
 <div style="display:flex;flex-direction:column;gap:10px">
 <div class="tip" style="background:#fff6ef;color:#c4520f">${ic('house')}<div><b>1 · Unterkünfte</b><span>Unterkunfts-Tour mit Fotos und Abstimmung</span></div><span class="chip sun">zuerst</span></div>
 <div class="tip">${ic('plane')}<div><b>2 · Flüge</b><span>Alle 4 Flughäfen, Lockpreis und echter Endpreis</span></div><span class="chip">danach</span></div>
 <div class="tip">${ic('car')}<div><b>3 · Mietwagen</b><span>Kompakt-SUV, Abholung am Flughafen, ohne Selbstbeteiligung</span></div><span class="chip">danach</span></div></div>
 <div class="side-note" style="padding:0">${ic('edit')}<span>Gebucht wird nichts ohne Brunos Go.</span></div>
 <div class="foot"><a class="btn ghost" href="#start">Zur Startseite</a>${API?`<button class="btn sun" data-act="qsend">Wünsche abschicken${ic('chev')}</button>`:`<a class="btn sun" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(wishText())}">Per WhatsApp an Bruno${ic('chev')}</a>`}</div>
 </section><aside class="r">${passHTML(15)}<div class="side-note">${ic('check')}<span>Die Bordkarte wird zum Cockpit eurer Reise.</span></div></aside></div>`}

/* ---------- Start ---------- */
function startView(){return `<div class="st view"><div class="bg"><img src="img/start.jpg" alt=""></div>
 <div class="top"><div class="logo"><i></i>Wegweiser</div></div>
 <div class="c"><h1 class="bc">Wohin geht’s als Nächstes?</h1>
 <p>Erzähl in ein paar Fragen, was ihr euch wünscht. Danach wird alles live geprüft: Unterkunft, Flüge und Mietwagen.</p>
 <a class="btn sun big" href="#q1">${ic('plane')}Neue Reise planen</a>
 <p class="steps">So läuft’s: <span>Wünsche (5 Min.) <i>›</i></span> <span>Unterkünfte <i>›</i></span> <span>Flüge <i>›</i></span> <span>Mietwagen</span></p></div>
 <div class="past"><span class="k">Eure Reisen</span><div class="row">
 <a class="trip cur" href="#home"><div class="ph"><img src="${T.fotos}h2t-0.jpg" alt=""></div><div><b>${esc(T.titel)}</b><span>${T.kurz} · ${esc(T.art)}</span></div>${ic('chev')}</a>
 </div></div></div>`}

/* ---------- Gerüst ---------- */
function shell(cur,inner){
 const vote=S.vote;
 const nav=[['home','home','Übersicht'],['wish','list','Wünsche'],['stay','house','Unterkünfte'],['fly','plane','Flüge'],['car','car','Mietwagen'],['vote','vote','Abstimmung']];
 const tabs=[['home','home','Übersicht'],['stay','house','Unterkünfte'],['fly','plane','Flüge'],['car','car','Mietwagen'],['vote','vote','Abstimmung']];
 return `<div class="shell"><aside class="side"><a class="logo" href="#start"><i></i>Wegweiser</a>
 <div class="trip"><span>Aktuelle Reise</span><b>${esc(T.titel)}</b><span>${T.kurz} · ${esc(T.art)}</span></div>
 <nav class="nav">${nav.map(([r,i,t])=>`<a href="#${r}" class="${cur===r?'on':''}">${ic(i)}${t}${r==='stay'?`<em>${H.length}</em>`:r==='vote'?`<span class="d ${vote?'':'dot-o'}"></span>`:''}</a>`).join('')}</nav>
 <div class="who"><span>${ic('users')}${esc(T.wer)}</span><span class="lg">${ic('check')}Live geprüft ${T.geprueft}</span></div></aside>
 <main id="main"><div class="view">${inner}</div></main></div>
 <nav class="tabs">${tabs.map(([r,i,t])=>`<a href="#${r}" class="${cur===r?'on':''}">${ic(i)}${t}</a>`).join('')}</nav>`}
const topbar=(t,extra='')=>`<div class="top"><div class="logo"><i></i>${t}</div>${extra}</div>`;

/* ---------- Cockpit ---------- */
function homeView(){
 const f=F.find(x=>x.id===S.fly)||bestF,car=bestC,d=days(),v=S.vote,arr=addMin(f.outA,30),ret=addMin(f.back,-120);
 const voteChip=v?st(ic('check')+'Du hast abgestimmt','ok'):st('Abstimmung läuft'+(S.stand&&S.stand.stimmen?' · '+S.stand.stimmen+(S.stand.stimmen===1?' Stimme':' Stimmen'):''),'sun');
 const ipad=`<div class="ck ip-only">
 <section class="hero"><img src="img/strand.jpg" alt=""><a class="hlink" href="#stay" aria-label="Unterkünfte ansehen"></a>
  <div class="t"><div>${voteChip}<h1 class="bc">${esc(T.titel)}</h1><p>${T.zeitraum} · ${T.naechte} Nächte · ${esc(T.wer)}</p></div>
  <div class="count"><b class="bc">${d}</b><span>Tage bis zum Abflug</span></div></div></section>
 <div class="flow"><div class="day">${dShort(T.von)}</div>
  <div class="n">${ic('plane')}<b>${f.out}</b><span>Abflug ${f.iata}</span></div>
  <div class="n">${ic('pin')}<b>${f.outA}</b><span>Landung ${T.ankunft}</span></div>
  <div class="n">${ic('key')}<b>${arr}</b><span>Auto abholen</span></div>
  <div class="n stay">${ic('house')}<b>${T.naechte} Nächte</b><span>Haus wird gewählt</span></div>
  <div class="day">${dShort(T.bis)}</div>
  <div class="n">${ic('car')}<b>${ret}</b><span>Auto zurück</span></div>
  <div class="n">${ic('plane')}<b>${f.back}</b><span>Rückflug</span></div></div>
 <div class="cards3">
  <a class="card" href="#stay"><div class="head"><h2 class="bc">${ic('house')}Unterkünfte</h2></div>
   <div class="thumbs n${Math.min(H.length,4)}">${H.slice(0,4).map((h,i)=>`<div><img src="${h.ph(0)}" alt=""${i?'':' class="vth"'}><span class="pnum" style="background:${h.col}">${i+1}</span></div>`).join('')}</div>
   <div class="sum1"><b>${H.length} Häuser in der Auswahl</b><small>${eur(minH)} bis ${eur(maxH)} für alle</small></div>
   <span class="go">Alle ansehen${ic('chev')}</span></a>
  <a class="card" href="#fly"><div class="head"><h2 class="bc">${ic('plane')}Flüge</h2>${st(ic('check')+'Empfohlen','ok')}</div>
   <div class="lg2"><small>Hin ${dShort(T.von)} mit ${f.a}</small>${strecke(f.iata,T.iata)}<div class="tms"><span>${f.out}</span><span>${f.outA}</span></div></div>
   <div class="lg2"><small>Zurück ${dShort(T.bis)}</small>${strecke(T.iata,f.iata)}<div class="tms"><span>${f.back}</span><span>${f.backA}</span></div></div>
   <div class="sum1"><span class="price">${rng(f.euer)}</span><small>für ${esc(T.fluege.fuer)}</small></div>
   <span class="go">Alle Flüge vergleichen${ic('chev')}</span></a>
  <a class="card" href="#car"><div class="head"><h2 class="bc">${ic('car')}Mietwagen</h2>${st(ic('check')+'Empfohlen','ok')}</div>
   <div class="autoc">${AUTO}</div><div class="sum1"><b>${esc(car.car)}</b><small>${car.who} · ${car.gear} · ${car.loc}</small></div>
   <div class="spec"><span>Kaution<b>${car.dep}</b></span><span>Kofferraum<b>${car.l} l</b></span></div>
   <div class="sum1"><span class="price">${eur(car.end)}</span><small>8 Tage, ohne Selbstbeteiligung</small></div>
   <span class="go">Alle Autos vergleichen${ic('chev')}</span></a></div>
 <div class="wish"><span class="k">Eure Wünsche</span>${['Pool','Klima','ruhig','strandnah',T.budget].map(x=>st(esc(x))).join('')}<a class="go" href="#wish">Alle Wünsche${ic('chev')}</a></div></div>`;
 const phone=`<div class="ph-only"><div class="ck">
 <div class="phero"><img src="img/strand.jpg" alt=""><div class="ptop"><div class="logo"><i></i>Wegweiser</div></div><div class="c"><div><h1 class="bc">${esc(T.titel)}</h1><p>${T.zeitraum}</p><p>${esc(T.wer)}</p></div><div class="cdn"><b class="bc">${d}</b><span>Tage noch</span></div></div></div>
 <a class="tile full" href="#stay"><div class="h"><b>${ic('house')}${H.length} Häuser zur Wahl</b>${v?st('Abgestimmt','ok'):st('Abstimmung läuft','sun')}</div><div class="strip s${Math.min(H.length,4)}">${H.slice(0,4).map((h,i)=>`<div><img src="${h.ph(0)}" alt=""${i?'':' class="vth"'}><span style="background:${h.col}">${i+1}</span></div>`).join('')}</div><div class="rowx"><small class="l0">${eur(minH)} bis ${eur(maxH)} für alle</small><span class="go">Ansehen${ic('chev')}</span></div></a>
 <a class="tile vt1" href="#vote"><div class="h"><b>${ic('vote')}Abstimmung</b></div><span class="tx">${v?'Deine Stimme ist da.':'Wähle deine Top 3, dauert eine Minute.'}</span><span class="go">${v?'Ansehen':'Abstimmen'}${ic('chev')}</span></a>
 <div class="tile kasse"><div class="h"><b>${ic('wallet')}Flug + Auto</b></div><span class="sum">${eur(f.end+car.end)}</span><div class="bar"><b style="width:${f.end/(f.end+car.end)*100}%"></b><s style="width:${car.end/(f.end+car.end)*100}%"></s></div><div class="l"><span>Flug <b>${Math.round(f.end)}</b></span><span>Auto <b>${car.end}</b></span></div></div>
 <a class="tile full" href="#fly"><div class="h"><b>${ic('plane')}Flug · ${f.a}</b>${st('Empfohlen','ok')}</div>
  <div class="legs"><div class="lg2"><small>Hin ${dShort(T.von)}</small>${strecke(f.iata,T.iata)}<div class="tms"><span>${f.out}</span><span>${f.outA}</span></div></div>
  <div class="lg2"><small>Zurück ${dShort(T.bis)}</small>${strecke(T.iata,f.iata)}<div class="tms"><span>${f.back}</span><span>${f.backA}</span></div></div></div>
  <div class="rowx"><span class="price">${rng(f.euer)}</span><span class="go">Vergleichen${ic('chev')}</span></div></a>
 <a class="tile full" href="#car"><div class="h"><b>${ic('car')}Mietwagen</b>${st('Empfohlen','ok')}</div><div class="carrow"><div class="sum1"><b>${esc(car.car)}</b><small>${car.who} · ${car.loc}, ohne Selbstbeteiligung</small></div>${AUTO}</div><div class="rowx"><span class="price">${eur(car.end)}</span><span class="go">Vergleichen${ic('chev')}</span></div></a>
 <a class="tile full" href="#wish"><div class="h"><b>${ic('list')}Wünsche</b><span class="go">Ansehen${ic('chev')}</span></div><div style="display:flex;flex-wrap:wrap;gap:6px">${['Pool','Klima','ruhig','strandnah'].map(x=>st(x)).join('')}</div></a>
 </div></div>`;
 return shell('home',ipad+phone)}

/* ---------- Unterkünfte ---------- */
const mark={ok:['check','var(--ok)'],warn:['eye','var(--sunt)'],bad:['eye','#c23b3b']};
const FX={Schlafzimmer:'moon',Betten:'bed',Strand:'wave'};
function stayView(){
 return shell('stay',`${topbar('Unterkünfte')}<div class="hs pg">
 <div class="hshead"><div><h1 class="bc">${H.length} Häuser für ${T.ziel}</h1><p class="lead">${T.zeitraum}, ${esc(T.wer)}. Endpreis für alle, live geprüft ${T.geprueft}: frei für eure Daten, mit allen Gebühren.</p></div>
 <a class="btn sun" href="${T.tour}">${ic('play')}Rundflug über die Karte</a></div>
 <div class="hgrid">${H.map(h=>`<a class="hcard" href="#stay-${h.id}"><div class="im"><img src="${h.ph(0)}" alt="" loading="lazy"${h.i===0?' class="vth"':''}><span class="pnum" style="background:${h.col}">${h.i+1}</span>${h.status!=='Sofort buchbar'?`<span class="chip sun stt">${h.status}</span>`:''}</div>
  <div class="bdy"><div class="hdr"><div><h3 class="bc">${esc(h.n)}</h3><span class="sub">${esc(h.ort)}</span></div><div class="pr"><span class="price">${eur(h.preis)}</span><small>für alle, ${T.naechte} Nächte</small></div></div>
  ${h.bis?`<span class="exp2">${ic('clock')}Preis nur bis ${h.bis}, danach ${eur(h.nach)}</span>`:''}
  <div class="fx">${h.kv.filter(k=>FX[k[0]]).map(([k,x])=>`<span>${ic(FX[k])}${k==='Strand'?'Strand '+esc(x):esc(x)+' '+k}</span>`).join('')}</div>
  <span class="go">Fotos und Details${ic('chev')}</span></div></a>`).join('')}</div>
 <p class="hint">Fotos und Ausstattung stammen aus den Inseraten. Strand-Fahrzeiten sind selbst in Google Maps gemessen.</p></div>`)}
function detView(id){const h=H.find(x=>x.id===id),n=h.caps.length;
 return shell('stay',`<div class="det">
 <div class="bar1"><a class="back" href="#stay">${ic('chev')}Alle Häuser</a><span class="chip">${h.i+1} von ${H.length} · ${h.site}</span></div>
 <div><div style="display:flex;align-items:center;gap:10px"><span class="pnum" style="background:${h.col}">${h.i+1}</span><span class="sub">${esc(h.ort)}</span></div><h1 class="bc" style="font-size:clamp(36px,5vw,52px);margin-top:6px">${esc(h.n)}</h1></div>
 <div class="gal"><div class="snap" id="dc">${h.caps.map((c,j)=>`<figure><img ${j<2?'src':'data-src'}="${h.ph(j)}" alt="${esc(c)}"${j?'':' class="vth"'}><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div><span class="cnt" id="dcn"></span><button class="arr l" data-car="-1" data-t="#dc" aria-label="Foto zurück">${ic('chev')}</button><button class="arr r" data-car="1" data-t="#dc" aria-label="Foto weiter">${ic('chev')}</button></div>
 <div class="thumbsrow" id="dt">${h.caps.map((c,j)=>`<button data-th="${j}" aria-label="${esc(c)}"><img src="${h.th(j)}" alt="" loading="lazy"></button>`).join('')}</div>
 <div class="dgrid"><div style="display:flex;flex-direction:column;gap:14px">
  <div class="box"><h3 class="bc">Überblick</h3><div class="kvg">${h.kv.map(([k,x])=>`<span><small>${k}</small><b>${esc(x)}</b></span>`).join('')}</div>
  <div class="hl">${h.hl.map(t=>`<span>${ic('check')}${esc(t)}</span>`).join('')}</div></div>
  <div class="box"><h3 class="bc">Gut zu wissen</h3><div class="hl cc">${h.c.map(([k,t])=>`<span>${ic(mark[k][0])}<span style="color:var(--ink)">${esc(t)}</span></span>`.replace('<svg','<svg style="color:'+mark[k][1]+'"')).join('')}</div></div></div>
 <div class="box sticky"><span class="k">Endpreis ${T.kurz} für alle</span><span class="price" style="font-size:44px">${eur(h.preis)}</span>
  ${h.bis?`<div class="exp">${ic('clock')}<span><b>Preis gilt nur bis ${h.bis}.</b> Danach ${eur(h.nach)}.</span></div>`:''}
  <div class="checks"><span>${ic('check')}Live geprüft ${T.geprueft}: frei für eure Daten</span><span>${ic('check')}${h.status}</span></div>
  <a class="btn" target="_blank" rel="noopener" href="${h.link}">Bei ${h.site} ansehen</a><a class="btn ghost" href="#vote">${ic('vote')}Abstimmen</a>
  <span class="sub" style="font-size:12.5px">Gebucht wird erst nach der Abstimmung, mit Brunos Go.</span></div></div></div>`)}

/* ---------- Flüge ---------- */
function tkHTML(f,big){const a=AIRC[f.a]||['✈','#555'];const t=x=>f.w?x:`<em>${x}</em>`;
 return `<div class="tk ${big?'big':''}"><div class="a"><div class="al"><span class="badge" style="background:${a[1]}">${a[0]}</span>${f.a} ab ${f.ap}${f.tag?st(f.tag,f.best?'sun':''):''}</div>
 <div class="legs"><div><small>Hinflug ${dShort(T.von)}</small>${strecke(f.iata,T.iata)}<div class="tms"><span>${t(f.out)}</span><span>${f.outA}</span></div></div><div><small>Rückflug ${dShort(T.bis)}</small>${strecke(T.iata,f.iata)}<div class="tms"><span>${t(f.back)}</span><span>${f.backA}</span></div></div></div>
 <div class="nt">${esc(f.bag)}. ${esc(f.note)}</div></div>
 <div class="b"><span class="price">${rng(f.euer)}</span><div class="bar" style="margin-top:10px"><b style="width:${f.base/f.euer[1]*100}%"></b><s style="width:${(f.euer[1]-f.base)/f.euer[1]*100}%"></s></div>
 <div class="rc"><span><i class="c1"></i>Lockpreis<b>${eur(f.base)}</b></span><span><i style="background:var(--sun)"></i>+ Gepäck und Sitze<b>${f.euer[0]===f.euer[1]?eur(f.ex):'ab '+eur(f.ex)}</b></span></div>
 <small class="chk">Preis geprüft ${T.geprueft} · ${esc(f.tE)}</small>
 <a class="lnk" target="_blank" rel="noopener" href="${f.url}">Bei ${f.a} öffnen</a></div></div>`}
function flyView(){
 const wz=F.filter(f=>f.w&&!f.best).sort((a,b)=>a.end-b.end)[0],cheap=F.slice().sort((a,b)=>a.end-b.end)[0];
 bestF.tag='Empfehlung';wz.tag='Günstigste zur Wunschzeit';cheap.tag='Billigste, Uhrzeit egal';
 const top=[bestF,wz,cheap],sel=F.find(x=>x.id===S.fly)||bestF;
 return shell('fly',`${topbar('Flüge')}<div class="fl pg"><h1 class="bc">Flüge nach ${T.ziel}, <span class="nw">${T.kurz}2027</span></h1>
 <p class="lead">Für ${esc(T.fluege.fuer)}, hin und zurück. ${esc(T.fluege.hinweis)}</p>
 <div class="top3">${top.map(f=>`<button class="t3 ${f.id===sel.id?'on':''}" data-fly="${f.id}"><small>${f.tag}</small><span class="al"><span class="badge" style="background:${AIRC[f.a][1]}">${AIRC[f.a][0]}</span>${f.a} ab ${f.ap}</span><span class="tm">Hin ${f.out} · Zurück ${f.back}</span><span class="price">${rng(f.euer)}</span></button>`).join('')}</div>
 <p class="hint">Antippen zeigt die Bordkarte darunter. <b>Orange</b> heißt: Uhrzeit liegt außerhalb eurer Wunschzeit (hin vormittags, zurück ab nachmittags).</p>
 <div id="bigtk">${tkHTML(sel,1)}</div>
 ${['DUS','CGN','NRN','DTM'].map(ap=>{const l=F.filter(f=>f.iata===ap).sort((a,b)=>a.end-b.end);return `<div class="grp"><h2 class="bc">${{DUS:'Düsseldorf',CGN:'Köln/Bonn',NRN:'Weeze',DTM:'Dortmund'}[ap]}</h2><small>${ap} · ${l.length?l.length+(l.length>1?' Flüge':' Flug')+', ab '+eur(l[0].end):'keine Direktflüge'}</small></div>`+l.map(f=>tkHTML(f)).join('')}).join('')}
 <p class="hint" style="margin-top:22px">Louis zahlt als Kind überall den Erwachsenenpreis. Bei Ryanair und Eurowings zeigt die Buchung das Gepäck erst nach Eingabe der Namen, daher die Spanne. Nichts gebucht.</p></div>`)}

/* ---------- Mietwagen ---------- */
function slipHTML(c,hero){const g=Math.round(c.l/75);
 return `<div class="slip ${hero?'hero2':''}"><div class="hd"><span>Mietschein · ${T.iata} · ${T.kurz}</span>${c.best?st('Empfehlung','sun'):c.up?`<span class="chip plus">${esc(c.up)}</span>`:c.tag?st('Günstigster Kompakt-SUV'):`<span>${c.via}</span>`}</div>
 <div class="bd"><div><div class="nmr"><div><div class="nm">${esc(c.car)}</div><div class="who">${c.who} über ${c.via}</div></div>${hero?AUTO:''}</div>
 <div class="fields"><div><small>Abholung</small><span class="${c.loc==='Terminal'?'t':'s'}">${c.loc}</span></div><div><small>Getriebe</small>${c.gear}</div><div><small>Kaution · SB</small>${c.dep} · ${c.sb}</div><div><small>Kofferraum ${c.l} l</small><div class="gauge">${Array.from({length:8},(_,i)=>`<i class="${i<g?'f':''}"></i>`).join('')}</div></div></div>
 <p class="why2">${esc(c.note)}</p></div>
 <div style="display:flex;flex-direction:column"><span class="k">Ohne Selbstbeteiligung</span><span class="price" style="font-size:${hero?48:40}px">${eur(c.end)}</span>
 <div class="bar" style="margin-top:10px"><b style="width:${c.segs[0]/c.end*100}%"></b><s style="width:${(c.segs[1]||0)/c.end*100}%"></s></div>
 <div class="rc"><span><i style="background:#2c6fa3"></i>Preis mit Selbstbeteiligung<b>${eur(c.segs[0])}</b></span><span><i style="background:var(--sun)"></i>+ Rückerstattung der SB<b>${eur(c.segs[1]||0)}</b></span></div>
 <small class="chk" style="margin-top:10px">Preis geprüft ${T.geprueft}</small>
 <a class="lnk go" target="_blank" rel="noopener" href="${c.u}" style="margin-top:8px">Bei Check24 öffnen</a>${c.us?`<a class="lnk" target="_blank" rel="noopener" href="${c.us}" style="font-size:13px;color:var(--mut);margin-top:4px">Variante mit SB ansehen</a>`:''}</div></div></div>`}
function carView(){const grp=(g,t,s)=>{const l=C.filter(c=>c.g===g&&!c.best);return l.length?`<div class="grp"><h2 class="bc">${t}</h2><small>${s}</small></div><div class="mwgrid">${l.map(c=>slipHTML(c)).join('')}</div>`:''};
 return shell('car',`<div class="mw">${topbar('Mietwagen')}<div class="in pg"><h1 class="bc">Mietwagen in ${T.ankunft}, <span class="nw">${T.kurz}2027</span></h1>
 <p class="lead">${esc(T.autos.hinweis)} Hauptpreis immer ohne Selbstbeteiligung, darunter was es mit kosten würde.</p>
 <div class="std">${['Abholung am Flughafen','Voll/voll','Kostenlos stornierbar','Kaution per Kreditkarte','Glas, Reifen, Unterboden, Dach versichert','ohne Kindersitz und Zusatzfahrer'].map(t=>`<span>${ic('check')}${t}</span>`).join('')}</div>
 ${slipHTML(bestC,1)}
 ${grp('s','Gleiche Klasse','Kompakt-SUV, 400 bis 470 l')}${grp('u','Eine Klasse größer','mit Aufpreis zur Empfehlung')}${grp('d','Eine Klasse kleiner','zum Vergleich')}</div></div>`)}

/* ---------- Abstimmung ---------- */
function voteView(){const p=S.picks,n=p.length,v=S.vote;
 if(v&&!S.revote)return shell('vote',`${topbar('Abstimmung')}<div class="vt pg">${st(ic('check')+'Deine Stimme ist angekommen','ok')}<h1 class="bc">Danke, ${esc(v.name)}!</h1>
  <div class="box" style="max-width:560px"><span class="k">Deine Wahl ${v.fuer==='Unser Haushalt'?'für euren Haushalt':''}</span>${v.picks.map((x,i)=>`<div class="vrow2"><em>${i+1}</em><b>${esc(x)}</b><span class="sub">${3-i} ${3-i===1?'Punkt':'Punkte'}</span></div>`).join('')}
  <div class="pbtns"><a class="btn" href="#stay">Häuser ansehen</a><button class="btn ghost" data-act="revote">Meine Wahl ändern</button></div>
  <span class="sub">Jeder Name zählt nur einmal. Stimmst du neu ab, ersetzt das deine alte Wahl. ${API?'':'Bruno zählt aus und meldet sich mit dem Ergebnis.'}</span></div>${standHTML()}</div>`);
 const rest=H.filter(h=>!p.includes(h.n));
 const q=n===0?'Welches Haus ist dein Favorit?':n===1?'Und auf Platz 2?':n===2?'Bleibt Platz 3':'Fast fertig';
 return shell('vote',`${topbar('Abstimmung')}<div class="vt pg">
 <div class="prog">${[0,1,2,3].map(i=>`<i class="${i<n?'on':i===n?'now':''}"></i>`).join('')}</div>
 <div><span class="k">${n<3?'Schritt '+(n+1)+' von 3':'Name und abschicken'} · Platz 1 gibt 3 Punkte</span><h1 class="bc" style="margin-top:6px">${q}</h1></div>
 ${n?`<div class="picked">${p.map((x,i)=>`<span><em>${i+1}</em>${esc(x)}<button data-cut="${i}">ändern</button></span>`).join('')}</div>`:''}
 ${n<3?`<div class="qcards">${rest.map(h=>`<div class="qcard"><a class="im" href="#stay-${h.id}" aria-label="${esc(h.n)} ansehen"><img src="${h.ph(0)}" alt="" loading="lazy"><span class="pnum" style="background:${h.col}">${h.i+1}</span></a><div class="bdy"><h3 class="bc">${esc(h.n)}</h3><span class="sub">${esc(h.ort)}</span><div class="fx">${h.kv.filter(k=>FX[k[0]]).map(([k,x])=>`<span>${ic(FX[k])}${k==='Strand'?'Strand '+esc(x):esc(x)+' '+k}</span>`).join('')}</div><span class="price">${eur(h.preis)}</span>${h.bis?`<span class="exp2">${ic('clock')}Preis nur bis ${h.bis}</span>`:''}<button class="btn ${n===0?'sun':''}" data-pick="${esc(h.n)}">${n===0?'Das ist mein Favorit':'Auf Platz '+(n+1)}</button></div></div>`).join('')}</div>`:
 `<div class="box" style="max-width:520px"><label class="k" for="vname">Dein Name</label><input id="vname" class="vname" value="${esc(S.me||(v&&v.name)||'')}" autocomplete="given-name" placeholder="Vorname"><div id="vhint" class="vhint">${v?'Du hast schon als '+esc(v.name)+' abgestimmt. Abschicken ersetzt diese Stimme.':''}</div>
 <div class="pills" id="vfuer"><button class="pill ${S.fuer!=='Unser Haushalt'?'on':''}" data-fuer="Nur ich">Nur ich</button><button class="pill ${S.fuer==='Unser Haushalt'?'on':''}" data-fuer="Unser Haushalt">Für unseren Haushalt</button></div>
 <button class="btn sun" data-act="send" style="height:52px" ${S.sending?'disabled':''}>${S.sending?'<i class="spin"></i>Wird gesendet':'Abschicken'}</button><span class="sub" style="font-size:12.5px">Kein Konto nötig. Deine Stimme geht direkt an Bruno.</span></div>`}</div>`)}
function shake(sel){const e=$(sel);if(!e)return;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');e.focus({preventScroll:true})}
async function sendVote(){const nm=($('#vname').value||'').trim();if(!nm){$('#vhint').textContent='Bitte gib deinen Namen ein.';$('#vhint').className='vhint warn';shake('#vname');return}
 const fuer=S.fuer||'Nur ich',fm=T.form,q=new URLSearchParams({[fm.p1]:S.picks[0],[fm.p2]:S.picks[1],[fm.p3]:S.picks[2],[fm.fuer]:fuer,[fm.name]:nm,submit:'Submit'});
 S.me=nm;S.sending=true;route(true);
 try{await fetch(fm.url+'?'+q,{mode:'no-cors'});
  S.vote={name:nm,fuer,picks:S.picks.slice(),at:Date.now()};localStorage.setItem(VKEY,JSON.stringify(S.vote));S.revote=false;S.sending=false;S.picks=[];route(true);toast('Danke '+nm+', deine Stimme ist angekommen.');setTimeout(()=>loadStand(true),2500)}
 catch(e){S.sending=false;route(true);toast('Keine Verbindung. Bitte gleich nochmal versuchen.')}}

/* ---------- Wünsche ---------- */
const WI={'Wer fährt mit?':'users','Wann?':'cal',Unterkunft:'house',Pflicht:'check','Flüge':'plane','Gepäck':'bag',Mietwagen:'car'};
function wishView(){
 const wa=`<a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Wegweiser '+T.titel+': Ich würde gern etwas an den Wünschen ändern: ')}">${ic('edit')}Änderung per WhatsApp an Bruno</a>`;
 const form=API?`<div class="box wform"><h3 class="bc">Etwas ändern oder ergänzen?</h3>
 <div class="pills sm" id="wb">${['Unterkunft','Flüge','Mietwagen','Sonstiges'].map(b=>`<button class="pill ${S.wb===b?'on':''}" data-wb="${b}">${b}</button>`).join('')}</div>
 <textarea id="wtext" class="ta" placeholder="Zum Beispiel: Lieber ein Haus mit flachem Garten für die Kleinen"></textarea>
 <input id="wname" class="vname" placeholder="Dein Vorname" autocomplete="given-name" value="${esc(S.me||(S.vote&&S.vote.name)||'')}">
 <div id="whint" class="vhint"></div>
 <button class="btn sun" data-act="wsend" ${S.wsend?'disabled':''}>${S.wsend?'<i class="spin"></i>Wird gesendet':'Wunsch abschicken'}</button>
 <span class="sub" style="font-size:12.5px">Kein Konto nötig. Bruno sieht deinen Wunsch sofort, gesucht wird erst nach seinem Go.</span></div>
 ${S.wl&&S.wl.length?`<div class="wsec"><span class="k" style="display:block;margin-top:18px">Eingegangene Wünsche</span>${S.wl.slice().reverse().map(w=>`<div class="wrow"><span><small>${esc(w.bereich||'')} · ${esc(w.name||'ohne Namen')}</small><b>${esc(w.text)}</b></span></div>`).join('')}</div>`:''}`
 :`<div class="pbtns" style="margin-top:14px">${wa}</div>`;
 return shell('wish',`${topbar('Wünsche')}<div class="ws"><div><h1 class="bc" style="font-size:clamp(34px,4vw,44px)">Eure Wünsche</h1><p class="lead">Danach wurde gesucht. Soll sich etwas ändern, ${API?'schreib es hier rein':'sag es Bruno, dann wird neu gesucht'}.</p>
 <div class="wlist">${T.wuensche.map(([k,x])=>`<div>${ic(WI[k]||'check')}<span><small>${k}</small><b>${esc(x)}</b></span></div>`).join('')}</div></div>
 <div class="wside">${form}
 <div class="checks"><span>${ic('check')}Unterkünfte, Flüge und Mietwagen live geprüft ${T.geprueft}</span></div></div></div>`)}
async function sendWish(){const t=($('#wtext').value||'').trim(),nm=($('#wname').value||'').trim(),h=$('#whint');
 if(!t){h.textContent='Schreib kurz, was sich ändern soll.';h.className='vhint warn';shake('#wtext');return}
 S.me=nm||S.me;S.wsend=true;const b=$('[data-act=wsend]');b.disabled=true;b.innerHTML='<i class="spin"></i>Wird gesendet';
 try{const j=await api({a:'wunsch',reise:T.id,name:nm,bereich:S.wb,text:t});if(!j.ok)throw 0;
  S.wsend=false;S.wl=(S.wl||[]).concat([{name:nm,bereich:S.wb,text:t}]);route(true);toast('Danke'+(nm?' '+nm:'')+', dein Wunsch ist bei Bruno.');loadWishes(true)}
 catch(e){S.wsend=false;b.disabled=false;b.textContent='Wunsch abschicken';h.textContent='Hat nicht geklappt. Bitte gleich nochmal versuchen.';h.className='vhint warn'}}

/* ---------- Router ---------- */
function initCar(sel,cnt,thumbs){const s=$(sel);if(!s)return;const n=s.children.length;
 const upd=()=>{const i=Math.round(s.scrollLeft/s.clientWidth);if(cnt&&$(cnt))$(cnt).textContent=(i+1)+' / '+n;
  [i-1,i,i+1,i+2].forEach(k=>{const im=s.children[k]&&s.children[k].querySelector('img[data-src]');if(im){im.src=im.dataset.src;im.removeAttribute('data-src')}});
  if(thumbs)document.querySelectorAll(thumbs+' button').forEach((b,j)=>{b.classList.toggle('on',j===i);if(j===i)b.scrollIntoView({block:'nearest',inline:'nearest'})})};
 s.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd()}
const ORD=['start','q','home','wish','stay','stay-','fly','car','vote'];
const ordOf=r=>{if(/^q\d+$/.test(r))return 1+ +r.slice(1)/100;if(r.startsWith('stay-'))return 5;const i=ORD.indexOf(r);return i<0?0:i};
let lastR=null;
function route(quiet){const r=(location.hash||'#home').slice(1);
 const dir=lastR==null?0:Math.sign(ordOf(r)-ordOf(lastR));lastR=r;
 document.documentElement.dataset.dir=dir<0?'back':'fwd';
 if(!quiet&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&app.children.length){document.documentElement.classList.add('vtx');document.startViewTransition(()=>draw(r))}
 else draw(r,quiet)}
function draw(r,quiet){let html;
 if(r==='start')html=startView();
 else if(/^q\d+$/.test(r))html=qView(+r.slice(1));
 else if(r==='stay')html=stayView();
 else if(r.startsWith('stay-')&&H.some(h=>h.id===r.slice(5)))html=detView(r.slice(5));
 else if(r==='fly')html=flyView();
 else if(r==='car')html=carView();
 else if(r==='vote')html=voteView();
 else if(r==='wish')html=wishView();
 else html=homeView();
 const sh=app.querySelector('.shell'),m0=$('#main'),keep=quiet&&m0?m0.scrollTop:0;
 if(sh&&html.startsWith('<div class="shell">')){const t=document.createElement('div');t.innerHTML=html;
  sh.querySelector('.nav').replaceWith(t.querySelector('.nav'));app.querySelector('.tabs').replaceWith(t.querySelector('.tabs'));
  m0.replaceWith(t.querySelector('#main'));if(quiet)$('#main .view').style.animation='none'}
 else app.innerHTML=html;
 {const ta=$('.ta:not(#wtext)');if(ta)ta.value=S.txt}
 if(r.startsWith('stay-'))initCar('#dc','#dcn','#dt');
 const m=$('#main');if(m)m.scrollTop=keep;const l=$('.qa .l');if(l&&!quiet)l.scrollTop=0;
 if(r==='vote'||r==='home')loadStand();if(r==='wish')loadWishes();
 document.title=r==='start'||/^q/.test(r)?'Wegweiser':'Wegweiser · '+T.titel}
addEventListener('hashchange',()=>route());
app.addEventListener('click',e=>{const b=e.target.closest('button,[data-act]');if(!b)return;const d=b.dataset;
 if(d.g!==undefined){const n=+location.hash.slice(2)-1,g=Q[n].g[+d.g],arr=S.sel[n][+d.g],x=+d.x;
  if(g.m){const k=arr.indexOf(x);k<0?arr.push(x):arr.splice(k,1);arr.sort()}else{arr.length=0;arr.push(x)}
  const l=$('.qa .l'),sc=l.scrollTop;app.innerHTML=qView(n+1);$('.qa').classList.remove('view');{const ta=$('.ta');if(ta)ta.value=S.txt}$('.qa .l').scrollTop=sc;return}
 if(d.act==='take'){toast('Übernommen: 4 Abflughäfen, Gepäck wie zuletzt, Kompakt-SUV');return}
 if(d.car){const s=$(d.t);s.scrollBy({left:+d.car*s.clientWidth,behavior:'smooth'});return}
 if(d.th){const s=$('#dc');s.scrollTo({left:+d.th*s.clientWidth,behavior:'smooth'});return}
 if(d.fly){S.fly=d.fly;document.querySelectorAll('.t3').forEach(t=>t.classList.toggle('on',t.dataset.fly===d.fly));const bt=$('#bigtk');bt.innerHTML=tkHTML(F.find(f=>f.id===d.fly),1);bt.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});return}
 if(d.pick){S.picks.push(d.pick);route(true);$('#main').scrollTop=0;return}
 if(d.cut!==undefined){S.picks=S.picks.slice(0,+d.cut);route(true);return}
 if(d.fuer){S.fuer=d.fuer;document.querySelectorAll('#vfuer .pill').forEach(p=>p.classList.toggle('on',p===b));return}
 if(d.act==='send'){sendVote();return}
 if(d.wb){S.wb=d.wb;document.querySelectorAll('#wb .pill').forEach(p=>p.classList.toggle('on',p===b));return}
 if(d.act==='wsend'){sendWish();return}
 if(d.act==='qsend'){b.disabled=true;b.innerHTML='<i class="spin"></i>Wird gesendet';api({a:'wunsch',reise:'neu',name:S.me||'',bereich:'Neue Reise',text:wishText()}).then(j=>{if(!j.ok)throw 0;b.innerHTML='Abgeschickt';toast('Danke, deine Wünsche sind bei Bruno.')}).catch(()=>{b.disabled=false;b.textContent='Nochmal versuchen';toast('Hat nicht geklappt. Bitte gleich nochmal versuchen.')});return}
 if(d.act==='revote'){S.revote=true;S.picks=[];route(true);return}
});
app.addEventListener('input',e=>{const t=e.target;
 if(t.id==='ziel'){S.ziel=t.value.trim();const v=passVals(+location.hash.slice(2)),dd=destOf(v);document.querySelectorAll('.route b:last-of-type,.mini b:last-of-type').forEach(b=>{b.textContent=dd;b.classList.toggle('q',dd==='?')});const z=document.querySelectorAll('.pgrid div')[1];if(z)z.querySelector('b').outerHTML=S.ziel?`<b>${esc(S.ziel)}</b>`:'<b class="e">noch offen</b>';return}
 if(t.classList.contains('ta')&&t.id!=='wtext'){S.txt=t.value;return}
 if(t.id==='vname'){const h=$('#vhint'),nm=t.value.trim(),v=S.vote;const same=v&&key(v.name)===key(nm);h.className='vhint'+(same?' warn':'');h.textContent=same?nm+' hat schon abgestimmt. Abschicken ersetzt diese Stimme, es gibt keine zweite.':''}});
route(true);

})();
