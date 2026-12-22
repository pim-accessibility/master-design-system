// Tabs — padrão APG com ativação automática e roving tabindex. Uma só implementação para todo o DS.
export function iniciar(raiz = document) {
  raiz.querySelectorAll(".tabs").forEach((t) => {
    const lista = t.querySelector('[role="tablist"]');
    const tabs = [...lista.querySelectorAll('[role="tab"]')];
    const ativar = (tab, foco = true) => {
      for (const x of tabs) {
        const sel = x === tab;
        x.setAttribute("aria-selected", String(sel));
        x.tabIndex = sel ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !sel;
      }
      if (foco) tab.focus();
    };
    lista.addEventListener("click", (e) => { const tab = e.target.closest('[role="tab"]'); if (tab) ativar(tab); });
    lista.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement), n = tabs.length;
      if (e.key === "ArrowRight") ativar(tabs[(i + 1) % n]);
      else if (e.key === "ArrowLeft") ativar(tabs[(i - 1 + n) % n]);
      else if (e.key === "Home") ativar(tabs[0]);
      else if (e.key === "End") ativar(tabs[n - 1]);
      else return;
      e.preventDefault();
    });
  });
}
iniciar();
