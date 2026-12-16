(function () {
  'use strict';

  const body = document.body;
  const basePath = (body && body.dataset.basePath) || '.';
  const currentPage = (body && body.dataset.page) || 'home';

  function resolvePath(rawPath) {
    if (rawPath == null) return '#';
    if (rawPath === '' || rawPath === '/' || rawPath === './') {
      return basePath === '.' ? './' : basePath + '/';
    }
    if (/^(https?:|mailto:|tel:)/i.test(rawPath)) {
      return rawPath;
    }
    const cleaned = rawPath.replace(/^\.?\//, '');
    if (!cleaned) {
      return basePath === '.' ? './' : basePath + '/';
    }
    return basePath + '/' + cleaned;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderHeader(site) {
    const header = document.getElementById('site-header');
    if (!header) return;

    const homeUrl = resolvePath('');
    const triageUrl = resolvePath('/triage/');
    const resumeUrl = resolvePath(site.links && site.links.resume_pdf);

    const navLinkClass = function (isActive) {
      return isActive
        ? 'inline-flex items-center justify-center min-h-11 min-w-11 border border-white bg-white px-4 py-1.5 font-mono text-xs font-medium text-[#0D0D0D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]'
        : 'inline-flex items-center justify-center min-h-11 min-w-11 border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-1.5 font-mono text-xs font-medium text-[#E4E4E7] hover:border-white hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]';
    };

    header.innerHTML = [
      '<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:border focus:border-[#FF5429] focus:bg-[#FF5429] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-[#0D0D0D] focus:outline-none">Skip to main content</a>',
      '<div class="mx-auto grid max-w-7xl grid-cols-1 items-center gap-3 px-4 py-3.5 sm:px-6 md:grid-cols-12 lg:px-8">',
      '  <div class="flex items-center justify-between gap-4 md:col-span-5">',
      '    <a href="' + escapeHtml(homeUrl) + '" class="text-sm sm:text-base font-medium tracking-tight text-white hover:text-[#FF5429] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]">',
      '      ' + escapeHtml(site.display_title),
      '    </a>',
      '    <span class="hidden sm:inline-block font-mono text-xs uppercase tracking-widest text-[#A1A1AA] tabular-nums">INDEX // 2026</span>',
      '  </div>',
      '  <nav aria-label="Primary navigation" class="flex flex-wrap items-center gap-2 md:col-span-7 md:justify-end">',
      '    <a href="' + escapeHtml(homeUrl) + '" class="' + navLinkClass(currentPage === 'home') + '"' + (currentPage === 'home' ? ' aria-current="page"' : '') + '>Home</a>',
      '    <a href="' + escapeHtml(triageUrl) + '" class="' + navLinkClass(currentPage === 'triage') + '"' + (currentPage === 'triage' ? ' aria-current="page"' : '') + '>Triage Sandbox</a>',
      '    <a href="' + escapeHtml(resumeUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-1.5 font-mono text-xs font-medium text-[#E4E4E7] hover:border-white hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]">',
      '      <span>Resume (PDF)</span>',
      '      <svg class="h-3.5 w-3.5 text-[#A1A1AA]" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd" /></svg>',
      '    </a>',
      '  </nav>',
      '</div>'
    ].join('\n');
  }

  function renderFooter(site) {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const links = site.links || {};
    const resumeUrl = resolvePath(links.resume_pdf);
    const linkClass = 'inline-flex items-center min-h-11 font-mono text-xs sm:text-sm font-medium text-white underline decoration-[#52525B] underline-offset-4 hover:text-[#FF5429] hover:decoration-[#FF5429] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]';

    footer.innerHTML = [
      '<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">',
      '  <div class="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">',
      '    <div class="md:col-span-6">',
      '      <p class="text-sm font-medium text-white">' + escapeHtml(site.display_title) + '</p>',
      '      <p class="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">' + escapeHtml(site.provenance) + '</p>',
      '    </div>',
      '    <nav aria-label="Footer links" class="flex flex-wrap items-center gap-x-6 gap-y-1 md:col-span-6 md:justify-end">',
      '      <a href="' + escapeHtml(links.linkedin || '#') + '" target="_blank" rel="noopener noreferrer" class="' + linkClass + '">LinkedIn</a>',
      '      <a href="' + escapeHtml(links.github || '#') + '" target="_blank" rel="noopener noreferrer" class="' + linkClass + '">GitHub</a>',
      '      <a href="' + escapeHtml(resumeUrl) + '" target="_blank" rel="noopener noreferrer" class="' + linkClass + '">Resume (PDF)</a>',
      '      <a href="' + escapeHtml(links.email || '#') + '" class="' + linkClass + '">Email</a>',
      '    </nav>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function hydrateLanding(site) {
    const titleEl = document.getElementById('hero-title');
    const taglineEl = document.getElementById('hero-tagline');
    const resumeBtn = document.getElementById('hero-resume-link');
    const sandboxBtn = document.getElementById('hero-sandbox-link');
    const projectsGrid = document.getElementById('projects-grid');

    if (titleEl && site.owner_name) {
      titleEl.textContent = site.owner_name;
    }
    if (taglineEl && site.tagline) {
      taglineEl.textContent = site.tagline;
    }
    if (resumeBtn && site.links && site.links.resume_pdf) {
      resumeBtn.href = resolvePath(site.links.resume_pdf);
    }
    if (sandboxBtn && Array.isArray(site.projects) && site.projects.length > 0) {
      sandboxBtn.href = resolvePath(site.projects[0].path);
    }

    if (projectsGrid && Array.isArray(site.projects)) {
      projectsGrid.innerHTML = site.projects.map(function (project) {
        const projectUrl = resolvePath(project.path);
        const tagsHtml = (project.tags || []).map(function (tag) {
          return '<span class="inline-flex items-center border border-[#2A2A2A] bg-[#1A1A1A] px-2.5 py-1 font-mono text-xs text-[#A1A1AA]">' + escapeHtml(tag) + '</span>';
        }).join('');

        return [
          '<article data-tilt-surface class="tilt-card border border-[#2A2A2A] bg-[#141414] p-6 sm:p-7 flex flex-col gap-5 hover:border-[#404040]">',
          '  <header class="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A2A] pb-3.5">',
          '    <span role="status" class="inline-flex items-center gap-1.5 border border-[#A6F4C5]/50 bg-[#0B2618] px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-[#A6F4C5]">',
          '      <span class="h-1.5 w-1.5 bg-[#A6F4C5]" aria-hidden="true"></span>',
          '      <span>' + escapeHtml(project.status || 'active') + '</span>',
          '    </span>',
          '    <span class="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">Interactive Demo</span>',
          '  </header>',
          '  <div class="relative z-10 flex flex-col gap-2.5">',
          '    <h3 class="text-xl sm:text-2xl font-medium tracking-tight text-white">',
          '      <a href="' + escapeHtml(projectUrl) + '" class="hover:text-[#FF5429] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]">' + escapeHtml(project.title) + '</a>',
          '    </h3>',
          '    <p class="max-w-prose text-sm sm:text-base leading-relaxed text-[#A1A1AA]">' + escapeHtml(project.summary) + '</p>',
          '  </div>',
          '  <div class="relative z-10 flex flex-wrap gap-2">' + tagsHtml + '</div>',
          '  <footer class="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A2A2A] pt-5">',
          '    <span class="text-sm text-[#A1A1AA]">Includes four triage scenarios, a live RICE priority board, and an offline AI evaluation explorer.</span>',
          '    <a href="' + escapeHtml(projectUrl) + '" class="inline-flex items-center gap-2 min-h-11 border border-[#FF5429] bg-[#FF5429] px-5 py-2.5 font-mono text-xs sm:text-sm font-medium text-[#0D0D0D] hover:bg-[#FF6B45] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5429] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]">',
          '      <span>Open the triage sandbox</span>',
          '      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd" /></svg>',
          '    </a>',
          '  </footer>',
          '</article>'
        ].join('\n');
      }).join('\n');
    }
  }

  /* Restrained 2.5D tilt + cursor hairline sheen for cards marked [data-tilt-surface] */
  function attachTiltListeners() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    document.querySelectorAll('[data-tilt-surface]').forEach(function (card) {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';
      const maxDeg = Number(card.dataset.tiltMax || 3.2);

      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const ry = (px - 0.5) * (maxDeg * 2);
        const rx = (0.5 - py) * (maxDeg * 2);
        card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        card.style.setProperty('--mx', Math.round(px * 100) + '%');
        card.style.setProperty('--my', Math.round(py * 100) + '%');
        card.style.setProperty('--glow-opacity', '1');
      });

      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--glow-opacity', '0');
      });
    });
  }

  async function initShell() {
    const siteJsonUrl = resolvePath('./assets/site.json') + '?v=5';
    try {
      const response = await fetch(siteJsonUrl);
      if (!response.ok) {
        throw new Error('Failed to load site metadata (' + response.status + ')');
      }
      const site = await response.json();
      renderHeader(site);
      renderFooter(site);
      if (currentPage === 'home') {
        hydrateLanding(site);
      }
      attachTiltListeners();
      window.PortfolioSite = site;
      document.dispatchEvent(new CustomEvent('portfolio:site-loaded', { detail: site }));
    } catch (err) {
      console.error('Shell initialization error:', err);
      attachTiltListeners();
    }
  }

  window.PortfolioShell = {
    resolvePath: resolvePath,
    escapeHtml: escapeHtml,
    attachTiltListeners: attachTiltListeners
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();
