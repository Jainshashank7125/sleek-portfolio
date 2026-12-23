// Imperative motion and interactions for the home page redesign.
// Everything is scoped to the root element and torn down by the returned cleanup.
import { EMAIL, Project, consoleLogs, projects } from './content';

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*/<>';
const rnd = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

type ViewTransitionDoc = {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export function initRedesign(
  root: HTMLElement,
  opts: { introOn: boolean; navigate: (href: string) => void },
): () => void {
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const cleanups: Array<() => void> = [];
  const on = (
    target: Window | Document | HTMLElement,
    type: string,
    fn: (e: Event) => void,
    o?: AddEventListenerOptions,
  ) => {
    target.addEventListener(type, fn, o);
    cleanups.push(() => target.removeEventListener(type, fn, o));
  };
  const observers: IntersectionObserver[] = [];
  const timers: number[] = [];
  let alive = true;

  root.classList.add('js');

  // ---------- Splash: name decode, counter, skip ----------
  const splash = $('#splash');
  if (opts.introOn && splash && !calm) {
    const cnt = $('#splashCount');
    const sn = $('#splashName');
    const t0 = performance.now();
    const full = sn?.dataset.name ?? '';
    const cut = full.indexOf(' ');
    const frame = (now: number) => {
      if (!alive) return;
      const el = now - t0;
      const p = Math.min(1, el / 1950);
      const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      if (cnt) cnt.textContent = String(Math.round(100 * e)).padStart(3, '0');
      if (sn)
        sn.innerHTML = [...full]
          .map((c, k) => {
            if (c === ' ') return ' ';
            const done = el > 250 + k * 75;
            const ch = done ? esc(c) : rnd();
            return done ? (k > cut ? `<span class="sc">${ch}</span>` : ch) : `<span class="sc">${ch}</span>`;
          })
          .join('');
      if (el < 2000) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    const skip = () => {
      if (performance.now() - t0 < 2200) splash.classList.add('skip');
    };
    on(splash, 'click', skip);
    on(window, 'keydown', skip, { once: true });
  }
  const introMs = opts.introOn && !calm ? 2600 : 0;

  // ---------- Toast + copy ----------
  const toast = $('#toast');
  let tt = 0;
  const say = (m: string) => {
    if (!toast) return;
    toast.textContent = m;
    toast.classList.add('show');
    window.clearTimeout(tt);
    tt = window.setTimeout(() => toast.classList.remove('show'), 2400);
  };
  const copy = async (v: string) => {
    try {
      await navigator.clipboard.writeText(v);
      say('Email copied');
    } catch {
      say(v);
    }
  };
  $$<HTMLButtonElement>('.copy').forEach((b) => on(b, 'click', () => copy(b.dataset.copy ?? EMAIL)));

  // ---------- Hero console loop ----------
  const steps = $$('#steps li');
  const bar = $('#cBar');
  const state = $('#cState');
  const log = $('#cLog');
  const showDone = () => {
    steps.forEach((s) => {
      s.classList.remove('on');
      s.classList.add('ok');
    });
    if (bar) bar.style.transform = 'scaleX(1)';
    if (state) {
      state.textContent = 'done';
      state.classList.add('done');
    }
    if (log) log.textContent = consoleLogs[5];
  };
  if (calm) showDone();
  else {
    let i = -1;
    let paused = false;
    let seen = true;
    const tick = () => {
      if (paused || !seen) return;
      i++;
      if (i > steps.length) {
        i = -1;
        steps.forEach((s) => s.classList.remove('on', 'ok'));
        if (state) {
          state.textContent = 'running';
          state.classList.remove('done');
        }
        if (bar) bar.style.transform = 'scaleX(0)';
        return;
      }
      steps.forEach((s, k) => {
        s.classList.toggle('ok', k < i);
        s.classList.toggle('on', k === i);
      });
      if (bar) bar.style.transform = `scaleX(${Math.min(i, steps.length) / steps.length})`;
      if (log) log.textContent = consoleLogs[Math.min(i, 5)];
      if (i === steps.length && state) {
        state.textContent = 'done';
        state.classList.add('done');
      }
    };
    if (bar) bar.style.transform = 'scaleX(0)';
    timers.push(
      window.setTimeout(() => {
        timers.push(window.setInterval(tick, 1300));
      }, introMs + 600),
    );
    const con = $('#console');
    if (con) {
      on(con, 'pointerenter', () => (paused = true));
      on(con, 'pointerleave', () => (paused = false));
      const conObs = new IntersectionObserver((e) => {
        seen = e[0].isIntersecting;
      });
      conObs.observe(con);
      observers.push(conObs);
    }
  }

  // ---------- Count-up ----------
  if (!calm) {
    const countObs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.count);
          const suf = el.dataset.suffix ?? '';
          countObs.unobserve(el);
          if (to < 10 || !Number.isInteger(to)) return;
          const t0 = performance.now();
          const step = (now: number) => {
            const p = Math.min(1, (now - t0) / 1200);
            el.textContent = Math.round(to * (1 - (1 - p) ** 3)) + suf;
            if (p < 1 && alive) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.6 },
    );
    $$('[data-count]').forEach((el) => countObs.observe(el));
    observers.push(countObs);
  }

  // ---------- Scrollspy + nav underline ----------
  const links = $$<HTMLAnchorElement>('#links a');
  const pill = $('#pill');
  const movePill = (a?: HTMLAnchorElement) => {
    if (!pill) return;
    if (!a) {
      pill.style.opacity = '0';
      return;
    }
    pill.style.opacity = '1';
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const spyObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const a = links.find((l) => l.hash === '#' + e.target.id);
        links.forEach((l) => l.classList.toggle('on', l === a));
        movePill(a);
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  ['top', 'own', 'results', 'work', 'story', 'experience', 'writing', 'contact'].forEach((id) => {
    const el = root.querySelector('#' + id);
    if (el) spyObs.observe(el);
  });
  observers.push(spyObs);

  // ---------- Story chapters ----------
  const pipe = $$('#pipe li');
  const chaps = $$('.chap');
  const storyObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const k = (e.target as HTMLElement).dataset.k;
        chaps.forEach((c) => c.classList.toggle('on', c === e.target));
        pipe.forEach((p) => p.classList.toggle('on', p.dataset.k === k));
      }),
    { rootMargin: '-40% 0px -40% 0px' },
  );
  chaps.forEach((c) => storyObs.observe(c));
  observers.push(storyObs);

  // ---------- Pointer effects ----------
  if (fine && !calm) {
    const bento = $('#bento');
    if (bento)
      on(bento, 'pointermove', (ev) => {
        const e = ev as PointerEvent;
        const c = (e.target as HTMLElement).closest<HTMLElement>('.card');
        if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty('--x', e.clientX - r.left + 'px');
        c.style.setProperty('--y', e.clientY - r.top + 'px');
      });
    $$('.magnetic').forEach((b) => {
      on(b, 'pointermove', (ev) => {
        const e = ev as PointerEvent;
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px,${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      });
      on(b, 'pointerleave', () => (b.style.transform = ''));
    });
    const cur = $('#cursor');
    if (cur) {
      let x = -99;
      let y = -99;
      let cx = x;
      let cy = y;
      let raf = 0;
      const loop = () => {
        cx += (x - cx) * 0.22;
        cy += (y - cy) * 0.22;
        cur.style.transform = `translate(${cx}px,${cy}px)`;
        raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 && alive ? requestAnimationFrame(loop) : 0;
      };
      on(window, 'pointermove', (ev) => {
        const e = ev as PointerEvent;
        x = e.clientX;
        y = e.clientY;
        cur.classList.add('on');
        cur.classList.toggle('big', !!(e.target as HTMLElement).closest?.('a,button,.card,input'));
        if (!raf) raf = requestAnimationFrame(loop);
      });
      on(document, 'pointerleave', () => cur.classList.remove('on'));
    }
    const hero = $('.hero');
    if (hero) {
      on(hero, 'pointermove', (ev) => {
        const e = ev as PointerEvent;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', e.clientX - r.left + 'px');
        hero.style.setProperty('--my', e.clientY - r.top + 'px');
      });
      on(hero, 'pointerleave', () => hero.style.setProperty('--mx', '-999px'));
    }
  }

  // ---------- Project detail dialog with a view transition ----------
  const dlg = $<HTMLDialogElement>('#detail');
  const inner = $('#detailIn');
  const doc = document as unknown as ViewTransitionDoc;
  const vt = (fn: () => void) => {
    if (doc.startViewTransition && !calm) return doc.startViewTransition.call(document, fn);
    fn();
    return undefined;
  };
  let lastCard: HTMLElement | null = null;
  const fill = (p: Project) => {
    const set = (id: string, v: string) => {
      const el = $('#' + id);
      if (el) el.textContent = v;
    };
    set('dKicker', p.kicker);
    set('dTitle', p.title);
    set('dBody', p.body);
    set('dStack', p.stack.join(' · '));
    const list = $('#dList');
    if (list) list.innerHTML = p.points.map((x) => `<li>${esc(x)}</li>`).join('');
    const l = $<HTMLAnchorElement>('#dLink');
    if (l) {
      l.hidden = !p.link;
      if (p.link) {
        l.href = p.link;
        l.textContent = p.linkText ?? 'Read the case study';
      }
    }
  };
  const openDetail = (card: HTMLElement) => {
    const p = projects.find((x) => x.id === card.dataset.id);
    if (!p || !dlg || !inner) return;
    lastCard = card;
    fill(p);
    card.style.viewTransitionName = 'project';
    vt(() => {
      card.style.viewTransitionName = '';
      inner.style.viewTransitionName = 'project';
      dlg.showModal();
    });
  };
  const closeDetail = () => {
    if (!dlg || !inner) return;
    const done = () => {
      inner.style.viewTransitionName = '';
      if (lastCard) {
        lastCard.style.viewTransitionName = '';
        lastCard.querySelector<HTMLElement>('.stretch')?.focus({ preventScroll: true });
      }
    };
    const t = vt(() => {
      inner.style.viewTransitionName = '';
      if (lastCard) lastCard.style.viewTransitionName = 'project';
      dlg.close();
    });
    if (t) t.finished.then(done, done);
    else done();
  };
  const bentoEl = $('#bento');
  if (bentoEl)
    on(bentoEl, 'click', (e) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>('.card');
      if (c) openDetail(c);
    });
  const dClose = $('#dClose');
  if (dClose) on(dClose, 'click', closeDetail);
  const dLink = $<HTMLAnchorElement>('#dLink');
  if (dLink)
    on(dLink, 'click', (e) => {
      const href = dLink.getAttribute('href');
      if (href && href.startsWith('/')) {
        e.preventDefault();
        dlg?.close();
        opts.navigate(href);
      }
    });
  if (dlg) {
    on(dlg, 'cancel', (e) => {
      e.preventDefault();
      closeDetail();
    });
    on(dlg, 'click', (e) => {
      if (e.target === dlg) closeDetail();
    });
  }

  // ---------- Scramble headings as they enter ----------
  if (!calm) {
    const scramble = (el: HTMLElement) => {
      const final = el.textContent ?? '';
      const len = final.length;
      const t0 = performance.now();
      el.setAttribute('aria-label', final);
      const step = (now: number) => {
        if (!alive) return;
        const p = Math.min(1, (now - t0) / 700);
        const upto = Math.floor(p * len);
        el.textContent =
          final.slice(0, upto) +
          [...final.slice(upto, upto + 14)].map((c) => (c === ' ' ? ' ' : rnd())).join('') +
          final.slice(upto + 14);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = final;
      };
      requestAnimationFrame(step);
    };
    const scrObs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            scrObs.unobserve(e.target);
            scramble(e.target as HTMLElement);
          }
        }),
      { threshold: 0.6 },
    );
    $$('.h2, .big-h').forEach((h) => scrObs.observe(h));
    observers.push(scrObs);
  }

  // ---------- Marquee reacts to scroll speed ----------
  if (!calm) {
    const mq = $('.marquee');
    const track = $('.marquee-track');
    let lastY = window.scrollY;
    let v = 0;
    let raf2 = 0;
    const decay = () => {
      v *= 0.9;
      mq?.style.setProperty('--sk', (v * 0.6).toFixed(2) + 'deg');
      const a = track?.getAnimations?.()[0];
      if (a) a.playbackRate = 1 + Math.min(6, Math.abs(v) * 0.5);
      raf2 = Math.abs(v) > 0.05 && alive ? requestAnimationFrame(decay) : 0;
    };
    on(
      window,
      'scroll',
      () => {
        const y = window.scrollY;
        v = Math.max(-14, Math.min(14, (y - lastY) * 0.25));
        lastY = y;
        if (!raf2) raf2 = requestAnimationFrame(decay);
      },
      { passive: true },
    );
  }

  // ---------- Architecture diagram ----------
  const arch = $('#arch');
  if (arch) {
    if (calm) {
      arch.classList.add('live');
      arch.querySelector<SVGSVGElement>('svg')?.pauseAnimations?.();
    } else {
      const archObs = new IntersectionObserver(
        (es) => {
          if (es[0].isIntersecting) {
            arch.classList.add('live');
            archObs.disconnect();
          }
        },
        { threshold: 0.35 },
      );
      archObs.observe(arch);
      observers.push(archObs);
    }
  }

  // ---------- Command menu ----------
  const cmd = $<HTMLDialogElement>('#cmd');
  const cin = $<HTMLInputElement>('#cmdInput');
  const clist = $('#cmdList');
  const jump = (id: string) => () => root.querySelector('#' + id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  const actions: Array<{ t: string; h: string; go?: () => void; href?: string }> = [
    { t: 'What I own', h: 'Section', go: jump('own') },
    { t: 'Selected work', h: 'Section', go: jump('work') },
    { t: 'Results', h: 'Section', go: jump('results') },
    { t: '19 minutes to 85 seconds', h: 'Case study', go: jump('story') },
    { t: 'Experience', h: 'Section', go: jump('experience') },
    { t: 'Writing', h: 'Section', go: jump('writing') },
    { t: 'Contact', h: 'Section', go: jump('contact') },
    { t: 'Copy email', h: 'Action', go: () => copy(EMAIL) },
    { t: 'Replay intro', h: 'Action', go: () => window.location.reload() },
    { t: 'All case studies', h: 'Page', href: '/projects' },
    { t: 'Résumé', h: 'Page', href: '/resume' },
    { t: 'GitHub', h: 'Link', href: 'https://github.com/Jainshashank7125' },
    { t: 'LinkedIn', h: 'Link', href: 'https://www.linkedin.com/in/shashankjain7125/' },
  ];
  let sel = 0;
  let shown = actions;
  const draw = () => {
    if (!cin || !clist) return;
    const q = cin.value.trim().toLowerCase();
    shown = actions.filter((a) => a.t.toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    clist.innerHTML =
      shown
        .map(
          (a, i) =>
            `<li role="option" id="o${i}" data-i="${i}" aria-selected="${i === sel}">${esc(a.t)}<small>${esc(a.h)}</small></li>`,
        )
        .join('') || '<li>No matches</li>';
  };
  const run = (a?: (typeof actions)[number]) => {
    if (!a || !cmd) return;
    cmd.close();
    if (a.href) {
      if (a.href.startsWith('/')) opts.navigate(a.href);
      else window.open(a.href, '_blank', 'noopener');
    } else a.go?.();
  };
  const openCmd = () => {
    if (!cmd || !cin) return;
    cin.value = '';
    sel = 0;
    draw();
    cmd.showModal();
    cin.focus();
  };
  const cmdOpen = $('#cmdOpen');
  if (cmdOpen) on(cmdOpen, 'click', openCmd);
  on(window, 'keydown', (ev) => {
    const e = ev as KeyboardEvent;
    const typing = /input|textarea/i.test((document.activeElement as HTMLElement | null)?.tagName ?? '');
    if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !cmd?.open)) {
      e.preventDefault();
      if (cmd?.open) cmd.close();
      else openCmd();
    }
  });
  if (cin) {
    on(cin, 'input', () => {
      sel = 0;
      draw();
    });
    on(cin, 'keydown', (ev) => {
      const e = ev as KeyboardEvent;
      const n = Math.max(1, shown.length);
      if (e.key === 'ArrowDown') {
        sel = (sel + 1) % n;
        draw();
        e.preventDefault();
      }
      if (e.key === 'ArrowUp') {
        sel = (sel - 1 + n) % n;
        draw();
        e.preventDefault();
      }
      if (e.key === 'Enter') {
        run(shown[sel]);
        e.preventDefault();
      }
    });
  }
  if (clist)
    on(clist, 'click', (e) => {
      const li = (e.target as HTMLElement).closest<HTMLElement>('[data-i]');
      if (li) run(shown[Number(li.dataset.i)]);
    });
  if (cmd)
    on(cmd, 'click', (e) => {
      if (e.target === cmd) cmd.close();
    });

  return () => {
    alive = false;
    cleanups.forEach((f) => f());
    observers.forEach((o) => o.disconnect());
    timers.forEach((t) => {
      window.clearTimeout(t);
      window.clearInterval(t);
    });
    window.clearTimeout(tt);
    if (dlg?.open) dlg.close();
    if (cmd?.open) cmd.close();
  };
}
