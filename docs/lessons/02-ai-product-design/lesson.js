(() => {
  const toolbar = document.querySelector("[data-toolbar]");
  const viewButtons = Array.from(toolbar.querySelectorAll("[data-set-view]"));
  const sectionLinks = Array.from(document.querySelectorAll("[data-section-link]"));
  const disclosures = Array.from(document.querySelectorAll("main details"));
  let printStates;

  function selectView(view) {
    document.documentElement.dataset.view = view;
    viewButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.setView === view));
    });
  }

  function openLinkedDetails(hash) {
    const target = document.getElementById(hash.slice(1));
    for (let disclosure = target?.closest("details"); disclosure; disclosure = disclosure.parentElement.closest("details")) {
      disclosure.open = true;
    }
    return target;
  }

  function markSection() {
    const section = openLinkedDetails(location.hash)?.closest("main > section");
    sectionLinks.forEach(link => {
      if (section && link.hash === "#" + section.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  viewButtons.forEach(button => {
    button.addEventListener("click", () => selectView(button.dataset.setView));
  });
  document.addEventListener("click", event => {
    const link = event.target.closest?.('a[href^="#"]');
    if (link) openLinkedDetails(link.hash);
  });
  toolbar.querySelector("[data-print]").addEventListener("click", () => window.print());
  window.addEventListener("hashchange", markSection);
  window.addEventListener("beforeprint", () => {
    printStates ??= disclosures.map(detail => detail.open);
    disclosures.forEach(detail => { detail.open = true; });
  });
  window.addEventListener("afterprint", () => {
    if (!printStates) return;
    disclosures.forEach((detail, index) => { detail.open = printStates[index]; });
    printStates = undefined;
  });

  toolbar.hidden = false;
  markSection();
})();
