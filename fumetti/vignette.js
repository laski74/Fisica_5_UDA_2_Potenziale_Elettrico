(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  for (const demo of document.querySelectorAll('.comic-demo')) {
    const button = demo.querySelector('button');
    const output = demo.querySelector('output');
    const pieces = [...demo.querySelectorAll('.comic-piece')];
    let running = [];
    let atEnd = false;

    button.hidden = false;
    button.addEventListener('click', () => {
      running.forEach(animation => animation.cancel());
      running = [];
      atEnd = !atEnd;
      for (const piece of pieces) {
        const distance = Math.max(0, piece.parentElement.clientWidth * .76 - piece.offsetWidth);
        const drop = piece.dataset.slope === 'true' ? piece.parentElement.querySelector('.comic-slope').offsetHeight : 0;
        const endpoint = atEnd ? `translate(${distance}px, ${drop}px)` : 'none';
        const start = piece.style.transform || 'none';
        piece.style.transform = endpoint;
        if (!reduceMotion.matches && typeof piece.animate === 'function') {
          running.push(piece.animate([{ transform: start }, { transform: endpoint }], {
            duration: 750,
            easing: 'ease-in-out'
          }));
        }
      }
      button.textContent = atEnd ? 'Torna all’inizio' : button.dataset.play;
      output.textContent = atEnd ? output.dataset.result : 'Posizione iniziale.';
    });

  }
})();
