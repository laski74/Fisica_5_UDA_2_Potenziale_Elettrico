(() => {
  "use strict";

  const scenes = {
    lavoro: {
      badge: "Fumetto · Lavoro e ΔU",
      title: "Il cursore va contro il campo",
      description: "Al banco di fisica, Nina sposta verso sinistra la carica di prova q₀ positiva da B ad A. Il campo E punta verso destra.",
      options: ["Positivo", "Nullo", "Negativo"],
      correct: 2,
      result: "In A: la forza F e lo spostamento Δs hanno versi opposti. Quindi L_BA < 0 e ΔU > 0.",
      dialogue: [
        ["Nina", "Porto il cursore da B ad A verso sinistra. La freccia del campo E però punta a destra, verso B."],
        ["Amir", "Su q₀ positiva, forza e campo puntano dalla stessa parte. Che segno avrà il lavoro del campo da B ad A?"],
        ["Nina", "Il lavoro L_BA è negativo perché F e spostamento sono opposti. Accompagnando lentamente la carica contro il campo, il mio intervento aumenta l’energia potenziale ΔU."]
      ]
    },
    gauss: {
      badge: "Fumetto · Flusso e Gauss",
      title: "La carica che resta fuori",
      description: "Il simulatore mostra la sezione di una superficie chiusa S attraversata dalle linee di una carica positiva esterna.",
      options: ["Positivo", "Nullo", "Negativo"],
      correct: 1,
      result: "Le linee entrano a sinistra (flusso negativo) ed escono a destra (flusso positivo): il flusso totale Φ_S(E) è 0.",
      dialogue: [
        ["Nina", "Ho piazzato la carica appena fuori da S. Nel simulatore vedo delle linee di campo attraversare S."],
        ["Amir", "Il flusso Φ_S(E) è positivo, nullo o negativo? Considera tutta la superficie."],
        ["Nina", "È nullo. Il contributo è negativo all’ingresso e positivo all’uscita perché cambia l’angolo φ tra E e la normale uscente. Per la legge di Gauss Φ_S(E) = Q/ε₀ e la carica interna Q è zero."]
      ]
    },
    coppie: {
      badge: "Fumetto · Montaggio di U",
      title: "Tre collegamenti alla lavagna",
      description: "Sul monitor Nina assembla tre cariche ai vertici di un triangolo portandole una alla volta da molto lontano.",
      options: ["Una", "Due", "Tre"],
      correct: 1,
      result: "Tre coppie in tutto: 1–2 (concorde, +) e 1–3, 2–3 (discordi, −). Due contributi negativi.",
      dialogue: [
        ["Nina", "Ai vertici ho q₁ e q₂ positive, e q₃ negativa. Sommo l’energia potenziale di tutte le coppie distinte, una volta ciascuna."],
        ["Amir", "Quante delle tre coppie danno un contributo negativo, con zero a distanza infinita?"],
        ["Nina", "Due, le coppie 1–3 e 2–3. Il segno di ogni termine kqᵢqⱼ/rᵢⱼ è quello del prodotto delle cariche. Per il segno della somma contano poi moduli e distanze."]
      ]
    },
    equipotenziali: {
      badge: "Fumetto · Equipotenziali",
      title: "Il percorso a quota costante",
      description: "Amir e Nina osservano tre curve di livello (9 V, 6 V, 3 V). A e B sono sui 6 V, C scende sui 3 V.",
      options: ["Sì", "No, aumenta", "No, diminuisce"],
      correct: 0,
      result: "Da A a C il campo fa lavoro positivo; da C a B fa lo stesso lavoro opposto. Totale L_AB = 0.",
      dialogue: [
        ["Amir", "A e B sono sulla stessa linea dei 6 volt. Se passo per C sui 3 volt invece di seguire i 6 volt, il lavoro totale del campo cambia?"],
        ["Nina", "Segui il verso di E da 9 V verso 3 V: nel tratto A→C scendi con il campo, in C→B risali contro il campo. Che succede alla somma?"],
        ["Amir", "Resta uguale! In entrambi i casi L_AB = q₀(V_A − V_B) = 0, perché A e B sono allo stesso potenziale e i lavori sui due tratti si compensano."]
      ]
    },
    trappolaZero: {
      badge: "Fumetto · Errore tipico",
      title: "Se V = 0, anche E = 0?",
      description: "Nel punto medio tra +q e −q (dipolo) e tra +q e +q, Amir confronta il potenziale scalare V e i vettori E₁, E₂.",
      options: ["Sia V sia E", "Solo V (E ≠ 0)", "Solo E (V ≠ 0)"],
      correct: 1,
      result: "Nel dipolo al centro V = V₁ + V₂ = 0, ma i vettori E₁ ed E₂ puntano entrambi verso −q e si sommano!",
      dialogue: [
        ["Amir", "Al centro tra +q e −q le distanze sono uguali: V₁ e V₂ sono opposti, quindi V = 0. Allora anche il campo E al centro è nullo?"],
        ["Nina", "Attento: V si somma con i segni come un numero, ma E è un vettore! Disegna le frecce di +q e −q nel punto medio."],
        ["Amir", "Puntano tutte e due verso −q! Quindi nel dipolo V = 0 ma E ≠ 0. Tra due cariche uguali +q e +q accade il contrario: E = 0 ma V > 0!"]
      ]
    },
    condensatori: {
      badge: "Fumetto · Condensatori",
      title: "Due placche sul banco",
      description: "Nina avvicina le armature di un condensatore piano collegato a una batteria ideale.",
      options: ["Si dimezza", "Resta uguale", "Raddoppia"],
      correct: 2,
      result: "Distanza dimezzata ⇒ C raddoppia. Con V fissata dalla batteria, anche q = CV raddoppia.",
      dialogue: [
        ["Nina", "Tengo collegata la batteria e avvicino le due armature. La tensione V resta costante."],
        ["Amir", "La distanza si dimezza. Se aria e area restano uguali, cosa succede alla carica q accumulata?"],
        ["Nina", "La capacità C raddoppia. In q = CV, la tensione V = V₊ − V₋ resta fissa, quindi raddoppia anche q."]
      ]
    },
    energia: {
      badge: "Fumetto · Energia del condensatore",
      title: "L’area che non riempie il rettangolo",
      description: "Amir carica un condensatore ideale a capacità costante. Sul monitor V cresce linearmente con Q.",
      options: ["QV/2", "QV", "2QV"],
      correct: 0,
      result: "La tensione sale da 0 a V: l’area sotto la retta è un triangolo di area QV/2.",
      dialogue: [
        ["Amir", "A fine carica leggo Q e V finale. Il prodotto QV mi dà l’energia accumulata?"],
        ["Nina", "Nel grafico la tensione parte da 0 e sale fino a V mentre arriva carica Q. Che forma ha l’area sotto la retta?"],
        ["Amir", "Un triangolo di base Q e altezza V. L’energia accumulata U vale QV/2 perché la tensione cresce gradualmente da zero fino a V."]
      ]
    }
  };

  function box(ctx, x, y, width, height, color, radius = 6) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function line(ctx, coordinates, color, width = 2, dashed = false) {
    ctx.save();
    if (dashed) ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(...coordinates[0]);
    for (const point of coordinates.slice(1)) ctx.lineTo(...point);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  function label(ctx, text, x, y, color = "#193c3a", size = 18, align = "left") {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `bold ${size}px Arial, sans-serif`;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function circle(ctx, x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  function arrow(ctx, x1, y1, x2, y2, color, width = 3) {
    const direction = Math.atan2(y2 - y1, x2 - x1);
    line(ctx, [[x1, y1], [x2, y2]], color, width);
    for (const turn of [-0.5, 0.5]) {
      const tip = [x2 - 9 * Math.cos(direction + turn), y2 - 9 * Math.sin(direction + turn)];
      line(ctx, [tip, [x2, y2]], color, width);
    }
  }

  function drawLavoro(ctx, progress) {
    // Field lines across the board
    for (const fy of [62, 102]) {
      arrow(ctx, 180, fy, 300, fy, "#8c3340", 2);
    }
    label(ctx, "E →", 238, 54, "#8c3340", 14, "center");

    // Track A -- B
    line(ctx, [[185, 145], [295, 145]], "#577268", 2, true);
    circle(ctx, 185, 145, 4, "#193c3a");
    circle(ctx, 295, 145, 4, "#193c3a");
    label(ctx, "A", 185, 170, "#193c3a", 15, "center");
    label(ctx, "B", 295, 170, "#193c3a", 15, "center");

    const x = 295 - 110 * progress;
    // Displacement arrow B -> x
    if (progress > 0.06) {
      arrow(ctx, 295, 125, x, 125, "#285888", 2.5);
      label(ctx, "Δs", (295 + x) / 2, 118, "#285888", 13, "center");
    }
    // Moving charge +q0 and electric force arrow F ->
    circle(ctx, x, 145, 13, "#963f4b");
    label(ctx, "+", x, 150, "#fff", 16, "center");
    arrow(ctx, x + 14, 145, Math.min(358, x + 52), 145, "#b3472c", 3);
    label(ctx, "F", Math.min(355, x + 46), 137, "#b3472c", 13, "center");

    // Energy bars on right side of blackboard
    box(ctx, 314, 52, 54, 156, "#f0ead0", 6);
    label(ctx, "L", 327, 135, "#963f4b", 12, "center");
    label(ctx, "ΔU", 354, 135, "#0d6e67", 12, "center");
    line(ctx, [[318, 120], [364, 120]], "#78857d", 1.5);
    const barH = 50 * progress;
    if (barH > 1) {
      box(ctx, 320, 121, 14, barH, "#c24e4b", 2);
      box(ctx, 347, 120 - barH, 14, barH, "#158077", 2);
    }
    if (progress > 0.85) {
      label(ctx, "L < 0, ΔU > 0", 272, 204, "#193c3a", 13, "center");
    } else {
      label(ctx, "F →   Δs ←", 242, 204, "#193c3a", 13, "center");
    }
  }

  function drawGauss(ctx, progress) {
    const color = "#2b6b61";
    const x = 205 + 142 * progress;
    ctx.save();
    ctx.strokeStyle = "#922a45";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(282, 132, 50, 52, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
    label(ctx, "S", 282, 69, "#922a45", 17, "center");
    circle(ctx, 193, 132, 12, "#922a45");
    label(ctx, "+", 193, 137, "#fff", 16, "center");
    for (const rise of [-0.22, 0, 0.22]) {
      const y = 132 + rise * (x - 193);
      if (progress > 0.06) arrow(ctx, 206, 132 + rise * 13, x, y, color, 2.5);
    }
    label(ctx, "Carica esterna (Q interna = 0)", 272, 207, "#193c3a", 13, "center");
  }

  function drawPairs(ctx, progress) {
    const targets = [
      [272, 76, "q₁", "+"],
      [212, 166, "q₂", "+"],
      [332, 166, "q₃", "−"]
    ];
    const startPos = [[272, 42], [176, 166], [368, 166]];
    const ease = t => 1 - Math.pow(1 - t, 2);

    const p1 = ease(Math.min(1, progress * 3));
    const p2 = ease(Math.max(0, Math.min(1, (progress - 0.33) * 3)));
    const p3 = ease(Math.max(0, Math.min(1, (progress - 0.66) * 3)));

    const pos = [
      [startPos[0][0] + (targets[0][0] - startPos[0][0]) * p1, startPos[0][1] + (targets[0][1] - startPos[0][1]) * p1],
      [startPos[1][0] + (targets[1][0] - startPos[1][0]) * p2, startPos[1][1] + (targets[1][1] - startPos[1][1]) * p2],
      [startPos[2][0] + (targets[2][0] - startPos[2][0]) * p3, startPos[2][1] + (targets[2][1] - startPos[2][1]) * p3]
    ];

    if (p2 > 0.2) {
      line(ctx, [pos[0], pos[1]], "#b3472c", 3);
      if (p2 > 0.65) label(ctx, "+U₁₂", 224, 114, "#b3472c", 13, "center");
    }
    if (p3 > 0.2) {
      line(ctx, [pos[0], pos[2]], "#245caa", 3);
      line(ctx, [pos[1], pos[2]], "#245caa", 3);
      if (p3 > 0.65) {
        label(ctx, "−U₁₃", 322, 114, "#245caa", 13, "center");
        label(ctx, "−U₂₃", 272, 188, "#245caa", 13, "center");
      }
    }

    const active = [p1 > 0.02 || progress === 0, p2 > 0.02, p3 > 0.02];
    targets.forEach(([tx, ty, id, sign], idx) => {
      const [x, y] = progress === 0 && idx === 0 ? [tx, ty] : pos[idx];
      ctx.save();
      if (!active[idx]) ctx.globalAlpha = 0.25;
      circle(ctx, x, y, 14, sign === "+" ? "#b3472c" : "#245caa");
      label(ctx, sign, x, y + 6, "#fff", 17, "center");
      label(ctx, id, x, y + 30, "#193c3a", 13, "center");
      ctx.restore();
    });

    const stepText = progress < 0.34 ? "1ª carica: costo 0"
      : progress < 0.67 ? "2ª carica: +U₁₂"
      : "3ª carica: −U₁₃ e −U₂₃";
    label(ctx, stepText, 272, 211, "#193c3a", 13, "center");
  }

  function drawEquipotenziali(ctx, progress) {
    // Field arrows pointing down (from 9 V toward 3 V)
    for (const fx of [205, 255, 305]) {
      arrow(ctx, fx, 56, fx, 180, "#a0c4b8", 1.8);
    }
    label(ctx, "E ↓", 184, 57, "#3e6b62", 13, "center");

    for (const [y, v] of [[72, 9], [116, 6], [164, 3]]) {
      line(ctx, [[185, y], [322, y]], "#2f7568", 2.5);
      label(ctx, `${v} V`, 332, y + 5, "#193c3a", 13, "left");
    }
    // Straight dashed path A -> B
    line(ctx, [[202, 116], [308, 116]], "#8a9a90", 2, true);
    label(ctx, "A", 196, 107, "#193c3a", 14, "center");
    label(ctx, "B", 312, 107, "#193c3a", 14, "center");
    label(ctx, "C", 255, 184, "#193c3a", 14, "center");

    // Curved path A -> C -> B
    ctx.save();
    ctx.strokeStyle = "#b3472c";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(202, 116);
    const steps = Math.max(1, Math.floor(40 * progress));
    for (let i = 1; i <= steps; i++) {
      const t = i / 40;
      const px = 202 + 106 * t;
      const py = 116 + 48 * Math.sin(Math.PI * t);
      ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    const cx = 202 + 106 * progress;
    const cy = 116 + 48 * Math.sin(Math.PI * progress);
    circle(ctx, cx, cy, 7, "#b3472c");
    if (progress > 0.15 && progress <= 0.55) {
      label(ctx, "L_AC > 0", 224, 152, "#1b6e4c", 12, "center");
    } else if (progress > 0.55) {
      label(ctx, "L_AC + L_CB = 0", 258, 206, "#193c3a", 13, "center");
    } else {
      label(ctx, "A e B sui 6 V", 258, 206, "#193c3a", 13, "center");
    }
  }

  function drawTrappolaZero(ctx, progress) {
    // Top row: Dipole (+q, -q) -> midpoint V=0, E != 0
    label(ctx, "Dipolo (+q, −q)", 272, 54, "#193c3a", 13, "center");
    circle(ctx, 198, 86, 11, "#b3472c");
    label(ctx, "+", 198, 91, "#fff", 15, "center");
    circle(ctx, 346, 86, 11, "#245caa");
    label(ctx, "−", 346, 91, "#fff", 15, "center");
    circle(ctx, 272, 86, 4, "#193c3a");

    const len = 18 + 22 * progress;
    arrow(ctx, 272, 86, 272 + len, 86, "#0d6e67", 3);
    if (progress > 0.3) {
      arrow(ctx, 272, 74, 272 + len * 0.7, 74, "#b3472c", 2);
      arrow(ctx, 272, 98, 272 + len * 0.7, 98, "#245caa", 2);
    }
    label(ctx, progress > 0.7 ? "V = 0  ma  E → ≠ 0" : "Centro P", 272, 117, "#8c3340", 12.5, "center");

    line(ctx, [[180, 128], [364, 128]], "#c6bfa2", 1.5, true);

    // Bottom row: Equal (+q, +q) -> midpoint E=0, V > 0
    label(ctx, "Due positive (+q, +q)", 272, 147, "#193c3a", 13, "center");
    circle(ctx, 198, 174, 11, "#b3472c");
    label(ctx, "+", 198, 179, "#fff", 15, "center");
    circle(ctx, 346, 174, 11, "#b3472c");
    label(ctx, "+", 346, 179, "#fff", 15, "center");
    circle(ctx, 272, 174, 4, "#193c3a");

    const cancelLen = 28 * (0.4 + 0.6 * progress);
    arrow(ctx, 272, 174, 272 + cancelLen, 174, "#b3472c", 2.2);
    arrow(ctx, 272, 174, 272 - cancelLen, 174, "#b3472c", 2.2);
    label(ctx, progress > 0.7 ? "E = 0  ma  V > 0" : "Frecce opposte", 272, 204, "#0d6e67", 12.5, "center");
  }

  function drawEnergy(ctx, progress) {
    const x0 = 203, y0 = 181, width = 114, height = 94;
    const x = x0 + progress * width;
    const y = y0 - progress * height;
    ctx.fillStyle = "#80ada2";
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y0);
    ctx.fill();
    arrow(ctx, x0, y0, 348, y0, "#193c3a");
    arrow(ctx, x0, y0, x0, 58, "#193c3a");
    line(ctx, [[x0, y0], [x, y]], "#284d74", 3);
    label(ctx, "Tensione", 213, 63, "#193c3a", 15);
    label(ctx, "Carica", 211, 207, "#193c3a", 15);
    if (progress === 1) {
      label(ctx, "Q", 311, 206);
      label(ctx, "V", 178, 94);
      line(ctx, [[x0, y], [x, y]], "#35665d", 1.5, true);
    }
  }

  function drawCondensatori(ctx, progress) {
    const left = 220 + 25.5 * progress;
    const right = 322 - 25.5 * progress;
    line(ctx, [[left, 82], [left, 153]], "#94384a", 5);
    line(ctx, [[right, 82], [right, 153]], "#315d78", 5);
    line(ctx, [[left, 116], [193, 116], [193, 186], [263, 186]], "#193c3a");
    line(ctx, [[right, 116], [351, 116], [351, 186], [279, 186]], "#193c3a");
    line(ctx, [[263, 172], [263, 200]], "#193c3a", 3);
    line(ctx, [[279, 177], [279, 195]], "#193c3a", 3);
    label(ctx, "+", left - 5, 73, "#94384a");
    label(ctx, "−", right - 5, 73, "#315d78");
    label(ctx, "V costante", 272, 212, "#193c3a", 15, "center");
  }

  function person(ctx, x, shirt, skin, hair, facing) {
    ctx.save();
    ctx.translate(x, 0);
    ctx.scale(facing, 1);
    box(ctx, -52, 201, 104, 112, shirt, 30);
    box(ctx, -12, 180, 24, 34, skin);
    circle(ctx, 0, 141, 42, hair);
    box(ctx, -32, 130, 64, 64, skin, 25);
    circle(ctx, -31, 153, 10, skin);
    box(ctx, -37, 100, 73, 34, hair, 13);
    circle(ctx, 13, 148, 3, "#20322f");
    circle(ctx, 25, 148, 3, "#20322f");
    line(ctx, [[15, 170], [24, 168]], "#703b39");
    line(ctx, [[28, 228], [48, 256], [75, 246]], shirt, 18);
    circle(ctx, 76, 245, 9, skin);
    ctx.restore();
  }

  function draw(canvas, key, progress) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    box(ctx, 0, 0, 540, 330, "#c8e0d8", 0);
    box(ctx, 19, 21, 112, 101, "#f6e6b4");
    line(ctx, [[74, 22], [74, 121]], "#8aa89d", 4);
    line(ctx, [[20, 72], [130, 72]], "#8aa89d", 4);
    box(ctx, 156, 26, 232, 207, "#244943", 12);
    box(ctx, 167, 37, 210, 185, "#faf6dc");
    person(ctx, 64, "#963f4b", "#ab7052", "#2c252a", 1);
    person(ctx, 476, "#365977", "#c48967", "#29282c", -1);
    box(ctx, 0, 268, 540, 62, "#a96846", 0);
    box(ctx, 0, 265, 540, 12, "#793e2a", 0);
    label(ctx, "Nina", 43, 307, "#fff8eb");
    label(ctx, "Amir", 454, 307, "#fff8eb");

    if (key === "lavoro") drawLavoro(ctx, progress);
    else if (key === "gauss") drawGauss(ctx, progress);
    else if (key === "coppie") drawPairs(ctx, progress);
    else if (key === "equipotenziali") drawEquipotenziali(ctx, progress);
    else if (key === "trappolaZero") drawTrappolaZero(ctx, progress);
    else if (key === "energia") drawEnergy(ctx, progress);
    else drawCondensatori(ctx, progress);
  }

  function speech(speaker, content) {
    const row = document.createElement("div");
    row.className = "speech-row " + (speaker === "Nina" ? "is-nina" : "is-amir");
    const avatar = document.createElement("span");
    avatar.className = "fumetto-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = speaker[0];

    const paragraph = document.createElement("p");
    const name = document.createElement("strong");
    paragraph.className = "battuta";
    name.textContent = `${speaker} · `;
    paragraph.append(name);
    for (const part of content.split(/([LΦVU]_(?:AB|AC|CB|BA|A|B|S|12|13|23|1|2))/)) {
      const [symbol, index] = part.split("_");
      if (index) {
        const subscript = document.createElement("sub");
        subscript.textContent = index;
        paragraph.append(symbol, subscript);
      } else {
        paragraph.append(part);
      }
    }
    row.append(avatar, paragraph);
    return row;
  }

  function mount(container, key, scene) {
    const heading = document.createElement("h3");
    if (scene.badge) {
      const badge = document.createElement("span");
      badge.className = "fumetto-badge";
      badge.textContent = scene.badge;
      heading.append(badge);
    }
    heading.append(document.createTextNode(" " + scene.title));

    const figure = document.createElement("figure");
    const canvas = document.createElement("canvas");
    const caption = document.createElement("figcaption");
    const controls = document.createElement("div");
    controls.className = "fumetto-controls";
    const panel = document.createElement("div");
    panel.className = "fumetto-dialogue";
    const prompt = document.createElement("p");
    prompt.className = "fumetto-prompt";
    const choices = document.createElement("div");
    const feedback = document.createElement("p");
    const state = document.createElement("p");
    const reveal = document.createElement("details");
    const summary = document.createElement("summary");
    const start = document.createElement("button");
    const reset = document.createElement("button");
    let frame;

    container.classList.add("fumetto");
    canvas.width = 540;
    canvas.height = 330;
    canvas.setAttribute("aria-hidden", "true");
    caption.textContent = scene.description;
    state.className = "fumetto-riscontro";
    state.setAttribute("role", "status");
    start.type = reset.type = "button";
    start.textContent = "Mostra il passaggio";
    reset.textContent = "Stato iniziale";
    controls.append(start, reset);
    figure.append(canvas, caption, controls, state);

    prompt.textContent = "Scegli una previsione e spiega perché:";
    choices.className = "fumetto-scelte";
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "La tua previsione");
    feedback.className = "fumetto-riscontro";
    feedback.setAttribute("role", "status");
    summary.textContent = "Leggi l’ultima battuta";
    reveal.append(summary, speech(...scene.dialogue[2]));
    panel.append(speech(...scene.dialogue[0]), speech(...scene.dialogue[1]), prompt, choices, feedback, reveal);
    container.append(heading, figure, panel);
    draw(canvas, key, 0);

    function play() {
      cancelAnimationFrame(frame);
      state.textContent = "";
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        draw(canvas, key, 1);
        state.textContent = scene.result;
        return;
      }
      const startTime = performance.now();
      const update = now => {
        const progress = Math.min((now - startTime) / 1700, 1);
        draw(canvas, key, progress);
        if (progress < 1) {
          frame = requestAnimationFrame(update);
        } else {
          state.textContent = scene.result;
        }
      };
      frame = requestAnimationFrame(update);
    }

    for (const [index, option] of scene.options.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        for (const choice of choices.children) {
          choice.setAttribute("aria-pressed", String(choice === button));
          choice.removeAttribute("data-verdict");
        }
        const ok = index === scene.correct;
        button.dataset.verdict = ok ? "ok" : "retry";
        feedback.textContent = ok
          ? "Previsione corretta! Apri l’ultima battuta per confrontare il ragionamento."
          : "Osserva bene l’animazione sulla lavagna e riprova.";
        play();
      });
      choices.append(button);
    }
    start.addEventListener("click", play);
    reset.addEventListener("click", () => {
      cancelAnimationFrame(frame);
      draw(canvas, key, 0);
      state.textContent = "";
      feedback.textContent = "";
      for (const choice of choices.children) {
        choice.setAttribute("aria-pressed", "false");
        choice.removeAttribute("data-verdict");
      }
      reveal.open = false;
    });
  }

  document.querySelectorAll("[data-fumetto]").forEach(container => {
    const key = container.dataset.fumetto;
    if (Object.hasOwn(scenes, key)) mount(container, key, scenes[key]);
  });
})();
