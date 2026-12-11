(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const isTouch = matchMedia('(pointer:coarse)').matches;

  /* ── 1. SPLASH SCREEN ── */
  const preloader = $('#preloader');
  const splashIsActive = preloader && !document.documentElement.classList.contains('splash-seen');
  let startHeroEntrance = () => {};
  const fill = $('.loader-fill');
  const pct = $('#loader-pct');
  const splashState = $('#splash-state');
  if (preloader && !document.documentElement.classList.contains('splash-seen')) {
    document.body.style.overflow = 'hidden';
    let p = 0;
    let closed = false;
    const closeSplash = () => {
      if (closed) return;
      closed = true;
      clearInterval(tick);
      fill.style.width = '100%';
      pct.textContent = '100%';
      if (splashState) splashState.textContent = 'READY';
      preloader.classList.add('done');
      document.body.style.overflow = '';
      sessionStorage.setItem('portfolio-splash-seen', 'true');
      setTimeout(startHeroEntrance, 900);
    };
    const tick = setInterval(() => {
      p += Math.floor(Math.random() * 3) + 2;
      if (p >= 100) {
        p = 100;
        clearInterval(tick);
        if (splashState) splashState.textContent = 'READY';
        setTimeout(closeSplash, 600);
      }
      fill.style.width = p + '%';
      pct.textContent = String(p).padStart(2, '0') + '%';
    }, 140);

    $('#splash-enter')?.addEventListener('click', closeSplash);
    $('#splash-core-btn')?.addEventListener('click', closeSplash);
  }

  /* ── 2. HERO 3D ORBITAL PARALLAX ── */
  const orb = $('#hero-orb');
  if (orb && !isTouch) {
    addEventListener('mousemove', e => {
      const rx = (e.clientY / innerHeight - .5) * -18;
      const ry = (e.clientX / innerWidth - .5) * 18;
      orb.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });
  }

  /* ── 3. TYPING EFFECT ── */
  const typingEl = $('#typing-role');
  if (typingEl) {
    const words = ['Developer', 'Engineer', 'Builder', 'Creator'];
    let wi = 0, ci = words[0].length, deleting = true;
    const type = () => {
      const word = words[wi];
      typingEl.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
      if (!deleting && ci > word.length) {
        deleting = true;
        return setTimeout(type, 1900);
      }
      if (deleting && ci < 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        ci = 0;
        return setTimeout(type, 350);
      }
      setTimeout(type, deleting ? 55 : 95);
    };
    setTimeout(type, 1800);
  }

  /* ── 4. NAV MOBILE, SLIDING INDICATOR, PROGRESS & BACK-TO-TOP ── */
  const btn = $('.menu-btn'), menu = $('#menu');
  const navInd = $('.nav-indicator');
  const links = $$('#menu a');
  const sections = links.map(a => $(a.getAttribute('href')));

  const moveNavIndicator = activeLink => {
    if (!navInd || !activeLink || innerWidth <= 820) return;
    navInd.style.width = activeLink.offsetWidth + 'px';
    navInd.style.transform = `translateX(${activeLink.offsetLeft}px)`;
  };

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  links.forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', false);
  }));

  const bar = $('#progress');
  const backTop = $('#back-top');
  const btRing = $('.bt-ring');
  const timeline = $('#org-timeline');
  const tlProg = $('.timeline-progress');

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const ratio = max > 0 ? Math.min(scrollY / max, 1) : 0;
    bar.style.width = (ratio * 100) + '%';

    // Back to top ring
    if (backTop && btRing) {
      backTop.classList.toggle('show', scrollY > 360);
      btRing.style.strokeDashoffset = 119.38 * (1 - ratio);
    }

    // Active nav link
    let current = 0;
    sections.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top < innerHeight * 0.42) current = i;
    });
    links.forEach((a, i) => a.classList.toggle('active', i === current));
    moveNavIndicator(links[current]);

    // Timeline scroll-driven line
    if (timeline && tlProg) {
      const r = timeline.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / r.height));
      tlProg.style.height = (prog * 100) + '%';
    }
  };
  let scrollUpdateScheduled = false;
  const scheduleScrollUpdate = () => {
    if (scrollUpdateScheduled) return;
    scrollUpdateScheduled = true;
    requestAnimationFrame(() => {
      scrollUpdateScheduled = false;
      onScroll();
    });
  };
  addEventListener('scroll', scheduleScrollUpdate, { passive: true });
  addEventListener('resize', () => {
    moveNavIndicator($('#menu a.active'));
    scheduleScrollUpdate();
  });
  onScroll();

  if (backTop) backTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── 5. SCROLL REVEAL & STAT COUNTER ── */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  const hero = $('#home');
  const heroTargets = $$('#home .hero-text > .reveal, #home > .portrait-wrap.reveal-right');
  const heroTargetSet = new Set(heroTargets);
  $$('.reveal, .reveal-left, .reveal-right').forEach(el => {
    if (!heroTargetSet.has(el)) io.observe(el);
  });
  startHeroEntrance = () => {
    if (hero) hero.classList.add('hero-entered');
    heroTargets.forEach(el => el.classList.add('visible'));
  };
  if (!splashIsActive) setTimeout(startHeroEntrance, 120);

  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const isComma = el.dataset.comma === 'true';
      const dur = 1100;
      let start = null;
      const step = ts => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = eased * target;
        const decimal = val.toFixed(2);
        el.textContent = isComma
          ? (document.documentElement.lang === 'en' ? decimal : decimal.replace('.', ','))
          : Math.floor(val);
        if (p < 1) requestAnimationFrame(step);
        else {
          const finalDecimal = target.toFixed(2);
          el.textContent = isComma
            ? (document.documentElement.lang === 'en' ? finalDecimal : finalDecimal.replace('.', ','))
            : target;
        }
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$('[data-count]').forEach(el => countIO.observe(el));
  document.addEventListener('portfolio-language-change', () => {
    $$('[data-count][data-comma="true"]').forEach(el => {
      const value = parseFloat(el.dataset.count).toFixed(2);
      el.textContent = document.documentElement.lang === 'en' ? value : value.replace('.', ',');
    });
  });

  /* ── 6. SPOTLIGHT & 3D TILT CARDS ── */
  if (!isTouch) {
    $$('.spotlight-card, .holo-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--mx', px + '%');
        card.style.setProperty('--my', py + '%');

        if (card.hasAttribute('data-tilt')) {
          const rx = ((e.clientY - r.top) / r.height - .5) * -7;
          const ry = ((e.clientX - r.left) / r.width - .5) * 7;
          card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
        }
      });
      card.addEventListener('mouseleave', () => {
        if (card.hasAttribute('data-tilt')) card.style.transform = '';
      });
    });
  }

  /* ── 7. ADAPTIVE INTERACTIVE FOLDERS ── */
  const folders = $$('.afolder');
  const toggleAllBtn = $('#toggle-all-folders');
  const syncToggleBtn = () => {
    if (!toggleAllBtn) return;
    const allOpen = folders.every(f => f.classList.contains('is-open'));
    const english = document.documentElement.lang === 'en';
    toggleAllBtn.textContent = allOpen
      ? (english ? 'Close All Folders' : 'Tutup Semua Folder')
      : (english ? 'Open All Folders' : 'Buka Semua Folder');
  };
  folders.forEach(folder => {
    folder.addEventListener('click', e => {
      if (e.target.closest('.pills i')) return;
      folder.classList.toggle('is-open');
      syncToggleBtn();
    });
  });
  if (toggleAllBtn) {
    syncToggleBtn();
    toggleAllBtn.addEventListener('click', () => {
      const allOpen = folders.every(f => f.classList.contains('is-open'));
      folders.forEach((f, idx) => {
        setTimeout(() => f.classList.toggle('is-open', !allOpen), idx * 45);
      });
      setTimeout(syncToggleBtn, folders.length * 45 + 10);
    });
    document.addEventListener('portfolio-language-change', syncToggleBtn);
  }

  /* ── 8. RENDER PROYEK ── */
  const projectsWrap = $('#projects');
  const renderCard = (p, idx) => `
    <a class="proj-card theme-${p.theme} in" href="project.html?id=${p.id}" data-cursor="DETAIL" style="animation-delay:${idx * 45}ms">
      <div class="proj-preview">
        <img src="${p.preview}" alt="Preview ${p.title}" loading="lazy">
        ${p.status ? `<span class="proj-status">${p.status}</span>` : ''}
      </div>
      <div class="proj-panel">
        <div class="proj-meta">
          <span class="proj-cat-label">${p.categoryLabel}</span>
          <h3>${p.title}</h3>
        </div>
        <span class="proj-arrow" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </span>
      </div>
    </a>
  `;

  if (projectsWrap && Array.isArray(window.PROJECTS)) {
    projectsWrap.innerHTML = window.PROJECTS.map(renderCard).join('');

  }

  /* ── 9. MODAL SERTIFIKAT ── */
  const modal = $('#cert-modal');
  const certificatePreview = $('#cm-preview');
  $$('.cert').forEach(c => c.addEventListener('click', () => {
    $('#cm-t').textContent = c.dataset.t;
    $('#cm-m').textContent = c.dataset.m;
    certificatePreview.replaceChildren();

    const certificateFile = c.dataset.file;
    const loadingMessage = document.createElement('p');
    loadingMessage.className = 'cert-loading';
    loadingMessage.setAttribute('role', 'status');
    loadingMessage.textContent = 'Memuat sertifikat...';

    const image = document.createElement('img');
    image.className = 'cert-image-preview';
    image.decoding = 'async';
    image.loading = 'eager';
    image.fetchPriority = 'high';
    image.alt = `Sertifikat ${c.dataset.t}`;
    const showLoadError = () => {
      loadingMessage.textContent = 'Sertifikat gagal dimuat. Coba muat ulang halaman.';
    };
    if (typeof image.decode !== 'function') {
      image.addEventListener('load', () => loadingMessage.remove(), { once: true });
      image.addEventListener('error', showLoadError, { once: true });
    }
    certificatePreview.append(loadingMessage, image);
    image.src = certificateFile;
    if (typeof image.decode === 'function') {
      image.decode().then(() => loadingMessage.remove(), showLoadError);
    }

    modal.showModal();
    document.documentElement.classList.add('dialog-open');
    document.dispatchEvent(new Event('dialog-state-change'));
  }));
  $('#cm-x').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => {
    certificatePreview.replaceChildren();
    if (!document.querySelector('dialog[open]')) {
      document.documentElement.classList.remove('dialog-open');
    }
    document.dispatchEvent(new Event('dialog-state-change'));
  });

  /* ── 10. COPY TO CLIPBOARD + TOAST ── */
  const toast = $('#toast');
  let toastTimer;
  const showToast = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  };
  $$('.copy-btn').forEach(b => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      showToast('Tersalin: ' + b.dataset.copy);
    } catch {
      showToast('Salin manual: ' + b.dataset.copy);
    }
  }));

  const portfolioFeedback = $('#portfolio-feedback');
  const portfolioCommentList = $('#portfolio-comment-list');
  const portfolioFeedbackStatus = $('#portfolio-feedback-status');
  const portfolioCommentCount = $('#portfolio-comment-count');
  if (portfolioFeedback && portfolioCommentList && portfolioFeedbackStatus && portfolioCommentCount) {
    const config = window.PORTFOLIO_SUPABASE;
    const projectUrl = typeof config?.url === 'string'
      ? config.url.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/i, '')
      : '';
    const publishableKey = typeof config?.anonKey === 'string' ? config.anonKey.trim() : '';
    const submitButton = portfolioFeedback.querySelector('button[type="submit"]');
    const setFeedbackStatus = message => {
      portfolioFeedbackStatus.textContent = message;
    };
    document.addEventListener('portfolio-language-change', () => {
      portfolioCommentList.querySelectorAll('time').forEach(date => {
        const createdAt = new Date(date.dateTime);
        if (Number.isNaN(createdAt.getTime())) return;
        date.textContent = new Intl.DateTimeFormat(
          document.documentElement.lang === 'en' ? 'en-US' : 'id-ID',
          { dateStyle: 'medium', timeStyle: 'short' }
        ).format(createdAt);
      });
    });

    if (!projectUrl || !publishableKey) {
      setFeedbackStatus('Komentar publik belum aktif. Isi URL dan anon key Supabase di js/supabase-config.js.');
      submitButton.disabled = true;
    } else {
      const commentsEndpoint = `${projectUrl}/rest/v1/portfolio_comments`;
      const headers = {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
      };

      const renderComment = comment => {
        const item = document.createElement('li');
        item.className = 'comment-card';

        const meta = document.createElement('div');
        meta.className = 'comment-meta';
        const name = document.createElement('strong');
        name.textContent = comment.name;
        const date = document.createElement('time');
        const createdAt = new Date(comment.created_at);
        date.dateTime = comment.created_at;
        date.textContent = Number.isNaN(createdAt.getTime())
          ? 'Waktu tidak tersedia'
          : new Intl.DateTimeFormat(document.documentElement.lang === 'en' ? 'en-US' : 'id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(createdAt);
        meta.append(name, date);

        const message = document.createElement('p');
        message.className = 'comment-message';
        message.textContent = comment.message;
        item.append(meta, message);
        return item;
      };

      const loadPortfolioComments = async () => {
        const response = await fetch(`${commentsEndpoint}?select=id,name,message,created_at&order=created_at.desc&limit=50`, { headers });
        if (!response.ok) {
          throw new Error(`Memuat komentar gagal (${response.status}): ${await response.text()}`);
        }

        const comments = await response.json();
        if (!Array.isArray(comments)) {
          throw new Error('Respons komentar dari Supabase bukan daftar yang valid.');
        }

        portfolioCommentList.replaceChildren(...comments.map(renderComment));
        portfolioCommentCount.textContent = String(comments.length);
        setFeedbackStatus(comments.length ? 'Komentar terbaru dari pengunjung.' : 'Belum ada komentar. Jadilah yang pertama!');
      };

      loadPortfolioComments().catch(error => {
        console.error('Komentar portofolio gagal dimuat.', error);
        setFeedbackStatus('Komentar gagal dimuat. Coba muat ulang halaman.');
      });

      portfolioFeedback.addEventListener('submit', async event => {
        event.preventDefault();
        const formData = new FormData(portfolioFeedback);
        const name = String(formData.get('name') ?? '').trim();
        const message = String(formData.get('message') ?? '').trim();
        const website = String(formData.get('website') ?? '').trim();

        if (website) {
          setFeedbackStatus('Pengiriman tidak dapat diverifikasi. Periksa kembali isianmu.');
          return;
        }
        if (!name || !message) {
          setFeedbackStatus('Isi nama dan komentar sebelum mengirim.');
          return;
        }

        submitButton.disabled = true;
        setFeedbackStatus('Mengirim komentar...');
        try {
          const response = await fetch(commentsEndpoint, {
            method: 'POST',
            headers: { ...headers, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
            body: JSON.stringify({ name, message }),
          });
          if (!response.ok) {
            throw new Error(`Mengirim komentar gagal (${response.status}): ${await response.text()}`);
          }

          portfolioFeedback.reset();
          setFeedbackStatus('Komentar berhasil dipublikasikan.');
        } catch (error) {
          console.error('Komentar portofolio gagal dikirim.', error);
          setFeedbackStatus('Komentar gagal dikirim. Coba lagi sebentar.');
          return;
        } finally {
          submitButton.disabled = false;
        }

        try {
          await loadPortfolioComments();
          setFeedbackStatus('Komentar berhasil dipublikasikan.');
        } catch (error) {
          console.error('Komentar terkirim, tetapi daftar komentar gagal diperbarui.', error);
          setFeedbackStatus('Komentar tersimpan, tetapi daftar belum terbarui. Muat ulang halaman.');
        }
      });
    }
  }
})();
