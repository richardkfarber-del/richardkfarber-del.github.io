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
        ? 'inline-flex items-center rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2'
        : 'inline-flex items-center rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-stone-100 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2';
    };

    header.innerHTML = [
      '<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-slate-900 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2">Skip to main content</a>',
      '<div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">',
      '  <a href="' + escapeHtml(homeUrl) + '" class="text-sm sm:text-base font-semibold tracking-tight text-slate-900 hover:text-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 rounded-sm">',
      '    ' + escapeHtml(site.display_title),
      '  </a>',
      '  <nav aria-label="Primary navigation" class="flex flex-wrap items-center gap-1.5 sm:gap-2">',
      '    <a href="' + escapeHtml(homeUrl) + '" class="' + navLinkClass(currentPage === 'home') + '"' + (currentPage === 'home' ? ' aria-current="page"' : '') + '>Home</a>',
      '    <a href="' + escapeHtml(triageUrl) + '" class="' + navLinkClass(currentPage === 'triage') + '"' + (currentPage === 'triage' ? ' aria-current="page"' : '') + '>Triage Sandbox</a>',
      '    <a href="' + escapeHtml(resumeUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-stone-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2">',
      '      <span>Resume (PDF)</span>',
      '      <svg class="h-3.5 w-3.5 text-slate-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clip-rule="evenodd" /></svg>',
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
    const linkClass = 'inline-flex items-center min-h-11 text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-slate-900 hover:decoration-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 rounded-sm';

    footer.innerHTML = [
      '<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">',
      '  <div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">',
      '    <div>',
      '      <p class="text-sm font-semibold text-slate-900">' + escapeHtml(site.display_title) + '</p>',
      '      <p class="mt-1 text-sm text-slate-600">' + escapeHtml(site.provenance) + '</p>',
      '    </div>',
      '    <nav aria-label="Footer links" class="flex flex-wrap items-center gap-x-5 gap-y-2">',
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

    if (titleEl && site.display_title) {
      titleEl.textContent = site.display_title;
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
          return '<span class="inline-flex items-center rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-slate-700">' + escapeHtml(tag) + '</span>';
        }).join('');

        return [
          '<article class="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs transition-shadow hover:shadow-sm">',
          '  <div class="flex flex-wrap items-center justify-between gap-3">',
          '    <span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 capitalize">' + escapeHtml(project.status || 'active') + '</span>',
          '    <span class="text-xs font-medium text-slate-500">Interactive Static App</span>',
          '  </div>',
          '  <h3 class="mt-4 text-xl font-semibold tracking-tight text-slate-900">',
          '    <a href="' + escapeHtml(projectUrl) + '" class="hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 rounded-sm">' + escapeHtml(project.title) + '</a>',
          '  </h3>',
          '  <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">' + escapeHtml(project.summary) + '</p>',
          '  <div class="mt-5 flex flex-wrap gap-2">' + tagsHtml + '</div>',
          '  <div class="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">',
          '    <p class="text-sm text-slate-600">Includes four triage scenarios, a live RICE priority board, and an offline AI evaluation explorer.</p>',
          '    <a href="' + escapeHtml(projectUrl) + '" class="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2">',
          '      <span>Open the triage sandbox</span>',
          '      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd" /></svg>',
          '    </a>',
          '  </div>',
          '</article>'
        ].join('\n');
      }).join('\n');
    }
  }

  async function initShell() {
    const siteJsonUrl = resolvePath('./assets/site.json');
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
      window.PortfolioSite = site;
      document.dispatchEvent(new CustomEvent('portfolio:site-loaded', { detail: site }));
    } catch (err) {
      console.error('Shell initialization error:', err);
    }
  }

  window.PortfolioShell = {
    resolvePath: resolvePath,
    escapeHtml: escapeHtml
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})();
