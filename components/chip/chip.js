// Chip de filtro: alterna aria-pressed; o número de resultados é anunciado numa região que já existe na página.
export function iniciar(raiz = document) {
  raiz.querySelectorAll("[data-chips]").forEach((grupo) => {
    const regiao = document.getElementById(grupo.dataset.chips);
    grupo.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
      const ativos = [...grupo.querySelectorAll('.chip[aria-pressed="true"]')];
      const total = ativos.reduce((n, c) => n + Number(c.dataset.count ?? 0), 0);
      if (regiao) regiao.textContent = `${total} resultados`;
    });
  });
}
iniciar();
