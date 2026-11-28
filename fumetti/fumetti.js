(() => {
  "use strict";

  const scenes = {
    lavoro: {
      title: "Il cursore va contro il campo",
      description: "Al banco di fisica, Nina sposta verso sinistra la carica di prova q₀ positiva. Il campo punta verso destra.",
      options: ["Positivo", "Nullo", "Negativo"],
      correct: 2,
      result: "q₀ è arrivata in A. Il campo punta ancora verso B.",
      dialogue: [
        ["Nina", "Porto il cursore da B ad A. La freccia del campo però punta verso B."],
        ["Amir", "Per la carica positiva, campo e forza puntano dalla stessa parte. Che segno avrà il lavoro del campo?"],
        ["Nina", "Il lavoro L da B ad A è negativo. La forza punta a destra e lo spostamento a sinistra. Se accompagno la carica lentamente, il mio intervento fornisce energia al sistema."]
      ]
    },
    gauss: {
      title: "La carica che resta fuori",
      description: "Il simulatore mostra la sezione di una superficie chiusa S attraversata dalle linee di una carica positiva esterna.",
      options: ["Positivo", "Nullo", "Negativo"],
      correct: 1,
      result: "Le linee evidenziate attraversano la superficie chiusa entrando da sinistra e uscendo a destra.",
      dialogue: [
        ["Nina", "Ho piazzato la carica appena fuori da S. Nel simulatore vedo delle linee di campo attraversare S."],
        ["Amir", "Il flusso Φ_S(E) è positivo, nullo o negativo? Considera tutta la superficie."],
        ["Nina", "È nullo. Il contributo è negativo all’ingresso e positivo all’uscita perché cambia l’angolo φ tra E e la normale uscente. Per la legge di Gauss Φ_S(E) = Q/ε₀ e la carica algebrica interna Q è zero."]
      ]
    },
    coppie: {
      title: "Tre collegamenti alla lavagna",
      description: "Sul monitor Nina unisce tre cariche poste ai vertici di un triangolo. Due sono positive e una è negativa.",
      options: ["Una", "Due", "Tre"],
      correct: 1,
      result: "Il monitor mostra due collegamenti tra cariche di segno opposto e uno tra cariche dello stesso segno.",
      dialogue: [
        ["Nina", "Ai vertici del triangolo ho q₁ e q₂ positive, q₃ negativa. Sto sommando l’energia potenziale elettrica di tutte le coppie, una volta ciascuna."],
        ["Amir", "Quante delle tre coppie danno un contributo negativo, se prendiamo zero a distanza infinita?"],
        ["Nina", "Due, le coppie 1–3 e 2–3. Il segno di ogni termine kqᵢqⱼ/rᵢⱼ è quello del prodotto delle cariche. Per trovare il segno della somma servono anche i moduli e le distanze."]
      ]
    },
    equipotenziali: {
      title: "Il percorso a quota costante",
      description: "Due studenti osservano una mappa con tre linee. A e B si trovano sulla stessa equipotenziale.",
      options: ["Sì", "No, aumenta", "No, diminuisce"],
      correct: 0,
      result: "La carica di prova è arrivata in B passando per C. A e B sono sulla linea dei 6 V.",
      dialogue: [
        ["Amir", "Nel simulatore A e B sono sulla stessa linea, quella dei 6 volt. Posso raggiungere B passando da C, sulla linea dei 3 volt?"],
        ["Nina", "Certo. Ma nel tragitto completo il campo compie lo stesso lavoro che compirebbe seguendo la linea dei 6 volt?"],
        ["Amir", "Sì, in entrambi i casi L_AB = q₀(V_A − V_B) = 0. A e B sono allo stesso potenziale. Passando per C i lavori dei due tratti si compensano."]
      ]
    },
    condensatori: {
      title: "Due placche sul banco",
      description: "Nina avvicina le armature di un condensatore piano collegato a una batteria ideale.",
      options: ["Si dimezza", "Resta uguale", "Raddoppia"],
      correct: 2,
      result: "La distanza tra le armature si è dimezzata. La batteria è ancora collegata.",
      dialogue: [
        ["Nina", "Tengo collegata la batteria e avvicino le due armature. La tensione resta la stessa."],
        ["Amir", "La distanza si dimezza. Se l'aria e l'area delle armature restano uguali, cosa succede alla carica accumulata?"],
        ["Nina", "La capacità C raddoppia. In q = CV, la tensione V = V₊ − V₋ resta costante. Raddoppia quindi q, il modulo della carica su ciascuna armatura."]
      ]
    },
    energia: {
      title: "L’area che non riempie il rettangolo",
      description: "Amir carica un condensatore ideale a capacità costante. Sul monitor la tensione aumenta in proporzione alla carica.",
      options: ["QV/2", "QV", "2QV"],
      correct: 0,
      result: "Il grafico è completo. La retta da zero al punto finale delimita un triangolo.",
      dialogue: [
        ["Amir", "A fine carica leggo Q per il modulo della carica e V per la tensione. Il prodotto QV mi dà l’energia accumulata?"],
        ["Nina", "Nel grafico la tensione sale da zero a V mentre la carica arriva a Q. Che area c’è sotto la retta?"],
        ["Amir", "Un triangolo di base Q e altezza V. L’energia accumulata U vale QV/2 perché la tensione durante la carica cresce da zero fino al valore finale."]
      ]
    }
  };

  function box(ctx, x, y, width, height, color, radius = 6) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function line(ctx, coordinates, color, width = 2) {
    ctx.beginPath();
    ctx.moveTo(...coordinates[0]);
    for (const point of coordinates.slice(1)) ctx.lineTo(...point);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function label(ctx, text, x, y, color = "#193c3a", size = 19) {
    ctx.fillStyle = color;
    ctx.font = `bold ${size}px Arial, sans-serif`;
    ctx.fillText(text, x, y);
  }

  function circle(ctx, x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  function arrow(ctx, x1, y1, x2, y2, color) {
    const direction = Math.atan2(y2 - y1, x2 - x1);
    line(ctx, [[x1, y1], [x2, y2]], color, 3);
    for (const turn of [-.52, .52]) {
      const tip = [x2 - 9 * Math.cos(direction + turn), y2 - 9 * Math.sin(direction + turn)];
      line(ctx, [tip, [x2, y2]], color, 3);
    }
  }

  function drawGauss(ctx, progress) {
    const color = "#35665d";
    const x = 205 + 142 * progress;
    ctx.strokeStyle = "#922a45";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(282, 132, 52, 53, 0, 0, 2 * Math.PI);
    ctx.stroke();
    label(ctx, "S", 273, 69, "#922a45");
    circle(ctx, 193, 132, 12, "#922a45");
    label(ctx, "+", 188, 137, "#fff", 16);
    for (const rise of [-.22, 0, .22]) {
      const y = 132 + rise * (x - 193);
      if (progress > .06) arrow(ctx, 205, 132 + rise * 12, x, y, color);
    }
    label(ctx, "Carica esterna", 206, 208, "#193c3a", 16);
  }

  function drawPairs(ctx, progress) {
    const charges = [[272, 81, "q₁", "+"], [217, 166, "q₂", "+"], [327, 166, "q₃", "−"]];
    const pairs = [[0, 1, "+"], [0, 2, "−"], [1, 2, "−"]];
    for (const [index, [a, b, sign]] of pairs.entries()) {
      const local = Math.max(0, Math.min(1, 3 * progress - index));
      if (!local) continue;
      const [[x1, y1], [x2, y2]] = [charges[a], charges[b]];
      const color = sign === "+" ? "#922a45" : "#315d78";
      line(ctx, [[x1, y1], [x1 + local * (x2 - x1), y1 + local * (y2 - y1)]], color, 3);
      if (local > .55) label(ctx, sign, (x1 + x2) / 2 + 3, (y1 + y2) / 2 - 5, color);
    }
    for (const [x, y, id, sign] of charges) {
      circle(ctx, x, y, 15, sign === "+" ? "#922a45" : "#315d78");
      label(ctx, sign, x - 6, y + 6, "#fff");
      label(ctx, id, x - 9, y + 37);
    }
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
      line(ctx, [[x0, y], [x, y]], "#35665d");
    }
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

    if (key === "lavoro") {
      line(ctx, [[197, 89], [347, 89], [334, 82]], "#872d38", 3);
      line(ctx, [[347, 89], [334, 96]], "#872d38", 3);
      label(ctx, "Campo", 239, 72, "#872d38");
      line(ctx, [[203, 151], [341, 151]], "#577268", 2);
      label(ctx, "A", 198, 193);
      label(ctx, "B", 335, 193);
      const x = 341 - 138 * progress;
      circle(ctx, x, 151, 15, "#315d78");
      label(ctx, "+", x - 6, 157, "#ffffff");
      label(ctx, "q₀", x - 9, 126, "#193c3a", 16);
    } else if (key === "gauss") {
      drawGauss(ctx, progress);
    } else if (key === "coppie") {
      drawPairs(ctx, progress);
    } else if (key === "equipotenziali") {
      for (const [y, v] of [[77, 9], [122, 6], [167, 3]]) {
        line(ctx, [[189, y], [317, y]], "#4c8376", 3);
        label(ctx, `${v} V`, 328, y + 6, "#193c3a", 15);
      }
      label(ctx, "A", 191, 112, "#193c3a", 16);
      label(ctx, "B", 307, 112, "#193c3a", 16);
      label(ctx, "C", 250, 188, "#193c3a", 16);
      const y = 122 + 90 * Math.min(progress, 1 - progress);
      circle(ctx, 198 + 115 * progress, y, 7, "#963f4b");
    } else if (key === "energia") {
      drawEnergy(ctx, progress);
    } else {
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
      label(ctx, "V costante", 230, 214, "#193c3a", 16);
    }
  }

  function speech(speaker, content) {
    const paragraph = document.createElement("p");
    const name = document.createElement("strong");
    paragraph.className = "battuta";
    name.textContent = `${speaker} · `;
    paragraph.append(name);
    for (const part of content.split(/([LΦV]_(?:AB|A|B|S))/)) {
      const [symbol, index] = part.split("_");
      if (index) {
        const subscript = document.createElement("sub");
        subscript.textContent = index;
        paragraph.append(symbol, subscript);
      } else {
        paragraph.append(part);
      }
    }
    return paragraph;
  }

  function mount(container, key, scene) {
    const heading = document.createElement("h3");
    const figure = document.createElement("figure");
    const canvas = document.createElement("canvas");
    const caption = document.createElement("figcaption");
    const panel = document.createElement("div");
    const prompt = document.createElement("p");
    const choices = document.createElement("div");
    const feedback = document.createElement("p");
    const state = document.createElement("p");
    const reveal = document.createElement("details");
    const summary = document.createElement("summary");
    const start = document.createElement("button");
    const reset = document.createElement("button");
    let frame;

    container.classList.add("fumetto");
    heading.textContent = scene.title;
    canvas.width = 540;
    canvas.height = 330;
    canvas.setAttribute("aria-hidden", "true");
    caption.textContent = scene.description;
    state.className = "fumetto-riscontro";
    state.setAttribute("role", "status");
    figure.append(canvas, caption, start, reset, state);
    start.type = reset.type = "button";
    start.textContent = "Mostra il passaggio";
    reset.textContent = "Stato iniziale";
    prompt.textContent = "Scegli una previsione e spiega perché.";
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
        const progress = Math.min((now - startTime) / 1550, 1);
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
        for (const choice of choices.children) choice.setAttribute("aria-pressed", String(choice === button));
        feedback.textContent = index === scene.correct
          ? "Previsione corretta. Leggi l’ultima battuta per confrontare il ragionamento."
          : "Riprova dopo aver osservato il passaggio.";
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
      for (const choice of choices.children) choice.setAttribute("aria-pressed", "false");
      reveal.open = false;
    });
  }

  document.querySelectorAll("[data-fumetto]").forEach(container => {
    const key = container.dataset.fumetto;
    if (Object.hasOwn(scenes, key)) mount(container, key, scenes[key]);
  });
})();
