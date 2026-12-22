// Botão — comportamento do estado de carga. Sem dependências.
// Regra (decidida a 22 dez. 2026):
//  - aria-disabled="true" no botão enquanto a ação corre: mantém o foco e impede o 2.º envio;
//  - uma região role="status" fora do botão anuncia «A pagar…» e o resultado (4.1.3);
//  - aria-busy só na zona da página que o botão atualiza, e volta a "false" no fim;
//  - nunca aria-busy no próprio botão.

/**
 * Liga ou desliga o estado de carga.
 * @param {HTMLButtonElement} botao
 * @param {boolean} sim
 * @param {string} texto   Texto a anunciar (ex.: "A pagar…") ou o resultado no fim.
 * @param {HTMLElement} [zona]  Zona que o botão atualiza (recebe aria-busy).
 */
export function ocupado(botao, sim, texto, zona) {
  botao.setAttribute("aria-disabled", String(sim));
  botao.toggleAttribute("data-loading", sim);
  const spinner = botao.querySelector(".button__spinner");
  if (sim && !spinner) {
    const s = document.createElement("span");
    s.className = "button__spinner";
    s.setAttribute("aria-hidden", "true");
    botao.prepend(s);
  } else if (!sim && spinner) {
    spinner.remove();
  }
  const id = botao.getAttribute("aria-describedby");
  const estado = id && document.getElementById(id);
  if (estado) estado.textContent = texto ?? "";
  if (zona) zona.setAttribute("aria-busy", String(sim));
}

// Enquanto aria-disabled="true", ignora cliques e envios implícitos (Enter num campo do formulário).
document.addEventListener(
  "click",
  (event) => {
    const botao = event.target.closest?.('.button[aria-disabled="true"]');
    if (botao) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);
