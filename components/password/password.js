// Palavra-passe: botão «Mostrar» (nome fixo, só muda aria-pressed) e requisitos em texto.
// Os requisitos estão ligados ao campo por aria-describedby: são lidos ao entrar, não a cada tecla.
export function iniciar(raiz = document) {
  raiz.querySelectorAll("[data-password]").forEach((campo) => {
    const input = campo.querySelector("input");
    const botao = campo.querySelector("button[aria-pressed]");
    botao?.addEventListener("click", () => {
      const mostrar = botao.getAttribute("aria-pressed") !== "true";
      botao.setAttribute("aria-pressed", String(mostrar));
      input.type = mostrar ? "text" : "password";
    });
    const regras = [...campo.querySelectorAll(".requirements [data-rule]")];
    input.addEventListener("input", () => {
      for (const li of regras) {
        const ok = li.dataset.rule === "length" ? input.value.length >= Number(li.dataset.min) : /\d/.test(input.value);
        li.dataset.ok = String(ok);
        li.querySelector(".requirements__status").textContent = ok ? "cumpre" : "em falta";
      }
    });
  });
}
iniciar();
