(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const isTouch = matchMedia('(pointer:coarse)').matches;

  const btn = $('.menu-btn'), menu = $('#menu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));

  const list = window.PROJECTS || [];
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const idx = list.findIndex(p => p.id === id);
  const project = list[idx];
  const root = $('#detail-root');

  if (!project) {
    root.innerHTML = `
      <div class="card">
        <h1>Project tidak ditemukan</h1>
        <p class="muted">Project yang diminta belum tersedia.</p>
        <div class="detail-actions">
          <a class="btn primary" href="index.html#portofolio">Kembali ke Portofolio</a>
        </div>
      </div>`;
    return;
  }

  document.title = `${project.title} | Arum Aliya Anjani`;
  const prev = list[(idx - 1 + list.length) % list.length];
  const next = list[(idx + 1) % list.length];

  const tocItems = [];
  const sectionsHtml = [];

  // Ringkasan (if rich overview exists)
  if (project.overview && project.overview.length) {
    tocItems.push({ id: 'ringkasan', label: 'Ringkasan' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="ringkasan">
        <div class="case-head">
          <span class="case-eyebrow">01 / RINGKASAN</span>
          <h2>Ringkasan</h2>
        </div>
        <div class="card spotlight-card case-prose">
          ${project.overview.map(p => `<p>${p}</p>`).join('')}
        </div>
      </section>
    `);
  }

  // Latar Belakang
  if (project.background) {
    const backgroundCards = project.background.cards || project.background.problems;
    tocItems.push({ id: 'latar-belakang', label: 'Latar Belakang' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="latar-belakang">
        <div class="case-head">
          <span class="case-eyebrow">02 / LATAR BELAKANG</span>
          <h2>Latar Belakang</h2>
        </div>
        <p class="case-lead">${project.background.intro}</p>
        <div class="mini-grid">
          ${backgroundCards.map((pr, i) => `
            <article class="mini-card">
              <span class="mini-num">${project.background.cardLabel || 'MASALAH'} 0${i + 1}</span>
              <h3>${pr.title}</h3>
              <p>${pr.desc}</p>
            </article>
          `).join('')}
        </div>
      </section>
    `);
  }

  // Peran & Tanggung Jawab
  if (project.roles) {
    tocItems.push({ id: 'peran', label: 'Peran & Tanggung Jawab' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="peran">
        <div class="case-head">
          <span class="case-eyebrow">03 / PERAN</span>
          <h2>Peran &amp; Tanggung Jawab</h2>
        </div>
        <p class="case-lead">${project.roles.intro}</p>
        <div class="mini-grid">
          ${project.roles.items.map((r, i) => `
            <article class="mini-card">
              <span class="mini-num">0${i + 1}</span>
              <h3>${r.title}</h3>
              <p>${r.desc}</p>
            </article>
          `).join('')}
        </div>
      </section>
    `);
  }

  // Interactive role explorer for projects with an explicit actor breakdown.
  if (project.actorViews && project.featureGroups && project.featureGroups.length) {
    const findGroup = groupId => project.featureGroups.find(group => group.id === groupId);
    const supportGroups = project.featureGroups.filter(group => ['teknologi-tools', 'rencana-lanjutan', 'localization'].includes(group.id));
    tocItems.push({ id: 'fitur', label: 'Fitur Utama' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="fitur">
        <div class="case-head">
          <span class="case-eyebrow">04 / DEMO INTERAKTIF</span>
          <h2>Jelajahi aplikasi dari tiga peran</h2>
        </div>
        <p class="case-lead">Pilih aktor untuk melihat alur utama dan fitur yang mendukung pekerjaannya.</p>
        <div class="actor-tabs" role="tablist" aria-label="Pilih peran aplikasi">
          ${project.actorViews.map((actor, i) => `
            <button type="button" class="actor-tab ${i === 0 ? 'active' : ''}" role="tab" id="actor-tab-${actor.id}" aria-controls="actor-panel-${actor.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}" data-actor-tab="${actor.id}">
              <span class="actor-tab-number">0${i + 1}</span><strong>${actor.label}</strong><span class="actor-tab-context">${actor.context}</span>
            </button>
          `).join('')}
        </div>
        ${project.actorViews.map((actor, i) => {
          const relatedGroups = actor.featureGroupIds.map(findGroup).filter(Boolean);
          const features = relatedGroups.flatMap(group => group.items);
          const screenshots = (project.gallery || []).filter(image => image.role === actor.label);
          return `
            <div class="actor-panel ${i === 0 ? 'active' : ''}" id="actor-panel-${actor.id}" role="tabpanel" aria-labelledby="actor-tab-${actor.id}" data-actor-panel="${actor.id}" ${i === 0 ? '' : 'hidden'}>
              <div class="actor-overview">
                <div class="actor-story">
                  <span class="actor-kicker">${actor.context} / ALUR UTAMA</span>
                  <h3>Peran ${actor.label}</h3>
                  <p>${actor.summary}</p>
                  <ol class="actor-flow" aria-label="Tahapan alur ${actor.label}">
                    ${actor.flow.map((step, stepIndex) => `<li><span>0${stepIndex + 1}</span><b>${step}</b></li>`).join('')}
                  </ol>
                </div>
                <div class="role-figure" role="group" aria-label="Screenshot ${actor.label}">
                  <div class="role-gallery-heading">
                    <div class="role-gallery-label"><span class="actor-kicker">SCREENSHOT / ${actor.context}</span><strong>${String(screenshots.length).padStart(2, '0')} tampilan tersedia</strong></div>
                  </div>
                  ${screenshots.length ? `
                    <div class="role-gallery-picker">
                      <span class="role-gallery-picker-label">PILIH TAMPILAN UNTUK MEMBUKA SCREENSHOT</span>
                      <div class="role-gallery-choices" role="group" aria-label="Pilih screenshot ${actor.label}">
                        ${screenshots.map((image, imageIndex) => `
                          <button type="button" class="role-gallery-choice" data-gallery-choice="${actor.id}" data-gallery-index="${imageIndex}" data-choice-src="${image.src}" data-choice-title="${image.title}" data-choice-caption="${image.caption}" data-choice-role="${actor.label}" aria-pressed="false">
                            <span>${String(imageIndex + 1).padStart(2, '0')}</span><span>${image.title}</span>
                          </button>
                        `).join('')}
                      </div>
                    </div>
                  ` : '<p class="role-gallery-empty">Screenshot untuk peran ini belum tersedia.</p>'}
                </div>
              </div>
              <div class="actor-feature-heading"><span>CAKUPAN PERAN</span><span>${String(features.length).padStart(2, '0')} RINCIAN</span></div>
              <div class="actor-feature-grid">
                ${features.map((feature, featureIndex) => `
                  <article class="actor-feature">
                    <span>0${featureIndex + 1}</span><div><h4>${feature.name}</h4><p>${feature.desc}</p></div>
                  </article>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
        ${supportGroups.length ? `
          <div class="actor-support">
            <span class="actor-support-label">INFORMASI PENDUKUNG</span>
            <div class="actor-support-grid">
              ${supportGroups.map(group => `
                <details class="actor-details ${group.id === 'localization' ? 'actor-details-wide' : ''}">
                  <summary><span>${group.label}</span><span>${String(group.items.length).padStart(2, '0')} rincian <i aria-hidden="true">+</i></span></summary>
                  <div class="actor-details-content">
                    ${group.items.map(item => `<article><b>${item.name}</b><p>${item.desc}</p></article>`).join('')}
                  </div>
                </details>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </section>
    `);
  } else if (project.featureGroups && project.featureGroups.length) {
    tocItems.push({ id: 'fitur', label: 'Fitur Utama' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="fitur">
        <div class="case-head">
          <span class="case-eyebrow">04 / FITUR</span>
          <h2>Fitur Aplikasi</h2>
        </div>
        <div class="ftab-bar" role="tablist" aria-label="Kelompok fitur proyek">
          ${project.featureGroups.map((g, i) => `
            <button type="button" role="tab" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? '0' : '-1'}" class="ftab-btn ${i === 0 ? 'active' : ''}" data-tab="${g.id}">
              <span class="ftab-top"><span class="ftab-index">${String(i + 1).padStart(2, '0')}</span><span class="ftab-count">${String(g.items.length).padStart(2, '0')} RINCIAN</span></span>
              <strong class="ftab-label">${g.label}</strong>
              <span class="ftab-summary">${g.summary || ''}</span>
              <span class="ftab-arrow" aria-hidden="true">↗</span>
            </button>
          `).join('')}
        </div>
        ${project.featureGroups.map((g, i) => `
          <div class="ftab-panel ${i === 0 ? 'active' : ''}" id="panel-${g.id}" role="tabpanel" aria-labelledby="tab-${g.id}" data-panel="${g.id}" ${i === 0 ? '' : 'hidden'}>
            ${project.galleryMode === 'feature-screenshots' && g.screenshots && g.screenshots.length ? `
              <div class="feature-explorer-overview">
                <div class="feature-story">
                  <span class="actor-kicker">MODUL / ALUR UTAMA</span>
                  <h3>${g.label}</h3>
                  <p>Berikut adalah modul utama dan alur penggunaan yang tersedia pada bagian ini.</p>
                  <ol class="actor-flow">
                    ${g.items.map((item, itemIndex) => `<li><span>0${itemIndex + 1}</span><b>${item.name}</b></li>`).join('')}
                  </ol>
                </div>
                <div class="feature-shot-figure" role="group" aria-label="Screenshot ${g.label}">
                  <div class="feature-shot-heading">
                    <div class="role-gallery-label">
                      <span class="actor-kicker">SCREENSHOT / ${g.label.toUpperCase()}</span>
                      <strong>${String(g.screenshots.length).padStart(2, '0')} tampilan tersedia</strong>
                    </div>
                    <span class="feature-shot-hint">Klik gambar untuk memperbesar</span>
                  </div>
                  <div class="feature-shot-carousel" data-feature-carousel="${g.id}">
                    <div class="feature-shot-track">
                      ${g.screenshots.map((src, imageIndex) => {
                        const image = project.gallery.find(item => item.src === src);
                        const allIndex = project.gallery.findIndex(item => item.src === src);
                        return image ? `
                          <button type="button" class="feature-shot-slide" data-gallery-choice="feature" data-feature-group="${g.id}" data-gallery-index="${allIndex}" aria-label="Lihat ${image.title} dalam ukuran besar">
                            <img src="${image.src}" alt="${image.title}" loading="${i === 0 ? 'eager' : 'lazy'}">
                            <span><b>0${imageIndex + 1}</b><strong>${image.title}</strong></span>
                          </button>
                        ` : '';
                      }).join('')}
                    </div>
                    <button type="button" class="feature-shot-arrow prev" data-feature-prev="${g.id}" aria-label="Screenshot sebelumnya">←</button>
                    <button type="button" class="feature-shot-arrow next" data-feature-next="${g.id}" aria-label="Screenshot berikutnya">→</button>
                    <div class="feature-shot-dots" role="tablist" aria-label="Pilih screenshot ${g.label}">
                      ${g.screenshots.map((_, dotIndex) => `<button type="button" class="${dotIndex === 0 ? 'active' : ''}" data-feature-dot="${g.id}" data-feature-index="${dotIndex}" aria-label="Screenshot ${dotIndex + 1}"></button>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
              <div class="feature-detail-grid">
                ${g.items.map((it, itemIndex) => `
                  <article class="feature-detail-card">
                    <span>0${itemIndex + 1}</span>
                    <div><strong>${it.name}</strong><p>${it.desc}</p></div>
                  </article>
                `).join('')}
              </div>
            ` : g.items.map(it => `
              <div class="feat-item"><strong>${it.name}</strong><span>${it.desc}</span></div>
            `).join('')}
          </div>
        `).join('')}
      </section>
    `);
  } else if ((project.tech && project.tech.length) || (project.features && project.features.length)) {
    const techBox = project.tech && project.tech.length ? `
      <section class="card spotlight-card detail-box">
        <h2>Teknologi yang Digunakan</h2>
        <p class="pills">${project.tech.map(t => `<i>${t}</i>`).join('')}</p>
      </section>` : '';
    const featBox = project.features && project.features.length ? `
      <section class="card spotlight-card detail-box">
        <h2>Fitur &amp; Layanan</h2>
        <ul class="detail-list">${project.features.map(f => `<li>${f}</li>`).join('')}</ul>
      </section>` : '';
    sectionsHtml.push(`<div class="detail-sections reveal">${techBox}${featBox}</div>`);
  }

  // Sorotan Teknis
  if (project.technicalHighlights) {
    tocItems.push({ id: 'sorotan-teknis', label: 'Sorotan Teknis' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="sorotan-teknis">
        <div class="case-head">
          <span class="case-eyebrow">05 / DEEP DIVE</span>
          <h2>Sorotan Teknis</h2>
        </div>
        <p class="case-lead">${project.technicalHighlights.intro}</p>
        <div class="tech-points">
          ${project.technicalHighlights.points.map(pt => `
            <article class="card spotlight-card tech-point">
              <h3>${pt.title}</h3>
              <p>${pt.desc}</p>
              ${pt.tableRows ? `
                <div class="table-wrap">
                  <table class="tech-table">
                    <thead><tr>${pt.tableHeaders.map(h => `<th>${h}</th>`).join('')}</tr></thead>
                    <tbody>${pt.tableRows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>` : ''}
            </article>
          `).join('')}
        </div>
      </section>
    `);
  }

  // Arsitektur
  if (project.architecture) {
    tocItems.push({ id: 'arsitektur', label: 'Arsitektur' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="arsitektur">
        <div class="case-head">
          <span class="case-eyebrow">06 / ARSITEKTUR</span>
          <h2>${project.architecture.title || 'Arsitektur Tiga Lapisan'}</h2>
        </div>
        <p class="case-lead">${project.architecture.intro}</p>
        <div class="arch-stack">
          ${project.architecture.layers.map(l => `
            <div class="arch-layer">
              <div class="arch-name">${l.layer}</div>
              <div class="arch-content">${l.content}</div>
              <div class="arch-resp">${l.responsibility}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `);
  }

  // Nilai & Statistik
  if (project.valueProps && project.valueProps.length) {
    tocItems.push({ id: 'nilai', label: 'Nilai & Statistik' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="nilai">
        <div class="case-head">
          <span class="case-eyebrow">07 / DAMPAK</span>
          <h2>${project.valueTitle || 'Nilai yang Ditawarkan'}</h2>
        </div>
        <ul class="value-list">
          ${project.valueProps.map(v => `<li>${v}</li>`).join('')}
        </ul>
      </section>
    `);
  }

  if (project.stats && project.stats.length) {
    sectionsHtml.push(`
      <section class="case-section reveal" id="statistik">
        <div class="case-head">
          <span class="case-eyebrow">08 / METRIK</span>
          <h2>Statistik Proyek</h2>
        </div>
        <div class="case-stats">
          ${project.stats.map(s => `
            <div class="case-stat">
              <strong>${s.value}</strong>
              <span>${s.label}</span>
            </div>
          `).join('')}
        </div>
      </section>
    `);
  }

  // Galeri Otomatis Bergerak
  if (project.gallery && project.gallery.length && project.galleryMode !== 'feature-screenshots' && !project.actorViews) {
    tocItems.push({ id: 'galeri', label: 'Galeri Screenshot' });
    sectionsHtml.push(`
      <section class="detail-gallery case-section reveal" id="galeri">
        <div class="gallery-header">
          <div class="case-head gallery-case-head">
            <span class="case-eyebrow">${project.galleryEyebrow || 'GALERI'}</span>
            <h2>${project.galleryTitle || 'Galeri Screenshot'}</h2>
          </div>
          ${project.gallery.length > 1 ? '<span class="gallery-badge">AUTO SLIDE</span>' : ''}
        </div>
        <div class="gallery-carousel" id="gallery-carousel">
          <div class="gallery-track" id="gallery-track">
              ${project.gallery.map(g => `
              <figure class="gallery-slide">
                  <img src="${g.src}" alt="${g.caption}">
              </figure>
            `).join('')}
          </div>
          <div class="gallery-progress"><div class="gallery-progress-fill" id="g-prog"></div></div>
          <div class="gallery-caption">
            <div>
              <strong id="g-title">${project.gallery[0].title || project.title}</strong>
              <span id="g-cap">${project.gallery[0].caption}</span>
            </div>
            ${project.gallery.length > 1 ? `
              <div class="gallery-controls">
                <button type="button" class="g-btn" id="g-prev" aria-label="Slide sebelumnya">←</button>
                <div class="gallery-dots" id="g-dots">
                  ${project.gallery.map((_, i) => `<button type="button" class="gallery-dot ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}
                </div>
                <button type="button" class="g-btn" id="g-next" aria-label="Slide berikutnya">→</button>
              </div>` : ''}
          </div>
        </div>
      </section>
    `);
  }

  // Refleksi
  if (project.reflection && project.reflection.length) {
    tocItems.push({ id: 'refleksi', label: 'Refleksi' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="refleksi">
        <div class="case-head">
          <span class="case-eyebrow">REFLEKSI</span>
          <h2>Refleksi</h2>
        </div>
        <div class="reflection-card">
          ${project.reflection.map(r => `<p>${r}</p>`).join('')}
        </div>
      </section>
    `);
  }

  if (project.timeline && project.timeline.length) {
    tocItems.push({ id: 'timeline-semester', label: 'Timeline Semester' });
    sectionsHtml.push(`
      <section class="case-section reveal" id="timeline-semester">
        <div class="case-head">
          <span class="case-eyebrow">KONTEKS AKADEMIK</span>
          <h2>Rangkaian Perkuliahan</h2>
        </div>
        <details class="semester-roadmap">
          <summary>
            <strong>Linimasa proyek dalam 16 pertemuan</strong>
            <span class="project-timeline-status is-academic">Rangkaian pertemuan</span>
            <i class="tl-arrow" aria-hidden="true">⌄</i>
          </summary>
          <p class="case-lead">${project.timelineIntro || ''}</p>
          <div class="timeline project-timeline">
            ${project.timeline.map(item => `
              <details>
                <summary>
                  <span class="tl-node" aria-hidden="true"></span>
                  <span class="project-timeline-period">${item.meeting}</span>
                  <strong class="project-timeline-title">${item.title}</strong>
                  <span class="project-timeline-status is-${item.state}">${item.status}</span>
                  <i class="tl-arrow" aria-hidden="true">⌄</i>
                </summary>
                <ul><li>${item.focus}</li></ul>
              </details>
            `).join('')}
          </div>
        </details>
      </section>
    `);
  }

  const hasToc = tocItems.length >= 3;
  const tocHtml = hasToc ? `
    <aside class="detail-toc" aria-label="Daftar isi project">
      <div class="toc-title">DAFTAR ISI</div>
      <ul>
        ${tocItems.map((it, i) => `<li><a href="#${it.id}" class="${i === 0 ? 'active' : ''}">${it.label}</a></li>`).join('')}
      </ul>
    </aside>` : '';

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html#home">Beranda</a>
      <span class="sep">/</span>
      <a href="index.html#portofolio">Portofolio</a>
      <span class="sep">/</span>
      <span class="current">${project.title}</span>
    </nav>

    <header class="detail-hero">
      <div class="detail-badges">
        <span class="detail-cat">${project.categoryLabel}</span>
        ${project.status ? `<span class="detail-status">${project.status}</span>` : ''}
      </div>
      <h1>${project.title}</h1>
      <p class="detail-desc">${project.subtitle || project.description}</p>
      ${project.tech && project.tech.length ? `<p class="pills">${project.tech.map(t => `<i>${t}</i>`).join('')}</p>` : ''}
      <div class="detail-actions">
        <a class="btn magnetic" href="index.html#portofolio" data-cursor="BACK">← Kembali ke Portofolio</a>
        ${project.demo ? `<a class="btn primary magnetic" href="${project.demo}" target="_blank" rel="noopener" data-cursor="DEMO">Lihat Demo</a>` : ''}
        ${project.repo ? `<a class="btn ${project.demo ? '' : 'primary '}magnetic" href="${project.repo}" target="_blank" rel="noopener" data-cursor="REPO">Lihat Repository</a>` : ''}
      </div>
    </header>

    <figure class="detail-cover ${project.gallery && (project.galleryMode === 'feature-screenshots' || project.gallery.some(image => image.role)) ? 'screenshot-cover' : ''}">
      <img src="${project.preview}" alt="Preview ${project.title}">
    </figure>

    <div class="detail-shell ${hasToc ? 'has-toc' : ''}">
      <div class="detail-content">
        ${sectionsHtml.join('')}
      </div>
      ${tocHtml}
    </div>

    ${(project.actorViews || project.galleryMode === 'feature-screenshots') && project.gallery && project.gallery.length ? `
      <dialog class="screenshot-viewer" id="screenshot-viewer" aria-labelledby="screenshot-viewer-title">
        <div class="screenshot-viewer-head">
          <button type="button" class="screenshot-viewer-back" id="screenshot-viewer-close">← Kembali ke detail</button>
          <div class="screenshot-viewer-title">
            <span id="screenshot-viewer-role"></span>
            <strong id="screenshot-viewer-title">Screenshot</strong>
          </div>
          <div class="screenshot-viewer-controls">
            <span id="screenshot-viewer-count" aria-live="polite"></span>
            <div class="screenshot-viewer-zoom" role="group" aria-label="Kontrol zoom screenshot">
              <button type="button" class="screenshot-viewer-zoom-button" id="screenshot-viewer-zoom-out" aria-label="Perkecil gambar">−</button>
              <span id="screenshot-viewer-zoom-label" aria-live="polite">100%</span>
              <button type="button" class="screenshot-viewer-zoom-button" id="screenshot-viewer-zoom-in" aria-label="Perbesar gambar">+</button>
              <button type="button" class="screenshot-viewer-zoom-fit" id="screenshot-viewer-zoom-fit" aria-label="Sesuaikan gambar ke layar">Fit</button>
            </div>
            <button type="button" class="g-btn" id="screenshot-viewer-prev" aria-label="Screenshot sebelumnya">←</button>
            <button type="button" class="g-btn" id="screenshot-viewer-next" aria-label="Screenshot berikutnya">→</button>
          </div>
        </div>
        <figure class="screenshot-viewer-image">
          <img id="screenshot-viewer-img" alt="">
        </figure>
        <p class="screenshot-viewer-caption" id="screenshot-viewer-caption"></p>
      </dialog>
    ` : ''}

    <nav class="detail-nav" aria-label="Navigasi project">
      <a class="detail-nav-card prev" href="project.html?id=${prev.id}" data-cursor="PREV">
        <span>← Project Sebelumnya</span>
        <strong>${prev.title}</strong>
      </a>
      <a class="detail-nav-card next" href="project.html?id=${next.id}" data-cursor="NEXT">
        <span>Project Berikutnya →</span>
        <strong>${next.title}</strong>
      </a>
    </nav>
  `;

  // Feature Tabs Switcher
  const tabButtons = $$('.ftab-btn');
  const selectTab = selectedButton => {
    tabButtons.forEach(button => {
      const selected = button === selectedButton;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', selected);
      button.tabIndex = selected ? 0 : -1;
    });

    $$('.ftab-panel').forEach(panel => {
      const selected = panel.dataset.panel === selectedButton.dataset.tab;
      panel.classList.toggle('active', selected);
      panel.hidden = !selected;
    });
  };

  tabButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectTab(button));
    button.addEventListener('keydown', event => {
      const columnCount = matchMedia('(max-width: 820px)').matches ? 2 : 3;
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabButtons.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      if (event.key === 'ArrowDown') nextIndex = Math.min(index + columnCount, tabButtons.length - 1);
      if (event.key === 'ArrowUp') nextIndex = Math.max(index - columnCount, 0);
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabButtons.length - 1;
      if (nextIndex === undefined) return;

      event.preventDefault();
      tabButtons[nextIndex].focus();
      selectTab(tabButtons[nextIndex]);
    });
  });

  const actorButtons = $$('.actor-tab');
  const selectActor = selectedButton => {
    actorButtons.forEach(button => {
      const selected = button === selectedButton;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', selected);
      button.tabIndex = selected ? 0 : -1;
    });

    $$('.actor-panel').forEach(panel => {
      const selected = panel.dataset.actorPanel === selectedButton.dataset.actorTab;
      panel.classList.toggle('active', selected);
      panel.hidden = !selected;
    });
  };

  actorButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectActor(button));
    button.addEventListener('keydown', event => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % actorButtons.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + actorButtons.length) % actorButtons.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = actorButtons.length - 1;
      if (nextIndex === undefined) return;

      event.preventDefault();
      actorButtons[nextIndex].focus();
      selectActor(actorButtons[nextIndex]);
    });
  });

  $$('.feature-shot-carousel').forEach(carousel => {
    const track = $('.feature-shot-track', carousel);
    const slides = $$('.feature-shot-slide', carousel);
    const dots = $$('[data-feature-dot]', carousel);
    const prev = $('[data-feature-prev]', carousel);
    const next = $('[data-feature-next]', carousel);
    let current = 0;
    let timer;

    const goTo = index => {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === current));
    };

    prev?.addEventListener('click', event => {
      event.stopPropagation();
      goTo(current - 1);
    });
    next?.addEventListener('click', event => {
      event.stopPropagation();
      goTo(current + 1);
    });
    dots.forEach(dot => dot.addEventListener('click', event => {
      event.stopPropagation();
      goTo(Number(dot.dataset.featureIndex));
    }));

    const stop = () => clearInterval(timer);
    const start = () => {
      stop();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(() => goTo(current + 1), 4200);
    };

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', start);
    start();
  });

  const screenshotViewer = $('#screenshot-viewer');
  if (screenshotViewer) {
    const viewerImage = $('#screenshot-viewer-img');
    const viewerTitle = $('#screenshot-viewer-title');
    const viewerRole = $('#screenshot-viewer-role');
    const viewerCaption = $('#screenshot-viewer-caption');
    const viewerCount = $('#screenshot-viewer-count');
    const viewerFrame = $('.screenshot-viewer-image', screenshotViewer);
    const viewerZoomLabel = $('#screenshot-viewer-zoom-label');
    const viewerZoomOut = $('#screenshot-viewer-zoom-out');
    const viewerZoomIn = $('#screenshot-viewer-zoom-in');
    let activeScreenshots = [];
    let activeScreenshotIndex = 0;
    let viewerZoom = 1;
    const setViewerZoom = zoom => {
      viewerZoom = Math.min(3, Math.max(0.5, Math.round(zoom * 100) / 100));
      const centerX = (viewerFrame.scrollLeft + viewerFrame.clientWidth / 2) / viewerFrame.scrollWidth;
      const centerY = (viewerFrame.scrollTop + viewerFrame.clientHeight / 2) / viewerFrame.scrollHeight;
      viewerImage.style.zoom = String(viewerZoom);
      viewerFrame.classList.toggle('zoomed', viewerZoom > 1);
      viewerZoomLabel.textContent = `${Math.round(viewerZoom * 100)}%`;
      viewerZoomOut.disabled = viewerZoom <= 0.5;
      viewerZoomIn.disabled = viewerZoom >= 3;
      if (viewerZoom > 1) {
        requestAnimationFrame(() => {
          viewerFrame.scrollLeft = centerX * viewerFrame.scrollWidth - viewerFrame.clientWidth / 2;
          viewerFrame.scrollTop = centerY * viewerFrame.scrollHeight - viewerFrame.clientHeight / 2;
        });
      } else {
        viewerFrame.scrollLeft = 0;
        viewerFrame.scrollTop = 0;
      }
    };

    const showScreenshot = index => {
      activeScreenshotIndex = (index + activeScreenshots.length) % activeScreenshots.length;
      const screenshot = activeScreenshots[activeScreenshotIndex];
      setViewerZoom(1);
      viewerImage.src = screenshot.src;
      viewerImage.alt = `${screenshot.title}: ${screenshot.caption}`;
      viewerTitle.textContent = screenshot.title;
      viewerRole.textContent = screenshot.role ? `SCREENSHOT / ${screenshot.role}` : 'SCREENSHOT / HALAMAN';
      viewerCaption.textContent = screenshot.caption;
      viewerCount.textContent = `${String(activeScreenshotIndex + 1).padStart(2, '0')} / ${String(activeScreenshots.length).padStart(2, '0')}`;
    };

    $$('[data-gallery-choice]').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.galleryChoice === 'feature') {
        const featureGroup = project.featureGroups.find(group => group.id === button.dataset.featureGroup);
        activeScreenshots = (featureGroup?.screenshots || []).map(src => project.gallery.find(image => image.src === src)).filter(Boolean);
        activeScreenshotIndex = activeScreenshots.findIndex(image => project.gallery[Number(button.dataset.galleryIndex)]?.src === image.src);
      } else if (button.dataset.galleryChoice === 'all') {
        activeScreenshots = project.gallery;
        activeScreenshotIndex = Number(button.dataset.galleryIndex);
      } else {
        const actor = project.actorViews?.find(item => item.id === button.dataset.galleryChoice);
        if (!actor) return;
        activeScreenshots = project.gallery.filter(image => image.role === actor.label);
        activeScreenshotIndex = Number(button.dataset.galleryIndex);
      }
      const panel = button.closest('.actor-panel, .ftab-panel, #galeri') || document;
      $$('[data-gallery-choice]', panel).forEach(choice => {
        const selected = choice === button;
        choice.classList.toggle('selected', selected);
        choice.setAttribute('aria-pressed', selected);
      });
      showScreenshot(activeScreenshotIndex);
      screenshotViewer.showModal();
    }));

    $('#screenshot-viewer-close').addEventListener('click', () => screenshotViewer.close());
    $('#screenshot-viewer-prev').addEventListener('click', () => showScreenshot(activeScreenshotIndex - 1));
    $('#screenshot-viewer-next').addEventListener('click', () => showScreenshot(activeScreenshotIndex + 1));
    viewerZoomOut.addEventListener('click', () => setViewerZoom(viewerZoom - 0.25));
    viewerZoomIn.addEventListener('click', () => setViewerZoom(viewerZoom + 0.25));
    $('#screenshot-viewer-zoom-fit').addEventListener('click', () => setViewerZoom(1));
    screenshotViewer.addEventListener('click', event => {
      if (event.target === screenshotViewer) screenshotViewer.close();
    });
    screenshotViewer.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showScreenshot(activeScreenshotIndex + (event.key === 'ArrowRight' ? 1 : -1));
    });
  }

  // Auto-Moving Gallery Carousel
  if (!project.actorViews && !project.galleryMode && project.gallery && project.gallery.length > 1) {
    const track = $('#gallery-track');
    const gTitle = $('#g-title');
    const gCap = $('#g-cap');
    const gProg = $('#g-prog');
    const dots = $$('.gallery-dot');
    const carousel = $('#gallery-carousel');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0;
    let paused = false;
    let elapsed = 0;
    const DURATION = 3800;

    const goTo = n => {
      cur = (n + project.gallery.length) % project.gallery.length;
      track.style.transform = `translateX(-${cur * 100}%)`;
      gTitle.textContent = project.gallery[cur].title || project.title;
      gCap.textContent = project.gallery[cur].caption;
      dots.forEach((d, i) => d.classList.toggle('active', i === cur));
      elapsed = 0;
    };

    $('#g-prev')?.addEventListener('click', () => goTo(cur - 1));
    $('#g-next')?.addEventListener('click', () => goTo(cur + 1));
    dots.forEach(d => d.addEventListener('click', () => goTo(+d.dataset.i)));
    carousel?.addEventListener('mouseenter', () => { paused = true; });
    carousel?.addEventListener('mouseleave', () => { paused = false; });
    carousel?.addEventListener('focusin', () => { paused = true; });
    carousel?.addEventListener('focusout', event => {
      if (!carousel.contains(event.relatedTarget)) paused = false;
    });

    let last = performance.now();
    const tickGallery = now => {
      const dt = now - last;
      last = now;
      if (!paused) {
        elapsed += dt;
        if (gProg) gProg.style.width = Math.min((elapsed / DURATION) * 100, 100) + '%';
        if (elapsed >= DURATION) goTo(cur + 1);
      }
      requestAnimationFrame(tickGallery);
    };
    if (!reducedMotion) requestAnimationFrame(tickGallery);
  }

  // Scroll Reveal & Top Progress + TOC Scroll-Spy
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  $$('.reveal').forEach(el => io.observe(el));

  const bar = $('#progress');
  const tocLinks = $$('.detail-toc a');
  const tocTargets = tocLinks.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (max > 0 ? Math.min(scrollY / max, 1) * 100 : 0) + '%';
    if (tocLinks.length) {
      let activeIdx = 0;
      tocTargets.forEach((sec, i) => {
        if (sec && sec.getBoundingClientRect().top < innerHeight * 0.38) activeIdx = i;
      });
      tocLinks.forEach((a, i) => a.classList.toggle('active', i === activeIdx));
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Spotlight hover
  if (!isTouch) {
    $$('.spotlight-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
      });
    });
  }

})();
