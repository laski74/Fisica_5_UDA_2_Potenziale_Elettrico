(() => {
  const yellow = '#ffda78', aqua = '#77edd4', pink = '#ff9584', blue = '#86cdff', white = '#f4f9ff';
  const label = (x, y, t, c = white, size = 18) => `<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font:700 ${size}px system-ui">${t}</text>`;
  const line = (x, y, a, b, c = aqua, w = 3) => `<path d="M${x} ${y}L${a} ${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dot = (x, y, sign) => `<circle cx="${x}" cy="${y}" r="19" fill="${sign === '+' ? pink : blue}"/>` + label(x, y + 7, sign, '#10213b', 23);
  const bar = (x, y, w, c) => `<rect x="${x}" y="${y}" width="${w}" height="27" rx="5" fill="${c}"/>`;

  const scenes = [
    null,
    {
      title: 'Dal riposo al moto',
      toggleLabel: 'Confronta anche −q₀',
      steps: (alt) => alt
        ? [
            'Entrambe le cariche partono ferme dallo stesso punto. Il campo uniforme punta a destra.',
            '+q₀ va a destra (verso V minori), −q₀ va a sinistra (verso V maggiori). Per entrambe il campo fa lavoro positivo!',
            'Entrambe perdono energia potenziale U e guadagnano la stessa energia cinetica K.'
          ]
        : [
            'Una carica positiva parte da ferma. Prendiamo come zero di U il punto finale. Solo la forza elettrica compie lavoro.',
            'A metà strada il campo uniforme ha compiuto metà del lavoro. Metà dell’energia iniziale è diventata cinetica.',
            'All’arrivo l’energia cinetica è massima lungo il tratto. L’aumento di K è uguale alla diminuzione di U.'
          ],
      draw: (i, alt) => {
        if (alt) {
          return label(300, 26, 'Campo uniforme  E →  (V decresce verso destra)', aqua, 16) +
            line(80, 62, 520, 62, aqua, 2) +
            dot(300 + i * 105, 62, '+') +
            label(300 + i * 105, 96, '+q₀ →', pink, 14) +
            line(80, 120, 520, 120, aqua, 2) +
            dot(300 - i * 105, 120, '−') +
            label(300 - i * 105, 154, '← −q₀', blue, 14) +
            bar(80, 174, 220 * (2 - i), yellow) + bar(80 + 220 * (2 - i), 174, 220 * i, aqua) +
            label(165, 223, 'U · ' + (100 - 50 * i) + '% (per entrambe)', yellow, 15) +
            label(445, 223, 'K · ' + 50 * i + '%', aqua, 15);
        }
        return label(300, 30, 'Campo uniforme  →', aqua) + line(80, 79, 520, 79) + dot(80 + i * 220, 79, '+') +
          label(300, 143, 'Energia meccanica costante') + bar(80, 160, 220 * (2 - i), yellow) + bar(80 + 220 * (2 - i), 160, 220 * i, aqua) +
          label(160, 219, 'U · ' + (100 - 50 * i) + '%', yellow) + label(440, 219, 'K · ' + 50 * i + '%', aqua);
      }
    },
    {
      title: 'Il triangolo delle coppie',
      toggleLabel: 'Cambia ordine (inizia dalla negativa)',
      steps: (alt) => alt
        ? [
            'Parte la carica negativa da sola: nessuna coppia presente, costo 0.',
            'Arriva una carica positiva: nasce subito una coppia discorde (U₁₃ < 0).',
            'Arriva l’ultima carica positiva: si chiudono tutte le 3 coppie. L’energia totale finale è identica!'
          ]
        : [
            'La prima carica arriva da lontano. Non ci sono ancora altre cariche con cui interagire.',
            'La seconda carica ha lo stesso segno. Compare la prima coppia, che contribuisce positivamente a U.',
            'La terza carica è negativa. Si aggiungono due coppie di segno opposto. La somma finale non dipende dall’ordine.'
          ],
      draw: (i, alt) => {
        if (alt) {
          return dot(185, 28, '−') +
            (i >= 1 ? line(96, 168, 174, 38, blue) + dot(85, 184, '+') + label(105, 92, 'U₁₃ < 0', blue, 15) : '') +
            (i === 2 ? line(107, 184, 263, 184, pink) + line(274, 168, 196, 38, blue) + dot(285, 184, '+') +
              label(185, 217, 'U₁₂ > 0', pink, 15) + label(272, 92, 'U₂₃ < 0', blue, 15) : '') +
            label(460, 86, ['0 coppie', '1 coppia', '3 coppie'][i], yellow, 22) +
            label(460, 140, ['Ordine: −, +, +'][0], aqua, 15) +
            label(460, 176, ['U = 0', 'U = U₁₃', 'U = U₁₂ + U₁₃ + U₂₃'][i], white, 16);
        }
        return dot(85, 184, '+') + (i ? line(107, 184, 263, 184, pink) + dot(285, 184, '+') + label(185, 217, 'U₁₂ > 0', pink) : '') +
          (i === 2 ? line(96, 165, 174, 31, blue) + line(274, 165, 196, 31, blue) + dot(185, 21, '−') + label(460, 130, 'U₁₃ < 0   U₂₃ < 0', blue, 16) : '') +
          label(460, 86, ['0 coppie', '1 coppia', '3 coppie'][i], yellow, 22) +
          label(460, 173, ['U = 0', 'U = U₁₂', 'U = U₁₂ + U₁₃ + U₂₃'][i], white, 16);
      }
    },
    {
      title: 'Una pila, tre cariche di prova',
      steps: () => [
        'Un generatore ideale mantiene 9 V fra i morsetti. Una carica positiva di 1 μC portata dal morsetto negativo al positivo acquista 9 μJ di energia potenziale.',
        'Raddoppia la carica. La tensione resta 9 V e la variazione di energia potenziale raddoppia.',
        'Con una carica negativa lo stesso trasferimento dà ΔU negativa. Il rapporto ΔU/q resta uguale a 9 V.'
      ],
      draw: (i) => line(65, 118, 121, 118) + line(145, 118, 203, 118) + line(121, 87, 121, 149, blue, 7) + line(145, 62, 145, 174, pink, 7) +
        label(63, 91, '−', blue, 25) + label(200, 91, '+', pink, 25) + label(132, 209, 'ΔV = +9 V') +
        label(410, 46, ['+1 μC', '+2 μC', '−1 μC'][i], yellow, 24) + line(378, 75, 378, 153, white, 2) + bar(i === 2 ? 289 : 378, 102, i === 1 ? 178 : 89, i === 2 ? blue : pink) +
        label(410, 195, 'ΔU = ' + ['+9', '+18', '−9'][i] + ' μJ')
    },
    {
      title: 'La mappa cambia passo',
      steps: () => [
        'Tre linee equipotenziali sono distanziate di 2 cm. Il campo uniforme è perpendicolare alle linee e punta verso i volt minori.',
        'Le stesse differenze di potenziale sono concentrate nella metà dello spazio: la pendenza raddoppia e il modulo del campo raddoppia.',
        'Se la distanza si dimezza ancora, la pendenza V(x) diventa ripidissima: E = −ΔV/Δx sale a 2000 V/m.'
      ],
      draw: (i) => {
        const gap = 140 / 2 ** i;
        const ramp = line(245 - gap, 134, 245 + gap, 198, yellow, 3) + label(245, 224, 'Pendenza V(x) · d = ' + ['2 cm', '1 cm', '0,5 cm'][i], yellow, 15);
        return [30, 20, 10].map((v, j) => line(245 + (j - 1) * gap, 46, 245 + (j - 1) * gap, 126, blue) + label(245 + (j - 1) * gap, 34, v + ' V', yellow, 15)).join('') +
          ramp + label(505, 42, 'Volt', yellow) +
          label(505, 96, 'E →', aqua, 28) + label(505, 142, [500, 1000, 2000][i] + ' V/m');
      }
    },
    {
      title: 'Batteria o isolamento?',
      steps: () => [
        'Due condensatori identici sono caricati alla stessa tensione. Inizialmente sulle armature positive c’è la stessa carica.',
        'Scolleghiamo solo il condensatore di destra. Da quel momento la sua carica resta costante.',
        'Inseriamo un dielettrico che raddoppia la capacità di entrambi. A sinistra la batteria fornisce altra carica. A destra la tensione si dimezza.'
      ],
      draw: (i) => [145, 455].map((x, j) => label(x, 32, j && i ? 'Isolato' : 'Collegato', yellow) +
        (i === 2 ? `<rect x="${x - 39}" y="57" width="78" height="99" fill="#75dec655"/>` : '') +
        line(x - 39, 57, x - 39, 156, pink, 6) + line(x + 39, 57, x + 39, 156, blue, 6) +
        Array.from({ length: i === 2 && !j ? 4 : 2 }, (_, k) => label(x - 61, 79 + k * 23, '+', pink) + label(x + 61, 79 + k * 23, '−', blue)).join('') +
        label(x, 202, i < 2 ? 'Q₀   ·   V₀' : j ? 'Q₀   ·   ½ V₀' : '2Q₀   ·   V₀')).join('')
    },
    {
      title: 'Il lampo in tre fotogrammi',
      steps: () => [
        'Il circuito di carica trasferisce energia al campo elettrico del condensatore.',
        'Il condensatore è carico. L’energia disponibile è ½CV². Il circuito della lampada è ancora aperto.',
        'Durante la scarica la tensione scende. Il flash converte in breve tempo l’energia accumulata in luce e calore.'
      ],
      draw: (i) => line(95, 65, 95, 167, pink, 7) + line(162, 65, 162, 167, blue, 7) +
        Array.from({ length: [2, 4, 0][i] }, (_, k) => line(108, 79 + 24 * k, 149, 79 + 24 * k, aqua)).join('') +
        label(129, 206, ['In carica', 'Carico', 'Scarico'][i]) +
        line(190, 116, 249, 116) + line(249, 116, 309, i === 2 ? 116 : 79, yellow) + line(309, 116, 392, 116) +
        `<circle cx="439" cy="116" r="43" stroke="${yellow}" stroke-width="4" fill="${i === 2 ? yellow : '#233951'}"/>` +
        (i === 2 ? Array.from({ length: 10 }, (_, k) => `<g transform="rotate(${k * 36} 439 116)">${line(439, 53, 439, 30, yellow, 5)}</g>`).join('') : '') +
        label(439, 123, i === 2 ? 'FLASH' : 'OFF', i === 2 ? '#101e38' : white)
    }
  ];

  window.laboratorio = function (element, n) {
    const cfg = scenes[n];
    const box = document.createElement('section');
    box.style.cssText = 'background:#101f39;color:#fff;padding:1rem;border-radius:18px;margin-block:1rem;line-height:1.55';
    box.innerHTML = `<strong style="color:${yellow};font-size:1.15em">${cfg.title}</strong>
      <svg viewBox="0 0 600 238" role="img" style="width:100%;display:block;max-height:300px"></svg>
      <div aria-live="polite" style="min-height:4.5em;margin-block:10px"></div>
      <footer style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:transparent;padding:0">
      <button type="button">Indietro</button><button type="button">Avanti</button><button type="button">Ricomincia</button>
      ${cfg.toggleLabel ? `<button type="button" data-alt="1" aria-pressed="false">${cfg.toggleLabel}</button>` : ''}</footer>`;
    const buttons = box.querySelectorAll('button'), svg = box.querySelector('svg');
    buttons.forEach((b, j) => b.style.cssText = 'background:' + (j === 1 ? aqua : j === 3 ? '#223b5c' : white) + ';color:' + (j === 3 ? yellow : '#101f39') + ';border:1px solid #ffffff44;border-radius:10px;min-height:42px;padding:8px 14px;font-weight:700;cursor:pointer');
    let step = 0, alt = false;
    function show(i) {
      step = i;
      const texts = cfg.steps(alt);
      svg.innerHTML = cfg.draw(i, alt);
      svg.setAttribute('aria-label', texts[i]);
      box.querySelector('[aria-live]').textContent = (i + 1) + ' di 3 · ' + texts[i];
      impaginaFisica(box.querySelector('[aria-live]'));
      buttons[0].disabled = i === 0;
      buttons[1].disabled = i === 2;
      buttons.forEach(b => b.style.opacity = b.disabled ? '.5' : '1');
      if (svg.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        svg.animate([{ opacity: .25, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 290 });
    }
    buttons[0].onclick = () => show(step - 1);
    buttons[1].onclick = () => show(step + 1);
    buttons[2].onclick = () => show(0);
    if (buttons[3]) {
      buttons[3].onclick = () => {
        alt = !alt;
        buttons[3].setAttribute('aria-pressed', String(alt));
        buttons[3].style.background = alt ? yellow : '#223b5c';
        buttons[3].style.color = alt ? '#101f39' : yellow;
        show(step);
      };
    }
    element.replaceChildren(box);
    show(0);
  };
})();
