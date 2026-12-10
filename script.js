gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Smooth scrolling ---------- */
const lenis = new Lenis({ lerp: 0.09 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: id === '#work' ? 0 : -20, duration: 1.6 });
  });
});

/* ---------- Preloader → hero intro ---------- */
function intro() {
  lenis.start();
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.to('.loader', { yPercent: -100, duration: 1.1, ease: 'power4.inOut' })
    .from('.line__inner', { yPercent: 115, duration: 1.3, stagger: 0.12 }, '-=0.5')
    .from('.reveal', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, '-=0.9')
    .from('.nav', { y: -30, opacity: 0, duration: 0.9 }, '-=0.9')
    .set('.loader', { display: 'none' });
}

if (reduced) {
  document.querySelector('.loader').style.display = 'none';
  lenis.start();
} else {
  const count = document.querySelector('.loader__count');
  const o = { v: 0 };
  gsap.to(o, {
    v: 100, duration: 1.6, ease: 'power2.inOut',
    onUpdate: () => (count.textContent = Math.round(o.v)),
    onComplete: intro
  });
}

/* ---------- Nav behaviour ---------- */
const nav = document.querySelector('.nav');
let lastY = 0;
lenis.on('scroll', ({ scroll }) => {
  nav.classList.toggle('is-scrolled', scroll > 40);
  nav.classList.toggle('is-hidden', scroll > lastY && scroll > 400);
  lastY = scroll;
});

/* ---------- Scroll progress ---------- */
gsap.to('.progress', {
  scaleX: 1, ease: 'none',
  scrollTrigger: { scrub: 0.3, start: 0, end: 'max' }
});

if (!reduced) {
  /* ---------- Split headings reveal ---------- */
  document.querySelectorAll('.split').forEach(el => {
    gsap.from(el, {
      y: 70, opacity: 0, duration: 1.2, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  /* ---------- Projects ---------- */
  gsap.utils.toArray('.project').forEach(card => {
    const media = card.querySelector('.project__media');
    const img = card.querySelector('.project__img');
    const info = card.querySelector('.project__info');

    gsap.from(media, {
      clipPath: 'inset(0 0 100% 0 round 20px)', duration: 1.4, ease: 'power4.out',
      scrollTrigger: { trigger: card, start: 'top 80%' }
    });
    gsap.from(info.children, {
      y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 70%' }
    });
    // parallax on the inner image
    gsap.fromTo(img, { yPercent: -6 }, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ---------- About / process ---------- */
  gsap.from('.about__statement', {
    y: 50, opacity: 0, duration: 1.2, ease: 'power4.out',
    scrollTrigger: { trigger: '.about', start: 'top 70%' }
  });
  gsap.from('.about__body > *', {
    y: 30, opacity: 0, duration: 1, stagger: 0.12,
    scrollTrigger: { trigger: '.about__body', start: 'top 80%' }
  });
  gsap.from('.steps li', {
    y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.steps', start: 'top 85%' }
  });
  gsap.from('.contact__mail, .contact__links a', {
    y: 30, opacity: 0, duration: 1, stagger: 0.08,
    scrollTrigger: { trigger: '.contact__mail', start: 'top 90%' }
  });

  // orb parallax
  gsap.to('.hero__orb', {
    yPercent: 30, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // marquee speeds up with scroll velocity
  const track = document.querySelector('.marquee__track');
  lenis.on('scroll', ({ velocity }) => {
    track.style.animationDuration = Math.max(10, 38 - Math.abs(velocity) * 3) + 's';
  });
}

/* ---------- Stat counters ---------- */
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count, suffix = el.dataset.suffix || '';
  if (reduced) { el.textContent = end + suffix; return; }
  const o = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => gsap.to(o, {
      v: end, duration: 1.8, ease: 'power2.out',
      onUpdate: () => (el.textContent = Math.round(o.v) + suffix)
    })
  });
});

/* ---------- Custom cursor + magnetic links ---------- */
if (fine && !reduced) {
  const cursor = document.querySelector('.cursor');
  const label = cursor.querySelector('.cursor__label');
  const x = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener('mousemove', e => { x(e.clientX); y(e.clientY); });

  document.querySelectorAll('[data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => { label.textContent = el.dataset.cursor; cursor.classList.add('is-view'); });
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-view'));
  });

  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-link'));
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-link');
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.4)' });
    });
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.3,
        y: (e.clientY - r.top - r.height / 2) * 0.3,
        duration: 0.4
      });
    });
  });
}
