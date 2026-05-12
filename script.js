document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.section');
  const navItems = document.querySelectorAll('.nav-item[data-section]');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const menuToggle = document.querySelector('.menu-toggle');
  const themeToggle = document.querySelector('.theme-toggle');
  const searchInput = document.querySelector('.search-input');
  const searchResults = document.querySelector('.search-results');
  const progressFill = document.querySelector('.progress-fill');
  const progressPct = document.querySelector('.progress-pct');
  const scrollTopBtn = document.querySelector('.scroll-top');

  const readSections = new Set(['home']);

  const heroSection = document.getElementById('hero-section');

  function switchSection(sectionId) {
    sections.forEach(s => s.classList.remove('active'));
    navItems.forEach(n => n.classList.remove('active'));

    const target = document.getElementById(sectionId);
    if (target) {
      target.classList.add('active');
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (heroSection) {
      heroSection.style.display = sectionId === 'home' ? '' : 'none';
    }

    navItems.forEach(n => {
      if (n.dataset.section === sectionId) n.classList.add('active');
    });

    readSections.add(sectionId);
    updateProgress();
    closeSidebar();

    if (searchResults) {
      searchResults.classList.remove('visible');
      if (searchInput) searchInput.value = '';
    }
  }

  function updateProgress() {
    const totalSections = sections.length;
    const readCount = readSections.size;
    const pct = Math.round((readCount / totalSections) * 100);
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressPct) progressPct.textContent = pct + '%';

    navItems.forEach(n => {
      if (readSections.has(n.dataset.section)) {
        n.classList.add('completed');
      }
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      switchSection(item.dataset.section);
    });
  });

  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchSection(el.dataset.goto));
  });

  function closeSidebar() {
    if (window.innerWidth <= 1024) {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('open');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
    });

    const saved = localStorage.getItem('theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
      themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙';
    }
  }

  const searchableData = [];
  sections.forEach(s => {
    const id = s.id;
    const nav = document.querySelector(`.nav-item[data-section="${id}"]`);
    const title = nav ? nav.querySelector('.nav-text')?.textContent || '' : '';
    const text = s.textContent.substring(0, 500);
    searchableData.push({ id, title, text });
  });

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim();
      if (q.length < 2) {
        searchResults.classList.remove('visible');
        return;
      }

      const results = searchableData.filter(d =>
        d.title.includes(q) || d.text.includes(q)
      );

      if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item"><span class="sr-title">لا توجد نتائج</span></div>';
      } else {
        searchResults.innerHTML = results.map(r => {
          let preview = '';
          const idx = r.text.indexOf(q);
          if (idx !== -1) {
            const start = Math.max(0, idx - 30);
            const end = Math.min(r.text.length, idx + q.length + 50);
            preview = '...' + r.text.substring(start, end).replace(
              new RegExp(q, 'g'),
              `<mark>${q}</mark>`
            ) + '...';
          }
          return `<div class="search-result-item" data-goto="${r.id}">
            <div class="sr-title">${r.title.replace(new RegExp(q, 'g'), `<mark>${q}</mark>`)}</div>
            ${preview ? `<div class="sr-preview">${preview}</div>` : ''}
          </div>`;
        }).join('');

        searchResults.querySelectorAll('[data-goto]').forEach(el => {
          el.addEventListener('click', () => {
            switchSection(el.dataset.goto);
          });
        });
      }
      searchResults.classList.add('visible');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.topbar-search')) {
        searchResults.classList.remove('visible');
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('.check-icon').forEach(el => {
    el.addEventListener('click', () => {
      el.classList.toggle('checked');
      el.textContent = el.classList.contains('checked') ? '✓' : '';
    });
  });

  switchSection('home');
});
