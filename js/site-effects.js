(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const isTouch = matchMedia('(pointer:coarse)').matches;
  const isHomePage = Boolean($('#hero-orb'));

  const initAmbientCanvas = () => {
    const canvas = $('#bg-canvas');
    const context = canvas?.getContext('2d');

    if (!canvas || !context || isTouch || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let width;
    let height;
    const mouse = { x: -9999, y: -9999 };
    const resize = () => {
      width = canvas.width = innerWidth;
      height = canvas.height = innerHeight;
    };

    resize();
    addEventListener('resize', resize);

    if (isHomePage && !isTouch) {
      addEventListener('mousemove', event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
      }, { passive: true });
      addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
      });
    }

    const palette = ['255,85,172', '232,236,248', '248,176,222'];
    const dots = Array.from({ length: isHomePage ? (innerWidth < 768 ? 35 : 70) : 40 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      vx: (Math.random() - .5) * (isHomePage ? .45 : .35),
      vy: (Math.random() - .5) * (isHomePage ? .45 : .35),
      radius: Math.random() * (isHomePage ? 1.8 : 1.6) + .6,
      color: isHomePage ? palette[Math.floor(Math.random() * palette.length)] : palette[0],
      alpha: Math.random() * .5 + .2,
    }));

    let animationFrame = null;
    const draw = () => {
      context.clearRect(0, 0, width, height);

      dots.forEach((dot, index) => {
        if (isHomePage && !isTouch) {
          const dx = dot.x - mouse.x;
          const dy = dot.y - mouse.y;
          const distance = Math.hypot(dx, dy);

          if (distance < 120 && distance > 0) {
            const force = (120 - distance) / 120 * .8;
            dot.x += dx / distance * force;
            dot.y += dy / distance * force;
          }
        }

        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0) dot.x = width;
        if (dot.x > width) dot.x = 0;
        if (dot.y < 0) dot.y = height;
        if (dot.y > height) dot.y = 0;

        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${dot.color},${isHomePage ? dot.alpha : .28})`;
        context.fill();

        if (!isHomePage) return;

        for (let nextIndex = index + 1; nextIndex < dots.length; nextIndex++) {
          const nextDot = dots[nextIndex];
          const distance = Math.hypot(dot.x - nextDot.x, dot.y - nextDot.y);

          if (distance < 115) {
            context.beginPath();
            context.moveTo(dot.x, dot.y);
            context.lineTo(nextDot.x, nextDot.y);
            context.strokeStyle = `rgba(255,79,163,${0.12 * (1 - distance / 115)})`;
            context.lineWidth = .6;
            context.stroke();
          }
        }
      });

      draw();
    };

    const pauseForDialog = () => {
      if (animationFrame === null) return;
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    };
    const resumeAfterDialog = () => {
      if (animationFrame !== null || document.hidden || document.querySelector('dialog[open]')) return;
      animationFrame = requestAnimationFrame(draw);
    };
    const syncAnimation = () => {
      const dialogOpen = Boolean(document.querySelector('dialog[open]'));
      document.documentElement.classList.toggle('dialog-open', dialogOpen);
      if (document.hidden || dialogOpen) {
        pauseForDialog();
      } else {
        resumeAfterDialog();
      }
    };
    const dialogObserver = new MutationObserver(syncAnimation);
    dialogObserver.observe(document.body, { attributes: true, attributeFilter: ['open'], subtree: true });
    document.addEventListener('visibilitychange', syncAnimation);
    document.addEventListener('dialog-state-change', syncAnimation);

    animationFrame = requestAnimationFrame(draw);
  };

  const initCustomCursor = () => {
    if (isTouch) return;

    const dot = $('#cursor-dot');
    const ring = $('#cursor-ring');
    const label = $('#cursor-label');

    if (!dot || !ring || !label) return;

    let ringX = 0;
    let ringY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let magneticElement = null;
    let magneticBounds = null;
    let cursorFrame = null;
    let pointerInitialized = false;

    addEventListener('mousemove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      const nextMagneticElement = event.target instanceof Element
        ? event.target.closest('.magnetic')
        : null;
      if (nextMagneticElement !== magneticElement) {
        if (magneticElement) magneticElement.style.transform = '';
        magneticElement = nextMagneticElement;
        magneticBounds = magneticElement?.getBoundingClientRect() ?? null;
      }

      if (!pointerInitialized) {
        ringX = pointerX;
        ringY = pointerY;
        pointerInitialized = true;
        document.body.classList.add('cursor-ready');
      }

      if (cursorFrame === null) cursorFrame = requestAnimationFrame(updateCursor);
    }, { passive: true });

    document.addEventListener('mouseover', event => {
      if (!(event.target instanceof Element)) return;

      const target = event.target.closest('[data-cursor]');
      if (!target) return;

      label.textContent = target.dataset.cursor;
      document.body.classList.add('cursor-hover');
    });

    document.addEventListener('mouseout', event => {
      if (!(event.target instanceof Element)) return;

      const target = event.target.closest('[data-cursor], .magnetic');
      if (!target || target.contains(event.relatedTarget)) return;

      if (target.matches('[data-cursor]')) {
        document.body.classList.remove('cursor-hover');
      }
      if (target.matches('.magnetic')) {
        target.style.transform = '';
        if (magneticElement === target) {
          magneticElement = null;
          magneticBounds = null;
        }
      }
    });

    const setCursorPosition = (element, x, y) => {
      element.style.setProperty('--cursor-x', `${x}px`);
      element.style.setProperty('--cursor-y', `${y}px`);
    };

    function updateCursor() {
      cursorFrame = null;
      const deltaX = pointerX - ringX;
      const deltaY = pointerY - ringY;
      ringX += deltaX * .16;
      ringY += deltaY * .16;
      setCursorPosition(dot, pointerX, pointerY);
      setCursorPosition(ring, ringX, ringY);

      if (magneticElement && magneticBounds) {
        const x = (pointerX - magneticBounds.left - magneticBounds.width / 2) * .28;
        const y = (pointerY - magneticBounds.top - magneticBounds.height / 2) * .28;
        magneticElement.style.transform = `translate(${x}px, ${y}px)`;
      }

      if (Math.abs(deltaX) > .25 || Math.abs(deltaY) > .25) {
        cursorFrame = requestAnimationFrame(updateCursor);
      } else {
        ringX = pointerX;
        ringY = pointerY;
        setCursorPosition(ring, ringX, ringY);
      }
    }
  };

  initAmbientCanvas();
  initCustomCursor();
})();
