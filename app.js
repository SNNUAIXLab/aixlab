'use strict';

(() => {
  const nav = document.querySelector('.primary-nav');
  const menu = document.querySelector('.menu-toggle');
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const theme = document.querySelector('#theme');
  const root = document.documentElement;
  function reflectTheme() {
    const dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#111d29' : '#ffffff';
  }
  reflectTheme();
  theme.hidden = false;
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    reflectTheme();
    try { localStorage.setItem('aixlab-theme', root.dataset.theme); } catch { /* Session only. */ }
  };

  const news = document.querySelector('.news-list');
  if (news.children.length > 3) {
    const archive = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = '往期动态';
    const list = news.cloneNode(false);
    list.append(...Array.from(news.children).slice(3));
    archive.append(summary, list);
    news.after(archive);
  }

  function closeMenu(returnFocus = false) {
    nav.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', '展开导航');
    if (returnFocus) menu.focus();
  }

  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? '收起导航' : '展开导航');
  });
  links.forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header-inner')) closeMenu();
  });
  const mobileQuery = window.matchMedia('(max-width: 800px)');
  mobileQuery.addEventListener('change', () => closeMenu());

  // Derive active navigation from the section currently being read.
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let scrollQueued = false;
  function updateActiveSection() {
    const cutoff = parseFloat(getComputedStyle(root).scrollPaddingTop) + 2;
    let activeIndex = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= cutoff) activeIndex = index;
    });
    if (scrollY + innerHeight >= root.scrollHeight - 2) {
      const requested = document.getElementById(location.hash.slice(1))?.closest('section');
      activeIndex = requested && requested.getBoundingClientRect().top >= cutoff - 2
        ? sections.indexOf(requested) : sections.length - 1;
    }
    links.forEach((link, index) => {
      const active = index === activeIndex;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollQueued = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      requestAnimationFrame(updateActiveSection);
      scrollQueued = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateActiveSection);
  window.addEventListener('hashchange', updateActiveSection);
  updateActiveSection();

  const papers = [...document.querySelectorAll('.publication')];
  const filters = [...document.querySelectorAll('.filter-button')];
  const count = document.querySelector('#publication-count');
  document.querySelector('.publication-toolbar').hidden = false;
  filters.forEach(button => {
    button.addEventListener('click', () => {
      const year = button.dataset.year;
      filters.forEach(filter => {
        const active = filter === button;
        filter.classList.toggle('active', active);
        filter.setAttribute('aria-pressed', String(active));
      });
      papers.forEach(paper => { paper.hidden = year !== 'all' && paper.dataset.year !== year; });
      count.textContent = `${papers.filter(paper => !paper.hidden).length} 篇代表论文`;
    });
  });

  function revealPaper(hash) {
    const paper = papers.find(item => '#' + item.id === hash);
    if (paper?.hidden) {
      filters.find(button => button.dataset.year === 'all').click();
      paper.scrollIntoView();
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) revealPaper(link.hash);
  });
  window.addEventListener('hashchange', () => revealPaper(location.hash));
  revealPaper(location.hash);

  const dialog = document.querySelector('.bib-dialog');
  const bibData = JSON.parse(document.querySelector('#bib-data').textContent);
  const bibContent = document.querySelector('#bib-content');
  const copyStatus = document.querySelector('.copy-status');
  let lastBibButton;
  let bibSession = 0;
  document.querySelectorAll('[data-bib]').forEach(button => {
    button.addEventListener('click', () => {
      const entry = bibData[button.dataset.bib];
      if (!entry) return;
      lastBibButton = button;
      bibSession += 1;
      document.querySelector('#bib-paper-title').textContent = entry.title;
      document.querySelector('#provisional').hidden = button.dataset.bib !== 'cross';
      bibContent.textContent = entry.bibtex;
      copyStatus.textContent = '';
      dialog.showModal();
    });
  });
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    bibSession += 1;
    if (lastBibButton) lastBibButton.focus();
  });
  document.querySelector('#copy-bib').addEventListener('click', async () => {
    const session = bibSession;
    try {
      await navigator.clipboard.writeText(bibContent.textContent);
      if (session === bibSession) copyStatus.textContent = '已复制';
    } catch {
      if (session === bibSession) copyStatus.textContent = '请选中上方内容，手动复制。';
    }
  });

})();
