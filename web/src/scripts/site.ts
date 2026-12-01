// Site-wide progressive enhancements. Every page works without JavaScript;
// this adds menus, reveal animations, counters, video modal, lightbox and form submission.

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function header() {
  const h = $('[data-header]');
  if (!h) return;
  const onScroll = () => h.classList.toggle('scrolled', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Desktop dropdowns
  const btns = $$<HTMLButtonElement>('[data-menu-btn]');
  const closeAll = (except?: HTMLButtonElement) =>
    btns.forEach((b) => {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling?.classList.remove('open');
    });
  btns.forEach((b) => {
    const menu = b.nextElementSibling as HTMLElement;
    const item = b.parentElement!;
    const open = (v: boolean) => { b.setAttribute('aria-expanded', String(v)); menu.classList.toggle('open', v); };
    b.addEventListener('click', () => { const v = b.getAttribute('aria-expanded') !== 'true'; closeAll(b); open(v); });
    item.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) { closeAll(b); open(true); } });
    item.addEventListener('mouseleave', () => { if (matchMedia('(hover: hover)').matches) open(false); });
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget as Node)) open(false); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.has-menu')) closeAll(); });

  // Mobile nav
  const t = $<HTMLButtonElement>('[data-mobile-toggle]');
  const m = $('[data-mobile-nav]');
  t?.addEventListener('click', () => {
    const v = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', String(v));
    t.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    m!.hidden = !v;
    document.body.style.overflow = v ? 'hidden' : '';
    h.classList.toggle('scrolled', v || scrollY > 8);
  });
}

function reveal() {
  const els = $$('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  if (!('IntersectionObserver' in window) || reduced) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((e) => io.observe(e));
}

// Numbers are rendered in the HTML; this only animates them up from zero when they scroll into view.
function counters() {
  if (reduced || !('IntersectionObserver' in window)) return;
  const els = $$('[data-count]');
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target as HTMLElement;
    const final = el.textContent ?? '';
    const m = final.match(/[\d,]+/);
    if (!m) return;
    const target = Number(m[0].replace(/,/g, ''));
    const fmt = (n: number) => final.replace(m[0], m[0].includes(',') ? n.toLocaleString('en-US') : String(n));
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step); else el.textContent = final;
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  // Wait for the opening animation to lift before counting the hero numbers.
  const wait = document.documentElement.classList.contains('has-intro') ? 2300 : 0;
  setTimeout(() => els.forEach((e) => io.observe(e)), wait);
}

function video() {
  const dlg = $<HTMLDialogElement>('[data-video-modal]');
  const frame = $('[data-video-frame]');
  if (!dlg || !frame) return;
  $$<HTMLElement>('[data-video]').forEach((b) => b.addEventListener('click', (e) => {
    e.preventDefault();
    const id = b.dataset.video;
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Mankatha: watch our story" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    dlg.showModal();
  }));
  const close = () => { dlg.close(); };
  dlg.addEventListener('close', () => { frame.innerHTML = ''; });
  $('[data-close]', dlg)?.addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
}

function lightbox() {
  const dlg = $<HTMLDialogElement>('[data-lightbox]');
  if (!dlg) return;
  const img = $<HTMLImageElement>('[data-lb-img]', dlg)!;
  const cap = $('[data-lb-cap]', dlg)!;
  let items: HTMLAnchorElement[] = [];
  let i = 0;
  const show = () => {
    const a = items[i];
    img.src = a.href;
    img.alt = a.dataset.alt ?? '';
    cap.textContent = a.dataset.alt ?? '';
  };
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-lb]');
    if (!a) return;
    e.preventDefault();
    items = $$<HTMLAnchorElement>(`a[data-lb="${a.dataset.lb}"]`).filter((x) => x.offsetParent !== null);
    i = Math.max(0, items.indexOf(a));
    show();
    dlg.showModal();
  });
  const go = (d: number) => { i = (i + d + items.length) % items.length; show(); };
  $('[data-prev]', dlg)?.addEventListener('click', () => go(-1));
  $('[data-next]', dlg)?.addEventListener('click', () => go(1));
  $('[data-close]', dlg)?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
}

function filters() {
  $$('[data-filter-group]').forEach((g) => {
    const target = document.getElementById(g.dataset.filterGroup!);
    if (!target) return;
    $$<HTMLButtonElement>('button[data-filter]', g).forEach((b) => b.addEventListener('click', () => {
      $$('button[data-filter]', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter;
      $$<HTMLElement>('[data-cat]', target).forEach((el) => { el.hidden = f !== 'All' && el.dataset.cat !== f; });
    }));
  });
}

function carousel() {
  $$('[data-carousel]').forEach((wrap) => {
    const track = $('[data-track]', wrap)!;
    const by = () => (track.firstElementChild as HTMLElement)?.offsetWidth + 20 || 300;
    $('[data-car-prev]', wrap)?.addEventListener('click', () => track.scrollBy({ left: -by(), behavior: 'smooth' }));
    $('[data-car-next]', wrap)?.addEventListener('click', () => track.scrollBy({ left: by(), behavior: 'smooth' }));
  });
}

function forms() {
  $$<HTMLFormElement>('form[data-endpoint]').forEach((form) => {
    // Live character counters
    $$<HTMLTextAreaElement>('textarea[maxlength]', form).forEach((ta) => {
      const out = form.querySelector(`[data-count-for="${ta.name}"]`);
      const upd = () => { if (out) out.textContent = `${ta.value.length}/${ta.maxLength}`; };
      ta.addEventListener('input', upd); upd();
    });
    // "Other" amount toggle
    $$<HTMLInputElement>('input[name="Amount"]', form).forEach((r) => r.addEventListener('change', () => {
      const other = $<HTMLElement>('[data-other-amount]', form);
      if (other) other.hidden = r.value !== 'Other';
    }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const status = $<HTMLElement>('[data-status]', form)!;
      const btn = $<HTMLButtonElement>('button[type="submit"]', form)!;
      const data = new FormData(form);

      // Fold extra fields into Subject/Message so the existing Google Sheets receive them.
      const kind = form.dataset.kind;
      const extras: string[] = [];
      const take = (k: string, label = k) => { const v = String(data.get(k) ?? '').trim(); data.delete(k); if (v) extras.push(`${label}: ${v}`); return v; };
      if (kind === 'contact') {
        const interest = take('Interest', 'Interested in');
        take('Country');
        if (!String(data.get('Subject') ?? '').trim() && interest) data.set('Subject', interest);
      }
      if (kind === 'careers') { take('Area', 'Area of interest'); }
      if (kind === 'volunteer') { const h = data.getAll('Help').join(', '); data.delete('Help'); if (h) extras.push(`Wants to help with: ${h}`); }
      if (kind === 'pledge') {
        const pick = (k: string) => { const v = String(data.get(k) ?? '').trim(); data.delete(k); return v; };
        let amt = pick('Amount');
        const other = pick('OtherAmount');
        if (amt === 'Other') amt = other ? `Rs. ${Number(other).toLocaleString('en-US')}` : 'amount to be discussed';
        const country = pick('Country');
        data.set('Subject', `Donation pledge – ${amt}`);
        extras.push(`Pledge: ${amt}`);
        if (country) extras.push(`From: ${country}`);
      }
      if (extras.length) data.set('Message', `${extras.join(' · ')}\n\n${data.get('Message') ?? ''}`.trim());

      btn.disabled = true;
      const label = btn.innerHTML;
      btn.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';
      try {
        // Apps Script web apps don't return CORS headers, so the response can't be read.
        // A completed request (no network error) means the submission was delivered.
        await fetch(form.dataset.endpoint!, { method: 'POST', body: data, mode: 'no-cors' });
        form.reset();
        $$<HTMLTextAreaElement>('textarea', form).forEach((t) => t.dispatchEvent(new Event('input')));
        const ok = $<HTMLElement>('[data-success]', form.parentElement!);
        if (ok) { form.hidden = true; ok.hidden = false; ok.focus(); }
        else { status.classList.add('ok'); status.textContent = 'Thank you — your message has been sent.'; }
      } catch {
        status.classList.add('err');
        status.textContent = 'Sorry, something went wrong. Please try again, or WhatsApp us on +94 77 116 4071.';
      } finally {
        btn.disabled = false;
        btn.innerHTML = label;
      }
    });
  });
}

function accordions() {
  // Native <details>; only close siblings when the group asks for it.
  $$('[data-accordion-single]').forEach((g) => {
    $$<HTMLDetailsElement>('details', g).forEach((d) => d.addEventListener('toggle', () => {
      if (d.open) $$<HTMLDetailsElement>('details', g).forEach((o) => { if (o !== d) o.open = false; });
    }));
  });
}

// Thin colourful bar showing how far down the page you are, plus gentle parallax on [data-parallax].
function scrollFx() {
  const bar = $('[data-progress]');
  const par = reduced ? [] : $$<HTMLElement>('[data-parallax]');
  if (!bar && !par.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar?.style.setProperty('--p', String(max > 0 ? Math.min(1, scrollY / max) : 0));
    par.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const speed = Number(el.dataset.parallax) || 0.12;
      const offset = (r.top + r.height / 2 - innerHeight / 2) * -speed;
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  update();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
}

// Subtle 3D tilt with a moving glare on [data-tilt] cards (mouse/pen only).
function tilt() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 6;
    if (!$('.glare', el)) { const g = document.createElement('span'); g.className = 'glare'; el.append(g); }
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.classList.add('tilting');
      el.style.setProperty('--ry', `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

// Opening animation on the home page: tidy up when it ends, and let visitors skip it.
function intro() {
  const h = document.documentElement;
  const el = $('[data-intro]');
  if (!el || !h.classList.contains('has-intro')) { el?.remove(); return; }
  const finish = () => { h.classList.remove('has-intro'); el.remove(); };
  el.addEventListener('animationend', (e) => { if (e.target === el && e.animationName === 'introLift') finish(); });
  const skip = () => {
    if (el.classList.contains('skip')) return;
    h.style.setProperty('--intro-delay', '0.35s');
    el.classList.add('skip');
  };
  el.addEventListener('click', skip);
  addEventListener('keydown', skip, { once: true });
  addEventListener('wheel', skip, { once: true, passive: true });
  addEventListener('touchmove', skip, { once: true, passive: true });
}

export function init() {
  intro();
  header(); reveal(); counters(); video(); lightbox(); filters(); carousel(); forms(); accordions(); scrollFx(); tilt();
}
