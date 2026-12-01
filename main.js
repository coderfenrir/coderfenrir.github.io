(() => {
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);

  function row(name, url, note) {
    const li = document.createElement('li'), a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    const s = document.createElement('strong'), n = document.createElement('span');
    s.textContent = name; n.textContent = note;
    a.append(s, n); li.append(a); return li;
  }

  function make(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function link(text, url, cls) {
    const a = make('a', cls, text);
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }

  function card(p, t) {
    const li = make('li', 'card');
    if (p.image) {
      const shot = link('', p.url, 'shot'), img = make('img');
      img.src = p.image; img.alt = p.name + ' ekran görüntüsü'; img.loading = 'lazy';
      img.width = 960; img.height = 540;
      img.addEventListener('error', () => shot.remove()); // görsel yoksa boş kutu kalmasın
      shot.tabIndex = -1; shot.append(img); li.append(shot);
    }
    const body = make('div', 'card-body'), tags = make('ul', 'tags'), actions = make('div', 'card-links');
    tags.append(...(p.tags || []).map((x) => make('li', '', x)));
    actions.append(link(t.code, p.url, 'btn main'));
    if (p.demo) actions.append(link(t.demo, p.demo, 'btn'));
    body.append(make('h3', '', p.name), make('p', '', p.tr), tags, actions);
    li.append(body);
    return li;
  }

  function render() {
    const t = C.tr;
    document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = t[el.dataset.t]));
    $('#linkList').replaceChildren(...C.links.map((l) => row(l.name, l.url, t.visit)));
    $('#skillList').replaceChildren(...t.skillGroups.map((g) => {
      const el = (tag, text) => { const e = document.createElement(tag); e.textContent = text || ''; return e; };
      const li = el('li'), tags = el('ul');
      tags.className = 'tags';
      tags.append(...g.tags.map((x) => el('li', x)));
      li.append(el('h3', g.title), el('p', g.text), tags);
      return li;
    }));
    $('#projects').hidden = !C.projects.length;
    $('#projectList').replaceChildren(...C.projects.map((p) => card(p, t)));
  }

  const out = $('#out'), input = $('#in'), history = [];
  let at = 0;
  function print(text, cls) {
    const d = document.createElement('div');
    d.textContent = text; if (cls) d.className = cls;
    out.append(d); out.scrollTop = out.scrollHeight;
  }
  function run(raw) {
    const line = raw.trim(); if (!line) return;
    history.push(line); at = history.length;
    print('# ' + line, 'cmd');
    const [cmd, arg = ''] = line.toLowerCase().split(/\s+/);
    const t = C.tr;
    if (cmd === 'clear') out.replaceChildren();
    else if (['help', 'whoami', 'skills'].includes(cmd)) print(t[cmd]);
    else if (cmd === 'projects') C.projects.forEach((p) => print(`${p.name}: ${p.url}`));
    else if (cmd === 'links') C.links.forEach((l) => print(`${l.name}: ${l.url}`));
    else if (cmd === 'open') {
      const l = C.links.find((x) => x.name.toLowerCase() === arg);
      if (!l) return print(t.usage);
      print(t.opening + l.url);
      window.open(l.url, '_blank', 'noopener,noreferrer');
    } else print(t.unknown);
  }

  $('#form').addEventListener('submit', (e) => { e.preventDefault(); run(input.value); input.value = ''; });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    at = Math.max(0, Math.min(history.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[at] || '';
  });
  document.querySelectorAll('.chips button').forEach((b) => b.addEventListener('click', () => run(b.textContent)));
  // Üst menüde bulunulan bölümü işaretle
  const navLinks = [...document.querySelectorAll('nav a')];
  const mark = () => {
    let current = '';
    navLinks.forEach((a) => { if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.4) current = a.hash; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = '#contact';
    navLinks.forEach((a) => a.toggleAttribute('aria-current', a.hash === current));
    $('header').classList.toggle('scrolled', scrollY > 20);
  };
  addEventListener('scroll', mark, { passive: true });

  $('#year').textContent = new Date().getFullYear();
  render(); print(C.tr.help); mark();
})();
