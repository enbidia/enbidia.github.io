/* =========================================================
   ENBIDIA — cabecera, pie, íconos y enlaces a los repositorios.
   Sitio estático para GitHub Pages: no hay servidor ni se
   ejecuta ningún análisis; cada herramienta enlaza a su código.

   PARA CAMBIAR O AGREGAR UN REPOSITORIO: edita solo REPOS.
   Con '' la herramienta aparece como "Próximamente en GitHub".
   ========================================================= */
(function () {
  const GITHUB_ORG = 'https://github.com/ENBIDIA-ESPOL';
  const REPOS = {
    hpv: GITHUB_ORG + '/HPV-PipeSeq',
    primercheck: GITHUB_ORG + '/PrimerChecker',
    imap: ''   // pendiente de subir; p. ej. GITHUB_ORG + '/IMAP-Calc'
  };

  const ICON = {
    dna: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 3c0 6 10 6 10 12s-10 6-10 6"/><path d="M17 3c0 6-10 6-10 12"/><path d="M8.5 6h7M8.5 18h7M10 9.5h4M10 14.5h4"/></svg>',
    primer: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12h18"/><path d="M5 8h6l2-2"/><path d="M19 16h-6l-2 2"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/></svg>',
    virus: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
    flask: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4" stroke-linecap="round"/></svg>',
    cow: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 21c-4 0-7-3-7-7 0-3 2-5 4-6M12 21c4 0 7-3 7-7 0-3-2-5-4-6"/><path d="M9 8c0-2.5 1.3-5 3-5s3 2.5 3 5"/><path d="M9.5 14h5"/></svg>',
    water: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/></svg>',
    calc: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" stroke-width="2.4"/></svg>'
  };

  const NAV = [
    { href: 'index.html', label: 'Inicio', key: 'inicio' },
    { href: 'index.html#nosotros', label: 'Nosotros', key: 'nosotros' },
    { href: 'index.html#servicios', label: 'Servicios', key: 'servicios' },
    { href: 'herramientas.html', label: 'Herramientas', key: 'herramientas' },
    { href: 'index.html#equipo', label: 'Equipo', key: 'equipo' },
    { href: 'index.html#contacto', label: 'Contacto', key: 'contacto' }
  ];

  /** Dibuja el ícono indicado en cada elemento con data-icon="nombre". */
  function paintIcons() {
    document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = ICON[el.dataset.icon] || ''; });
  }

  /**
   * Completa los enlaces <a data-repo="clave" [data-path="/issues"]>.
   * Sin repositorio publicado, el enlace queda sin destino: los botones
   * dicen "Próximamente en GitHub" y los demás conservan su texto.
   */
  function linkRepos() {
    document.querySelectorAll('a[data-repo]').forEach(a => {
      const url = REPOS[a.dataset.repo];
      if (url) {
        a.href = url + (a.dataset.path || '');
        a.target = '_blank';
        a.rel = 'noopener';
        return;
      }
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      if (a.classList.contains('btn')) a.textContent = 'Próximamente en GitHub';
    });
  }

  /** Inserta la cabecera, la navegación y el pie, comunes a todas las páginas. */
  function layout() {
    if (!document.querySelector('link[rel=icon]')) document.head.insertAdjacentHTML('beforeend', '<link rel="icon" type="image/png" href="assets/img/favicon.png">');
    const page = document.body.dataset.page || '';
    const top = `
      <div class="topbar"><div class="container">
        <div class="links">
          <a href="https://www.espol.edu.ec" target="_blank" rel="noopener">ESPOL</a>
          <a href="https://www.fcv.espol.edu.ec" target="_blank" rel="noopener">Facultad de Ciencias de la Vida</a>
          <a href="https://www.fcv.espol.edu.ec/es/enbidia" target="_blank" rel="noopener">ENBIDIA en el sitio FCV</a>
        </div>
        <a href="${GITHUB_ORG}" target="_blank" rel="noopener">GitHub</a>
      </div></div>
      <header class="header"><div class="container">
        <a class="brand" href="index.html">
          <img class="brand-logo" src="assets/img/logo-enbidia-cabecera.png" alt="ESPOL · Laboratorio para Ensayos Biológicos, Biológicos y Diagnósticos - ENBIDIA">
        </a>
        <div class="header-inst">
          <span><b>Facultad de Ciencias de la Vida</b><br>Escuela Superior Politécnica del Litoral<br>Guayaquil, Ecuador</span>
        </div>
      </div></header>
      <nav class="nav"><div class="container">
        ${NAV.map(n => `<a href="${n.href}" class="${n.key === page ? 'active' : ''}">${n.label}</a>`).join('')}
      </div></nav>`;
    const foot = `
      <footer class="footer">
        <div class="container">
          <div>
            <img class="footer-logo" src="assets/img/logo-enbidia-blanco.png" alt="ENBIDIA · ESPOL">
            <div style="max-width:320px">Investigación básica y aplicada en salud pública con enfoque <i>One Health</i>: diagnóstico, vigilancia genómica y desarrollo de herramientas bioinformáticas.</div>
          </div>
          <div>
            <h4>Herramientas</h4>
            <a data-repo="hpv">HPV-PipeSeq</a>
            <a data-repo="primercheck">PrimerCheck</a>
            <a data-repo="imap">IMAP-Calc</a>
            <a href="herramientas.html#docs">Preguntas frecuentes</a>
          </div>
          <div>
            <h4>Enlaces</h4>
            <a href="https://www.espol.edu.ec" target="_blank" rel="noopener">ESPOL</a>
            <a href="https://www.fcv.espol.edu.ec" target="_blank" rel="noopener">FCV</a>
          </div>
          <div>
            <h4>Contacto</h4>
            <div>Campus Gustavo Galindo, Km 30.5 Vía Perimetral, Guayaquil</div>
            <a href="mailto:serviciosbiomed@espol.edu.ec">serviciosbiomed@espol.edu.ec</a>
            <div>(+593 4) 269441 · Ext. 1441</div>
          </div>
        </div>
        <div class="bottom">© 2026 ENBIDIA · ESPOL. Las herramientas son de uso académico y de investigación; no sustituyen un diagnóstico clínico.</div>
      </footer>`;
    document.body.insertAdjacentHTML('afterbegin', top);
    document.body.insertAdjacentHTML('beforeend', foot);
    paintIcons();
    linkRepos();
  }

  document.addEventListener('DOMContentLoaded', layout);
})();
