(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const navPanel = document.querySelector("#primary-navigation");
  const themeButton = document.querySelector(".theme-toggle");
  const themeLabel = document.querySelector(".theme-label");
  const themeIcon = document.querySelector(".theme-icon");
  const year = document.querySelector("#year");

  function trackPrimaryAction(action) {
    // Simulated telemetry only. No analytics data leaves this browser.
    console.info("[Analytics] Prodesk IT primary action:", action);
  }

  if (year) year.textContent = String(new Date().getFullYear());

  if (menuButton && navPanel) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "Open navigation menu" : "Close navigation menu");
      navPanel.classList.toggle("is-open", !open);
      trackPrimaryAction(open ? "close navigation" : "open navigation");
    });
    navPanel.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navPanel.classList.remove("is-open");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && navPanel.classList.contains("is-open")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        navPanel.classList.remove("is-open");
        menuButton.focus();
      }
    });
  }

  if (themeButton) themeButton.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark-theme");
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    if (themeLabel) themeLabel.textContent = dark ? "Dark" : "Light";
    if (themeIcon) themeIcon.textContent = dark ? "☾" : "☀";
    trackPrimaryAction(dark ? "enable dark theme" : "enable light theme");
  });

  document.querySelectorAll('a[href="#contact"]').forEach(link =>
    link.addEventListener("click", () => trackPrimaryAction("contact CTA"))
  );

  document.querySelectorAll('a[href="#top"]').forEach(link =>
    link.addEventListener("click", event => {
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", "#top");
      trackPrimaryAction("back to top");
    })
  );
})();