document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Theme Toggle (Dark / Light)
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  themeToggle?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // 3. Mobile Navigation Toggle
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  hamburger?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("open");
      hamburger?.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Hero API Card Tabs (JSON vs Summary)
  const apiTabs = document.querySelectorAll(".api-tab");
  const jsonTab = document.getElementById("tab-json");
  const summaryTab = document.getElementById("tab-summary");

  apiTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      apiTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const target = tab.getAttribute("data-tab");
      jsonTab?.classList.toggle("active", target === "json");
      summaryTab?.classList.toggle("active", target === "summary");
    });
  });

  // 5. Generic Filter Helper (Skills & Projects)
  function setupFilter(buttonAttr, cardSelector, cardAttr) {
    const buttons = document.querySelectorAll(`[${buttonAttr}]`);
    const cards = document.querySelectorAll(cardSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute(buttonAttr);
        cards.forEach((card) => {
          const categories = (card.getAttribute(cardAttr) || "").split(" ");
          const match = filter === "all" || categories.includes(filter);
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }

  setupFilter("data-skill-filter", ".skill-card", "data-category");
  setupFilter("data-project-filter", ".project-card", "data-stack");

  // 6. Toast Helper
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // 7. Copy Email Button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.getAttribute("data-email") || "youremail@example.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied: ${email}`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // 8. Contact Form (Mailto Handler)
  const contactForm = document.getElementById("contact-form");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();
    const targetEmail = document.getElementById("email-display")?.textContent.trim() || "youremail@example.com";

    const subject = encodeURIComponent(`Job Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
  });

  // 9. Active Nav Link on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  });
});
