// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- HERO ANIMATIONS ---
const heroTimeline = gsap.timeline({ delay: 0.2 });
heroTimeline
  .from(".hero h1", {
    y: 80,
    opacity: 0,
    duration: 1.2,
    ease: "elastic.out(1,0.6)",
  })
  .from(".hero .lead", { y: 40, opacity: 0, duration: 1 }, "-=0.8")
  .from(".problem-stat", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
  .from(
    ".cta-row .btn",
    {
      scale: 0,
      opacity: 0,
      stagger: 0.2,
      duration: 0.6,
      ease: "back.out(1.7)",
    },
    "-=0.5"
  )
  .from(
    ".hero-right img",
    { scale: 0.8, opacity: 0, duration: 1.2, ease: "power3.out" },
    "-=1"
  );

// --- GENERAL SCROLL-TRIGGERED ANIMATIONS ---
// Select all elements with the class 'reveal'
const revealElements = gsap.utils.toArray(".reveal");

// Animate each element as it enters the viewport
revealElements.forEach((el) => {
  gsap.from(el, {
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%", // Start animation when the top of the element is 85% from the top of the viewport
      toggleActions: "play none none none", // Play the animation once and don't reverse
    },
  });
});

// --- BUTTON HOVER ANIMATIONS ---
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("mouseenter", () =>
    gsap.to(btn, { scale: 1.05, duration: 0.2 })
  );
  btn.addEventListener("mouseleave", () =>
    gsap.to(btn, { scale: 1, duration: 0.2 })
  );
});
