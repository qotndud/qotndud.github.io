      const sections = [...document.querySelectorAll('main section[id]')],
            links = [...document.querySelectorAll('.side-nav a, .mobile-nav-links a, .project-side-nav a')],
            menu = document.querySelector('.mobile-nav'),
            toggle = document.querySelector('.menu-toggle'),
            closer = document.querySelector('.close-btn');

      const setActive = () => {
        let current = 'top';
        sections.forEach(s => s.getBoundingClientRect().top <= 180 && (current = s.id));
        links.forEach(a => a.setAttribute('aria-current', a.hash === '#' + current));
      };
      const closeMenu = () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      };

      addEventListener('scroll', setActive, { passive: true });
      setActive();

      document.addEventListener('click', e => {
        if (e.target.closest('.menu-toggle')) {
          menu.classList.add('open');
          toggle.setAttribute('aria-expanded', 'true');
          closer.focus();
        } else if (e.target.closest('.close-btn, .mobile-nav-links a')) {
          closeMenu();
          toggle.focus();
        }
      });
      addEventListener('keydown', e => {
        if (e.key === 'Escape' && menu && menu.classList.contains('open')) {
          closeMenu();
          toggle.focus();
        }
      });

      const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);
        }
      }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('[data-reveal]').forEach(el => reveal.observe(el));

      const pickers = [...document.querySelectorAll('.project-picker')];

      const openPicker = picker => {
        picker.hidden = false;
        document.body.style.overflow = 'hidden';
        if (window.portfolioLenis) window.portfolioLenis.stop();
        picker.querySelector('.picker-option').focus();
      };
      const closePicker = (picker, restoreFocus = true) => {
        picker.hidden = true;
        document.body.style.overflow = '';
        if (window.portfolioLenis) window.portfolioLenis.start();
        if (restoreFocus) {
          const trigger = document.querySelector(`[data-project-picker][aria-controls="${picker.id}"]`)
            || document.querySelector('[data-shelf-open]');
          if (trigger) trigger.focus();
        }
      };

      document.querySelectorAll('[data-project-picker]').forEach(trigger => {
        const picker = document.getElementById(trigger.getAttribute('aria-controls'));
        if (picker) trigger.addEventListener('click', () => openPicker(picker));
      });

      pickers.forEach(picker => {
        picker.addEventListener('click', e => {
          if (e.target.closest('[data-close-picker]')) closePicker(picker);
          else if (e.target.closest('.picker-option')) closePicker(picker, false);
        });
        picker.addEventListener('keydown', e => {
          if (e.key !== 'Tab') return;
          const focusable = [...picker.querySelectorAll('button, a[href]')],
                first = focusable[0], last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });
      });
      addEventListener('keydown', e => {
        const open = pickers.find(p => !p.hidden);
        if (e.key === 'Escape' && open) closePicker(open);
      });

      const workGrid = document.querySelector('[data-work-grid]');

      if (workGrid) {
        const cards = [...workGrid.querySelectorAll('[data-wg-card]')],
              finePointer = matchMedia('(min-width: 768px) and (not ((hover: none) and (pointer: coarse)))'),
              still = matchMedia('(prefers-reduced-motion: reduce)');

        const setLive = (card, on) => {
          if (card.classList.contains('is-live') === on) return;
          card.classList.toggle('is-live', on);
          const video = card.querySelector('video');
          if (video) {
            if (on) { video.currentTime = 0; video.play().catch(() => {}); }
            else video.pause();
          }
          if (on) card.querySelectorAll('.wg-chart__kor, .wg-chart__end, .wg-cycle').forEach(n => {
            n.style.animation = 'none'; void n.getBoundingClientRect(); n.style.animation = '';
          });
        };

        cards.forEach(card => {
          const frame = card.querySelector('.wg-card__frame'),
                media = card.querySelector('.wg-card__media');
          let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

          const loop = () => {
            cx += (tx - cx) * 0.12;
            cy += (ty - cy) * 0.12;
            frame.style.setProperty('--rx', (-cy * 5).toFixed(2) + 'deg');
            frame.style.setProperty('--ry', (cx * 6).toFixed(2) + 'deg');
            media.style.setProperty('--mx', (-cx * 12).toFixed(1) + 'px');
            media.style.setProperty('--my', (-cy * 12).toFixed(1) + 'px');
            if (Math.abs(tx - cx) + Math.abs(ty - cy) < 0.001 && tx === 0 && ty === 0) { raf = null; return; }
            raf = requestAnimationFrame(loop);
          };
          const kick = () => { if (!raf && !still.matches) raf = requestAnimationFrame(loop); };
          const aim = e => {
            const r = frame.getBoundingClientRect();
            tx = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
            ty = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
          };

          card.addEventListener('pointerenter', e => {
            if (!finePointer.matches) return;
            aim(e); setLive(card, true); kick();
          });
          card.addEventListener('pointermove', e => {
            if (!finePointer.matches) return;
            aim(e); kick();
          });
          card.addEventListener('pointerleave', () => {
            if (!finePointer.matches) return;
            tx = 0; ty = 0; setLive(card, false); kick();
          });
          card.addEventListener('focus', () => setLive(card, true));
          card.addEventListener('blur', () => setLive(card, false));
        });

        const inView = new IntersectionObserver(entries => {
          if (finePointer.matches) return;
          entries.forEach(en => setLive(en.target, en.intersectionRatio >= 0.6));
        }, { threshold: [0, 0.6] });
        cards.forEach(card => inView.observe(card));
      }

      /* ---------- Contact ---------- */
      const contact = document.querySelector('[data-contact]');

      if (contact) {
        new IntersectionObserver((entries, obs) => entries.forEach(entry => {
          if (entry.isIntersecting) { contact.classList.add('is-in'); obs.disconnect(); }
        }), { threshold: 0.2 }).observe(contact);

        const clocks = [...contact.querySelectorAll('[data-tz]')];
        const tick = () => clocks.forEach(t => {
          const now = new Date();
          t.textContent = now.toLocaleTimeString('en-US', { timeZone: t.dataset.tz, hour: 'numeric', minute: '2-digit' });
          t.dateTime = now.toISOString();
        });
        tick();
        setInterval(tick, 15000);

        const btn = contact.querySelector('[data-copy]'),
              text = btn.querySelector('[data-scramble]'),
              hint = contact.querySelector('[data-copy-hint]'),
              email = btn.dataset.copy,
              still = matchMedia('(prefers-reduced-motion: reduce)'),
              touchOnly = matchMedia('(hover: none) and (pointer: coarse)');
        let resetHint, raf = null, pointerX = null, sweep = null, centers = [];

        text.textContent = '';
        const chars = [...email].map((ch, i) => {
          const s = document.createElement('span');
          s.className = 'contact__char';
          s.textContent = ch;
          s.style.setProperty('--i', i);
          text.appendChild(s);
          return { el: s, t: 0 };
        });

        const measure = () => {
          const base = text.getBoundingClientRect().left;
          centers = chars.map(c => {
            const r = c.el.getBoundingClientRect();
            return r.left - base + r.width / 2;
          });
        };

        const frame = now => {
          const box = text.getBoundingClientRect();
          const size = parseFloat(getComputedStyle(text).fontSize);
          let x = pointerX;
          if (sweep) {
            const p = (now - sweep) / 900;
            if (p >= 1) sweep = null;
            else x = box.left + (p * 1.3 - 0.15) * box.width;
          }
          let moving = false;
          chars.forEach((c, i) => {
            let target = 0;
            if (x !== null) {
              const d = (box.left + centers[i] - x) / (size * 1.6);
              target = Math.exp(-d * d);
            }
            c.t += (target - c.t) * 0.18;
            if (Math.abs(target - c.t) > 0.002) moving = true;
            c.el.style.fontWeight = Math.round(300 + 600 * c.t);
            c.el.style.transform = `translateY(${(-0.16 * c.t).toFixed(3)}em)`;
          });
          raf = moving || x !== null ? requestAnimationFrame(frame) : null;
        };
        const run = () => { if (!raf && !still.matches) raf = requestAnimationFrame(frame); };

        btn.addEventListener('pointerenter', e => {
          if (touchOnly.matches) return;
          measure();
          pointerX = e.clientX;
          run();
        });
        btn.addEventListener('pointermove', e => {
          if (touchOnly.matches) return;
          pointerX = e.clientX;
          run();
        });
        btn.addEventListener('pointerleave', () => { pointerX = null; run(); });
        btn.addEventListener('focus', () => {
          if (!btn.matches(':focus-visible')) return;
          measure();
          sweep = performance.now();
          run();
        });
        addEventListener('resize', () => { centers = []; });

        btn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(email);
            hint.textContent = 'Copied to clipboard';
          } catch {
            const range = document.createRange();
            range.selectNodeContents(text);
            getSelection().removeAllRanges();
            getSelection().addRange(range);
            hint.textContent = 'Press ⌘C to copy';
          }
          btn.classList.remove('is-copied');
          void btn.offsetWidth;
          btn.classList.add('is-copied');
          clearTimeout(resetHint);
          resetHint = setTimeout(() => {
            hint.textContent = 'Click to copy';
            btn.classList.remove('is-copied');
          }, 2400);
        });
      }

      /* ---------- Hero: wipe the fogged window ---------- */
      const fogHero = document.querySelector('[data-fog]');

      if (fogHero) {
        const media = fogHero.querySelector('.hero-media'),
              img = media.querySelector('img'),
              canvas = document.createElement('canvas'),
              ctx = canvas.getContext('2d'),
              fog = document.createElement('canvas'),
              fctx = fog.getContext('2d'),
              hint = fogHero.querySelector('[data-fog-hint]'),
              still = matchMedia('(prefers-reduced-motion: reduce)');

        canvas.className = 'hero-fog';
        canvas.setAttribute('aria-hidden', 'true');
        media.appendChild(canvas);

        let W = 0, H = 0, dpr = 1, brush = 100, last = null, idle = 0, raf = null, wiped = false, onScreen = true;

        const build = () => {
          const r = media.getBoundingClientRect();
          W = r.width; H = r.height;
          dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          for (const c of [canvas, fog]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          brush = Math.max(60, Math.min(150, W * 0.075));

          fctx.clearRect(0, 0, W, H);
          fctx.fillStyle = 'rgba(206, 214, 211, 0.22)';
          fctx.fillRect(0, 0, W, H);
          const ground = fctx.createLinearGradient(0, H, 0, H * 0.35);
          ground.addColorStop(0, 'rgba(222, 228, 226, 0.22)');
          ground.addColorStop(1, 'rgba(222, 228, 226, 0)');
          fctx.fillStyle = ground;
          fctx.fillRect(0, 0, W, H);
          let seed = 7;
          const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
          const big = Math.max(W, H);
          for (let i = 0; i < 26; i++) {
            const x = rand() * W, y = rand() * H, r = big * (0.12 + rand() * 0.28), a = 0.06 + rand() * 0.12;
            const g = fctx.createRadialGradient(x, y, 0, x, y, r);
            g.addColorStop(0, `rgba(228, 233, 231, ${a.toFixed(3)})`);
            g.addColorStop(1, 'rgba(228, 233, 231, 0)');
            fctx.fillStyle = g;
            fctx.fillRect(x - r, y - r, r * 2, r * 2);
          }

          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
          ctx.drawImage(fog, 0, 0, W, H);
        };

        const dab = (x, y) => {
          const g = ctx.createRadialGradient(x, y, 0, x, y, brush);
          g.addColorStop(0, 'rgba(0,0,0,1)');
          g.addColorStop(0.55, 'rgba(0,0,0,0.85)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalCompositeOperation = 'destination-out';
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, brush, 0, Math.PI * 2);
          ctx.fill();
        };

        const wipeTo = (x, y) => {
          if (last) {
            const dist = Math.hypot(x - last.x, y - last.y), steps = Math.ceil(dist / (brush * 0.3));
            for (let i = 1; i <= steps; i++) dab(last.x + (x - last.x) * i / steps, last.y + (y - last.y) * i / steps);
          } else dab(x, y);
          last = { x, y };
          idle = 0;
          if (!wiped) { wiped = true; if (hint) hint.classList.add('is-hidden'); }
          if (!raf && onScreen) raf = requestAnimationFrame(tick);
        };

        const tick = () => {
          if (!onScreen) { raf = null; return; }
          idle++;
          if (idle > 45) {
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 0.012;
            ctx.drawImage(fog, 0, 0, W, H);
            ctx.globalAlpha = 1;
          }
          if (idle < 520) raf = requestAnimationFrame(tick);
          else { raf = null; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(fog, 0, 0, W, H); }
        };

        const local = e => {
          const r = media.getBoundingClientRect();
          return { x: e.clientX - r.left, y: e.clientY - r.top };
        };

        fogHero.addEventListener('pointermove', e => { const p = local(e); wipeTo(p.x, p.y); });
        fogHero.addEventListener('pointerdown', e => { last = null; const p = local(e); wipeTo(p.x, p.y); });
        fogHero.addEventListener('pointerleave', () => { last = null; });
        fogHero.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') last = null; });

        const demo = () => {
          if (still.matches || wiped) return;
          const from = { x: W * 0.32, y: H * 0.62 }, to = { x: W * 0.62, y: H * 0.5 }, start = performance.now();
          const step = now => {
            if (wiped || !onScreen) { last = null; return; }
            const p = Math.min(1, (now - start) / 900), e = 1 - Math.pow(1 - p, 3);
            const x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e + Math.sin(e * Math.PI) * -H * 0.05;
            if (last) {
              const dist = Math.hypot(x - last.x, y - last.y), n = Math.ceil(dist / (brush * 0.3));
              for (let i = 1; i <= n; i++) dab(last.x + (x - last.x) * i / n, last.y + (y - last.y) * i / n);
            } else dab(x, y);
            last = { x, y };
            idle = 0;
            if (!raf) raf = requestAnimationFrame(tick);
            if (p < 1) requestAnimationFrame(step); else last = null;
          };
          requestAnimationFrame(step);
        };

        const init = () => { build(); setTimeout(demo, 1100); };
        if (img.complete && img.naturalWidth) init(); else img.addEventListener('load', init, { once: true });

        new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          if (!onScreen) { cancelAnimationFrame(raf); raf = null; }
          else if (!raf && idle > 0 && idle < 520) raf = requestAnimationFrame(tick);
        }).observe(fogHero);

        let resizeTimer;
        addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(build, 150); });
      }

      /* ---------- Smooth scrolling ---------- */
      if (typeof Lenis !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const lenis = new Lenis({
          lerp: 0.085,
          smoothWheel: true,
          syncTouch: false
        });

        window.portfolioLenis = lenis;

        const raf = time => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);

        document.querySelectorAll('a[href^="#"]').forEach(link => {
          const hash = link.getAttribute('href');
          if (!hash || hash === '#') return;

          const target = document.querySelector(hash);
          if (!target) return;

          link.addEventListener('click', event => {
            event.preventDefault();
            lenis.scrollTo(target, { duration: 1.15 });
            history.pushState(null, '', hash);
          });
        });
      }
