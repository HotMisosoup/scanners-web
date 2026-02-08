function flipRotationOnly(selector) {
  const images = document.querySelectorAll(selector);
  let flipped = false;

  setInterval(() => {
    images.forEach(img => {
      img.style.transition = "none";
      img.style.transform = flipped ? "rotate(-5deg)" : "rotate(5deg)";
    });
    flipped = !flipped;
  }, 1000);
}

function flipRotationOnlyBiggerOne(selector) {
  const images = document.querySelectorAll(selector);
  let flipped = false;

  setInterval(() => {
    images.forEach(img => {
      img.style.transition = "none";
      img.style.transform = flipped ? "rotate(5deg)" : "rotate(-5deg)";
    });
    flipped = !flipped;
  }, 1000);
}

flipRotationOnly(".image-18");
flipRotationOnlyBiggerOne(".image-19");

gsap.to(".image-7", {
  keyframes: [
    { rotation: -5, scale: 1, duration: 0.8, ease: "power1.inOut" },
    { rotation: 5, scale: 1.05, duration: 0.8, ease: "power1.inOut" },
    { rotation: -5, scale: 1, duration: 0.8, ease: "power1.inOut" },
    { rotation: 5, scale: "+=0" , duration: 0.8, ease: "power1.inOut" },
  ],
  repeat: -1,
  ease: "power1.inOut"
});

gsap.to(".image-4", {
  keyframes: [
    { rotation: -10, duration: 0.8, ease: "power1.inOut" },
    { rotation: 8, duration: 0.8, ease: "power1.inOut" },
    { rotation: -5, duration: 0.8, ease: "power1.inOut" },
    { rotation: 6, duration: 0.8, ease: "power1.inOut" },
    { rotation: -20, duration: 0.8, ease: "power1.inOut" }
  ],
  repeat: -1
});

gsap.utils.toArray(".navbar img").forEach(logo => {
  logo.addEventListener("mouseenter", () => {
    gsap.to(logo, {
      rotation: 360,
      duration: 1.5,
      ease: "power2.inOut"
    });
  });
  logo.addEventListener("mouseleave", () => {
    gsap.to(logo, {
      rotation: 0,
      duration: 1.5,
      ease: "power2.inOut"
    });
  });
});
