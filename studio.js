const theoryPages = [[43,44], [44,45], [46,47,48,49,50], [50,51,52,53,54], [54,55,56,57], [57,58]];
function bookLink(page, text) {
  return '<a class="book-link" href="immagini/'+page+'.png" target="_blank" rel="noopener noreferrer" title="Apri il manuale in una nuova scheda">'+text+' ↗</a>';
}
function bookPages(n) {
  return '<div class="row no-print"><strong>Apri il Cutnell</strong> '+
    theoryPages[n-1].map(page=>bookLink(page,'p. '+page)).join(' ')+'</div>';
}
const main = document.querySelector('main');
const link = (route, label, style='') => '<a class="btn '+style+'" href="#'+route+'">'+label+'</a>';
const box = (title, body) => '<section class="paper"><h2>'+title+'</h2>'+body+'</section>';
const para = text => '<p>'+text+'</p>';
const label = text => '<p class="label">'+text+'</p>';
const reveal = (title,text) => '<details><summary>'+title+'</summary>'+para(text)+'</details>';
const comic = lines => '<div class="comic">'+lines.map((line,i)=>'<div class="speech"><span class="face" aria-hidden="true">'+(i%2?'−':'+')+'</span>'+para(line)+'</div>').join('')+'</div>';
function save(key,value) {
  try { localStorage.setItem('fisica5-'+key,value); } catch {}
}
function read(key) {
  try { return localStorage.getItem('fisica5-'+key); } catch { return null; }
}
for (const mode of ['dark','dsa']) {
  const button = document.getElementById(mode);
  function set(on) {
    document.body.classList.toggle(mode,on);
    button.setAttribute('aria-pressed',String(on));
  }
  set(read(mode)==='true');
  button.onclick=()=>{
    set(!document.body.classList.contains(mode));
    save(mode,button.getAttribute('aria-pressed'));
  };
}
const classe=document.getElementById('classe');
const classMeta = { '5CLL': '5CLL · Liceo linguistico', '5DSU': '5DSU · Scienze umane' };
function syncClassUI() {
  const code = classe.value === '5DSU' ? '5DSU' : '5CLL';
  const text = classMeta[code];
  document.querySelectorAll('[data-classe-testo]').forEach(el => { el.textContent = text; });
  save('classe', code);
}
const savedClass = read('classe');
if (savedClass === '5DSU' || savedClass === '1') classe.value = '5DSU';
else classe.value = '5CLL';
classe.onchange = syncClassUI;
syncClassUI();

let lesson=Number(read('lezione'))||1;
if (!lezioni[lesson-1]) lesson=1;

function home(){
  const routeRows = lezioni.map((l,i)=>{
    const casaTxt = l.casa ? l.casa[0] : '';
    const recTxt = l.recupero ? l.recupero[0]+' · '+l.recupero[1] : 'Ripeti il guidato';
    const sfidaTxt = l.sfida ? l.sfida[0]+' · '+l.sfida[1] : '';
    return `<tr><td><b><a href="#l${i+1}">L${i+1}</a></b><br><small>pp. ${l.pagine}</small></td>
      <td>${l.aula[0]} (${l.aula[1]})</td>
      <td>15′ studio + 20′ ${casaTxt} + 5′ corr.</td>
      <td>${recTxt}</td>
      <td>${sfidaTxt}</td></tr>`;
  }).join('');

  return '<section class="hero"><div>'+label('Cutnell · Capitolo 18 · pp. 43–58 · ' + classMeta[classe.value])+
    '<h1>Energia potenziale elettrica</h1>'+para('Dal lavoro di una forza al lampo di un flash. Sei lezioni da 55 minuti con esperimenti, problemi e correzioni.')+
    '<div class="row">'+link('prima','Prerequisiti')+link('l'+lesson,read('lezione')?'Riprendi L'+lesson+' →':'Inizia L1 →','primary')+'</div></div>'+
    comic(['Se faccio il doppio della strada, il campo lavora il doppio?','Dipende da dove arrivi. Proviamo con due percorsi!'])+'</section>'+
    '<div class="grid">'+lezioni.map((l,i)=>'<a class="tile" href="#l'+(i+1)+'">'+label('L'+(i+1)+'　·　pp. '+l.pagine)+'<h3>'+l.titolo+'</h3>'+para(l.domanda)+'</a>').join('')+'</div>'+
    '<section class="paper"><h2>Quadro della rotta · in classe e a casa</h2><p>Ogni lezione dura 55′ in classe e circa 40′ a casa (studio, esercizio e correzione). Gli esercizi di recupero e sfida sostituiscono parte del lavoro quando serve rispettare i tempi.</p>'+
    '<div class="route-table-wrap"><table class="route-table"><thead><tr><th>Lezione</th><th>In aula (autonomia)</th><th>Per casa (~40′)</th><th>Recupero</th><th>Sfida</th></tr></thead><tbody>'+routeRows+'</tbody></table></div></section>'+
    '<div class="row">'+link('registro','Registro degli esercizi e soluzioni')+link('mappa','Mappa e formule')+'</div>';
}

function basics(){
  return '<h1>Prima delle cariche</h1>'+box('1 · Il lavoro di una forza',
    para('Il lavoro misura il trasferimento di energia associato a una forza durante uno spostamento. Si misura in joule. Per una forza costante moltiplica i moduli della forza e dello spostamento per il coseno dell’angolo compreso.')+
    '<div class="law">L = F s cos θ</div>'+comic(['Spingo la cassa per 3 m con 5 N. Ho fatto 15 J!','Io sono l’attrito. Con 2 N in verso opposto tolgo 6 J.'])+
    para('La forza verticale del pavimento compie lavoro nullo nello spostamento orizzontale. Il lavoro totale sulla cassa è +9 J.'))+
    box('2 · Il bilancio dell’energia',para('L’energia cinetica è l’energia del moto. K = ½mv². Il lavoro totale di tutte le forze è sempre uguale alla variazione di K. La variazione si calcola sottraendo il valore iniziale da quello finale.')+
    para('Per una forza conservativa il lavoro dipende solo dagli estremi. A essa associamo un’energia potenziale U. Vicino al suolo, per il sistema Terra–oggetto, U = mgh rispetto alla quota zero scelta.')+
    '<div class="law">ΔK = L<sub>tot</sub>　　 ΔU = −L<sub>cons</sub></div>'+
    para('Un blocco scende da 8 J a 3 J di energia potenziale. Il peso compie +5 J. Se solo il peso compie lavoro, K cresce di 5 J. Se l’attrito compie −2 J, K cresce di 3 J e 2 J diventano energia termica.')+
    reveal('Quando K + U resta costante?','Quando il lavoro complessivo delle altre forze è nullo. In quel caso ΔK = −ΔU.'))+
    box('3 · Campo elettrico e Gauss · cap. 17, pp. 11–22',para(bookLink('cap17-20-21','Cutnell · pp. 20–21'))+para('Il campo di una sorgente puntiforme nel vuoto ha modulo E = k|Q|/r². Le linee escono dalle cariche positive ed entrano in quelle negative. In ogni punto la tangente indica la direzione del campo. Somma vettorialmente i campi delle singole sorgenti.')+
    para('Per un campo uniforme attraverso una superficie piana il flusso è Φ = EA cos φ. L’angolo φ è misurato rispetto alla normale. Per una superficie chiusa scegli la normale uscente. Gauss dà Φ totale = Q interna / ε₀.')+
    reveal('Una scatola vuota può essere attraversata dal campo?','Sì. In un campo uniforme il flusso entrante e quello uscente si compensano. Il flusso netto è nullo.')+
    para('Trasforma 2 μC e 20 cm in unità SI.')+soluzione('2 × 10⁻⁶ C e 0,20 m.'))+link('l1','Vai alla prima lezione →','primary');
}

function exercise(type,item){
  const [ref,prompt,answer]=item;
  const source=/^\d/.test(ref)?bookLink(parseInt(ref,10),'Cutnell · p. '+ref):ref;
  return '<article class="step question">'+label(type)+'<h3>'+source+'</h3>'+para(prompt)+soluzione(answer)+'</article>';
}

function mapView(){
  const svgMap = `<div class="map-svg-wrap"><svg class="map-svg" viewBox="0 0 820 310" role="img" aria-label="Mappa concettuale a due rami: ramo vettoriale (campo E, forza) e ramo scalare (lavoro, energia U, potenziale V) fino ai condensatori.">
    <defs><marker id="marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="currentColor"/></marker></defs>
    <g stroke="currentColor" stroke-width="2" fill="none" opacity=".65">
      <path d="M410 56 V80 H185 V104" marker-end="url(#marr)"/>
      <path d="M410 56 V80 H600 V104" marker-end="url(#marr)"/>
      <path d="M185 154 V196" marker-end="url(#marr)"/>
      <path d="M600 154 V175 H490 V196" marker-end="url(#marr)"/>
      <path d="M600 154 V175 H710 V196" marker-end="url(#marr)"/>
      <path d="M710 246 V266 H560" marker-end="url(#marr)"/>
      <path d="M185 246 V278 H330" marker-end="url(#marr)"/>
    </g>
    <g class="map-node" data-branch="all"><rect x="295" y="10" width="230" height="46" rx="10"/><text class="mn-title" x="410" y="30">Cariche sorgenti Q</text><text class="mn-sub" x="410" y="47">Segno, valore e posizione</text></g>
    <g class="map-node vec" data-branch="vec"><rect x="70" y="104" width="230" height="50" rx="10"/><text class="mn-title" x="185" y="125">Campo E = F/q₀ (vettore)</text><text class="mn-sub" x="185" y="143">Somma vettoriale · Gauss Φ = Q/ε₀</text></g>
    <g class="map-node vec" data-branch="vec"><rect x="70" y="196" width="230" height="50" rx="10"/><text class="mn-title" x="185" y="217">Forza elettrica F = q₀E</text><text class="mn-sub" x="185" y="235">Verso = E se q₀ &gt; 0, opposto se q₀ &lt; 0</text></g>
    <g class="map-node sca" data-branch="sca"><rect x="485" y="104" width="230" height="50" rx="10"/><text class="mn-title" x="600" y="125">Energia U e Lavoro (scalari)</text><text class="mn-sub" x="600" y="143">L = −ΔU · Coppie Uᵢⱼ = kqᵢqⱼ/rᵢⱼ</text></g>
    <g class="map-node sca" data-branch="sca"><rect x="385" y="196" width="210" height="50" rx="10"/><text class="mn-title" x="490" y="217">Potenziale V = U/q₀</text><text class="mn-sub" x="490" y="235">Somma scalare V = Σ kq/r</text></g>
    <g class="map-node sca" data-branch="sca"><rect x="610" y="196" width="200" height="50" rx="10"/><text class="mn-title" x="710" y="217">ΔV e Equipotenziali</text><text class="mn-sub" x="710" y="235">ΔV = −L/q₀ · E ⊥ equipotenziali</text></g>
    <g class="map-node cap" data-branch="cap"><rect x="330" y="254" width="230" height="48" rx="10"/><text class="mn-title" x="445" y="274">Condensatore C = Q/V</text><text class="mn-sub" x="445" y="292">C = ε₀εᵣA/d · U = ½QV = ½CV²</text></g>
  </svg></div>`;

  const zeros = `<div class="zero-cards">
    <section class="paper"><h3>Φ<sub>S</sub>(E) = 0</h3><p><b>Carica interna netta nulla.</b> Sulla superficie può comunque esistere campo elettrico (carica esterna).</p></section>
    <section class="paper"><h3>V = 0</h3><p><b>Potenziale nullo al centro del dipolo (+q, −q).</b> I campi delle due cariche puntano entrambi verso −q: E ≠ 0.</p></section>
    <section class="paper"><h3>E = 0</h3><p><b>Campo nullo tra cariche uguali (+q, +q).</b> Le frecce si cancellano, ma i potenziali si sommano: V &gt; 0.</p></section>
  </div>`;

  return '<h1>Mappa concettuale e formulario</h1>'+para('Dalle cariche sorgenti nascono due descrizioni complementari: il <b>ramo vettoriale</b> (campo e forza) e il <b>ramo scalare</b> (energia e potenziale), che si uniscono nello studio dei condensatori.')+
    '<div class="map-filters no-print" role="group" aria-label="Filtra rami della mappa"><button type="button" data-branch="all" aria-pressed="true">Mostra tutto</button><button type="button" data-branch="vec" aria-pressed="false">Ramo vettoriale (E, F)</button><button type="button" data-branch="sca" aria-pressed="false">Ramo scalare (U, V)</button><button type="button" data-branch="cap" aria-pressed="false">Condensatori (C, U)</button></div>'+
    svgMap + zeros +
    '<div class="grid">'+lezioni.map((l,i)=>'<a class="tile" href="#l'+(i+1)+'"><h3>L'+(i+1)+' · '+l.titolo+'</h3><div class="law">'+l.legge+'</div>'+para(l.lettura)+'</a>').join('')+'</div>';
}

function wireMapFilters() {
  const btns = [...document.querySelectorAll('.map-filters button')];
  const nodes = [...document.querySelectorAll('.map-node')];
  btns.forEach(btn => btn.onclick = () => {
    const b = btn.dataset.branch;
    btns.forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
    nodes.forEach(n => {
      const nb = n.dataset.branch;
      const keep = b === 'all' || nb === 'all' || nb === b;
      n.classList.toggle('map-dim', !keep);
    });
  });
}

const deck = lezioni.flatMap((l, i) => [
  { lesson: i + 1, q: l.orale[0], a: l.orale[1], hook: l.aggancio || '' },
  { lesson: i + 1, q: 'Quale relazione usi per ' + l.titolo.toLowerCase() + '?', a: l.legge + '<br>' + l.lettura, hook: l.aggancio || '' },
  { lesson: i + 1, q: l.flashExtra[0], a: l.flashExtra[1], hook: l.flashExtra[2] || '' }
]);
const reviewSet = new Set();
let current = 0, cardFilter = 'all';

function cards() {
  const filtered = deck.map((c, idx) => ({ ...c, idx })).filter(c =>
    cardFilter === 'all' ? true : cardFilter === 'review' ? reviewSet.has(c.idx) : c.lesson === Number(cardFilter)
  );
  if (current >= filtered.length) current = 0;

  const filterBar = `<div class="flash-filters no-print" role="group" aria-label="Filtra flashcard">
    <button type="button" data-f="all" aria-pressed="${cardFilter === 'all'}">Tutte (${deck.length})</button>
    ${[1,2,3,4,5,6].map(n => `<button type="button" data-f="${n}" aria-pressed="${cardFilter === String(n)}">L${n}</button>`).join('')}
    <button type="button" data-f="review" aria-pressed="${cardFilter === 'review'}">Da ripassare (${reviewSet.size})</button>
  </div>`;

  if (!filtered.length) {
    main.innerHTML = '<h1>Flashcard</h1>' + filterBar + box('Nessuna carta da ripassare', para('Non hai ancora segnato carte in questo filtro. Torna su «Tutte» per proseguire.'));
    main.querySelectorAll('.flash-filters button').forEach(b => b.onclick = () => { cardFilter = b.dataset.f; current = 0; cards(); });
    return;
  }

  const item = filtered[current];
  const isRev = reviewSet.has(item.idx);
  const printQuestions = '<ol class="flash-print-list">' + deck.map(c => '<li><strong>L' + c.lesson + ':</strong> ' + c.q + '</li>').join('') + '</ol>';

  main.innerHTML = '<h1>Flashcard</h1>' + filterBar +
    label('L' + item.lesson + ' · Carta ' + (current + 1) + ' di ' + filtered.length + ' · Da ripassare: ' + reviewSet.size) +
    '<section class="card no-print"><p id="face">' + item.q + '</p><div id="hook" class="flash-hook" hidden>Per ricordare · ' + item.hook + '</div><div class="row"><button id="flip" type="button">Gira la carta (Spazio)</button><button id="mark" type="button" aria-pressed="' + isRev + '">' + (isRev ? 'Segnata da ripassare ✓' : 'Segna da ripassare') + '</button></div></section>' +
    '<div class="row no-print"><button id="prev" type="button">← Precedente</button>' + link('l' + item.lesson, 'Ripassa la teoria L' + item.lesson) + '<button id="next" type="button">Successiva →</button><button type="button" onclick="window.print()">Stampa domande</button></div>' +
    printQuestions;

  const faceEl = document.getElementById('face');
  const hookEl = document.getElementById('hook');
  impaginaFisica(faceEl);
  let back = false;
  function flipCard() {
    back = !back;
    faceEl.innerHTML = back ? item.a : item.q;
    hookEl.hidden = !back || !item.hook;
    impaginaFisica(faceEl);
  }
  document.getElementById('flip').onclick = flipCard;
  document.getElementById('mark').onclick = () => {
    if (reviewSet.has(item.idx)) reviewSet.delete(item.idx); else reviewSet.add(item.idx);
    cards();
  };
  document.getElementById('prev').onclick = () => { current = (current - 1 + filtered.length) % filtered.length; cards(); };
  document.getElementById('next').onclick = () => { current = (current + 1) % filtered.length; cards(); };
  main.querySelectorAll('.flash-filters button').forEach(b => b.onclick = () => { cardFilter = b.dataset.f; current = 0; cards(); });
}

const exam = [
  ['Il peso compie 12 J e l’attrito −4 J. Calcola ΔK in J.', 8, 'Somma i lavori: ΔK = 12 − 4 = 8 J.'],
  ['Una carica +3 μC avanza di 20 cm nel verso di E = 100 N/C. Calcola ΔU in μJ.', -60, 'L = qEΔx = +60 μJ, quindi ΔU = −L = −60 μJ.'],
  ['Due cariche +2 μC e −2 μC distano 0,4 m (k ≈ 9 × 10⁹ o 8,99 × 10⁹ SI). Trova U in mJ con zero all’infinito.', -90, 'U = kq₁q₂/r ≈ −90 mJ (o −89,9 mJ con k = 8,99×10⁹).'],
  ['Spostando lentamente +4 μC il lavoro esterno è 80 μJ. Calcola ΔV in V.', 20, 'ΔK trascurabile ⇒ ΔU = +80 μJ e ΔV = ΔU/q = 80 μJ / 4 μC = +20 V.'],
  ['Un elettrone si muove da 5 V a 25 V. Calcola ΔU in eV.', -20, 'La carica è −e e ΔV = +20 V: ΔU = (−e)(+20 V) = −20 eV.'],
  ['Due punti A e B sono sulla stessa equipotenziale a 70 V. Quanto vale il lavoro del campo da A a B in J?', 0, 'ΔV = 0 V, quindi L = −qΔV = 0 J.'],
  ['Due piastre hanno area 0,02 m² e distanza 2 mm (ε₀ = 8,85 × 10⁻¹² F/m). Calcola C nel vuoto in pF.', 88.5, 'C = ε₀A/d = 8,85 × 10⁻¹¹ F = 88,5 pF.'],
  ['Un condensatore isolato è a 12 V. La sua capacità triplica. Calcola la tensione finale in V.', 4, 'Q resta costante: V₂ = Q/C₂ = V₁/3 = 12 V / 3 = 4 V.'],
  ['Un condensatore da 20 μF viene caricato a 10 V. Quanta energia contiene in mJ?', 1, 'U = ½CV² = ½ × 20 × 10² μJ = 1000 μJ = 1 mJ.']
];

const conceptualExam = [
  {
    q: 'Al centro tra due cariche +q e −q (dipolo simmetrico, zero all’infinito), come sono potenziale V e campo E?',
    opts: ['V = 0 ed E = 0', 'V = 0 ma E ≠ 0 (punta verso −q)', 'E = 0 ma V ≠ 0'],
    correct: 1,
    exp: 'I potenziali scalari sono opposti e si annullano; i campi vettoriali di +q e −q puntano entrambi verso −q e si sommano.'
  },
  {
    q: 'Una sfera metallica isolata in equilibrio elettrostatico è a potenziale costante +120 V. Quanto vale il campo E nel metallo?',
    opts: ['E = 0 ovunque all’interno', 'E è costante e diverso da zero', 'E cresce verso il centro'],
    correct: 0,
    exp: 'Se V è costante nel conduttore, ΔV = 0 tra qualsiasi coppia di punti interni e in equilibrio elettrostatico E = 0.'
  },
  {
    q: 'Un elettrone parte da fermo in un campo elettrostatico uniforme E. Verso quali potenziali inizia a muoversi?',
    opts: ['Verso potenziali minori', 'Verso potenziali maggiori', 'Rimane su una superficie equipotenziale'],
    correct: 1,
    exp: 'Avendo carica negativa (−e), subisce forza opposta a E. Poiché E punta verso V minori, l’elettrone accelera verso V maggiori.'
  }
];

function checkNumWithDiagnosis(raw, expected, explanation) {
  if (raw === '') return { ok: false, msg: 'Risposta mancante. ' + explanation };
  const val = Number(raw);
  if (Number.isNaN(val)) return { ok: false, msg: 'Inserisci un numero valido. ' + explanation };
  const tol = Math.max(0.05, Math.abs(expected) * 0.02);
  if (Math.abs(val - expected) <= tol) return { ok: true, msg: 'Corretto! ' + explanation };
  if (expected !== 0 && Math.abs(val + expected) <= tol) {
    return { ok: false, msg: 'Controlla il segno (+ / −)! ' + explanation };
  }
  if (expected !== 0) {
    const ratio = Math.abs(val / expected);
    if ([1e3, 1e-3, 1e6, 1e-6, 10, 0.1, 100, 0.01].some(f => Math.abs(ratio - f) < f * 0.05)) {
      return { ok: false, msg: 'Controlla l’unità di misura o i prefissi (potenza di 10)! ' + explanation };
    }
  }
  return { ok: false, msg: 'Da rivedere. ' + explanation };
}

function quiz(test) {
  const list = test ? exam : lezioni.map(l => l.prova);
  const mcHtml = test ? '<h2 style="margin-top:1.5rem">Quesiti concettuali</h2>' + conceptualExam.map((item, j) =>
    `<section class="step question" data-mc="${j}"><strong>${list.length + j + 1}.</strong> ${item.q}<div class="mc-options">` +
    item.opts.map((opt, k) => `<label class="mc-opt"><input type="radio" name="mc${j}" value="${k}"> <span>${opt}</span></label>`).join('') +
    `</div><output aria-live="polite"></output></section>`
  ).join('') : '';

  main.innerHTML = '<h1>' + (test ? 'Simulazione verifica' : 'Allenamento') + '</h1>' +
    para(test ? '55 minuti · 9 quesiti numerici e 3 concettuali originali. Scrivi i passaggi sul quaderno e inserisci i risultati nelle unità richieste. Dopo la prova confrontati con ' + bookLink(78, 'il Cutnell a p. 78') + '.' : 'Una domanda per lezione. Inserisci il risultato numerico e clicca «Controlla» per una verifica immediata.') +
    list.map(([q], i) => '<section class="step question"><label for="q' + i + '"><strong>' + (i + 1) + '.</strong> ' + q + '</label><p></p><input id="q' + i + '" inputmode="decimal" placeholder="Risultato">' + (test ? '' : ' <button type="button" data-check="' + i + '">Controlla</button>') + '<output aria-live="polite"></output></section>').join('') +
    mcHtml +
    '<div class="row no-print"><button type="button" id="all" class="primary">Correggi tutto</button><button type="button" onclick="window.print()">Stampa consegne</button></div><output id="score" aria-live="polite"></output>';

  function checkNum(i) {
    const input = document.getElementById('q' + i);
    const value = input.value.trim().replace(',', '.').replace('−', '-');
    const res = checkNumWithDiagnosis(value, list[i][1], list[i][2]);
    const out = input.closest('section').querySelector('output');
    out.textContent = res.msg;
    impaginaFisica(out);
    return res.ok;
  }

  function checkMc(j) {
    const sec = main.querySelector(`[data-mc="${j}"]`);
    const sel = sec.querySelector('input:checked');
    const out = sec.querySelector('output');
    if (!sel) {
      out.textContent = 'Scegli una risposta. ' + conceptualExam[j].exp;
      return false;
    }
    const ok = Number(sel.value) === conceptualExam[j].correct;
    out.textContent = (ok ? 'Corretto! ' : 'Da rivedere. ') + conceptualExam[j].exp;
    return ok;
  }

  main.querySelectorAll('[data-check]').forEach(button => button.onclick = () => {
    const idx = Number(button.dataset.check);
    const val = document.getElementById('q' + idx).value.trim();
    if (val !== '') checkNum(idx);
    else chiediTentativo(() => checkNum(idx));
  });

  document.getElementById('all').onclick = () => {
    const allFilled = list.every((_, i) => document.getElementById('q' + i).value.trim() !== '');
    const runAll = () => {
      const numScore = list.filter((_, i) => checkNum(i)).length;
      const mcScore = test ? conceptualExam.filter((_, j) => checkMc(j)).length : 0;
      const tot = list.length + (test ? conceptualExam.length : 0);
      document.getElementById('score').textContent = (numScore + mcScore) + ' risposte corrette su ' + tot + '.';
    };
    if (allFilled) runAll();
    else chiediTentativo(runAll);
  };

  main.oninput = e => {
    e.target.closest('section')?.querySelector('output')?.replaceChildren();
    document.getElementById('score')?.replaceChildren();
  };
}

function render() {
  main.oninput = null;
  const hash = location.hash.slice(1) || 'inizio';
  const route = hash === 'studio' ? 'l' + lesson : hash;
  const match = route.match(/^l([1-6])(?:-([012]))?$/);
  document.querySelectorAll('nav a').forEach(a => {
    if (a.hash === '#' + (match ? 'studio' : route)) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (match) {
    main.innerHTML = study(Number(match[1]), Number(match[2] || 0));
    if (!match[2] || match[2] === '0') window.laboratorio(document.getElementById('animazione'), lesson);
    if (document.getElementById('sacco')) animaZaino();
    if (match[2] === '1') mostraPassi(lesson);
    if (match[2] === '1') window.montaLab(document.getElementById('lab'), lesson);
  } else if (route === 'carte') cards();
  else if (route === 'verifica' || route === 'allenamento') quiz(route === 'verifica');
  else if (route === 'registro') main.innerHTML = '<h1>Registro degli esercizi</h1>' + lezioni.map((l, i) => '<h2>L' + (i + 1) + ' · ' + l.titolo + '</h2>' + assignments(l, i + 1)).join('');
  else if (route === 'mappa') { main.innerHTML = mapView(); wireMapFilters(); }
  else main.innerHTML = route === 'prima' ? basics() : home();
  impaginaFisica(main);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();

// Impaginazione locale delle formule, anche dopo il cambio di scheda o passaggio.
function impaginaFisica(root) {
  const superSet = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻', subSet = '₀₁₂₃₄₅₆₇₈₉ₓᵣᵢ';
  const esc = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const notation = s => esc(s).replace(/V([ᴬᴮ])/g, (_, x) => '<i>V</i><sub>' + (x === 'ᴬ' ? 'A' : 'B') + '</sub>').replace(/Q interna/g, 'Q<sub>int</sub>').replace(/L del campo/g, 'L<sub>campo</sub>').replace(/V A =/g, 'V<sub>A</sub> =').replace(/([PELU]) (media|ceduta|esterno|campo|iniziale|finale)(?= [=−+≈]|$)/g, '$1<sub>$2</sub>')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, v => '<sup>' + Array.from(v, x => '0123456789−'[superSet.indexOf(x)]).join('') + '</sup>')
    .replace(/[₀₁₂₃₄₅₆₇₈₉ₓᵣᵢ]+/g, v => '<sub>' + Array.from(v, x => '0123456789xri'[subSet.indexOf(x)]).join('') + '</sub>');
  const frac = (a, b) => '<span class="rapporto" role="math" aria-label="' + esc(a + ' diviso ' + b).replaceAll('"', '&quot;') + '"><span>' + notation(a) + '</span><span>' + notation(b) + '</span></span>';
  const pattern = /½|(\(8,99 × 10⁹\)\(1,60 × 10⁻¹⁹\)²|\(7,0 × 10⁻⁶ F\)\(1,0 × 10⁻⁵ m\)|9 × 10⁹ × (?:4 × )?10⁻¹²|4 × 3|Q interna|L del campo|k\|Q\||kQq₀|kQᵢ|k q₁ q₂|εᵣ ε₀ A|QV|V₁|V|\[?9 × 10⁹ × \(2 × 10⁻⁶\) × \(−[34] × 10⁻⁶\)\]?|8,85 × 10⁻¹² × 0,010|9 × 10⁹ × 4 × 10⁻⁹|kq₁q₂|kq²|kq|ke²|kQ|ε₀A|ΔV|ΔU|Q²|Q₂|Q|E ceduta|E|U|L|F|q|V₁r₁|U₁r₁|U₁C₁|2U|\(−60 V\)|\d+(?:,\d+)? (?:μJ|μC|V|J)|\d+(?:,\d+)?|\([^()=;]{1,28}\)) *\/ *(\[\(8,85 × 10⁻¹² F\/m\)\(1,5 m²\)\]|r[₁₂ᵢ²]?|C[₁₂]?|V|E|q₀?|ε₀|Δx|Δt|d|s|k|e|\(2C\)|\([^()=;]{1,28}\)|\d+(?:,\d+)?(?: (?:μC|μF|m|s|V)\b)?)/g;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const host = node.parentElement;
    if (!host || host.closest('#animazione,svg,button,select,script,style,textarea,.formulaLocale,sub,sup,math,a,summary')) continue;
    const s = node.data;
    if (!/[½/⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉ₓᵣᵢ]|V[ᴬᴮ]|P media|E ceduta/.test(s)) continue;
    let html = '', pos = 0;
    for (const m of s.matchAll(pattern)) {
      let [all, a, b] = m;
      if (a && /[a-zA-ZÀ-ž]/.test(s[m.index - 1] || '') && a.length === 1) continue;
      html += notation(s.slice(pos, m.index));
      if (!a) html += frac('1', '2');
      else {
        if (a.startsWith('[9 ×') && !a.endsWith(']') && s[m.index + all.length] === ']') { a = a.slice(1); all += ']'; }
        if (a.startsWith('[') && a.endsWith(']')) a = a.slice(1, -1);
        if (/√[([]$/.test(s.slice(0, m.index)) && ')]'.includes(s[m.index + all.length])) {
          html = html.slice(0, -2) + '<span class="radice"><span>√</span><span>' + frac(a, b) + '</span></span>'; all += ']';
        } else html += frac(a, b);
      }
      pos = m.index + all.length;
    }
    html += notation(s.slice(pos));
    if (html === esc(s)) continue;
    const span = document.createElement('span'); span.className = 'formulaLocale'; span.innerHTML = html; node.replaceWith(span);
  }
}
