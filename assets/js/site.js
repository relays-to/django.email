(() => {
  "use strict";

  const root = document.documentElement;
  const themeKey = "django-email-theme";
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#0f0d14" : "#ffffff");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      button.setAttribute("aria-pressed", String(isDark));
    });
  };

  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem(themeKey);
  } catch {
    storedTheme = null;
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(storedTheme || (prefersDark ? "dark" : "light"));

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = root.classList.contains("dark") ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(themeKey, nextTheme);
      } catch {
        // Storage can be unavailable in private modes. The toggle still works.
      }
    });
  });

  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      const block = button.closest(".code-block, .code-window, .cta-code");
      const code = block?.querySelector("pre code");
      if (!code) return;

      const text = code.textContent;
      const label = button.querySelector(".copy-label");
      const previousLabel = label?.textContent || "Copy";

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        button.classList.add("is-copied");
        if (label) label.textContent = "Copied";
      } catch {
        if (label) label.textContent = "Press Ctrl+C";
      }

      window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (label) label.textContent = previousLabel;
      }, 1600);
    });
  });

  const progressBar = document.querySelector(".progress-bar");
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };

  if (progressBar) {
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  const tocLinks = Array.from(document.querySelectorAll("[data-toc-link]"));
  const sections = Array.from(document.querySelectorAll(".article > section[id]"));

  if (tocLinks.length && sections.length) {
    const setActive = (id) => {
      tocLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const updateActive = () => {
      const offset = 130;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top - offset <= 0) {
          current = section.id;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
  }

  document.querySelectorAll(".toc-mobile a, .toc-list a").forEach((link) => {
    link.addEventListener("click", () => {
      const details = link.closest(".toc-mobile");
      if (details) details.removeAttribute("open");
    });
  });
})();
