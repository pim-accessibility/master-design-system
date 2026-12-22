// Contador: aria-disabled nos limites (o botão mantém o foco); o valor anuncia-se no <output aria-live>.
export function iniciar(raiz = document) {
  raiz.querySelectorAll("[data-stepper]").forEach((s) => {
    const out = s.querySelector("output");
    const min = Number(s.dataset.min ?? 0), max = Number(s.dataset.max ?? 99);
    const menos = s.querySelector('[data-step="-1"]'), mais = s.querySelector('[data-step="1"]');
    let valor = Number(out.textContent);
    const atualizar = () => {
      out.textContent = valor;
      menos.setAttribute("aria-disabled", String(valor <= min));
      mais.setAttribute("aria-disabled", String(valor >= max));
    };
    s.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-step]");
      if (!b || b.getAttribute("aria-disabled") === "true") return;
      valor = Math.min(max, Math.max(min, valor + Number(b.dataset.step)));
      atualizar();
    });
    atualizar();
  });
}
iniciar();
