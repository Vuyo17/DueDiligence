(function () {
  const STORAGE_KEY = "miq-theme";
  const root = document.documentElement;

  function preferredTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateButtons(theme) {
    const isDark = theme === "dark";
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(isDark));
      button.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    updateButtons(theme);
  }

  window.toggleTheme = function toggleTheme() {
    const current = root.getAttribute("data-theme") || preferredTheme();
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  };

  document.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    applyTheme(savedTheme || preferredTheme());
  });
})();