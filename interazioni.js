
'use strict';
const body = document.body;
const saved = (key, value) => {
  try {
    if (value === undefined) return localStorage.getItem(key) ?? sessionStorage.getItem(key);
    localStorage.setItem(key, value);
    sessionStorage.setItem(key, value);
  } catch {
    try {
      if (value === undefined) return sessionStorage.getItem(key);
      sessionStorage.setItem(key, value);
    } catch {
      // Storage can be disabled when opening a local copy.
    }
  }
};
function toggleMode(id, className) {
  const button = document.getElementById(id);
  if (!button) return;
  const key = 'monti-fisica2-' + id;
  function apply(active) {
    body.classList.toggle(className, active);
    button.setAttribute('aria-pressed', String(active));
  }
  apply(saved(key) === 'true');
  button.addEventListener('click', () => {
    const active = !body.classList.contains(className);
    apply(active);
    saved(key, String(active));
  });
}
toggleMode('dark', 'dark');
toggleMode('dsa', 'dsa-mode');
const classes = {
  '5CLL': '5CLL · Liceo linguistico',
  '5DSU': '5DSU · Scienze umane',
  'all': '5CLL · Liceo linguistico / 5DSU · Scienze umane'
};
const classSelect = document.getElementById('classe');
if (classSelect) {
  const isTeacher = body.classList.contains('teacher');
  const storageKey = isTeacher ? 'monti-fisica2-guida-classe' : 'monti-fisica2-classe';
  const restored = saved(storageKey);
  if (restored && [...classSelect.options].some(opt => opt.value === restored)) {
    classSelect.value = restored;
  }
  function updateClass() {
    const val = classSelect.value;
    const label = classes[val] || classes['5CLL'];
    document.querySelectorAll('[data-class-label]').forEach(node => { node.textContent = label; });
    saved(storageKey, val);
  }
  classSelect.addEventListener('change', updateClass);
  updateClass();
}
for (const button of document.querySelectorAll('[data-details]')) {
  const groups = [...document.querySelectorAll('details.' + button.dataset.details)];
  const sync = () => {
    const open = groups.every(group => group.open);
    button.setAttribute('aria-pressed', String(open));
    button.textContent = (open ? 'Chiudi ' : 'Apri ') + button.dataset.label;
  };
  button.addEventListener('click', () => {
    const open = !groups.every(group => group.open);
    groups.forEach(group => { group.open = open; });
    sync();
  });
  groups.forEach(group => group.addEventListener('toggle', sync));
  sync();
}
document.getElementById('print')?.addEventListener('click', () => window.print());


function highlightCurrentSection() {
  const dock = document.querySelector('.dock');
  const nav = dock?.querySelector('.nav');
  if (!nav) return;

  function keepLinkVisible(link) {
    const navBounds = nav.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    if (linkBounds.left < navBounds.left) {
      nav.scrollLeft += linkBounds.left - navBounds.left - 4;
    } else if (linkBounds.right > navBounds.right) {
      nav.scrollLeft += linkBounds.right - navBounds.right + 4;
    }
  }

  function setDockOffset() {
    document.documentElement.style.setProperty('--dock-offset', (dock.offsetHeight + 12) + 'px');
  }

  const currentPage = nav.querySelector('[aria-current="page"]');
  if (currentPage) {
    const measure = () => {
      setDockOffset();
      keepLinkVisible(currentPage);
    };
    new ResizeObserver(measure).observe(dock);
    measure();
    return;
  }

  const links = new Map([...nav.querySelectorAll('a[href^="#"]')]
    .map(link => [link.hash.slice(1), link]));
  const sections = [...document.querySelectorAll('#contenuto > section[id]')]
    .filter(section => links.has(section.id));
  if (!sections.length) return;

  let current;
  let frame = 0;

  function update() {
    frame = 0;
    const readingLine = dock.offsetHeight + 18;
    let activeSection = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > readingLine) break;
      activeSection = section;
    }
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atBottom) activeSection = sections.at(-1);

    const activeLink = links.get(activeSection.id);
    if (activeLink === current) return;

    current?.removeAttribute('aria-current');
    activeLink.setAttribute('aria-current', 'location');
    current = activeLink;

    keepLinkVisible(activeLink);
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function measureDock() {
    setDockOffset();
    scheduleUpdate();
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  new ResizeObserver(measureDock).observe(dock);
  measureDock();
}

highlightCurrentSection();



// Le risposte restano nella scheda del browser mentre si cambia lezione.
for (const [index, field] of [...document.querySelectorAll('.study-edition.inner-page main textarea')].entries()) {
  const key = 'monti-fisica2-risposta:' + location.pathname + ':' + index;
  try {
    const draft = sessionStorage.getItem(key);
    if (draft !== null) field.value = draft;
    field.addEventListener('input', () => {
      try {
        sessionStorage.setItem(key, field.value);
      } catch {
        // Il campo resta comunque utilizzabile se il browser blocca la memoria locale.
      }
    });
  } catch {
    // Alcuni browser limitano la memoria locale per i file aperti direttamente.
  }
}

const imageLinks = document.querySelectorAll('a[href^="immagini/"][href$=".png"]');
if (imageLinks.length) {
  const preview = document.createElement('dialog');
  preview.className = 'anteprima-libro';
  preview.setAttribute('aria-labelledby','titolo-anteprima');
  preview.innerHTML = '<div><strong id="titolo-anteprima">Pagina del manuale</strong><form method="dialog"><button aria-label="Chiudi anteprima" autofocus>×</button></form></div><img alt=""><p class="anteprima-errore" hidden>Immagine non disponibile in questa posizione.</p>';
  body.append(preview);
  const picture = preview.querySelector('img');
  const errBox = preview.querySelector('.anteprima-errore');
  let opener;
  imageLinks.forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    picture.hidden = false;
    errBox.hidden = true;
    picture.src = link.href;
    picture.alt = 'Pagina del manuale · ' + link.textContent.trim();
    body.classList.add('book-open');
    preview.showModal();
  }));
  picture.addEventListener('error', () => {
    picture.hidden = true;
    errBox.hidden = false;
  });
  preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
  });
  preview.addEventListener('close', () => {
    body.classList.remove('book-open');
    opener?.focus({preventScroll:true});
  });
}
