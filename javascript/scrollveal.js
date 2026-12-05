const defaultProps = {
  easing: "cubic-bezier(0.5, 0, 0, 1)",
  distance: "24px",
  origin: "bottom",
  duration: 550,
  desktop: true,
  mobile: true,
};

// Bagian Hero
ScrollReveal().reveal(".hero-content", {
  ...defaultProps,
  delay: 80,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".hero-panel", {
  ...defaultProps,
  delay: 180,
  origin: window.innerWidth > 768 ? "right" : "bottom",
});
ScrollReveal().reveal(".scroll-down-link", {
  ...defaultProps,
  delay: 350,
  origin: "top",
});

// Bagian About & Skills
ScrollReveal().reveal(".section-header", {
  ...defaultProps,
  delay: 100,
  distance: "16px",
});
ScrollReveal().reveal(".about-wrapper__image", {
  ...defaultProps,
  delay: 150,
  scale: 0.95,
});
ScrollReveal().reveal(".about-wrapper__info", {
  ...defaultProps,
  delay: 200,
  origin: window.innerWidth > 768 ? "right" : "bottom",
});
ScrollReveal().reveal(".skill-category", {
  ...defaultProps,
  delay: 120,
  interval: 90,
});

// Bagian Projects
ScrollReveal().reveal(".project-wrapper__text", {
  ...defaultProps,
  delay: 120,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".project-wrapper__image", {
  ...defaultProps,
  delay: 180,
  scale: 0.96,
  origin: window.innerWidth > 768 ? "right" : "bottom",
});

// Bagian Services Banner & Contact
ScrollReveal().reveal(".services-banner", {
  ...defaultProps,
  delay: 120,
});
ScrollReveal().reveal(".social-links a", {
  ...defaultProps,
  delay: 120,
  interval: 70,
});
