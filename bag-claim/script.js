// VECTOR Trips · Bag claim — zero dependencies.
// The markup in index.html is Mina Park's arrival on V218 in Northport, Sun, Dec 20, 2026; her bag is BG418.
// Trips: the airport moves BG418 from Belt 6 to Belt 8 — a "Belt changed" notice opens next to the bag; open it and 6 becomes 8 on the card and the hall plan.
// Baggage: "Use Belt 8 route" asks to confirm your walking route; "Confirm route" stamps it and draws the new path with two turns.
// Bag details: pick "Redirected · 18:42" in the journal — Belt 8 lights up in the bag route; "Share meeting point" sends Alex pillar M3 and your belt.
// Live tracking: BG418 comes round Belt 8 to the pickup side while you walk there; "On Belt 8" lands in the events.
// Trips in the sidebar starts over.
;(() => {
  'use strict';

  const ARC = [[560, 214], [561, 262], [548, 292], [530, 300], [512, 292], [500, 262], [504, 205]];   // the far side of Belt 8 round to the pickup side, plan units
  const WALK = [[440, 330], [440, 236]];
  const NOW = { trips: '18:41', redirected: '18:42', baggage: '18:43', details: '18:44', live: '18:45', arrived: '18:47' };

  const mount = (root) => {
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const view = v => q(`.bc-view[data-v="${v}"]`);
    const home = root.innerHTML;
    const st = { view: null, redir: false, opened: false, routed: false, picked: false, belt: false, shared: false, arrived: false };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    const run = (el, cls = 'is-swap') => { if (!el) return; el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };
    const pos = ([x, y]) => ({ left: `${x / 7.6}%`, top: `${y / 4.6}%` });
    // a marker keeps its place in left/top and travels by transform: plan units → pixels of its own plan
    const shift = (el, [x0, y0], [x, y], base) => { const h = el.closest('.bc-hall'); return `translate(${(x - x0) / 760 * h.offsetWidth}px, ${(y - y0) / 460 * h.offsetHeight}px) ${base}`; };
    const now = t => { const n = q('[data-now]'); if (n) n.textContent = `Sun, Dec 20 · ${t}`; };
    const auto = () => !root.bc || !root.bc.manual;

    const go = (v, anim = true) => {
      if (v === st.view) return;
      const was = st.view && view(st.view), next = view(v);
      if (was) { was.classList.remove('is-on'); if (anim) { was.classList.add('is-out'); later(() => was.classList.remove('is-out'), 280); } }
      next.classList.add('is-on');
      if (anim) { run(next, 'is-enter'); later(() => next.classList.remove('is-enter'), 820); }
      qa('[data-nav]').forEach(a => a.dataset.nav === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
      st.view = v;
      now(v === 'trips' ? (st.redir ? NOW.redirected : NOW.trips) : v === 'live' && st.arrived ? NOW.arrived : NOW[v]);
      if (v === 'live' && st.routed && !st.arrived && auto()) later(arrive, 2600);
    };

    // ——— Trips: the airport redirects the bag (a story event, not the viewer's tap) ———
    const redirect = () => {
      if (st.redir) return;
      st.redir = true;
      const t = view('trips');
      q('[data-toast]', t).classList.add('is-in');
      const b6 = q('[data-belt="6"]', t);
      b6.classList.remove('is-mine'); b6.classList.add('is-off');
      q('[data-belt="6"] .bc-belt-f', t).textContent = 'was V218';
      q('.bc-r-old', t).classList.add('is-closed');
      q('[data-belt-big]', t).classList.add('is-dim');
      const c6 = q('[data-bchip="6"]', t); c6.classList.remove('is-mine'); c6.classList.add('is-fading');
      q('.bc-ev.is-new', t).classList.add('is-in');
      run(q('.bc-bell i'), 'is-ping');
      if (st.view === 'trips') now(NOW.redirected);
    };
    const openToast = () => {
      if (!st.redir || st.opened) return;
      st.opened = true;
      const t = view('trips');
      q('[data-toast]', t).classList.add('is-open');
      const big = q('[data-belt-big]', t);
      big.classList.remove('is-dim'); big.classList.add('is-changed');
      big.innerHTML = `<s>6</s><span class="bc-arr">${q('.bc-toast-n svg', t).outerHTML.replace('width="14" height="14"', 'width="26" height="26"')}</span><b class="is-pop">8</b>`;
      const eta = q('[data-eta]', t); eta.textContent = '18:47'; run(eta);
      q('[data-eta-s]', t).textContent = 'Hall B · pickup side';
      const b8 = q('[data-belt="8"]', t); b8.classList.add('is-new');
      q('[data-belt="8"] .bc-belt-f', t).textContent = 'V440 · V218';
      const m = q('[data-bagm]', t); m.style.transform = shift(m, [290, 124], [530, 112], 'translate(-7px, -50%)');
      const c6 = q('[data-bchip="6"]', t); c6.classList.remove('is-fading'); c6.classList.add('is-off');
      const c8 = q('[data-bchip="8"]', t); c8.classList.add('is-new'); c8.lastChild.textContent = 'V440 · V218'; run(c8);
    };

    // ——— Baggage: the walking route is the passenger's, so it waits for a yes ———
    const openConfirm = () => { if (st.routed) return; const b = view('baggage'); q('[data-scrim]', b).classList.add('is-in'); q('[data-modal="confirm"]', b).classList.add('is-in'); };
    const confirm = () => {
      if (st.routed) return;
      st.routed = true;
      const b = view('baggage');
      q('[data-stamp]', b).classList.add('is-on');
      later(() => { q('[data-scrim]', b).classList.remove('is-in'); q('[data-modal="confirm"]', b).classList.remove('is-in'); }, 700);
      later(() => {
        q('.bc-r-new', b).classList.add('is-draw');
        later(() => q('.bc-r-end', b).classList.add('is-in'), 900);
        const w = q('[data-walk]', b); w.textContent = '190 m · 3 min · 2 turns'; run(w);
        const use = q('[data-use]', b); use.classList.add('is-done'); q('[data-use-t]', use).textContent = 'Belt 8 route on';
      }, 900);
      qa('.bc-live .bc-r-new, .bc-live .bc-r-end').forEach(e => e.classList.add('is-set'));   // Live tracking shows the confirmed route as it stands, without drawing it again
    };

    // ——— Bag details ———
    const pick = () => { if (st.picked) return; st.picked = true; const d = view('details'); q('[data-redirect]', d).classList.add('is-sel'); q('[data-nodes]', d).classList.add('is-picked'); };
    const openShare = () => { if (st.shared) return; const d = view('details'); q('[data-scrim]', d).classList.add('is-in'); q('[data-modal="share"]', d).classList.add('is-in'); };
    const toggleBelt = () => { if (st.shared) return; st.belt = !st.belt; q('[data-toggle="belt"]').classList.toggle('is-on', st.belt); };
    const send = () => {
      if (st.shared) return;
      st.shared = true;
      const d = view('details');
      q('[data-scrim]', d).classList.remove('is-in'); q('[data-modal="share"]', d).classList.remove('is-in');
      later(() => q('[data-shared]', d).classList.add('is-in'), 320);
    };

    // ——— Live tracking: the bag finishes its way on the belt by the scene's clock ———
    const focus8 = () => q('[data-focus8]') && view('live').querySelector('.bc-lmap [data-belt="8"]').classList.add('is-focus');
    const glide = (el, pts, ms, base) => el.animate(pts.map(p => ({ transform: shift(el, pts[0], p, base) })), { duration: ms, easing: 'cubic-bezier(.45, 0, .25, 1)', fill: 'forwards' });
    const arrive = () => {
      if (st.arrived || !st.routed) return;
      st.arrived = true;
      const l = view('live');
      glide(q('[data-bagm]', l), ARC, 2300, 'translate(-7px, -50%)');
      glide(q('[data-mem]', l), WALK, 1900, 'translate(-50%, -50%)');
      const bar = q('.bc-bb-track', l).offsetWidth;
      q('[data-bb]', l).style.transform = `scaleX(${93 / 56})`; q('[data-bbt]', l).style.transform = `translate(calc(-50% + ${bar * .37}px), -50%)`;
      later(() => {
        q('.bc-ev.is-pending', l).classList.add('is-in');
        q('[data-lbag]', l).classList.add('is-arrived'); q('[data-lbag-s]', l).textContent = 'On Belt 8 · pickup side';
        q('[data-me-d]', l).textContent = 'at Belt 8'; q('[data-bag-d]', l).textContent = 'on Belt 8';
        q('[data-me-s]', l).textContent = 'At Belt 8 · pickup side'; q('[data-me-m]', l).textContent = '0 m';
        q('.bc-bb-eta small', l).textContent = 'Arrived';
        if (st.view === 'live') now(NOW.arrived);
      }, 2300);
    };

    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.innerHTML = home;
      Object.assign(st, { view: null, redir: false, opened: false, routed: false, picked: false, belt: false, shared: false, arrived: false });
      const gaps = n => Math.round(120 * (1 - Math.pow(.62, n))) + 'ms';
      qa('.bc-view').forEach(v => [...v.children].forEach((c, n) => c.style.setProperty('--rd', gaps(n))));
      go('trips', false);
      if (auto()) later(redirect, 1200);
    };

    root.addEventListener('click', e => {
      const t = e.target;
      const nav = t.closest('[data-nav]');
      if (nav) {
        e.preventDefault();
        if (nav.dataset.nav === 'trips' && st.arrived) {   // Trips starts over once the bag is on the belt: the screen settles to the very first frame
          const was = view(st.view);
          const clone = was.cloneNode(true);
          reset();
          clone.classList.add('is-out'); view('trips').before(clone); later(() => clone.remove(), 280);
          const tr = view('trips'); run(tr, 'is-enter'); later(() => tr.classList.remove('is-enter'), 820);
          return;
        }
        return go(nav.dataset.nav);
      }
      if (t.closest('[data-toast]')) return openToast();
      if (t.closest('[data-use]')) return openConfirm();
      if (t.closest('[data-confirm]')) return confirm();
      if (t.closest('[data-modal="confirm"] .bc-ghost')) { const b = view('baggage'); q('[data-scrim]', b).classList.remove('is-in'); q('[data-modal="confirm"]', b).classList.remove('is-in'); return; }
      if (t.closest('[data-redirect]')) return pick();
      if (t.closest('[data-share-open]')) return openShare();
      if (t.closest('[data-toggle="belt"]')) return toggleBelt();
      if (t.closest('[data-send]')) return send();
      if (t.closest('[data-modal="share"] .bc-x')) { const d = view('details'); q('[data-scrim]', d).classList.remove('is-in'); q('[data-modal="share"]', d).classList.remove('is-in'); return; }
      if (t.closest('[data-focus8]')) return focus8();
    });
    root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-toast]')) { e.preventDefault(); openToast(); } });

    root.bc = { go, redirect, openToast, openConfirm, confirm, pick, openShare, toggleBelt, send, focus8, arrive, reset, state: st, manual: false };
    reset();
  };

  document.querySelectorAll('.bc[data-live]').forEach(mount);
})();
