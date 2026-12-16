(() => {
  const mint = '#73efd3', gold = '#ffdb71', coral = '#ff907d', sky = '#84caff';
  const format = x => x.toLocaleString('it-IT', {maximumFractionDigits: 3});
  const guide=[null,["Le frecce verdi indicano il campo verso destra. Il tratteggio giallo collega A a B e mostra la proiezione verticale. La freccia rossa è la forza su q₀.","Sposta B fino a Δx = 0. La carica si sposta in verticale, ma il lavoro è nullo. Poi scegli +20 cm e inverti il segno della carica. Quali grandezze cambiano segno?"],["Le frecce azzurre indicano il verso delle forze reciproche. Il segmento giallo misura la distanza r. Le cariche valgono 2 e 3 μC in modulo. Si sceglie U nulla all’infinito.","Confronta 20 cm e 40 cm. Raddoppiando r il modulo di U si dimezza. Attiva «Cariche opposte» e ripeti. Cambia il segno di U, non il suo modulo."],["I due dischi rappresentano la stessa carica in A e in B. La freccia gialla indica lo spostamento imposto. La freccia verde indica il campo uniforme, diretto verso il potenziale minore.","Lascia B a 20 V e cambia il segno della carica. ΔV resta uguale, mentre ΔU cambia segno. Poi porta B a 80 V come A. Quanto vale ora il lavoro?"],["Il + centrale è una carica fissa. I cerchi sono sezioni di superfici equipotenziali sferiche. Ogni cerchio ha un solo valore di V. Il giallo evidenzia il cerchio scelto, l’azzurro gli altri. La freccia verde indica il verso del campo E. È perpendicolare al cerchio e punta verso l’esterno. La sua lunghezza non è in scala.","A è il riferimento fisso a 60 V. Il punto giallo B indica dove portiamo una carica di +1 μC. Muovi il cursore per scegliere B lungo il cerchio. Il movimento è guidato da noi, non è un’orbita spontanea. Confronta 0° e 90° e poi seleziona il cerchio esterno. Osserva ΔV e il lavoro del campo."],["Le barre sono le armature. La batteria mantiene 12 V. Le frecce mostrano il verso del campo, la zona gialla indica l’isolante quando è inserito.","Passa da 2 a 4 mm. Capacità e carica si dimezzano. Ora lascia fissa la distanza e inserisci il dielettrico. C e Q triplicano perché la tensione resta costante."],["Leggi la carica Q sull’asse orizzontale e la tensione V su quello verticale. Il vertice della zona colorata indica lo stato raggiunto. L’area del triangolo misura l’energia accumulata.","Confronta 10 V e 20 V con la stessa capacità. Base e altezza raddoppiano, quindi l’area quadruplica. Ora raddoppia C a tensione fissa e osserva che cambia solo la base."]];
  const settings = [
    null,
    ['Spostamento orizzontale', 'cm', -25, 25, 20, 'Carica negativa'],
    ['Distanza fra le cariche', 'cm', 5, 50, 20, 'Cariche opposte'],
    ['Potenziale in B', 'V', 0, 100, 20, 'Carica negativa'],
    ['Posizione di B · angolo dal raggio orizzontale destro', '°', 0, 360, 90, 'Passa alla curva esterna'],
    ['Distanza fra le piastre', 'mm', 1, 8, 3, 'Inserisci un dielettrico (εᵣ = 3)'],
    ['Tensione', 'V', 0, 20, 10, 'Raddoppia la capacità']
  ];
  const text = (x,y,t,c='#f5fbff',size=18) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" style="font:700 ${size}px system-ui;fill:${c}">${t}</text>`;
  const line = (x,y,u,v,c=mint,dash='') =>
    `<path d="M${x} ${y} L${u} ${v}" stroke="${c}" stroke-width="2.5" stroke-dasharray="${dash}" fill="none"/>`;
  function arrow(x,y,end,color=mint) {
    const sign = Math.sign(end-x);
    return line(x,y,end,y,color)+line(end,y,end-sign*9,y-6,color)+line(end,y,end-sign*9,y+6,color);
  }
  function charge(x,y,negative) {
    const color = negative ? sky : coral;
    return `<g transform="translate(${x} ${y})"><circle r="29" fill="${color}" opacity=".13"/>
      <circle r="21" fill="${color}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="-9" cy="-10" r="4" fill="white" opacity=".6"/>${text(0,8,negative?'−':'+','#101c32',26)}</g>`;
  }
  function scene(n,value,checked) {
    const sign = checked ? -1 : 1;
    let art='', result='', note='';
    if (n===1) {
      const x=300+9*value, work=sign*2*300*value/100000;
      art=text(300,29,'Campo uniforme  E = 300 N/C',mint);
      for(const y of [63,125,187]) art+=arrow(28,y,572);
      art+=line(300,196,x,114,gold,'6 4')+line(x,114,x,196,gold,'4 5');
      art+=text(300,229,'A')+charge(x,114,checked)+text(x,81,'B',gold);
      art+=arrow(x,151,x+sign*50,coral)+text(x+sign*38,176,'F',coral);
      art+=text(300,267,'q₀ = '+(checked?'−':'+')+'2 μC',sky);
      result='L = q₀ E Δx = '+format(work)+' mJ   ·   ΔU = '+format(-work)+' mJ';
      note=value===0?'Il percorso è verticale. La forza è orizzontale e il lavoro è nullo.':
        'Il tratto verticale dà lavoro nullo. La forza '+(work>0?'favorisce lo spostamento orizzontale e U diminuisce.':'si oppone allo spostamento orizzontale e U aumenta.');
    } else if(n===2) {
      const left=300-4.5*value, right=600-left;
      art=text(300,34,'Energia nulla a distanza infinita',mint)+line(left,186,right,186,gold)+text(300,219,'r = '+value+' cm',gold);
      for(const x of [left,right]) {
        const dir=(x===left?-1:1)*sign;
        art+=line(x,176,x,196,gold)+arrow(x,84,x+dir*39,sky);
      }
      art+=charge(left,126,false)+charge(right,126,checked)+text(300,259,'q₁ = +2 μC     q₂ = '+(checked?'−':'+')+'3 μC');
      result='U = k q₁ q₂ / r = '+format(sign*5.394/value)+' J';
      note=checked?'Le cariche si attraggono. Per separarle lentamente fino all’infinito devi fornire energia.':'Le cariche si respingono. Avvicinandole aumenta il lavoro esterno necessario.';
    } else if(n===3) {
      const delta=value-80;
      art=text(300,28,'Stessi punti, cariche diverse',mint);
      for(const [x,v,name] of [[145,80,'A'],[455,value,'B']]){
        art+=line(x,50,x,218,sky,'5 6')+text(x,246,name+' · '+v+' V',sky);
      }
      art+=charge(145,143,checked)+charge(455,143,checked)+arrow(184,143,416,gold)+text(300,172,'Spostamento',gold);
      if(delta) art+=arrow(delta<0?184:416,72,delta<0?416:184)+text(300,61,'Campo',mint);
      else art+=text(300,75,'ΔV = 0',mint);
      result='ΔV = '+delta+' V   ·   ΔU = q₀ ΔV = '+format(sign*2*delta)+' μJ';
      note='Con q₀ = '+(checked?'−':'+')+'2 μC, '+(delta===0?'il lavoro è nullo.':('U '+(sign*delta>0?'aumenta.':'diminuisce.')))+' Inverti la carica e confronta i due risultati.';
    } else if(n===4) {
      const radius=checked?108:72;
      for(const r of [36,72,108]) art+=`<circle cx="185" cy="142" r="${r}" fill="none" stroke="${r===radius?gold:sky}" stroke-width="2"/>`;
      art+=charge(185,142,false);
      art+=line(208,142,257,142,sky,"3 5")+`<circle cx="257" cy="142" r="10" stroke="white" fill="none" stroke-width="2"/>`+text(244,169,"A");
      art+=`<g transform="translate(185 142) rotate(${-value})"><circle cx="${radius}" r="7" fill="${gold}"/>${arrow(radius+8,0,radius+26)}</g>`;
      art+=text(439,32,'B · punto giallo',gold)+text(439,66,'Sorgente positiva')+text(439,107,'Curva interna · 120 V',sky)+text(439,143,'Curva media · 60 V',checked?sky:gold)+text(439,179,'Curva esterna · 40 V',checked?gold:sky)+text(439,224,'E è radiale',mint);
      result='ΔV = Vᴮ − Vᴬ = '+(checked?'40 V − 60 V = −20 V':'60 V − 60 V = 0 V')+' · L = −qΔV = '+(checked?'+20':'0')+' μJ';
      note=checked?'B è più lontano dalla sorgente. Il potenziale scende a 40 V. Il campo compie lavoro positivo. Variando soltanto l’angolo, B resta a 40 V.':'A e B sono alla stessa distanza dalla sorgente. Anche se cambia l’angolo, il potenziale resta 60 V. Lungo il cerchio la forza è perpendicolare allo spostamento e il lavoro è nullo.';
    } else if(n===5) {
      const a=300-22*value, b=600-a;
      art=text(300,29,'A = 100 cm²     ·     V = 12 V',mint);
      if(checked) art+=`<rect x="${a}" y="58" width="${b-a}" height="148" fill="${gold}" opacity=".19"/>`;
      for(let y=72;y<=192;y+=30) art+=text(a-25,y+6,'+',coral,23)+arrow(a+7,y,b-7)+text(b+25,y+6,'−',sky,23);
      art+=line(a,49,a,215,coral)+line(b,49,b,215,sky)+line(a,230,b,230,gold)+text(300,260,'d = '+value+' mm',gold);
      const c=88.5*(checked?3:1)/value;
      result='C = εᵣ ε₀ A / d = '+format(c)+' pF   ·   Q = '+format(c*12)+' pC';
      note='La batteria mantiene fissa la tensione. Aumentando la distanza diminuiscono capacità e carica. Il modello trascura gli effetti di bordo.';
    } else {
      const c=checked?8:4, x=83+2.6*c*value, y=227-9*value;
      art=line(83,227,526,227,sky)+line(83,227,83,27,sky)+text(67,30,'V')+text(535,271,'Q (μC)');
      art+=`<path d="M83 227 L${x} ${y} V227 Z" fill="${gold}" opacity=".32"/>`;
      art+=line(83,227,x,y,gold)+line(x,y,x,227,gold,'4 4')+text(42,y+6,value,gold)+text(x,252,c*value,gold)+text(427,24,'C = '+c+' μF',mint);
      result='Q = '+c*value+' μC   ·   U = ½ QV = '+format(c*value*value/2)+' μJ';
      note='L’area colorata rappresenta l’energia. Prova prima 10 V e poi 20 V alla stessa capacità. L’energia quadruplica.';
    }
    return {art,result,note};
  }
  window.montaLab=function(elemento,n) {
    n=Number(n);
    const [label,unit,min,max,start,choice]=settings[n];
    const root=document.createElement('div');
    root.style.cssText='background:#101d35;color:#f5fbff;border-radius:20px;padding:clamp(12px,3vw,24px);font:500 1rem/1.5 system-ui';
    root.innerHTML=`<div class="lab-guida"><div><b>Leggi il disegno</b> · ${guide[n][0]}</div><div><b>Prova</b> · ${guide[n][1]}</div></div><svg role="img" viewBox="0 0 600 280" style="display:block;width:100%;height:auto;max-height:380px"></svg>
      <label style="display:block;color:white">${label} <strong style="color:${gold}"></strong>
      <input type="range" min="${min}" max="${max}" value="${start}" style="display:block;width:100%;height:36px;accent-color:${mint}"></label>
      <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between;align-items:center">
      <label style="color:white"><input type="checkbox" style="accent-color:${mint};width:18px;height:18px"> ${choice}</label>
      <button type="button" style="background:#263854;color:white;border:1px solid #7990ad;border-radius:10px;padding:9px 14px;cursor:pointer">Ricomincia</button></div>
      <output aria-live="polite" style="display:block;color:${mint};font-weight:750;font-size:1.13em;margin-top:12px"></output>
      <div class="lab-note" style="color:#e1e9fa;margin-top:6px"></div>`;
    const [slider,toggle]=root.querySelectorAll('input');
    const svg=root.querySelector('svg');
    function update(){
      const {art,result,note}=scene(n,Number(slider.value),toggle.checked);
      svg.innerHTML=art;
      svg.setAttribute('aria-label',label+' '+slider.value+' '+unit+'. '+result);
      root.querySelector('strong').textContent=slider.value+' '+unit;
      root.querySelector('output').textContent=result; impaginaFisica(root.querySelector('output'));
      root.querySelector('.lab-note').textContent=note;
    }
    const play = document.createElement('button');
    play.textContent = n===4?'Sposta B lungo il cerchio':'Avvia animazione';
    play.style.cssText = 'background:#ffdb71;color:#101d35;margin-top:12px';
    root.append(play);
    let timer;
    function stop(){
      clearInterval(timer);
      timer = undefined;
      play.textContent = n===4?'Sposta B lungo il cerchio':'Avvia animazione';
    }
    play.onclick = () => {
      if (timer !== undefined) return stop();
      if (Number(slider.value) >= max) slider.value = min;
      play.textContent = 'Pausa';
      const increment = Math.max(1, Math.round((max-min)/120));
      timer = setInterval(() => {
        if (!root.isConnected) return stop();
        slider.value = Math.min(max,Number(slider.value)+increment);
        update();
        if (Number(slider.value) >= max) stop();
      }, Math.max(40, 4500*increment/(max-min)));
    };
    root.addEventListener('input',()=>{stop();update();});
    root.querySelector('button').onclick=()=>{
      stop(); slider.value=start;
      toggle.checked=false;
      update();
    };
    elemento.replaceChildren(root);
    update();
  };
})();
