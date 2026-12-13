document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Light / Dark Theme Toggle
  const themeBtn = document.getElementById("theme-switch");
  const themeLabel = document.getElementById("theme-label");

  function setTheme(mode) {
    if (mode === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      themeLabel.textContent = "Light";
    } else {
      document.documentElement.removeAttribute("data-theme");
      themeLabel.textContent = "Dark";
    }
    localStorage.setItem("renazo-theme", mode);
  }

  const savedTheme = localStorage.getItem("renazo-theme") || "light";
  setTheme(savedTheme);

  themeBtn?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "light" : "dark");
  });

  // 3. Scroll-Spy for Floating Pill Navbar
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".section-block");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -50% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));

  // 4. Gallery Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.remove("hidden");
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });

  // 5. Interactive Cursor-Reactive Dot Matrix Background
  const canvas = document.getElementById("dot-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  resize();

  function renderDots() {
    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const spacing = 34;

    for (let x = spacing / 2; x < w; x += spacing) {
      for (let y = spacing / 2; y < h; y += spacing) {
        const dx = mouse.x - x;
        const dy = mouse.y - y;
        const dist = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - dist / 140);

        const radius = 1.1 + influence * 2.1;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle =
          influence > 0.05
            ? isDark
              ? `rgba(224, 122, 84, ${0.18 + influence * 0.45})`
              : `rgba(194, 89, 52, ${0.18 + influence * 0.45})`
            : isDark
            ? "rgba(245, 242, 235, 0.07)"
            : "rgba(28, 25, 23, 0.08)";
        ctx.fill();
      }
    }
    requestAnimationFrame(renderDots);
  }

  renderDots();
});