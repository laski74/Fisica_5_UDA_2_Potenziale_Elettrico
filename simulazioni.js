(() => {
  const mint = '#73efd3', gold = '#ffdb71', coral = '#ff907d', sky = '#84caff';
  const format = x => (Math.abs(x) < 1e-10 ? 0 : x).toLocaleString('it-IT', { maximumFractionDigits: 3 });

  const guide = [
    null,
    [
      'Le frecce verdi indicano il campo verso destra. Il tratteggio giallo collega A a B e mostra la proiezione orizzontale. La freccia rossa è la forza su q₀.',
      'Sposta B fino a Δx = 0 (lavoro nullo), poi attiva «Confronta +q₀ e −q₀ insieme» per vedere come le due cariche subiscano forze opposte nello stesso campo.'
    ],
    [
      'Le frecce azzurre indicano il verso delle forze reciproche. Il segmento giallo misura la distanza r. Le cariche valgono 2 e 3 μC in modulo, con U = 0 all’infinito.',
      'Confronta 20 cm e 40 cm (|U| si dimezza). Attiva «Cariche opposte» e osserva che U cambia segno ma mantiene lo stesso valore assoluto.'
    ],
    [
      'I due dischi rappresentano la carica in A (80 V) e in B. La freccia gialla indica lo spostamento imposto; quella verde il campo uniforme verso V minore.',
      'Lascia B a 20 V e cambia il segno della carica: ΔV resta identico (−60 V), mentre ΔU cambia segno. Porta poi B a 80 V per verificare L = 0.'
    ],
    [
      'Scegli la configurazione delle sorgenti: con «Carica singola» esplori cerchi equipotenziali attorno a +q; con «Dipolo», «Due positive» o «Piastre piane» vedi in basso il profilo V(x) («collina» e «buca»).',
      'Nel Dipolo porta x al centro (0 cm): verifica che V = 0 ma E ≠ 0! In «Due positive» porta x a 0 cm: E = 0 ma V > 0!'
    ],
    [
      'Le barre sono le armature. Puoi mantenere collegata la batteria (V = 12 V costante) oppure spuntare «Condensatore isolato (Q fissa)». La zona gialla indica il dielettrico.',
      'Prova prima con batteria collegata (variano Q e C), poi isola le armature e cambia distanza o dielettrico: ora Q resta costante e cambia V!'
    ],
    [
      'Leggi la carica Q sull’asse orizzontale e la tensione V su quello verticale. Il vertice della zona colorata indica lo stato raggiunto; l’area del triangolo misura U.',
      'Confronta 10 V e 20 V alla stessa capacità: base e altezza raddoppiano e l’area quadruplica. Raddoppiando C a V fissa cambia solo la base.'
    ]
  ];

  const settings = [
    null,
    ['Spostamento orizzontale', 'cm', -25, 25, 20, 'Carica negativa (oppure confronta sotto)'],
    ['Distanza fra le cariche', 'cm', 5, 50, 20, 'Cariche opposte'],
    ['Potenziale in B', 'V', 0, 100, 20, 'Carica negativa'],
    ['Posizione (angolo su carica singola · ascissa su 2D+V(x))', '° / cm', 0, 360, 90, 'Passa alla curva esterna (solo carica singola)'],
    ['Distanza fra le piastre', 'mm', 1, 8, 3, 'Inserisci un dielettrico (εᵣ = 3)'],
    ['Tensione', 'V', 0, 20, 10, 'Raddoppia la capacità']
  ];

  const text = (x, y, t, c = '#f5fbff', size = 17) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" style="font:700 ${size}px system-ui;fill:${c}">${t}</text>`;
  const line = (x, y, u, v, c = mint, dash = '') =>
    `<path d="M${x} ${y} L${u} ${v}" stroke="${c}" stroke-width="2.5" stroke-dasharray="${dash}" fill="none"/>`;
  function arrow(x, y, end, color = mint) {
    const sign = Math.sign(end - x);
    if (!sign) return '';
    return line(x, y, end, y, color) + line(end, y, end - sign * 9, y - 6, color) + line(end, y, end - sign * 9, y + 6, color);
  }
  function charge(x, y, negative, r = 20) {
    const color = negative ? sky : coral;
    return `<g transform="translate(${x} ${y})"><circle r="${r + 8}" fill="${color}" opacity=".13"/>
      <circle r="${r}" fill="${color}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="-8" cy="-8" r="3.5" fill="white" opacity=".6"/>${text(0, 7, negative ? '−' : '+', '#101c32', r + 4)}</g>`;
  }

  function potSample(cfg, xCm) {
    const xm = xCm / 100;
    const k = 8.99e9, q = 4e-9, soft = 0.16;
    if (cfg === 'uniform') {
      return { v: -200 * xm, ex: 200 };
    }
    const srcs = cfg === 'dipole' ? [[-0.36, q], [0.36, -q]] : [[-0.36, q], [0.36, q]];
    let v = 0, ex = 0;
    for (const [sx, sq] of srcs) {
      const dx = xm - sx;
      const r = Math.hypot(dx, soft);
      v += k * sq / r;
      ex += k * sq * dx / (r ** 3);
    }
    return { v, ex };
  }

  function scene(n, value, checked, extraMode = 'single', extraIsolato = false) {
    const sign = checked ? -1 : 1;
    let art = '', result = '', note = '';

    if (n === 1) {
      const x = 300 + 9 * value, work = sign * 2 * 300 * value / 100000;
      art = text(300, 26, 'Campo uniforme  E = 300 N/C', mint);
      if (extraMode === 'both') {
        const wPos = 2 * 300 * value / 100000;
        for (const y of [56, 130, 204]) art += arrow(28, y, 572);
        art += line(300, 92, x, 92, gold, '5 4') + line(300, 166, x, 166, gold, '5 4');
        art += charge(x, 92, false, 17) + arrow(x, 92, x + 52, coral) + text(x + 36, 76, 'F₊', coral, 15);
        art += charge(x, 166, true, 17) + arrow(x, 166, x - 52, sky) + text(x - 36, 150, 'F₋', sky, 15);
        art += text(300, 240, 'Stesso Δx = ' + value + ' cm · ΔV = ' + format(-300 * value / 100) + ' V', gold, 16);
        result = '+2 μC: L = ' + format(wPos) + ' mJ, ΔU = ' + format(-wPos) + ' mJ  |  −2 μC: L = ' + format(-wPos) + ' mJ, ΔU = ' + format(wPos) + ' mJ';
        note = value === 0 ? 'Senza spostamento orizzontale, L = 0 per entrambe.' : 'Stesso campo e stesso spostamento: ΔV è identico, ma forze e ΔU hanno segni opposti!';
      } else {
        for (const y of [63, 125, 187]) art += arrow(28, y, 572);
        art += line(300, 196, x, 114, gold, '6 4') + line(x, 114, x, 196, gold, '4 5');
        art += text(300, 229, 'A') + charge(x, 114, checked) + text(x, 81, 'B', gold);
        art += arrow(x, 151, x + sign * 50, coral) + text(x + sign * 38, 176, 'F', coral);
        art += text(300, 267, 'q₀ = ' + (checked ? '−' : '+') + '2 μC', sky);
        result = 'L = q₀ E Δx = ' + format(work) + ' mJ   ·   ΔU = ' + format(-work) + ' mJ';
        note = value === 0 ? 'Il percorso è verticale. La forza è orizzontale e il lavoro è nullo.'
          : 'Il tratto verticale dà lavoro nullo. La forza ' + (work > 0 ? 'favorisce lo spostamento orizzontale e U diminuisce.' : 'si oppone allo spostamento orizzontale e U aumenta.');
      }
    } else if (n === 2) {
      const left = 300 - 4.5 * value, right = 600 - left;
      art = text(300, 34, 'Energia nulla a distanza infinita', mint) + line(left, 186, right, 186, gold) + text(300, 219, 'r = ' + value + ' cm', gold);
      for (const x of [left, right]) {
        const dir = (x === left ? -1 : 1) * sign;
        art += line(x, 176, x, 196, gold) + arrow(x, 84, x + dir * 39, sky);
      }
      art += charge(left, 126, false) + charge(right, 126, checked) + text(300, 259, 'q₁ = +2 μC     q₂ = ' + (checked ? '−' : '+') + '3 μC');
      result = 'U = k q₁ q₂ / r = ' + format(sign * 5.394 / value) + ' J';
      note = checked ? 'Le cariche si attraggono. Per separarle lentamente fino all’infinito devi fornire lavoro esterno positivo.' : 'Le cariche si respingono. Avvicinandole aumenta il lavoro esterno necessario.';
    } else if (n === 3) {
      const delta = value - 80;
      art = text(300, 28, 'Stessi punti, cariche diverse', mint);
      for (const [x, v, name] of [[145, 80, 'A'], [455, value, 'B']]) {
        art += line(x, 50, x, 218, sky, '5 6') + text(x, 246, name + ' · ' + v + ' V', sky);
      }
      art += charge(145, 143, checked) + charge(455, 143, checked) + arrow(184, 143, 416, gold) + text(300, 172, 'Spostamento', gold);
      if (delta) art += arrow(delta < 0 ? 184 : 416, 72, delta < 0 ? 416 : 184) + text(300, 61, 'Campo', mint);
      else art += text(300, 75, 'ΔV = 0', mint);
      result = 'ΔV = ' + delta + ' V   ·   ΔU = q₀ ΔV = ' + format(sign * 2 * delta) + ' μJ';
      note = 'Con q₀ = ' + (checked ? '−' : '+') + '2 μC, ' + (delta === 0 ? 'il lavoro è nullo.' : ('U ' + (sign * delta > 0 ? 'aumenta.' : 'diminuisce.'))) + ' Inverti la carica e confronta i due risultati.';
    } else if (n === 4) {
      if (extraMode === 'single') {
        const radius = checked ? 108 : 72;
        for (const r of [36, 72, 108]) art += `<circle cx="185" cy="142" r="${r}" fill="none" stroke="${r === radius ? gold : sky}" stroke-width="2"/>`;
        art += charge(185, 142, false);
        art += line(208, 142, 257, 142, sky, '3 5') + `<circle cx="257" cy="142" r="10" stroke="white" fill="none" stroke-width="2"/>` + text(244, 169, 'A');
        art += `<g transform="translate(185 142) rotate(${-value})"><circle cx="${radius}" r="7" fill="${gold}"/>${arrow(radius + 8, 0, radius + 26)}</g>`;
        art += text(439, 32, 'B · punto giallo', gold) + text(439, 66, 'Sorgente positiva') + text(439, 107, 'Curva interna · 120 V', sky) + text(439, 143, 'Curva media · 60 V', checked ? sky : gold) + text(439, 179, 'Curva esterna · 40 V', checked ? gold : sky) + text(439, 224, 'E è radiale', mint);
        result = 'ΔV = Vᴮ − Vᴬ = ' + (checked ? '40 V − 60 V = −20 V' : '60 V − 60 V = 0 V') + ' · L = −qΔV = ' + (checked ? '+20' : '0') + ' μJ';
        note = checked ? 'B è più lontano dalla sorgente: V scende a 40 V e il campo fa lavoro positivo.' : 'A e B sono alla stessa distanza: V resta 60 V e lungo il cerchio L = 0.';
      } else {
        // Multi-source 2D slice (top) + V(x) hill profile (bottom)
        const xCm = Math.max(-60, Math.min(60, value));
        const xPx = 300 + xCm * 3.8;
        const s = potSample(extraMode, xCm);
        // Top band: sources + field direction
        art += line(40, 74, 560, 74, '#36506e', '4 4');
        if (extraMode === 'uniform') {
          art += `<rect x="64" y="28" width="12" height="92" rx="3" fill="${coral}"/><rect x="524" y="28" width="12" height="92" rx="3" fill="${sky}"/>`;
          for (const gx of [150, 225, 300, 375, 450]) art += line(gx, 32, gx, 116, sky, '4 4');
          for (const gy of [46, 98]) art += arrow(110, gy, 490, mint);
          art += text(300, 22, 'Piastre piane: equipotenziali equispaziate, E costante →', mint, 15);
        } else {
          const leftNeg = false, rightNeg = extraMode === 'dipole';
          art += charge(163, 74, leftNeg, 16) + charge(437, 74, rightNeg, 16);
          if (extraMode === 'dipole') {
            art += line(300, 26, 300, 120, gold, '3 3') + text(300, 20, 'V = 0 al centro (ma E → ≠ 0)', gold, 14);
            art += arrow(260, 52, 340, mint);
          } else {
            art += line(300, 26, 300, 120, gold, '3 3') + text(300, 20, 'E = 0 al centro (ma V > 0)', gold, 14);
            art += arrow(250, 52, 205, mint) + arrow(350, 52, 395, mint);
          }
        }
        // Probe P in top view
        art += `<circle cx="${xPx}" cy="74" r="8" fill="${gold}" stroke="#fff" stroke-width="2"/>` + text(xPx, 102, 'P (' + xCm + ' cm)', gold, 13);

        // Bottom band: 1D profile V(x)
        const yZero = 198;
        art += line(50, yZero, 550, yZero, '#7290b0') + line(300, 134, 300, 258, '#4e6782', '3 3');
        art += text(566, yZero + 5, 'x', '#c0d6ec', 14) + text(314, 142, 'V(x)', '#c0d6ec', 14);
        let path = '';
        for (let k = -60; k <= 60; k += 2) {
          const px = 300 + k * 3.8;
          const vVal = Math.max(-240, Math.min(240, potSample(extraMode, k).v));
          const py = yZero - (vVal / 240) * 56;
          path += (k === -60 ? 'M' : 'L') + px.toFixed(1) + ',' + py.toFixed(1);
        }
        art += `<path d="${path}" fill="none" stroke="${mint}" stroke-width="3"/>`;
        const vClamped = Math.max(-240, Math.min(240, s.v));
        const pyProbe = yZero - (vClamped / 240) * 56;
        art += `<circle cx="${xPx}" cy="${pyProbe.toFixed(1)}" r="7" fill="${gold}"/>`;
        if (Math.abs(s.ex) > 10) {
          art += arrow(xPx, pyProbe, xPx + Math.sign(s.ex) * 34, coral);
        }
        result = 'x = ' + xCm + ' cm · V(P) = ' + format(s.v) + ' V · Eₓ(P) = ' + format(s.ex) + ' N/C';
        note = Math.abs(xCm) < 3 && extraMode === 'dipole'
          ? 'Punto medio del dipolo: V = 0 V, ma la curva scende ripida ⇒ Eₓ > 0 verso −q!'
          : Math.abs(xCm) < 3 && extraMode === 'equal'
            ? 'Punto medio tra cariche uguali: la sella è piatta (Eₓ = 0), ma la quota V è alta e positiva!'
            : 'Osserva il legame grafico: la freccia di E punta sempre verso la discesa della curva V(x).';
      }
    } else if (n === 5) {
      const a = 300 - 22 * value, b = 600 - a;
      const c0 = 88.5 / 3; // initial baseline at d=3 mm, air -> 29.5 pF
      const q0 = c0 * 12; // 354 pC if isolated from initial state
      const c = 88.5 * (checked ? 3 : 1) / value;
      const vVal = extraIsolato ? q0 / c : 12;
      const qVal = extraIsolato ? q0 : c * 12;
      const uVal = 0.5 * qVal * vVal / 1000; // nJ (pC * V = 1e-12 J = 1e-3 nJ)

      art = text(300, 29, extraIsolato ? 'Condensatore isolato · Q = ' + format(qVal) + ' pC costante' : 'Batteria collegata · V = 12 V costante', mint);
      if (checked) art += `<rect x="${a}" y="58" width="${b - a}" height="148" fill="${gold}" opacity=".19"/>`;
      for (let y = 72; y <= 192; y += 30) art += text(a - 25, y + 6, '+', coral, 23) + arrow(a + 7, y, b - 7) + text(b + 25, y + 6, '−', sky, 23);
      art += line(a, 49, a, 215, coral) + line(b, 49, b, 215, sky) + line(a, 230, b, 230, gold) + text(300, 260, 'd = ' + value + ' mm  ·  V = ' + format(vVal) + ' V', gold);
      result = 'C = ' + format(c) + ' pF · Q = ' + format(qVal) + ' pC · V = ' + format(vVal) + ' V · U = ' + format(uVal) + ' nJ';
      note = extraIsolato
        ? 'Armature isolate: Q resta bloccata al valore iniziale. Aumentando d diminuisce C e quindi V cresce (e cresce anche U!).'
        : 'Batteria collegata: V resta fissa a 12 V. Aumentando d diminuisce C e parte della carica torna al generatore.';
    } else {
      const c = checked ? 8 : 4, x = 83 + 2.6 * c * value, y = 227 - 9 * value;
      art = line(83, 227, 526, 227, sky) + line(83, 227, 83, 27, sky) + text(67, 30, 'V') + text(535, 271, 'Q (μC)');
      art += `<path d="M83 227 L${x} ${y} V227 Z" fill="${gold}" opacity=".32"/>`;
      art += line(83, 227, x, y, gold) + line(x, y, x, 227, gold, '4 4') + text(42, y + 6, value, gold) + text(x, 252, c * value, gold) + text(427, 24, 'C = ' + c + ' μF', mint);
      result = 'Q = ' + c * value + ' μC   ·   U = ½ QV = ' + format(c * value * value / 2) + ' μJ';
      note = 'L’area colorata rappresenta l’energia. Prova prima 10 V e poi 20 V alla stessa capacità: l’energia quadruplica.';
    }

    return { art, result, note };
  }

  window.montaLab = function (elemento, n) {
    n = Number(n);
    const [label, unit, min, max, start, choice] = settings[n];
    const root = document.createElement('div');
    root.style.cssText = 'background:#101d35;color:#f5fbff;border-radius:20px;padding:clamp(12px,3vw,24px);font:500 1rem/1.5 system-ui';

    let extraHtml = '';
    if (n === 1) {
      extraHtml = `<label style="display:block;margin-bottom:8px;color:${gold}">Modalità: <select data-extra style="margin-left:6px;background:#1b2e4d;color:#fff;border-color:#7990ad"><option value="single">Carica singola (+ o −)</option><option value="both">Confronta +q₀ e −q₀ insieme</option></select></label>`;
    } else if (n === 4) {
      extraHtml = `<label style="display:block;margin-bottom:8px;color:${gold}">Configurazione: <select data-extra style="margin-left:6px;background:#1b2e4d;color:#fff;border-color:#7990ad"><option value="single">Carica singola + (cerchi)</option><option value="dipole">Dipolo (+, −) + profilo V(x)</option><option value="equal">Due positive (+, +) + profilo V(x)</option><option value="uniform">Piastre piane (uniforme) + V(x)</option></select></label>`;
    } else if (n === 5) {
      extraHtml = `<label style="display:block;margin-bottom:8px;color:${gold}"><input type="checkbox" data-isolato style="accent-color:${gold};width:18px;height:18px"> Condensatore isolato (Q fissa invece di batteria 12 V)</label>`;
    }

    root.innerHTML = `<div class="lab-guida"><div><b>Leggi il disegno</b> · ${guide[n][0]}</div><div><b>Prova</b> · ${guide[n][1]}</div></div>${extraHtml}<svg role="img" viewBox="0 0 600 280" style="display:block;width:100%;height:auto;max-height:380px"></svg>
      <label style="display:block;color:white"><span data-lbl>${label}</span> <strong style="color:${gold}"></strong>
      <input type="range" min="${min}" max="${max}" value="${start}" style="display:block;width:100%;height:36px;accent-color:${mint}"></label>
      <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:space-between;align-items:center">
      <label style="color:white"><input type="checkbox" data-mainchk style="accent-color:${mint};width:18px;height:18px"> ${choice}</label>
      <button type="button" data-reset style="background:#263854;color:white;border:1px solid #7990ad;border-radius:10px;padding:9px 14px;cursor:pointer">Ricomincia</button></div>
      <output aria-live="polite" style="display:block;color:${mint};font-weight:750;font-size:1.13em;margin-top:12px"></output>
      <div class="lab-note" style="color:#e1e9fa;margin-top:6px"></div>`;

    const slider = root.querySelector('input[type="range"]');
    const toggle = root.querySelector('[data-mainchk]');
    const extraSel = root.querySelector('[data-extra]');
    const isolatoChk = root.querySelector('[data-isolato]');
    const lblSpan = root.querySelector('[data-lbl]');
    const svg = root.querySelector('svg');

    function syncL4Range() {
      if (n !== 4 || !extraSel) return;
      if (extraSel.value === 'single') {
        slider.min = 0; slider.max = 360;
        if (Number(slider.value) < 0) slider.value = 90;
        lblSpan.textContent = 'Posizione di B (angolo)';
        toggle.parentElement.style.display = '';
      } else {
        slider.min = -60; slider.max = 60;
        if (Number(slider.value) > 60) slider.value = 0;
        lblSpan.textContent = 'Ascissa x di P (cm)';
        toggle.parentElement.style.display = 'none';
      }
    }

    function update() {
      const mode = extraSel ? extraSel.value : 'single';
      const iso = isolatoChk ? isolatoChk.checked : false;
      const curUnit = n === 4 ? (mode === 'single' ? '°' : 'cm') : unit;
      const { art, result, note } = scene(n, Number(slider.value), toggle.checked, mode, iso);
      svg.innerHTML = art;
      svg.setAttribute('aria-label', lblSpan.textContent + ' ' + slider.value + ' ' + curUnit + '. ' + result);
      root.querySelector('strong').textContent = slider.value + ' ' + curUnit;
      root.querySelector('output').textContent = result;
      impaginaFisica(root.querySelector('output'));
      root.querySelector('.lab-note').textContent = note;
    }

    const play = document.createElement('button');
    play.type = 'button';
    play.textContent = n === 4 ? 'Sposta il punto lungo il percorso' : 'Avvia animazione';
    play.style.cssText = 'background:#ffdb71;color:#101d35;margin-top:12px';
    root.append(play);
    let timer;
    function stop() {
      clearInterval(timer);
      timer = undefined;
      play.textContent = n === 4 ? 'Sposta il punto lungo il percorso' : 'Avvia animazione';
    }
    play.onclick = () => {
      if (timer !== undefined) return stop();
      const sMin = Number(slider.min), sMax = Number(slider.max);
      if (Number(slider.value) >= sMax) slider.value = sMin;
      play.textContent = 'Pausa';
      const increment = Math.max(1, Math.round((sMax - sMin) / 120));
      timer = setInterval(() => {
        if (!root.isConnected) return stop();
        slider.value = Math.min(sMax, Number(slider.value) + increment);
        update();
        if (Number(slider.value) >= sMax) stop();
      }, Math.max(40, 4500 * increment / (sMax - sMin)));
    };

    root.addEventListener('input', () => { stop(); syncL4Range(); update(); });
    root.querySelector('[data-reset]').onclick = () => {
      stop();
      if (extraSel) extraSel.value = 'single';
      if (isolatoChk) isolatoChk.checked = false;
      syncL4Range();
      slider.value = start;
      toggle.checked = false;
      update();
    };
    elemento.replaceChildren(root);
    syncL4Range();
    update();
  };
})();
