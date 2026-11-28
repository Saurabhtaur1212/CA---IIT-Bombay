const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Subtle pointer parallax for the hero interface.
const visual = document.querySelector(".hero-visual");
if (visual && window.matchMedia("(pointer:fine)").matches) {
  visual.addEventListener("mousemove", (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    visual.style.transform = `translate(${x * 7}px, ${y * 7}px)`;
  });
  visual.addEventListener("mouseleave", () => {
    visual.style.transform = "";
  });
}
