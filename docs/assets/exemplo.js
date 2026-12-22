// Comportamento das demonstrações nas páginas de exemplo. O tema e a escala de texto são aplicados no <head> de cada página.
import { ocupado } from "../../components/button/button.js";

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
} else if (exemplo !== "resumo") {
  // Os outros exemplos não submetem nada.
  document.querySelectorAll('button[type="submit"]').forEach((b) => b.addEventListener("click", (e) => e.preventDefault()));
}

if (exemplo === "misto") {
  // Estado misto só existe por script.
  document.querySelector("[data-indeterminate]").indeterminate = true;
}

if (exemplo === "com-anuncio") {
  const s = document.getElementById("iva");
  const preco = document.getElementById("preco");
  const regiao = document.getElementById("iva-estado");
  s.addEventListener("change", () => {
    preco.textContent = s.checked ? "123,00 € com IVA" : "100,00 € sem IVA";
    regiao.textContent = `Total: ${preco.textContent}`;
  });
}

if (exemplo === "resumo") {
  const { mostrarResumo } = await import("../../components/error-summary/error-summary.js");
  const form = document.querySelector("[data-error-summary-demo]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    mostrarResumo(form.querySelector(".error-summary"));
  });
}
