const tiltElements = document.querySelectorAll(".rounded");
if (tiltElements.length > 0 && typeof VanillaTilt !== "undefined") {
  VanillaTilt.init(tiltElements, {
    max: 3,
    speed: 450,
    scale: 1.02,
    glare: true,
    "max-glare": 0.14,
  });
}
