// bouton de redirection
const playRedirection = document.querySelectorAll(".play-game");
playRedirection.forEach(playButton => {
  playButton.addEventListener("click", () => {
    window.location = "#play-now-button";
  })
})

// Animation d'apparition au scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observer les éléments à animer
document.querySelectorAll(".feature-card, .location-card").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Interaction avec les boutons
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", function () {
    // Animation de click
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
      this.style.transform = "";
    }, 150);
  });
});

// Smooth scroll pour la navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Parallax léger pour le héros
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  hero.style.transform = `translateY(${scrolled * 0.5}px)`;
});
