function soluzione(testo){
  return '<details class="soluzione"><summary>Apri lo svolgimento</summary>'+para(testo)+'</details>';
}
function chiediTentativo(apri){
  const dialog=document.getElementById('tentativo');
  dialog.returnValue='';
  dialog.onclose=()=>{
    if(dialog.returnValue==='si') apri();
    if(dialog.returnValue==='no'){
      const avviso=document.getElementById('avviso');
      avviso.textContent='La calcolatrice fa il tifo per te! Scrivi i dati e prova almeno il primo passaggio.';
      clearTimeout(avviso.timer);
      avviso.timer=setTimeout(()=>avviso.textContent='',5500);
    }
  };
  dialog.showModal();
}
document.addEventListener('click',event=>{
  const arrow=event.target.closest('.soluzione > summary');
  if(arrow && !arrow.parentElement.open){
    event.preventDefault();
    chiediTentativo(()=>arrow.parentElement.open=true);
  }
  const check=event.target.closest('[data-campi]');
  if(check){
    const inputs=check.closest('article').querySelectorAll('input');
    const percorso=percorsi[Number(check.dataset.campi)-1];
    inputs.forEach((input,i)=>{
      const value=input.value.trim().replace(',','.').replace('−','-');
      const valid=value!=='' && Math.abs(Number(value)-percorso.campi[i][1])<1e-6;
      input.nextElementSibling.textContent=valid?'✓ Corretto':value?'Rivedi segno e unità':'Completa il campo';
    });
  }
});
function assignments(l,n){
  const p=percorsi[n-1];
  const dsaHelp='<div class="dsa-steps"><strong>Guida a passi (DSA/BES):</strong> 1. Scrivi i dati convertiti nel SI (m, C, V). 2. Scrivi prima la formula generale. 3. Sostituisci i numeri con il segno e controlla l’unità finale.</div>';
  const fields=p.campi.map(([text])=>'<label class="blank">'+text+'<input inputmode="decimal" autocomplete="off"><span aria-live="polite"></span></label>').join('');
  const guided='<article class="step question">'+label('In classe · completa i passaggi')+para(l.guida[0])+dsaHelp+fields+
    '<button data-campi="'+n+'">Controlla i campi</button>'+reveal('Un aiuto',l.guida[1])+soluzione(l.guida[2])+'</article>';
  const manual=p.numeri.map(id=>{
    const item=problemi[id];
    const role=[2,3,16,26,40,48].includes(id)?'In classe · autonomia':[6,17,32,46,58].includes(id)?'A casa':[35,38].includes(id)?'Approfondimento facoltativo':'Allenamento sul quaderno';
    return '<article class="step question">'+label(role)+'<h3>'+bookLink(item.page,'Cutnell · p. '+item.page+' · n. '+id)+'</h3><b>'+item.title+'</b>'+para(item.question)+dsaHelp+reveal('Suggerimento',item.hint)+soluzione(item.answer)+'</article>';
  }).join('');
  const tasks=p.extra.map(([q,a],i)=>'<article class="step question">'+label('L'+n+' · '+(i?'Sfida':'Allenamento')+' sul quaderno')+para(q)+dsaHelp+soluzione(a)+'</article>').join('');
  return guided+manual+(n===1?exercise('A casa',l.casa):'')+tasks;
}
const dialoghiLab = [
  [
    "Ho spostato B proprio sopra A. Ho fatto strada e il campo mi dà zero joule?",
    "Guarda la freccia della forza. È orizzontale, mentre tu sali in verticale. Nessuna parte dello spostamento è lungo la forza, quindi il lavoro elettrico è zero."
  ],
  [
    "Con cariche opposte leggo −0,270 J circa a 20 cm e −0,135 J circa a 40 cm. L’energia si è dimezzata?",
    "Si è dimezzato il suo valore assoluto. Sulla retta dei numeri −0,135 è più a destra di −0,270. Per separare le cariche hai aumentato l’energia potenziale!"
  ],
  [
    "Cambio il segno della carica. Devo girare anche la freccia del campo?",
    "Lasciala lì! Il campo dipende dalle sorgenti. Fra gli stessi punti ΔV resta uguale, mentre la forza e ΔU cambiano segno."
  ],
  [
    "Sto girando attorno al +. Sono diventato un satellite?",
    "È il cursore che sceglie la tua posizione! Il campo punta verso l’esterno. Per restare sul cerchio devi essere guidato.",
    "E se faccio mezzo giro invece di un quarto?",
    "Rimani alla stessa distanza dal centro. Sulla curva da 60 V il potenziale resta 60 V, quindi il lavoro elettrico è zero in entrambi i casi."
  ],
  [
    "Le piastre si allontanano. Dove va a finire la carica in più?",
    "Segui il collegamento alla batteria, anche se qui non è disegnato. A tensione costante diminuisce la capacità e parte della carica torna al generatore."
  ],
  [
    "Ho raddoppiato la tensione. Perché il triangolo mi costa quattro volte tanta energia?",
    "A capacità costante raddoppia anche la carica. Guarda il grafico. Base doppia e altezza doppia danno un’area quattro volte più grande."
  ]
];
function study(n,section){
  const l=lezioni[n-1],p=percorsi[n-1];
  lesson=n;
  save('lezione',n);
  const title='<div class="row">'+lezioni.map((_,i)=>link('l'+(i+1),'L'+(i+1),n===i+1?'active':'')).join('')+'</div>'+
    label('L'+n+' · Cutnell · pp. '+l.pagine)+'<h1>'+l.titolo+'</h1>'+
    '<div class="row phases">'+['Da sapere','Come si fa','Ora tocca a te'].map((name,i)=>link('l'+n+'-'+i,name,i===section?'primary':'')).join('')+'</div>'+bookPages(n);
  if(section===0)return title+(n===1?link('prima','Ripassa lavoro, energia e campo'):'')+
    '<div class="columns"><div>'+box(l.domanda,para(l.storia)+para(l.teoria)+'<div class="law">'+l.legge+'</div>'+(l.letturaVerbale?'<p class="dsa-verbal"><strong>Lettura a voce:</strong> '+l.letturaVerbale+'</p>':'')+para(l.lettura))+'</div><div>'+comic(l.battuta)+'<div id="animazione"></div></div></div>'+
    strisciaFisica(n)+p.approfondimenti.map(([t,body],i)=>box(t,para(body)+(n===1&&i===0?esempioZaino():figuraFisica(n,i)))).join('')+box('Un esempio concreto',para(l.esempio)+figuraFisica(n,7))+
    link('l'+n+'-1','Come si fa →','primary');
  if(section===1)return title+box('Problema modello',para(p.modello)+figuraFisica(n,n===1?8:n===2?3:n===5?1:9)+'<div id="passi"></div>')+
    box('Cambia i dati e osserva il risultato','<div id="lab"></div><h3>Due cariche a confronto</h3>'+comic(dialoghiLab[n-1]))+link('l'+n+'-2','Ora tocca a te →','primary');
  return title+para('Per i problemi del Cutnell apri il numero dell’esercizio per leggere dati e figure. Scrivi la formula prima di sostituire i numeri.')+
    '<div class="row"><button onclick="window.print()">Stampa le consegne</button>'+link('l'+n+'-1','Rivedi il metodo')+'</div>'+
    assignments(l,n)+link(n===6?'verifica':'l'+(n+1),n===6?'Simulazione verifica':'Lezione successiva →','primary');
}
function mostraPassi(n){
  const passi=percorsi[n-1].passi;
  const panel=document.getElementById('passi');
  let i=0;
  function draw(){
    const [titolo,calcolo,nota]=passi[i];
    panel.innerHTML=label('Passaggio '+(i+1)+' di '+passi.length)+'<h3>'+titolo+'</h3><div class="law">'+calcolo+'</div>'+para(nota)+
      '<div class="row"><button id="indietro">← Indietro</button><button id="avanti" class="primary">'+(i===passi.length-1?'Ricomincia':'Passaggio successivo →')+'</button></div>';
    impaginaFisica(panel);
    const prev=panel.querySelector('#indietro');
    prev.disabled=i===0;
    const aggiorna=()=>{draw();panel.scrollIntoView({block:'start'});};
    prev.onclick=()=>{i--;aggiorna();};
    panel.querySelector('#avanti').onclick=()=>{i=(i+1)%passi.length;aggiorna();};
  }
  draw();
}

function esempioZaino(){
  return `<div class="zaino">
  <svg viewBox="0 0 530 275" role="img" aria-label="Lo zaino si solleva dal pavimento, passa sopra il banco e si ferma sul piano.">
    <rect width="530" height="275" rx="16" fill="#11283c"/>
    <path d="M22 236H508" stroke="#9fb4ca" stroke-width="3"/>
    <path d="M320 135V235M471 135V235" stroke="#8abbd4" stroke-width="13"/>
    <rect x="295" y="126" width="200" height="15" rx="5" fill="#efb675"/>
    <path d="M268 126V236M258 126H278M258 236H278" stroke="#76e7d4" stroke-width="3"/>
    <g fill="#fff" font-size="17" font-family="system-ui"><text x="243" y="188">h</text><text x="363" y="171">Banco</text><text x="42" y="261">Pavimento</text></g>
    <path d="M100 196V57H395V86" fill="none" stroke="#ffffff70" stroke-width="2" stroke-dasharray="5 6"/>
    <g id="sacco" transform="translate(100 196)">
      <path d="M-12 -30V-42Q0 -56 12 -42V-30" fill="none" stroke="#ffce68" stroke-width="6"/>
      <rect x="-36" y="-35" width="72" height="75" rx="16" fill="#ff896e" stroke="#ffe0a6" stroke-width="2"/>
      <rect x="-26" y="5" width="52" height="26" rx="8" fill="#ffda74"/>
      <path d="M-20 13H20M12 13V20" stroke="#71432c" stroke-width="3"/>
      <g fill="#24233c"><circle cx="-11" cy="-19" r="3"/><circle cx="11" cy="-19" r="3"/></g>
      <path d="M-7 -12Q0 -4 7 -12" fill="none" stroke="#24233c" stroke-width="2.5"/>
    </g>
  </svg>
  <div class="row"><button id="solleva" class="primary">Solleva lo zaino</button><button id="riparti">Ricomincia</button></div>
  <input id="tempoZaino" type="range" min="0" max="1000" value="0" aria-label="Posizione nell’animazione">
  <output id="faseZaino" aria-live="polite"></output>
  <p>Durante il movimento lo zaino ha energia cinetica. Quando lo appoggi sul banco torna fermo. La variazione di energia cinetica sull’intero tragitto è quindi nulla.</p>
  <div class="law">ΔK = K<sub>f</sub> − K<sub>i</sub> = 0 J<br>L<sub>tot</sub> = ΔK = 0 J</div>
  <p>La mano compie lavoro positivo e il peso compie un lavoro uguale in modulo e opposto in segno. Supponiamo di appoggiare lo zaino delicatamente, trascurando la resistenza dell’aria. Indichiamo con <b>m</b> la massa, con <b>g</b> l’accelerazione di gravità e con <b>h</b> il dislivello tra pavimento e banco.</p>
  <table><caption>Bilancio dal pavimento al banco</caption><thead><tr><th>Grandezza</th><th>Valore</th></tr></thead><tbody>
  <tr><th>Lavoro della mano</th><td>+mgh</td></tr>
  <tr><th>Lavoro della forza peso</th><td>−mgh</td></tr>
  <tr><th>Lavoro totale</th><td>0 J</td></tr>
  <tr><th>Variazione di energia cinetica</th><td>0 J</td></tr>
  <tr><th>Variazione di energia potenziale gravitazionale</th><td>+mgh</td></tr>
  </tbody></table>
  <p><strong>Dove è finita l’energia fornita dalla mano?</strong> È aumentata l’energia potenziale gravitazionale del sistema Terra–zaino. Anche per una carica elettrica, per calcolare ΔU si cambia il segno del lavoro della sola forza conservativa considerata.</p></div>`;
}

function animaZaino(){
  const bag=document.getElementById('sacco');
  const slider=document.getElementById('tempoZaino');
  const play=document.getElementById('solleva');
  const note=document.getElementById('faseZaino');
  let frame=0;
  function show(value){
    const t=value/1000;
    const ease=x=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,x))))/2;
    const x=100+295*ease((t-.45)/.35);
    const y=196-139*ease(t/.45)+29*ease((t-.8)/.2);
    bag.setAttribute('transform','translate('+x+' '+y+')');
    slider.value=value;
    const message=t===0?'Sul pavimento · Lo zaino è fermo. K iniziale = 0 J.':
      t<.45?'In salita · La quota aumenta. Il peso compie lavoro negativo.':
      t<.8?'Verso il banco · La quota è costante. Il peso compie lavoro nullo.':
      t<1?'Appoggio · Lo zaino scende di poco. Il peso compie lavoro positivo in questo tratto.':
      'Sul banco · Lo zaino è fermo. K finale = 0 J e ΔU = +mgh.';
    if(note.textContent!==message)note.textContent=message;
  }
  function stop(){
    cancelAnimationFrame(frame);
    frame=0;
    play.textContent=slider.value==='0'?'Solleva lo zaino':slider.value==='1000'?'Rivedi':'Continua';
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(slider.value==='1000')show(0);
    const start=performance.now()-Number(slider.value)*10;
    play.textContent='Pausa';
    function tick(now){
      if(!bag.isConnected)return;
      const value=Math.min(1000,Math.max(0,(now-start)/10));
      show(value);
      if(value===1000)stop();
      else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{show(Number(slider.value));stop();};
  document.getElementById('riparti').onclick=()=>{show(0);stop();};
  show(0);
}
function figuraFisica(n,i){
 const id=n*10+i,b='#1559a0',r='#b43225',g='#00725e',k='#192d48';
 let s='',cap='';
 function line(x,y,u,v,c=k,d=''){s+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="3" stroke-dasharray="'+(d||'none')+'"/>'}
 function arrow(x,y,u,v,c=b){line(x,y,u,v,c);s+='<path transform="translate('+u+' '+v+') rotate('+Math.atan2(v-y,u-x)*180/Math.PI+')" d="M0 0L-13 -6V6Z" fill="'+c+'"/>'}
 function t(x,y,a,c=k){s+='<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="17" font-weight="bold">'+a+'</text>'}
 function dot(x,y,a,c=r,R=16){s+='<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="white" stroke="'+c+'" stroke-width="3"/>';t(x,y+6,a,c)}
 function plates(){for(let y of [42,190]){let c=y===42?r:b;line(67,y,450,y,c);for(let x=85;x<450;x+=39)t(x,y===42?33:212,y===42?'+':'−',c)}}
 function axes(y,a,h){arrow(55,y,450,y,k);arrow(55,195,55,18,k);t(463,y+5,a);t(30,26,h)}
 switch(id){
 case 18:case 17:
 arrow(45,28,426,28);t(450,34,'E',b);dot(117,169,id===18?'−':'+',id===18?b:r);arrow(136,169,358,169,g);t(247,199,'20 cm',g);
 if(id===18){arrow(117,149,358,66,k);line(358,169,358,66,g,'5 4');t(402,120,'15 cm',g);arrow(98,169,24,169,r);t(57,148,'F',r)}
 cap=id===18?'La forza è verso sinistra. Solo i 20 cm orizzontali contribuiscono al lavoro.':'La carica positiva avanza nel verso del campo.';break;
 case 27:
 dot(56,112,'+');dot(205,112,'−',b);line(56,156,205,156);t(130,183,'20 cm');arrow(226,112,431,112,g);t(448,118,'∞');arrow(186,112,80,112,r);t(133,92,'F elettrica',r);cap='La carica negativa si allontana verso destra, contro la forza di attrazione.';break;
 case 37:case 39:case 47:case 49:
 for(let x of [100,380])line(x,42,x,180,g);
 t(100,29,id===49?'90 V':id===47?'40 V':'80 V');t(380,29,id===49?'30 V':'20 V');
 if(id===47){arrow(100,65,100,147,r);t(77,66,'A');t(77,153,'B');arrow(100,147,380,147,b);t(404,153,'C')}
 else{arrow(100,113,380,113,b);t(77,119,'A');t(404,119,'B');t(240,88,id===39?'−2 μC':id===37?'+2 μC':'+5 nC')}
 cap=id===49?'La distanza lungo x è 3 cm. La freccia indica lo spostamento.':id===47?'Da A a B il potenziale resta costante. Da B a C diminuisce.':'La freccia indica il passaggio da A a B. Il potenziale diminuisce di 60 V.';break;
 case 69:case 67:
 for(let j=0;j<2;j++){let x=108+264*j;line(x-66,169,x+66,169);let h=j?(id===69?30:0):120;if(h)s+='<rect x="'+(x-42)+'" y="'+(168-h)+'" width="84" height="'+h+'" fill="'+g+'"/>';t(x,196,j?'Fine':'Inizio');t(x,155-h,j?(id===69?'100 V':'0 V'):'200 V')}
 arrow(184,103,298,103);t(240,83,id===69?'3 ms':'2 ms');cap='L’altezza delle barre rappresenta l’energia immagazzinata, proporzionale al quadrato della tensione.';break;
 case 11:
 t(125,32,'A · inizio');t(355,32,'B · fine');for(let j=0;j<5;j++)line(75,173-j*24,175,173-j*24,g);for(let j=0;j<2;j++)line(305,173-j*24,405,173-j*24,g);arrow(182,77,298,148,r);t(260,80,'L = +3 J',r);t(125,205,'U = 5 J');t(355,205,'U = 2 J');cap='Il campo compie 3 J di lavoro. L’energia potenziale diminuisce di altrettanto, ΔU = 2 J − 5 J = −3 J.';break;
 case 12:
 plates();for(let x of [100,388,430])arrow(x,54,x,176);t(121,123,'E',b);arrow(38,190,38,53,k);t(17,63,'h');line(38,80,350,80,g,'5 5');arrow(172,187,172,80,g);t(174,65,'salita',g);dot(252,80,'+',r);arrow(252,98,252,174,r);t(290,147,'Fₑ',r);t(308,67,'q₀ > 0',r);t(34,211,'U=0');cap='La piastra inferiore è lo zero di quota e di energia. Per q₀ positiva, la salita (verde) è opposta alla forza elettrica (rossa). Il campo fa lavoro negativo e U aumenta. Per q₀ negativa la forza punta in alto e U diminuisce.';break;
 case 13:
 for(let y of [42,109,176])arrow(30,y,443,y);t(453,31,'E',b);line(85,176,370,176,g);line(370,176,370,42,g);arrow(85,176,370,42,r);t(71,162,'A');t(373,30,'B');t(225,201,'Δx',g);t(401,94,'L = 0',g);cap='Con E verso destra, il percorso rosso e quello verde danno lo stesso lavoro. Il tratto verticale è perpendicolare al campo.';break;
 case 21:
 axes(112,'r','U');for(let z of [1,-1])for(let x=85;x<430;x+=3)line(x,112-z*2400/(x-55),x+3,112-z*2400/(x-52),z>0?r:b);t(262,61,'stesso segno · U > 0',r);t(262,176,'segni opposti · U &lt; 0',b);cap='All’aumentare della distanza entrambe le curve si avvicinano allo zero, una dall’alto e l’altra dal basso.';break;
 case 22:case 33:
 line(90,178,240,40,b);line(240,40,390,178,g);if(id===22)line(90,178,390,178,r);dot(90,178,'1');dot(390,178,'2');dot(240,40,id===22?'3':'P',k);t(133,95,id===22?'r₁₃':'r₁',b);t(348,95,id===22?'r₂₃':'r₂',g);if(id===22)t(240,203,'r₁₂',r);cap=id===22?'Tre lati, tre coppie. Somma U₁₂ + U₁₃ + U₂₃ contando ogni lato una volta sola.':'Per il potenziale in P misura le distanze da P alle sorgenti 1 e 2. Ogni contributo conserva il segno della sua sorgente.';break;
 case 23:
 dot(55,105,'+');dot(235,105,'−',b);dot(415,105,'−',b);arrow(394,105,256,105,g);t(55,68,'q₁ fissa');t(235,68,'B · fine');t(415,68,'A · inizio');line(55,141,235,141);line(55,183,415,183);t(145,164,'30 cm');t(235,206,'60 cm');cap='I due simboli − mostrano la stessa carica q₂ in due istanti. La freccia indica lo spostamento da A a B, verso la carica positiva.';break;
 case 32:
 t(80,34,'V maggiore');t(395,34,'V minore');arrow(84,60,395,60);t(240,48,'E',b);dot(160,108,'+');arrow(181,108,328,108,r);dot(328,170,'−',b);arrow(307,170,160,170,b);cap='Lasciate da ferme, le due cariche accelerano in versi opposti. Per entrambe U diminuisce e K aumenta.';break;
 case 40:
 for(let radius of [38,67,96])dot(152,110,'',g,radius);
 for(let a of [0,Math.PI/2,Math.PI,3*Math.PI/2])arrow(152,110,152+109*Math.cos(a),110+109*Math.sin(a));dot(152,110,'+');t(366,85,'E radiale',b);t(366,125,'V costante',g);t(366,148,'su ogni cerchio',g);cap='Attorno a una sorgente positiva le frecce escono radialmente. Immagina di ruotare i cerchi attorno a un diametro per ottenere le sfere equipotenziali.';break;
 case 41:
 for(let x of [90,218,346])line(x,20,x,201,g);arrow(218,170,218,48,r);arrow(218,170,410,170);line(238,170,238,150);line(238,150,218,150);t(258,80,'Δs',r);t(410,149,'E',b);t(151,118,'90°');cap='La carica si sposta lungo la linea verde. La forza elettrica è perpendicolare allo spostamento, quindi L = 0 e ΔV = 0.';break;
 case 42:
 dot(230,110,'E = 0',g,84);for(let a=0;a<6.2;a+=Math.PI/4){let x=Math.cos(a),y=Math.sin(a);t(230+72*x,116+72*y,'+',r);arrow(230+86*x,110+86*y,230+108*x,110+108*y)}cap='Sfera conduttrice isolata con carica positiva in equilibrio. L’eccesso di carica si distribuisce sulla superficie. Tutto il conduttore ha lo stesso potenziale.';break;
 case 43:
 axes(190,'x','V');line(55,35,221,130,b);line(221,130,416,130,g);t(153,144,'Eₓ > 0',b);t(320,109,'Eₓ = 0',g);cap='Leggi da sinistra a destra. Nel tratto blu V scende, quindi il campo punta verso destra. Nel tratto verde la componente orizzontale è nulla.';break;
 case 50:case 51:case 52:
 plates();for(let x of [110,210,310,410])arrow(x,54,x,176,b);
 if(id===52){for(let x of [158,258,358]){line(x,91,x,140);dot(x,91,'−',b);dot(x,140,'+')}}else{t(135,116,'E',b);arrow(40,115,40,43,k);arrow(40,115,40,190,k);t(20,122,'d');if(id===51)t(258,86,'area A');else t(258,115,'E ↓',b)}
 cap=id===52?'Il lato negativo dei dipoli si orienta verso la piastra positiva. Il loro campo si oppone a quello delle piastre.':id===51?'d è la distanza perpendicolare fra le piastre. A è l’area di una sola faccia affacciata sull’altra piastra. A parità di area, raddoppiare d dimezza C.':'In alto mancano elettroni, in basso ce ne sono in eccesso. Il campo fra le armature punta dal + al −.';break;
 case 60:case 61:
 s+='<path d="M55 190H403L403 28Z" fill="#c4ede1"/>';axes(190,'Q','V');line(55,190,403,28,b);line(403,28,403,190,k,'5 4');for(let x=282;x<299;x+=3)line(x,189,x,190-(x-55)*162/348,g);t(159,72,'V =',b);t(198,56,'Q',b);line(185,65,211,65,b);t(198,84,'C',b);t(354,161,'½ QV');t(290,213,'ΔQ',g);cap=id===60?'La striscia verde rappresenta il lavoro per aggiungere una piccola carica ΔQ. Più il condensatore è carico, più alta è la striscia.':'La somma delle strisce dà il triangolo colorato. Base Q per altezza V diviso due dà l’energia accumulata.';break;
 default:return '';
 }
 return '<figure style="max-width:620px;margin:1em auto;background:#f4f9ff;color:#192d48;padding:10px;border-radius:16px"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 224" style="display:block;width:100%;height:auto;font-family:Arial,sans-serif" role="img" aria-label="'+cap+'">'+s+'</svg><figcaption style="color:#192d48;line-height:1.5">'+cap+'</figcaption></figure>';
}


const storieFisica=[
['La scorciatoia',['Se faccio lo zigzag, il campo lavora di più?','Guarda le frecce. Nei tratti verticali la forza elettrica non fa lavoro.','Stessi punti A e B, stesso lavoro del campo. Però io ho fatto più passi!'],['A → B','E →','L₁ = L₂']],
['La foto di gruppo',['Tre cariche, sei coppie! Ho contato anche la 2 con la 1.','Gira la foto. La coppia 2 e 1 è la stessa di 1 e 2!','Allora conto i lati del triangolo. Tre coppie, tre contributi a U.'],['1 e 2','2 e 1','12 · 13 · 23']],
['Il biglietto da −60 volt',['Da 80 V a 20 V il potenziale scende. Anche la mia energia scende sempre?','Dipende dalla tua carica! Con +2 μC perdi 120 μJ di energia potenziale.','Se porto −2 μC ne guadagno 120 μJ! Il salto resta −60 V in entrambi i casi.'],['80 V → 20 V','+2 μC','−2 μC']],
['Il giro della piazza',['Sono sulla curva da 60 V. Quanti volt perdo se faccio mezzo giro?','Zero! Resti alla stessa distanza dalla sorgente. La forza è perpendicolare al cammino.','Per arrivare a 40 V devo cambiare cerchio. Altro che correre più veloce!'],['60 V','ΔV = 0 V','60 V → 40 V']],
['La batteria in vacanza',['Ho scollegato il condensatore da 12 V. Ora infilo un isolante che raddoppia C.','La carica sulle armature resta la stessa. Il circuito è aperto, ricordi?','Se la capacità raddoppia e Q resta fissa, la tensione scende a 6 V!'],['12 V','Q costante','6 V']],
['Il lampo doppio',['Con lo stesso condensatore passo da 10 a 20 V. Energia doppia?','Guarda il triangolo. Raddoppiano sia la tensione sia la carica.','Base doppia e altezza doppia. Energia quadrupla! Meglio gli occhiali da sole.'],['10 V','20 V','U × 4']]
];
function strisciaFisica(n){
 const [title,lines,labels]=storieFisica[n-1];
 return '<section class="striscia"><h2>Mia e Bit · '+title+'</h2><div>'+lines.map((l,i)=>{
 const robot=i===1;
 const prop=[
 '<path d="M151 115H265M151 91H265M151 67H265" stroke="#156997" stroke-width="2"/><path d="M152 114L257 65M152 114V65H257" stroke="#b33332" stroke-width="4" fill="none"/>',
 '<path d="M155 116L210 54L263 116Z" fill="#fff" stroke-width="3"/>'+[[155,116],[263,116],[210,54]].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#ffd658"/><text x="'+x+'" y="'+(y+5)+'">'+(j+1)+'</text>').join(''),
 '<path d="M147 57H192V81H232V111H273" fill="none" stroke-width="6"/><circle cx="'+(i?250:168)+'" cy="'+(i?93:39)+'" r="16" fill="'+(i===2?'#8cdcff':'#ff967c')+'"/><text x="'+(i?250:168)+'" y="'+(i?99:45)+'">'+(i===0?'?':i===2?'−':'+')+'</text>',
 '<circle cx="211" cy="82" r="49" fill="none"/><circle cx="211" cy="82" r="31" fill="none"/><text x="211" y="87">+</text><circle cx="'+[242,180,260][i]+'" cy="82" r="8" fill="#ff693d"/>',
 '<path d="M177 46V124M242 46V124" stroke-width="7"/><text x="158" y="90">+</text><text x="262" y="90">−</text>'+(i?'<rect x="185" y="47" width="49" height="75" fill="#7ee1c2"/>':''),
 '<path d="M152 42V122H268" fill="none"/><path d="M152 122h'+(i?105:52)+'v-'+(i?80:40)+'Z" fill="#ff8259"/><text x="141" y="48">V</text><text x="275" y="126">Q</text>'
 ][n-1];
 return '<article><p><b>'+(i+1)+' · '+(robot?'Bit':'Mia')+'</b>'+l+'</p><svg viewBox="0 0 300 180" aria-hidden="true"><g stroke="#192339" stroke-width="3" stroke-linejoin="round"><path d="M0 150L300 126V180H0" fill="#fff5ce"/><g transform="rotate('+[-6,4,6][i]+' 76 90)"><path d="M26 185Q30 120 71 120T125 185" fill="'+(robot?'#7092ef':'#fa644e')+'"/><path d="M103 151L133 121" stroke-width="13"/><circle cx="133" cy="120" r="9" fill="#ffcc96"/>'+
 (robot?'<path d="M72 48V19"/><circle cx="72" cy="16" r="8" fill="#ff6743"/><rect x="16" y="41" width="115" height="91" rx="22" fill="#65dbc6"/><rect x="26" y="53" width="95" height="53" rx="17" fill="#fff"/>':'<circle cx="34" cy="49" r="29" fill="#422942"/><ellipse cx="70" cy="77" rx="53" ry="56" fill="#422942"/><path d="M32 79Q68 74 78 46Q94 68 118 68V93Q111 143 65 130Q30 121 32 79" fill="#ffc48e"/><path d="M25 67Q60 8 109 52" stroke="#ffd647" stroke-width="8" fill="none"/>')+
 '<g fill="#162137"><ellipse cx="65" cy="86" rx="4" ry="7"/><ellipse cx="101" cy="83" rx="4" ry="7"/></g>'+(i?'<path d="M70 111Q83 128 98 108Z" fill="#fff"/>':'<ellipse cx="87" cy="111" rx="7" ry="8" fill="#59213c"/>')+'</g>'+prop+'<text x="207" y="161">'+labels[i]+'</text></g></svg></article>'
 }).join('')+'</div></section>';
}
