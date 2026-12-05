(() => {
  const scriptUrl = document.currentScript.src;
  const siteRoot = new URL(".", scriptUrl);
  const preferenceKey = `showcase-language:${siteRoot.pathname}`;
  const current = new URL(window.location.href);

  function readPreference() {
    try {
      return localStorage.getItem(preferenceKey) ?? localStorage.getItem("showcase-language:/agent-relay-downloads/");
    } catch {
      return null;
    }
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-language]");
    if (!link) return;

    try {
      localStorage.setItem(preferenceKey, link.dataset.language);
    } catch {
      // The language link still works when storage is unavailable.
    }
  });

  // An explicit language link takes priority over saved and browser preferences.
  if (document.documentElement.lang === "ru" || current.searchParams.get("lang") === "en") return;

  const browserLanguage = (navigator.languages || [navigator.language])
    .map(tag => tag.toLowerCase().split("-")[0])
    .find(language => language === "en" || language === "ru");
  if ((readPreference() || browserLanguage) !== "ru") return;

  const russianPage = new URL("ru/", siteRoot);
  russianPage.search = current.search;
  russianPage.hash = current.hash;
  window.location.replace(russianPage.href);
})();
