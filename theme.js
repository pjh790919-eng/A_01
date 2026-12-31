(function () {
  const STORAGE_KEY = "qc-intro-theme";

  function getStoredTheme() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
    return null;
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getTheme() {
    return getStoredTheme() ?? getSystemTheme();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateToggle(theme);
  }

  function updateToggle(theme) {
    const button = document.getElementById("theme-toggle");
    if (!button) {
      return;
    }
    const isDark = theme === "dark";
    button.textContent = isDark ? "라이트 모드" : "다크 모드";
    button.setAttribute(
      "aria-label",
      isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
    );
    button.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  function init() {
    const theme =
      document.documentElement.getAttribute("data-theme") || getTheme();
    document.documentElement.setAttribute("data-theme", theme);
    updateToggle(theme);

    const button = document.getElementById("theme-toggle");
    button?.addEventListener("click", () => {
      const current =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();