gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling
const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
lenis.on('scroll', ScrollTrigger.update);

// Hero intro
gsap.from('.hero h1', { y: 80, opacity: 0, duration: 1.2, ease: 'power4.out' });

// Fade up each project card as it enters the viewport
gsap.utils.toArray('.project-card').forEach(card => {
  gsap.from(card, {
    y: 60, opacity: 0, duration: 1,
    scrollTrigger: { trigger: card, start: 'top 85%' }
  });
});
