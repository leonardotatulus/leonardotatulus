const defaultProps = {
  easing: "cubic-bezier(0.5, 0, 0, 1)",
  distance: "24px",
  origin: "bottom",
  duration: 600,
  desktop: true,
  mobile: true,
};
// Hero Section
ScrollReveal().reveal(".hero-title", {
  ...defaultProps,
  delay: 100,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".name", {
  ...defaultProps,
  distance: "0px",
  delay: 200,
  scale: 0.96,
});
ScrollReveal().reveal(".hero-cta", {
  ...defaultProps,
  delay: 300,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});
ScrollReveal().reveal(".scroll-down-link", {
  ...defaultProps,
  delay: 450,
  origin: "top",
});

/* About Section */
ScrollReveal().reveal(".section-title", {
  ...defaultProps,
  delay: 150,
  distance: "0px",
});
ScrollReveal().reveal(".about-wrapper__image", {
  ...defaultProps,
  delay: 200,
  scale: 0.94,
});

ScrollReveal().reveal(".about-wrapper__info", {
  ...defaultProps,
  delay: 250,
  distance: "40px",
  origin: window.innerWidth > 768 ? "left" : "bottom",
});

/* Projects Section */
ScrollReveal().reveal(".project-wrapper__text", {
  ...defaultProps,
  delay: 150,
  origin: window.innerWidth > 768 ? "left" : "bottom",
});

ScrollReveal().reveal(".project-wrapper__image", {
  ...defaultProps,
  delay: 200,
  scale: 0.95,
  origin: window.innerWidth > 768 ? "right" : "bottom",
});

/* Contact Section */
ScrollReveal().reveal(".social-links a", {
  ...defaultProps,
  delay: 150,
  interval: 80,
});
