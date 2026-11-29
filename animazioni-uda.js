'use strict';

(() => {
  const k = 8.99e9;
  const fmt = (n, d = 2) => {
    const val = Math.abs(n) < 1e-12 ? 0 : n;
    return new Intl.NumberFormat('it-IT', { maximumFractionDigits: d, minimumFractionDigits: d === 0 ? 0 : 0 }).format(val);
  };
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) LEZIONE 1: Discesa di +q0 vs -q0 sulla stessa mappa dei volt
  function initDiscesaCariche(root) {
    let mode = 'both';
    let progress = 0; // 0 .. 1
    let raf = 0;

    root.innerHTML = `
      <div class="motion-head">
        <div>
          <p class="kicker">Animazione guidata · L1</p>
          <h4>Una discesa in un quadro: due cariche opposte, stessa mappa di V</h4>
        </div>
        <div class="motion-pills" role="group" aria-label="Scegli quali cariche osservare">
          <button type="button" data-qmode="pos" aria-pressed="false">Solo +q₀</button>
          <button type="button" data-qmode="neg" aria-pressed="false">Solo −q₀</button>
          <button type="button" data-qmode="both" aria-pressed="true">Confronta entrambe</button>
        </div>
      </div>
      <p class="motion-desc">Campo uniforme <b>E = 200 N/C →</b>. Le linee verticali indicano il potenziale (160 V a sinistra, 0 V a destra). Le cariche partono ferme da <b>V = 80 V</b>. Prima di avviare, prevedi da che parte accelera ciascuna carica.</p>
      <svg class="motion-svg" viewBox="0 0 660 250" role="img" aria-label="Campo elettrico uniforme verso destra e moto spontaneo delle cariche positiva e negativa da 80 V."></svg>
      <div class="motion-controls">
        <button type="button" data-act="play" class="primary-btn">Lascia libere le cariche</button>
        <button type="button" data-act="step">Passo (+25%)</button>
        <button type="button" data-act="reset">Torna a 80 V</button>
      </div>
      <output class="motion-readout" aria-live="polite"></output>
    `;

    const svg = root.querySelector('svg');
    const out = root.querySelector('output');
    const qBtns = [...root.querySelectorAll('[data-qmode]')];

    function render() {
      const xStart = 330; // 80 V
      const dxPx = 200 * progress; // 0.40 m -> 200 px
      const xPos = xStart + dxPx;
      const xNeg = xStart - dxPx;
      const vPos = 80 - 80 * progress;
      const vNeg = 80 + 80 * progress;
      const dU = -0.16 * progress; // mJ for both (|q0|=2 uC, |dV|=80 V)
      const kVal = 0.16 * progress;

      const bands = [
        { x: 130, v: '160 V' },
        { x: 230, v: '120 V' },
        { x: 330, v: '80 V' },
        { x: 430, v: '40 V' },
        { x: 530, v: '0 V' }
      ];

      let html = `
        <defs>
          <marker id="arr-e-l1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="var(--teal)"/></marker>
          <marker id="arr-f-pos" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="var(--plus)"/></marker>
          <marker id="arr-f-neg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="var(--minus)"/></marker>
        </defs>
      `;

      // Potential shading & vertical equipotentials
      for (let i = 0; i < bands.length - 1; i++) {
        const op = (0.18 - i * 0.04).toFixed(2);
        html += `<rect x="${bands[i].x}" y="28" width="100" height="176" fill="var(--plus)" fill-opacity="${Math.max(0.02, Number(op))}"/>`;
      }
      for (const b of bands) {
        html += `<line x1="${b.x}" y1="28" x2="${b.x}" y2="204" stroke="var(--rule)" stroke-width="${b.v === '80 V' ? 2.5 : 1.5}" stroke-dasharray="${b.v === '80 V' ? '' : '5 4'}"/>`;
        html += `<text x="${b.x}" y="224" text-anchor="middle" class="small">${b.v}</text>`;
      }
      // Uniform field arrows
      for (const y of [44, 188]) {
        html += `<line x1="95" y1="${y}" x2="575" y2="${y}" class="flow" marker-end="url(#arr-e-l1)"/>`;
      }
      html += `<text x="585" y="48" class="small" fill="var(--teal)">E →</text>`;

      // Positive charge track (y = 88)
      if (mode === 'pos' || mode === 'both') {
        html += `<line x1="${xStart}" y1="88" x2="${xPos}" y2="88" stroke="var(--plus)" stroke-width="4" stroke-opacity=".4"/>`;
        html += `<line x1="${xPos + 16}" y1="88" x2="${xPos + 54}" y2="88" stroke="var(--plus)" stroke-width="3" marker-end="url(#arr-f-pos)"/>`;
        html += `<text x="${xPos + 36}" y="76" text-anchor="middle" class="small" fill="var(--plus)">F₊ →</text>`;
        html += `<circle cx="${xPos}" cy="88" r="16" class="positive"/><text x="${xPos}" y="89" text-anchor="middle" dominant-baseline="central" class="on-charge">+</text>`;
        html += `<text x="${xPos}" y="63" text-anchor="middle" class="small">+q₀ (${Math.round(vPos)} V)</text>`;
      }

      // Negative charge track (y = 148)
      if (mode === 'neg' || mode === 'both') {
        html += `<line x1="${xStart}" y1="148" x2="${xNeg}" y2="148" stroke="var(--minus)" stroke-width="4" stroke-opacity=".4"/>`;
        html += `<line x1="${xNeg - 16}" y1="148" x2="${xNeg - 54}" y2="148" stroke="var(--minus)" stroke-width="3" marker-end="url(#arr-f-neg)"/>`;
        html += `<text x="${xNeg - 36}" y="136" text-anchor="middle" class="small" fill="var(--minus)">← F₋</text>`;
        html += `<circle cx="${xNeg}" cy="148" r="16" class="negative"/><text x="${xNeg}" y="149" text-anchor="middle" dominant-baseline="central" class="on-charge">−</text>`;
        html += `<text x="${xNeg}" y="177" text-anchor="middle" class="small">−q₀ (${Math.round(vNeg)} V)</text>`;
      }

      // Energy bars on right panel
      html += `<rect x="592" y="56" width="54" height="128" rx="6" fill="var(--paper)" stroke="var(--rule)"/>`;
      html += `<text x="619" y="72" text-anchor="middle" class="small">Bilancio</text>`;
      const uFrac = 1 - progress * 0.85;
      const kFrac = progress * 0.85;
      html += `<rect x="601" y="${162 - 74 * uFrac}" width="14" height="${74 * uFrac}" rx="2" fill="var(--teal)"/>`;
      html += `<rect x="623" y="${162 - 74 * kFrac}" width="14" height="${74 * kFrac}" rx="2" fill="var(--amber)"/>`;
      html += `<text x="608" y="177" text-anchor="middle" class="small">U</text>`;
      html += `<text x="630" y="177" text-anchor="middle" class="small">K</text>`;

      svg.innerHTML = html;

      if (progress === 0) {
        out.textContent = 'Stato iniziale a V = 80 V (ferme, K = 0). Premi «Lascia libere le cariche» per verificare la direzione del moto e il segno di ΔV e ΔU.';
      } else {
        const parts = [];
        if (mode !== 'neg') parts.push(`+q₀ scende a ${Math.round(vPos)} V (ΔV = −${Math.round(80 * progress)} V, ΔU = ${fmt(dU)} mJ, K = +${fmt(kVal)} mJ)`);
        if (mode !== 'pos') parts.push(`−q₀ risale a ${Math.round(vNeg)} V (ΔV = +${Math.round(80 * progress)} V, ΔU = ${fmt(dU)} mJ, K = +${fmt(kVal)} mJ)`);
        out.textContent = parts.join(' · ') + (progress >= 0.99 ? ' — Entrambe riducono U e guadagnano K!' : '');
      }
    }

    function play() {
      cancelAnimationFrame(raf);
      if (reducedMotion()) {
        progress = 1;
        render();
        return;
      }
      if (progress >= 1) progress = 0;
      const startP = progress;
      const t0 = performance.now();
      const dur = 1600 * (1 - startP);
      const tick = now => {
        const t = Math.min(1, (now - t0) / Math.max(120, dur));
        progress = startP + (1 - startP) * (1 - Math.pow(1 - t, 2));
        render();
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    qBtns.forEach(btn => btn.addEventListener('click', () => {
      mode = btn.dataset.qmode;
      qBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      render();
    }));

    root.querySelector('[data-act="play"]').addEventListener('click', play);
    root.querySelector('[data-act="step"]').addEventListener('click', () => {
      cancelAnimationFrame(raf);
      progress = Math.min(1, progress + 0.25);
      render();
    });
    root.querySelector('[data-act="reset"]').addEventListener('click', () => {
      cancelAnimationFrame(raf);
      progress = 0;
      render();
    });
    render();
  }

  // 2) LEZIONE 3: Assemblaggio passo-passo di 3 cariche da distanza infinita
  function initAssemblaggio(root) {
    let order = 'posFirst'; // 'posFirst' (1,2,3) or 'negFirst' (3,1,2)
    let q3Val = -1; // -1 or -3 uC
    let step = 0; // 0..3

    const charges = [
      { id: 1, label: 'q₁ = +2 μC', q: 2, x: 250, y: 200, infX: 85, infY: 200 },
      { id: 2, label: 'q₂ = +2 μC', q: 2, x: 410, y: 200, infX: 575, infY: 200 },
      { id: 3, label: 'q₃', q: q3Val, x: 330, y: 74, infX: 330, infY: 26 }
    ];

    root.innerHTML = `
      <div class="motion-head">
        <div>
          <p class="kicker">Animazione guidata · L3</p>
          <h4>Costruisci il sistema una carica alla volta (da r → ∞)</h4>
        </div>
        <div class="motion-pills" role="group" aria-label="Ordine di montaggio">
          <button type="button" data-ord="posFirst" aria-pressed="true">Ordine: q₁ → q₂ → q₃</button>
          <button type="button" data-ord="negFirst" aria-pressed="false">Ordine: q₃ → q₁ → q₂</button>
        </div>
      </div>
      <div class="motion-subcontrols">
        <label>Valore di q₃
          <select data-q3>
            <option value="-1">−1,0 μC (U totale = 0 J)</option>
            <option value="-3">−3,0 μC (U totale ≈ −0,24 J)</option>
          </select>
        </label>
        <span class="motion-note">Triangolo equilatero di lato 0,30 m</span>
      </div>
      <svg class="motion-svg" viewBox="0 0 660 250" role="img" aria-label="Montaggio progressivo di tre cariche ai vertici di un triangolo equilatero."></svg>
      <div class="motion-controls">
        <button type="button" data-act="next" class="primary-btn">Porta la prossima carica</button>
        <button type="button" data-act="reset">Riporta tutto all’infinito</button>
      </div>
      <div class="motion-ledger" aria-live="polite"></div>
    `;

    const svg = root.querySelector('svg');
    const ledger = root.querySelector('.motion-ledger');
    const nextBtn = root.querySelector('[data-act="next"]');
    const ordBtns = [...root.querySelectorAll('[data-ord]')];

    const getSeq = () => (order === 'posFirst' ? [0, 1, 2] : [2, 0, 1]);
    const pairU = (a, b) => k * charges[a].q * charges[b].q * 1e-12 / 0.30;

    function render() {
      charges[2].q = q3Val;
      charges[2].label = `q₃ = ${q3Val > 0 ? '+' : '−'}${Math.abs(q3Val)} μC`;
      const seq = getSeq();
      const placed = new Set(seq.slice(0, step));

      let html = `
        <rect x="175" y="42" width="310" height="192" rx="14" fill="var(--paper)" stroke="var(--rule)" stroke-dasharray="6 5"/>
        <text x="330" y="230" text-anchor="middle" class="small">Zona di montaggio (lato 0,30 m)</text>
        <text x="58" y="42" text-anchor="middle" class="small">r → ∞</text>
        <text x="602" y="42" text-anchor="middle" class="small">r → ∞</text>
      `;

      // Ghost triangle
      html += `<polygon points="250,200 410,200 330,74" fill="none" stroke="var(--grid)" stroke-width="2" stroke-dasharray="4 4"/>`;

      // Active pairs
      const pairs = [[0, 1, 'U₁₂', 330, 218], [0, 2, 'U₁₃', 274, 130], [1, 2, 'U₂₃', 386, 130]];
      for (const [i, j, name, lx, ly] of pairs) {
        if (placed.has(i) && placed.has(j)) {
          const u = pairU(i, j);
          const col = u >= 0 ? 'var(--plus)' : 'var(--minus)';
          html += `<line x1="${charges[i].x}" y1="${charges[i].y}" x2="${charges[j].x}" y2="${charges[j].y}" stroke="${col}" stroke-width="3.5"/>`;
          html += `<text x="${lx}" y="${ly}" text-anchor="middle" class="small" fill="${col}">${name} = ${u >= 0 ? '+' : ''}${fmt(u, 3)} J</text>`;
        }
      }

      // Charges (either at vertex or waiting at infinity)
      charges.forEach((c, idx) => {
        const isIn = placed.has(idx);
        const cx = isIn ? c.x : c.infX;
        const cy = isIn ? c.y : c.infY;
        const op = isIn ? 1 : 0.48;
        html += `<g opacity="${op}">`;
        html += `<circle cx="${cx}" cy="${cy}" r="16" class="${c.q > 0 ? 'positive' : 'negative'}"/>`;
        html += `<text x="${cx}" y="${cy + 1}" text-anchor="middle" dominant-baseline="central" class="on-charge">${c.q > 0 ? '+' : '−'}</text>`;
        html += `<text x="${cx}" y="${cy + (idx === 2 && !isIn ? 28 : -22)}" text-anchor="middle" class="small">${c.label}</text>`;
        html += `</g>`;
      });

      svg.innerHTML = html;

      // Build step-by-step ledger
      let total = 0;
      const rows = [];
      for (let s = 0; s < step; s++) {
        const cIdx = seq[s];
        const prev = seq.slice(0, s);
        if (prev.length === 0) {
          rows.push(`<li><b>Passo 1 (${charges[cIdx].label.split(' ')[0]}):</b> spazio vuoto → lavoro esterno <b>0,000 J</b>.</li>`);
        } else {
          const terms = prev.map(pIdx => {
            const u = pairU(cIdx, pIdx);
            total += u;
            const pairName = `U<sub>${Math.min(cIdx, pIdx) + 1}${Math.max(cIdx, pIdx) + 1}</sub>`;
            return `${pairName} = ${u >= 0 ? '+' : ''}${fmt(u, 3)} J`;
          });
          rows.push(`<li><b>Passo ${s + 1} (${charges[cIdx].label.split(' ')[0]}):</b> interagisce con le cariche già presenti → ${terms.join(' e ')}.</li>`);
        }
      }
      if (step === 0) {
        ledger.innerHTML = `<p>Tutte le cariche sono molto lontane (<b>U = 0</b>). Premi «Porta la prossima carica» per iniziare il montaggio.</p>`;
      } else {
        ledger.innerHTML = `<ol>${rows.join('')}</ol><p class="ledger-total">Energia accumulata finora: <b>U = ${total >= 0 && Math.abs(total) > 1e-4 ? '+' : ''}${fmt(total, 3)} J</b>${step === 3 ? ' — Prova a cambiare ordine: il totale finale è identico!' : ''}</p>`;
      }
      nextBtn.disabled = step >= 3;
    }

    ordBtns.forEach(btn => btn.addEventListener('click', () => {
      order = btn.dataset.ord;
      ordBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      step = 0;
      render();
    }));

    root.querySelector('[data-q3]').addEventListener('change', e => {
      q3Val = Number(e.target.value);
      render();
    });

    nextBtn.addEventListener('click', () => {
      if (step < 3) {
        step++;
        render();
      }
    });

    root.querySelector('[data-act="reset"]').addEventListener('click', () => {
      step = 0;
      render();
    });

    render();
  }

  // 3) LEZIONE 4: Collina e buca del potenziale (mappa 2D + profilo 1D V(x))
  function initCollinaPotenziale(root) {
    let config = 'dipole';
    let qTest = 1; // +1 or -1 nC
    let probeX = 0;
    let vx = 0;
    let raf = 0;

    root.innerHTML = `
      <div class="motion-head">
        <div>
          <p class="kicker">Modello visivo · L4</p>
          <h4>Collina e buca del potenziale: mappa 2D e profilo V(x)</h4>
        </div>
        <div class="motion-pills" role="group" aria-label="Configurazione delle sorgenti">
          <button type="button" data-cfg="dipole" aria-pressed="true">Dipolo (+, −)</button>
          <button type="button" data-cfg="equal" aria-pressed="false">Due positive (+, +)</button>
          <button type="button" data-cfg="pos" aria-pressed="false">Carica +</button>
          <button type="button" data-cfg="neg" aria-pressed="false">Carica −</button>
          <button type="button" data-cfg="uniform" aria-pressed="false">Campo uniforme</button>
        </div>
      </div>
      <p class="motion-desc">A sinistra vedi le curve equipotenziali dall’alto; a destra il profilo <b>V(x)</b> lungo l’asse orizzontale (come l’altitudine su una mappa). Dove la pendenza è più ripida le curve sono più vicine e <b>|E|</b> è più grande!</p>
      <div class="motion-subcontrols">
        <label>Posizione x (m) <input type="range" min="-1.1" max="1.1" step="0.02" value="0" data-px> <span class="range-value">0</span></label>
        <label>Carica di prova q₀
          <select data-qt>
            <option value="1">+1,0 nC (scende in V)</option>
            <option value="-1">−1,0 nC (risale in V)</option>
          </select>
        </label>
        <button type="button" data-act="release" class="primary-btn">Lascia libera q₀</button>
        <button type="button" data-act="center">Vai al centro (x = 0)</button>
      </div>
      <div class="hill-grid">
        <svg class="motion-svg" data-view="map" viewBox="0 0 330 220" role="img" aria-label="Mappa equipotenziale bidimensionale"></svg>
        <svg class="motion-svg" data-view="profile" viewBox="0 0 330 220" role="img" aria-label="Profilo del potenziale V in funzione di x"></svg>
      </div>
      <output class="motion-readout" aria-live="polite"></output>
    `;

    const svgMap = root.querySelector('[data-view="map"]');
    const svgProf = root.querySelector('[data-view="profile"]');
    const slider = root.querySelector('[data-px]');
    const sliderVal = slider.nextElementSibling;
    const out = root.querySelector('output');
    const cfgBtns = [...root.querySelectorAll('[data-cfg]')];

    const softR = 0.24; // regularization only for bounded 1D/2D graph display

    function fieldAt(x, y) {
      if (config === 'uniform') {
        const E = 220;
        return { v: -E * x, ex: E, ey: 0 };
      }
      const srcs = config === 'pos' ? [{ x: 0, q: 4 }]
        : config === 'neg' ? [{ x: 0, q: -4 }]
        : config === 'dipole' ? [{ x: -0.48, q: 4 }, { x: 0.48, q: -4 }]
        : [{ x: -0.48, q: 4 }, { x: 0.48, q: 4 }];
      let v = 0, ex = 0, ey = 0;
      for (const s of srcs) {
        const dx = x - s.x, dy = y;
        const r = Math.sqrt(dx * dx + dy * dy + softR * softR);
        const a = k * s.q * 1e-9;
        v += a / r;
        ex += a * dx / (r * r * r);
        ey += a * dy / (r * r * r);
      }
      return { v, ex, ey };
    }

    function render() {
      slider.value = probeX.toFixed(2);
      sliderVal.textContent = fmt(probeX, 2);

      const fProbe = fieldAt(probeX, 0);

      // --- LEFT: 2D MAP ---
      const mapPt = (x, y) => [165 + 125 * x, 110 - 125 * y];
      let mHtml = `<defs><marker id="arr-hill-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="var(--teal)"/></marker><marker id="arr-hill-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="var(--amber)"/></marker></defs>`;

      // Equipotential levels via marching squares
      const levels = [-160, -100, -50, 0, 50, 100, 160];
      const dx = 0.08, dy = 0.08;
      for (const lvl of levels) {
        const segs = [];
        for (let ix = -1.2; ix < 1.18; ix += dx) {
          for (let iy = -0.8; iy < 0.78; iy += dy) {
            const c = [[ix, iy], [ix + dx, iy], [ix + dx, iy + dy], [ix, iy + dy]];
            const vs = c.map(([u, v]) => fieldAt(u, v).v);
            const hits = [];
            for (let j = 0; j < 4; j++) {
              const h = (j + 1) % 4;
              if ((vs[j] < lvl) === (vs[h] < lvl)) continue;
              const w = (lvl - vs[j]) / (vs[h] - vs[j]);
              hits.push(mapPt(c[j][0] + w * (c[h][0] - c[j][0]), c[j][1] + w * (c[h][1] - c[j][1])));
            }
            if (hits.length === 2) segs.push(`M${hits[0][0].toFixed(1)},${hits[0][1].toFixed(1)}L${hits[1][0].toFixed(1)},${hits[1][1].toFixed(1)}`);
          }
        }
        if (segs.length) {
          const stroke = lvl === 0 ? 'var(--ink)' : lvl > 0 ? 'var(--plus)' : 'var(--minus)';
          mHtml += `<path d="${segs.join('')}" fill="none" stroke="${stroke}" stroke-width="${lvl === 0 ? 2.4 : 1.5}" ${lvl < 0 ? 'stroke-dasharray="4 3"' : ''}/>`;
        }
      }

      // Axis line y=0
      mHtml += `<line x1="15" y1="110" x2="315" y2="110" stroke="var(--grid)" stroke-width="1.5"/>`;

      // Field arrows
      for (const u of [-0.9, -0.45, 0, 0.45, 0.9]) {
        for (const v of [-0.45, 0.45]) {
          const f = fieldAt(u, v);
          const mag = Math.hypot(f.ex, f.ey);
          if (mag < 5) continue;
          const [px, py] = mapPt(u, v);
          mHtml += `<line x1="${px}" y1="${py}" x2="${px + 18 * f.ex / mag}" y2="${py - 18 * f.ey / mag}" class="flow" marker-end="url(#arr-hill-e)"/>`;
        }
      }

      // Draw sources
      const srcs = config === 'pos' ? [[0, 4]]
        : config === 'neg' ? [[0, -4]]
        : config === 'dipole' ? [[-0.48, 4], [0.48, -4]]
        : config === 'equal' ? [[-0.48, 4], [0.48, 4]] : [];
      for (const [sx, sq] of srcs) {
        const [px, py] = mapPt(sx, 0);
        mHtml += `<circle cx="${px}" cy="${py}" r="11" class="${sq > 0 ? 'positive' : 'negative'}"/><text x="${px}" y="${py + 1}" text-anchor="middle" dominant-baseline="central" class="on-charge" style="font-size:15px">${sq > 0 ? '+' : '−'}</text>`;
      }
      if (config === 'uniform') {
        mHtml += `<rect x="14" y="20" width="8" height="180" rx="3" class="positive"/><rect x="308" y="20" width="8" height="180" rx="3" class="negative"/>`;
      }

      // Probe marker
      const [mx, my] = mapPt(probeX, 0);
      mHtml += `<circle cx="${mx}" cy="${my}" r="6" fill="var(--amber)" stroke="var(--ink)" stroke-width="2"/>`;
      mHtml += `<text x="165" y="16" text-anchor="middle" class="small">Mappa 2D (+ rosso, − blu tratteggiato, V=0 nero)</text>`;
      svgMap.innerHTML = mHtml;

      // --- RIGHT: 1D PROFILE V(x) ---
      const xToPx = x => 26 + ((x + 1.2) / 2.4) * 280;
      const vClamp = v => Math.max(-240, Math.min(240, v));
      const vToPy = v => 114 - (vClamp(v) / 240) * 82;

      let pHtml = `<line x1="26" y1="114" x2="306" y2="114" class="axis"/><line x1="166" y1="26" x2="166" y2="200" stroke="var(--grid)"/>`;
      pHtml += `<text x="294" y="130" class="small">x</text><text x="172" y="34" class="small">V (V)</text>`;

      let dPath = '';
      for (let i = 0; i <= 80; i++) {
        const x = -1.15 + (2.3 * i) / 80;
        const px = xToPx(x), py = vToPy(fieldAt(x, 0).v);
        dPath += (i === 0 ? 'M' : 'L') + px.toFixed(1) + ',' + py.toFixed(1);
      }
      pHtml += `<path d="${dPath}" fill="none" stroke="var(--teal)" stroke-width="3"/>`;

      // Ball on V(x)
      const bx = xToPx(probeX), by = vToPy(fProbe.v);
      // Force direction along x
      const fx = qTest * fProbe.ex;
      if (Math.abs(fx) > 8) {
        const dir = Math.sign(fx);
        pHtml += `<line x1="${bx}" y1="${by}" x2="${bx + dir * 32}" y2="${by}" stroke="var(--amber)" stroke-width="3" marker-end="url(#arr-hill-f)"/>`;
      }
      pHtml += `<circle cx="${bx}" cy="${by}" r="8" fill="${qTest > 0 ? 'var(--plus)' : 'var(--minus)'}" stroke="var(--ink)" stroke-width="2"/>`;
      pHtml += `<text x="${bx}" y="${by + 1}" text-anchor="middle" dominant-baseline="central" class="on-charge" style="font-size:12px">${qTest > 0 ? '+' : '−'}</text>`;
      pHtml += `<text x="165" y="16" text-anchor="middle" class="small">Profilo di quota V(x) lungo l’asse</text>`;
      svgProf.innerHTML = pHtml;

      const signInfo = Math.abs(fProbe.v) < 2 ? 'V ≈ 0' : `V = ${fmt(fProbe.v, 0)} V`;
      const eInfo = Math.abs(fProbe.ex) < 5 ? 'Eₓ ≈ 0 (punto piatto!)' : `Eₓ = ${fmt(fProbe.ex, 0)} N/C (${fProbe.ex > 0 ? '→' : '←'})`;
      const moveHint = Math.abs(fx) < 5
        ? 'Forza nulla al centro: equilibrio!'
        : `La carica ${qTest > 0 ? '+q₀ scende' : '−q₀ risale'} verso ${fx > 0 ? 'destra' : 'sinistra'} (U diminuisce).`;
      out.textContent = `In x = ${fmt(probeX, 2)} m: ${signInfo} · ${eInfo}. ${moveHint}`;
    }

    function release() {
      cancelAnimationFrame(raf);
      if (reducedMotion()) {
        // Jump to local minimum of U = q0*V
        const f = fieldAt(probeX, 0);
        const dir = Math.sign(qTest * f.ex);
        if (dir !== 0) {
          if (config === 'dipole') probeX = dir > 0 ? 0.48 : -0.48;
          else if (config === 'equal') probeX = qTest > 0 ? (probeX >= 0 ? 1.08 : -1.08) : (probeX >= 0 ? 0.48 : -0.48);
          else if (config === 'pos') probeX = qTest > 0 ? (probeX >= 0 ? 1.08 : -1.08) : 0;
          else if (config === 'neg') probeX = qTest > 0 ? 0 : (probeX >= 0 ? 1.08 : -1.08);
          else probeX = dir > 0 ? 1.08 : -1.08;
        }
        render();
        return;
      }
      vx = 0;
      let steps = 0;
      const tick = () => {
        steps++;
        const f = fieldAt(probeX, 0);
        const ax = qTest * f.ex * 0.00018;
        vx = (vx + ax) * 0.88;
        probeX += vx;
        if (probeX > 1.08) { probeX = 1.08; vx = 0; }
        if (probeX < -1.08) { probeX = -1.08; vx = 0; }
        render();
        if (steps < 140 && (Math.abs(vx) > 0.0015 || Math.abs(ax) > 0.002)) {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    }

    cfgBtns.forEach(btn => btn.addEventListener('click', () => {
      cancelAnimationFrame(raf);
      config = btn.dataset.cfg;
      cfgBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      probeX = config === 'pos' || config === 'neg' ? 0.36 : 0;
      render();
    }));

    slider.addEventListener('input', () => {
      cancelAnimationFrame(raf);
      probeX = Number(slider.value);
      render();
    });
    root.querySelector('[data-qt]').addEventListener('change', e => {
      cancelAnimationFrame(raf);
      qTest = Number(e.target.value);
      render();
    });
    root.querySelector('[data-act="release"]').addEventListener('click', release);
    root.querySelector('[data-act="center"]').addEventListener('click', () => {
      cancelAnimationFrame(raf);
      probeX = 0;
      render();
    });

    render();
  }

  document.querySelectorAll('[data-motion-lab]').forEach(el => {
    const kind = el.dataset.motionLab;
    if (kind === 'discesa-cariche') initDiscesaCariche(el);
    else if (kind === 'assemblaggio') initAssemblaggio(el);
    else if (kind === 'collina-potenziale') initCollinaPotenziale(el);
  });
})();
