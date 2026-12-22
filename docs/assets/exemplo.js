// Comportamento das páginas de exemplo. Parâmetros no endereço: ?tema=<id>&texto=<percentagem>
import { ocupado } from "../../components/button/button.js";

const params = new URLSearchParams(location.search);
if (params.get("tema")) document.documentElement.dataset.theme = params.get("tema");
if (params.get("texto")) document.documentElement.style.fontSize = `${Number(params.get("texto"))}%`;

const exemplo = document.body.dataset.example;

if (exemplo === "alternar") {
  document.querySelector("[aria-pressed]").addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
  });
}

if (exemplo === "expandir") {
  const b = document.querySelector("[aria-expanded]");
  b.addEventListener("click", () => {
    const aberto = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", String(!aberto));
    document.getElementById(b.getAttribute("aria-controls")).hidden = aberto;
  });
}

if (exemplo === "carga") {
  const form = document.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const botao = form.querySelector("button");
    ocupado(botao, true, "A pagar…");
    setTimeout(() => ocupado(botao, false, "Pagamento concluído."), 2500);
  });
} else {
  // Os outros exemplos não submetem nada.
  document.querySelectorAll('button[type="submit"]').forEach((b) => b.addEventListener("click", (e) => e.preventDefault()));
}
