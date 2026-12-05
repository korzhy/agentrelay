(() => {
  const root = document.documentElement;
  const siteRoot = new URL(".", document.currentScript.src);
  const preferenceKey = `showcase-theme:${siteRoot.pathname}`;
  const modes = ["system", "light", "dark"];
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const messages = root.lang === "ru" ? {
    current: { system: "Системная тема", light: "Светлая тема", dark: "Тёмная тема" },
    next: { system: "Следовать системе", light: "Включить светлую", dark: "Включить тёмную" },
  } : {
    current: { system: "System theme", light: "Light theme", dark: "Dark theme" },
    next: { system: "Follow system", light: "Switch to light", dark: "Switch to dark" },
  };
  const icons = {
    system: "M4 5h16v11H4z M8 20h8 m-4-4v4",
    light: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M12 2v2 m0 16v2 M2 12h2 m16 0h2 M5 5l1.5 1.5 m11 11L19 19 M19 5l-1.5 1.5 m-11 11L5 19",
    dark: "M20.7 14.5A9 9 0 0 1 9.5 3.3 9 9 0 1 0 20.7 14.5Z",
  };
  let theme = "system";

  try {
    const saved = localStorage.getItem(preferenceKey) ?? localStorage.getItem("showcase-theme:/agent-relay-downloads/");
    if (modes.includes(saved)) theme = saved;
  } catch {
    // A blocked storage API leaves system mode available.
  }
  root.dataset.theme = theme;

  function nextTheme() {
    const activeSystemTheme = systemTheme.matches ? "dark" : "light";
    const opposite = systemTheme.matches ? "light" : "dark";
    if (theme === "system") return opposite;
    return theme === opposite ? activeSystemTheme : "system";
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    const icon = button.querySelector("path");

    function render() {
      root.dataset.theme = theme;
      icon.setAttribute("d", icons[theme]);
      const label = `${messages.current[theme]}. ${messages.next[nextTheme()]}`;
      button.setAttribute("aria-label", label);
      button.title = label;
    }

    button.addEventListener("click", () => {
      theme = nextTheme();
      try {
        localStorage.setItem(preferenceKey, theme);
      } catch {
        // Keep the manual setting for this page when storage is unavailable.
      }
      render();
    });
    systemTheme.addEventListener("change", render);
    render();
    button.hidden = false;
  });
})();
