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
classe.selectedIndex=read('classe')==='1'?1:0;
classe.onchange=()=>save('classe',classe.selectedIndex);
let lesson=Number(read('lezione'))||1;
if (!lezioni[lesson-1]) lesson=1;
function home(){
  return '<section class="hero"><div>'+label('Cutnell · Capitolo 18 · pp. 43–58')+
    '<h1>Energia potenziale elettrica</h1>'+para('Dal lavoro di una forza al lampo di un flash. Sei lezioni con esperimenti, problemi e correzioni.')+
    '<div class="row">'+link('prima','Prerequisiti')+link('l'+lesson,read('lezione')?'Riprendi L'+lesson+' →':'Inizia L1 →','primary')+'</div></div>'+
    comic(['Se faccio il doppio della strada, il campo lavora il doppio?','Dipende da dove arrivi. Proviamo con due percorsi!'])+'</section>'+
    '<div class="grid">'+lezioni.map((l,i)=>'<a class="tile" href="#l'+(i+1)+'">'+label('L'+(i+1)+'　·　pp. '+l.pagine)+'<h3>'+l.titolo+'</h3>'+para(l.domanda)+'</a>').join('')+'</div>'+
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
  return '<h1>Dal lavoro al condensatore</h1>'+para('Forza → lavoro → variazione di energia → energia per coulomb → tensione → energia accumulata')+
    '<div class="grid">'+lezioni.map((l,i)=>'<a class="tile" href="#l'+(i+1)+'"><h3>'+l.titolo+'</h3><div class="law">'+l.legge+'</div>'+para(l.lettura)+'</a>').join('')+'</div>';
}
const deck=lezioni.flatMap((l,i)=>[[l.orale[0],l.orale[1],i+1],['Quale relazione usi per '+l.titolo.toLowerCase()+'?',l.legge+'<br>'+l.lettura,i+1]]);
let current=0;
function cards(){
  const [question,answer,n]=deck[current];
  main.innerHTML='<h1>Flashcard</h1>'+label('L'+n+' · Carta '+(current+1)+' di '+deck.length)+'<section class="card"><p id="face">'+question+'</p><button id="flip">Gira la carta</button></section><div class="row"><button id="prev">← Precedente</button>'+link('l'+n,'Ripassa la teoria')+'<button id="next">Successiva →</button></div>';
  impaginaFisica(document.getElementById('face'));
  let back=false;
  document.getElementById('flip').onclick=()=>{
    back=!back;
    document.getElementById('face').innerHTML=back?answer:question; impaginaFisica(document.getElementById('face'));
  };
  for(const [id,d] of [['prev',-1],['next',1]])document.getElementById(id).onclick=()=>{current=(current+d+deck.length)%deck.length;cards();};
}
const exam=[
 ['Il peso compie 12 J e l’attrito −4 J. Calcola ΔK in J.',8,'Somma i lavori. ΔK = 12 − 4 = 8 J.'],
 ['Una carica +3 μC avanza di 20 cm nel verso di E = 100 N/C. Calcola ΔU in μJ.',-60,'L = qEΔx = 60 μJ. ΔU = −60 μJ.'],
 ['Due cariche +2 μC e −2 μC distano 0,4 m. Usa k = 9 × 10⁹ in unità SI. Trova U in mJ con zero all’infinito.',-90,'U = kq₁q₂/r = −9 × 10⁹ × 4 × 10⁻¹² / 0,4 J = −90 mJ.'],
 ['Spostando lentamente +4 μC il lavoro esterno è 80 μJ. Calcola ΔV in V.',20,'ΔK è trascurabile. ΔU = 80 μJ e ΔV = ΔU/q = 80 μJ / 4 μC = 20 V.'],
 ['Un elettrone si muove da 5 a 25 V. Calcola ΔU in eV.',-20,'La carica è −e. Il salto di 20 V dà −20 eV.'],
 ['Due punti A e B sono a 70 V. Quanto vale il lavoro del campo da A a B in J?',0,'ΔV = 0 e quindi L = 0.'],
 ['Due piastre hanno area 0,02 m² e distanza 2 mm. Usa ε₀ = 8,85 × 10⁻¹² F/m. Calcola C nel vuoto in pF.',88.5,'C = ε₀A/d = 8,85 × 10⁻¹¹ F = 88,5 pF.'],
 ['Un condensatore isolato è a 12 V. La sua capacità triplica. Calcola la tensione finale in V.',4,'Q resta costante. V₂ = Q/C₂ = V₁/3 = 12 V / 3 = 4 V.'],
 ['Un condensatore da 20 μF viene caricato a 10 V. Quanta energia contiene in mJ?',1,'U = ½CV² = ½ × 20 × 100 μJ = 1000 μJ = 1 mJ.']
];
function quiz(test){
  const list=test?exam:lezioni.map(l=>l.prova);
  main.innerHTML='<h1>'+(test?'Simulazione verifica':'Allenamento')+'</h1>'+para(test?'55 minuti · 9 quesiti originali. Scrivi i passaggi sul quaderno e inserisci i risultati nelle unità richieste. Dopo la prova confrontati con '+bookLink(78,'il Cutnell a p. 78')+'.':'Una domanda per lezione. Scrivi il numero, poi controlla il ragionamento.')+
    list.map(([q],i)=>'<section class="step question"><label for="q'+i+'"><strong>'+(i+1)+'.</strong> '+q+'</label><p></p><input id="q'+i+'" inputmode="decimal" placeholder="Risultato">'+(test?'':' <button data-check="'+i+'">Controlla</button>')+'<output aria-live="polite"></output></section>').join('')+
    '<div class="row"><button id="all" class="primary">Correggi tutto</button><button onclick="window.print()">Stampa consegne</button></div><output id="score" aria-live="polite"></output>';
  function check(i){
    const input=document.getElementById('q'+i);
    const value=input.value.trim().replace(',','.');
    const correct=value!=='' && Math.abs(Number(value)-list[i][1])<0.00001;
    input.closest('section').querySelector('output').textContent=(correct?'Corretto. ':value?'Da rivedere. ':'Risposta mancante. ')+list[i][2];
    impaginaFisica(input.closest('section').querySelector('output'));
    return correct;
  }
  main.querySelectorAll('[data-check]').forEach(button=>button.onclick=()=>chiediTentativo(()=>check(Number(button.dataset.check))));
  document.getElementById('all').onclick=()=>chiediTentativo(()=>{
    const score=list.filter((_,i)=>check(i)).length;
    document.getElementById('score').textContent=score+' risposte corrette su '+list.length+'.';
  });
  main.oninput=e=>{
    e.target.closest('section')?.querySelector('output')?.replaceChildren();
    document.getElementById('score')?.replaceChildren();
  };
}
function render(){
  main.oninput=null;
  const hash=location.hash.slice(1)||'inizio';
  const route=hash==='studio'?'l'+lesson:hash;
  const match=route.match(/^l([1-6])(?:-([012]))?$/);
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+(match?'studio':route))a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(match){
    main.innerHTML=study(Number(match[1]),Number(match[2]||0));
    if(!match[2]||match[2]==='0')window.laboratorio(document.getElementById('animazione'),lesson);
    if(document.getElementById('sacco'))animaZaino();
    if(match[2]==='1')mostraPassi(lesson);
    if(match[2]==='1')window.montaLab(document.getElementById('lab'),lesson);
  }else if(route==='carte')cards();
  else if(route==='verifica'||route==='allenamento')quiz(route==='verifica');
  else if(route==='registro')main.innerHTML='<h1>Registro degli esercizi</h1>'+lezioni.map((l,i)=>'<h2>L'+(i+1)+' · '+l.titolo+'</h2>'+assignments(l,i+1)).join('');
  else main.innerHTML=route==='prima'?basics():route==='mappa'?mapView():home();
  impaginaFisica(main); window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();

// Impaginazione locale delle formule, anche dopo il cambio di scheda o passaggio.
function impaginaFisica(root){
 const superSet='⁰¹²³⁴⁵⁶⁷⁸⁹⁻',subSet='₀₁₂₃₄₅₆₇₈₉ₓᵣᵢ';
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const notation=s=>esc(s).replace(/V([ᴬᴮ])/g,(_,x)=>'<i>V</i><sub>'+(x==='ᴬ'?'A':'B')+'</sub>').replace(/Q interna/g,'Q<sub>int</sub>').replace(/L del campo/g,'L<sub>campo</sub>').replace(/V A =/g,'V<sub>A</sub> =').replace(/([PELU]) (media|ceduta|esterno|campo|iniziale|finale)(?= [=−+≈]|$)/g,'$1<sub>$2</sub>')
 .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,v=>'<sup>'+Array.from(v,x=>'0123456789−'[superSet.indexOf(x)]).join('')+'</sup>')
 .replace(/[₀₁₂₃₄₅₆₇₈₉ₓᵣᵢ]+/g,v=>'<sub>'+Array.from(v,x=>'0123456789xri'[subSet.indexOf(x)]).join('')+'</sub>');
 const frac=(a,b)=>'<span class="rapporto" role="math" aria-label="'+esc(a+' diviso '+b).replaceAll('"','&quot;')+'"><span>'+notation(a)+'</span><span>'+notation(b)+'</span></span>';
 const pattern=/½|(\(8,99 × 10⁹\)\(1,60 × 10⁻¹⁹\)²|\(7,0 × 10⁻⁶ F\)\(1,0 × 10⁻⁵ m\)|9 × 10⁹ × (?:4 × )?10⁻¹²|4 × 3|Q interna|L del campo|k\|Q\||kQq₀|kQᵢ|k q₁ q₂|εᵣ ε₀ A|QV|V₁|V|\[?9 × 10⁹ × \(2 × 10⁻⁶\) × \(−[34] × 10⁻⁶\)\]?|8,85 × 10⁻¹² × 0,010|9 × 10⁹ × 4 × 10⁻⁹|kq₁q₂|kq²|kq|ke²|kQ|ε₀A|ΔV|ΔU|Q²|Q₂|Q|E ceduta|E|U|L|F|q|V₁r₁|U₁r₁|U₁C₁|2U|\(−60 V\)|\d+(?:,\d+)? (?:μJ|μC|V|J)|\d+(?:,\d+)?|\([^()=;]{1,28}\)) *\/ *(\[\(8,85 × 10⁻¹² F\/m\)\(1,5 m²\)\]|r[₁₂ᵢ²]?|C[₁₂]?|V|E|q₀?|ε₀|Δx|Δt|d|s|k|e|\(2C\)|\([^()=;]{1,28}\)|\d+(?:,\d+)?(?: (?:μC|μF|m|s|V)\b)?)/g;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){
 const host=node.parentElement;
 if(!host||host.closest('#animazione,svg,button,select,script,style,textarea,.formulaLocale,sub,sup,math,a,summary'))continue;
 const s=node.data;
 if(!/[½/⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉ₓᵣᵢ]|V[ᴬᴮ]|P media|E ceduta/.test(s))continue;
 let html='',pos=0;
 for(const m of s.matchAll(pattern)){
 let [all,a,b]=m;
 if(a && /[a-zA-ZÀ-ž]/.test(s[m.index-1]||'') && a.length===1)continue;
 html+=notation(s.slice(pos,m.index));
 if(!a)html+=frac('1','2');
 else{
 if(a.startsWith('[9 ×')&&!a.endsWith(']')&&s[m.index+all.length]===']'){a=a.slice(1);all+=']'}
 if(a.startsWith('[')&&a.endsWith(']'))a=a.slice(1,-1);
 if(/√[([]$/.test(s.slice(0,m.index)) && ')]'.includes(s[m.index+all.length])){
 html=html.slice(0,-2)+'<span class="radice"><span>√</span><span>'+frac(a,b)+'</span></span>';all+=']';
 }else html+=frac(a,b);
 }
 pos=m.index+all.length;
 }
 html+=notation(s.slice(pos));
 if(html===esc(s))continue;
 const span=document.createElement('span');span.className='formulaLocale';span.innerHTML=html;node.replaceWith(span);
 }
}
