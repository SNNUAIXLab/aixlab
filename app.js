'use strict';

(() => {
  const nav = document.querySelector('.primary-nav');
  const menu = document.querySelector('.menu-toggle');
  const links = [...nav.querySelectorAll('a[href^="#"]')];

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
    let activeIndex = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= 150) activeIndex = index;
    });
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
      bibContent.textContent = entry.bibtex.replace(/, (?=[a-zA-Z]+\s*=)/g, ',\n  ');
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

  const emailButton = document.querySelector('.copy-email');
  const toast = document.querySelector('#toast');
  let toastTimer;
  if (navigator.clipboard && navigator.clipboard.writeText) emailButton.hidden = false;
  emailButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('lxyang@snnu.edu.cn');
      toast.textContent = '邮箱已复制';
    } catch {
      toast.textContent = '请手动复制：lxyang@snnu.edu.cn';
    }
    clearTimeout(toastTimer);
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
  });
})();
