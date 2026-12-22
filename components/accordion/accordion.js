// Acordeão: o botão no título alterna aria-expanded e o atributo hidden do painel.
export function iniciar(raiz = document) {
  raiz.querySelectorAll(".accordion__heading button[aria-controls]").forEach((b) => {
    b.addEventListener("click", () => {
      const aberto = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!aberto));
      document.getElementById(b.getAttribute("aria-controls")).hidden = aberto;
    });
  });
}
iniciar();
