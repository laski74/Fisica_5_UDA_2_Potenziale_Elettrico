(() => {
  const yellow='#ffda78', aqua='#77edd4', pink='#ff9584', blue='#86cdff', white='#f4f9ff';
  const label=(x,y,t,c=white,size=18)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font:700 ${size}px system-ui">${t}</text>`;
  const line=(x,y,a,b,c=aqua,w=3)=>`<path d="M${x} ${y}L${a} ${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dot=(x,y,sign)=>`<circle cx="${x}" cy="${y}" r="19" fill="${sign==='+'?pink:blue}"/>`+label(x,y+7,sign,'#10213b',23);
  const bar=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="27" rx="5" fill="${c}"/>`;
  const scenes=[
    null,
    ['Dal riposo al moto',[
      'Una carica positiva parte da ferma. Prendiamo come zero di U il punto finale. Solo la forza elettrica compie lavoro.',
      'A metà strada il campo uniforme ha compiuto metà del lavoro. Metà dell’energia iniziale è diventata cinetica.',
      'All’arrivo l’energia cinetica è massima lungo il tratto. L’aumento di K è uguale alla diminuzione di U.'
    ],i=>label(300,30,'Campo uniforme  →',aqua)+line(80,79,520,79)+dot(80+i*220,79,'+')+
      label(300,143,'Energia meccanica costante')+bar(80,160,220*(2-i),yellow)+bar(80+220*(2-i),160,220*i,aqua)+
      label(160,219,'U · '+(100-50*i)+'%',yellow)+label(440,219,'K · '+50*i+'%',aqua)],
    ['Il triangolo delle coppie',[
      'La prima carica arriva da lontano. Non ci sono ancora altre cariche con cui interagire.',
      'La seconda carica ha lo stesso segno. Compare la prima coppia, che contribuisce positivamente a U.',
      'La terza carica è negativa. Si aggiungono due coppie di segno opposto. In questo triangolo equilatero, con cariche uguali in modulo, la somma è negativa.'
    ],i=>dot(85,184,'+')+(i?line(107,184,263,184,pink)+dot(285,184,'+')+label(185,217,'U₁₂ > 0',pink):'')+
      (i===2?line(96,165,174,31,blue)+line(274,165,196,31,blue)+dot(185,21,'−')+label(449,130,'U₁₃ < 0   U₂₃ < 0',blue):'')+
      label(449,86,['0 coppie','1 coppia','3 coppie'][i],yellow,23)+label(449,173,['U = 0','U = U₁₂','U = U₁₂ + U₁₃ + U₂₃'][i])],
    ['Una pila, tre cariche di prova',[
      'Un generatore ideale mantiene 9 V fra i morsetti. Una carica positiva di 1 μC portata dal morsetto negativo al positivo acquista 9 μJ di energia potenziale.',
      'Raddoppia la carica. La tensione resta 9 V e la variazione di energia potenziale raddoppia.',
      'Con una carica negativa lo stesso trasferimento dà ΔU negativa. Il rapporto ΔU/q resta uguale a 9 V.'
    ],i=>line(65,118,121,118)+line(145,118,203,118)+line(121,87,121,149,blue,7)+line(145,62,145,174,pink,7)+
      label(63,91,'−',blue,25)+label(200,91,'+',pink,25)+label(132,209,'ΔV = +9 V')+
      label(410,46,['+1 μC','+2 μC','−1 μC'][i],yellow,24)+line(378,75,378,153,white,2)+bar(i===2?289:378,102,i===1?178:89,i===2?blue:pink)+
      label(410,195,'ΔU = '+['+9','+18','−9'][i]+' μJ')],
    ['La mappa cambia passo',[
      'Tre linee equipotenziali sono distanziate di 2 cm. Il campo uniforme è perpendicolare alle linee e punta verso i volt minori.',
      'Le stesse differenze di potenziale sono concentrate nella metà dello spazio. Il modulo del campo raddoppia.',
      'Se la distanza si dimezza di nuovo, E raddoppia ancora. La scala del disegno è la stessa in tutti i passaggi.'
    ],i=>{
      const gap=160/2**i;
      return [30,20,10].map((v,j)=>line(245+(j-1)*gap,60,245+(j-1)*gap,180,blue)+label(245+(j-1)*gap,42,v,yellow,16)).join('')+
        label(245,219,'Distanza fra linee · '+['2 cm','1 cm','0,5 cm'][i])+label(510,42,'Volt',yellow)+
        label(510,99,'E →',aqua,28)+label(510,147,[500,1000,2000][i]+' V/m');
    }],
    ['Batteria o isolamento?',[
      'Due condensatori identici sono caricati alla stessa tensione. Inizialmente sulle armature positive c’è la stessa carica.',
      'Scolleghiamo solo il condensatore di destra. Da quel momento la sua carica resta costante.',
      'Inseriamo un dielettrico che raddoppia la capacità di entrambi. A sinistra la batteria fornisce altra carica. A destra la tensione si dimezza.'
    ],i=>[145,455].map((x,j)=>label(x,32,j&&i?'Isolato':'Collegato',yellow)+
      (i===2?`<rect x="${x-39}" y="57" width="78" height="99" fill="#75dec655"/>`:'')+
      line(x-39,57,x-39,156,pink,6)+line(x+39,57,x+39,156,blue,6)+
      Array.from({length:i===2&&!j?4:2},(_,k)=>label(x-61,79+k*23,'+',pink)+label(x+61,79+k*23,'−',blue)).join('')+
      label(x,202,i<2?'Q₀   ·   V₀':j?'Q₀   ·   ½ V₀':'2Q₀   ·   V₀')).join('')],
    ['Il lampo in tre fotogrammi',[
      'Il circuito di carica trasferisce energia al campo elettrico del condensatore.',
      'Il condensatore è carico. L’energia disponibile è ½CV². Il circuito della lampada è ancora aperto.',
      'Durante la scarica la tensione scende. Il flash converte in breve tempo l’energia accumulata in luce e calore.'
    ],i=>line(95,65,95,167,pink,7)+line(162,65,162,167,blue,7)+
      Array.from({length:[2,4,0][i]},(_,k)=>line(108,79+24*k,149,79+24*k,aqua)).join('')+
      label(129,206,['In carica','Carico','Scarico'][i])+
      line(190,116,249,116)+line(249,116,309,i===2?116:79,yellow)+line(309,116,392,116)+
      `<circle cx="439" cy="116" r="43" stroke="${yellow}" stroke-width="4" fill="${i===2?yellow:'#233951'}"/>`+
      (i===2?Array.from({length:10},(_,k)=>`<g transform="rotate(${k*36} 439 116)">${line(439,53,439,30,yellow,5)}</g>`).join(''):'')+
      label(439,123,i===2?'FLASH':'OFF',i===2?'#101e38':white)]
  ];
  window.laboratorio=function(element,n){
    const [title,steps,draw]=scenes[n];
    const box=document.createElement('section');
    box.style.cssText='background:#101f39;color:#fff;padding:1rem;border-radius:18px;margin-block:1rem;line-height:1.55';
    box.innerHTML=`<strong style="color:${yellow};font-size:1.15em">${title}</strong>
      <svg viewBox="0 0 600 238" role="img" style="width:100%;display:block;max-height:300px"></svg>
      <div aria-live="polite" style="min-height:4.5em;margin-block:10px"></div>
      <footer style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:transparent;padding:0">
      <button type="button">Indietro</button><button type="button">Avanti</button><button type="button">Ricomincia</button></footer>`;
    const buttons=box.querySelectorAll('button'),svg=box.querySelector('svg');
    buttons.forEach((b,j)=>b.style.cssText='background:'+(j===1?aqua:white)+';color:#101f39;border:0;border-radius:10px;min-height:42px;padding:8px 14px;font-weight:700;cursor:pointer');
    let step=0;
    function show(i){
      step=i;
      svg.innerHTML=draw(i);
      svg.setAttribute('aria-label',steps[i]);
      box.querySelector('[aria-live]').textContent=(i+1)+' di 3 · '+steps[i];
      impaginaFisica(box.querySelector('[aria-live]'));
      buttons[0].disabled=i===0;
      buttons[1].disabled=i===2;
      buttons.forEach(b=>b.style.opacity=b.disabled?'.5':'1');
      if(svg.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
        svg.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:290});
    }
    buttons[0].onclick=()=>show(step-1);
    buttons[1].onclick=()=>show(step+1);
    buttons[2].onclick=()=>show(0);
    element.replaceChildren(box);
    show(0);
  };
})();
