(() => {
  const copyTask = document.querySelector(".copy-task");
  const prompt = document.getElementById("practice-prompt");
  if (copyTask && prompt) {
    const label = copyTask.textContent;
    let reset;
    copyTask.addEventListener("click", async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(prompt.textContent);
        copyTask.textContent = copyTask.dataset.copied;
      } catch {
        window.getSelection()?.selectAllChildren(prompt);
        copyTask.textContent = copyTask.dataset.manual;
      }
      reset = setTimeout(() => { copyTask.textContent = label; }, 3000);
    });
  }

  const stage = document.querySelector("[data-stage]");
  if (stage) {
    const img = stage.querySelector("[data-stage-img]");
    const caption = stage.querySelector("[data-stage-caption]");
    const stageBtn = stage.querySelector("[data-zoomable]");
    const panel = stage.querySelector('[role="tabpanel"]');
    const tabs = Array.from(stage.querySelectorAll("[data-shot]"));

    const activateTab = (tab, moveFocus = false) => {
      tabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", isCurrent ? "true" : "false");
        t.setAttribute("tabindex", isCurrent ? "0" : "-1");
      });
      const label = tab.dataset.alt || tab.textContent.trim();
      if (img) {
        img.src = tab.dataset.shot;
        img.alt = label;
      }
      if (stageBtn) {
        const prefix = stageBtn.dataset.zoomPrefix || "Enlarge screenshot";
        stageBtn.setAttribute("aria-label", `${prefix}: ${label}`);
      }
      if (caption) {
        caption.textContent = tab.dataset.caption || "";
      }
      if (panel) {
        panel.setAttribute("aria-labelledby", tab.id);
      }
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.setAttribute("tabindex", tab.classList.contains("active") ? "0" : "-1");
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = -1;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex >= 0) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const backgroundRegions = Array.from(document.querySelectorAll("header, main, footer"));
  let lastTrigger = null;

  const openLightbox = (src, alt, trigger) => {
    if (!lightbox || !lightboxImg) return;
    lastTrigger = trigger || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = alt || "";
    backgroundRegions.forEach((el) => { el.inert = true; });
    lightbox.hidden = false;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeBtn?.focus());
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    backgroundRegions.forEach((el) => { el.inert = false; });
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  document.querySelectorAll("[data-zoomable]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      if (img) openLightbox(img.src, img.alt, trigger);
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox?.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      closeBtn?.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });
})();
