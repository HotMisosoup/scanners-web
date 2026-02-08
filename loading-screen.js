document.addEventListener("DOMContentLoaded", () => {
  // Create loading screen
  const loadingScreen = document.createElement("div");
  loadingScreen.id = "loading-screen";
  loadingScreen.style.position = "fixed";
  loadingScreen.style.top = "0";
  loadingScreen.style.left = "0";
  loadingScreen.style.width = "100%";
  loadingScreen.style.height = "100vh";
  loadingScreen.style.backgroundColor = "#0E1A28";
  loadingScreen.style.display = "flex";
  loadingScreen.style.justifyContent = "center";
  loadingScreen.style.alignItems = "center";
  loadingScreen.style.zIndex = "9999";
  loadingScreen.style.overflow = "hidden";

  // Create magnifying glass image
  const magnifier = document.createElement("img");
  magnifier.src = "https://i.postimg.cc/T3Wkn2Cn/Mag.png";
  magnifier.style.width = "200px";
  magnifier.style.height = "auto";
  magnifier.style.transform = "scale(0)"; // Start at 0% size
  magnifier.className = "loading-magnifier";
  loadingScreen.appendChild(magnifier);

  // Disable scrolling
  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";

  // Add loading screen to body
  document.body.appendChild(loadingScreen);

  // GSAP animation: Zoom in from 0% to 100% first, then loop
  gsap.to(".loading-magnifier", {
    scale: 1, // Zoom to 100%
    duration: 0.75,
    ease: "power2.out",
    onComplete: () => {
      // Start loop animation after zoom-in
      gsap.to(".loading-magnifier", {
        keyframes: [
          { x: "+=20", y: "-=10", rotation: "+=10", duration: 0.6, ease: "power1.inOut" },
          { x: "+=10", y: "+=20", rotation: "+=10", duration: 0.6, ease: "power1.inOut" },
          { x: "-=20", y: "+=10", rotation: "-=10", duration: 0.6, ease: "power1.inOut" },
          { x: "-=10", y: "-=20", rotation: "-=10", duration: 0.6, ease: "power1.inOut" },
        ],
        repeat: 1,
        onComplete: () => {
          // Slide out loading screen
          gsap.to(loadingScreen, {
            y: "-100%",
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
              // Remove loading screen and restore scrolling
              loadingScreen.remove();
              document.body.style.overflow = "";
              document.documentElement.style.overflow = "";
            },
          });
        },
      });
    },
  });
});