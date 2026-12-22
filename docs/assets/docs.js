// Comportamento da documentação: troca de tema, copiar código e demos dos exemplos.
import { ocupado } from "../../components/button/button.js";

const anunciar = (texto) => {
  const regiao = document.getElementById("doc-anuncio");
  if (!regiao) return;
  regiao.textContent = "";
  setTimeout(() => (regiao.textContent = texto), 50);
};

// Tema dos exemplos (guardado por visitante; se o armazenamento falhar, funciona na mesma)
const aplicarTema = (id) => document.querySelectorAll(".doc-preview").forEach((p) => (p.dataset.theme = id));
let guardado = null;
try { guardado = localStorage.getItem("ds-tema"); } catch { /* sem armazenamento */ }
const radios = document.querySelectorAll('input[name="tema"]');
radios.forEach((r) => {
  if (guardado && r.value === guardado) { r.checked = true; aplicarTema(guardado); }
  r.addEventListener("change", () => {
    aplicarTema(r.value);
    try { localStorage.setItem("ds-tema", r.value); } catch { /* sem armazenamento */ }
  });
});

// Copiar código
document.querySelectorAll(".doc-copy").forEach((botao) => {
  botao.addEventListener("click", async () => {
    const texto = botao.closest(".doc-code").querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(texto);
      anunciar("Código copiado.");
    } catch {
      anunciar("Não foi possível copiar. Selecione o código e copie manualmente.");
    }
  });
});

// Demos (só na documentação)
const demo = (id) => document.querySelector(`.doc-preview[data-example="${id}"]`);

demo("alternar")?.querySelector("[aria-pressed]")?.addEventListener("click", (e) => {
  const b = e.currentTarget;
  b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
});

const expandir = demo("expandir")?.querySelector("[aria-expanded]");
expandir?.addEventListener("click", () => {
  const aberto = expandir.getAttribute("aria-expanded") === "true";
  expandir.setAttribute("aria-expanded", String(!aberto));
  document.getElementById(expandir.getAttribute("aria-controls")).hidden = aberto;
});

const formCarga = demo("carga")?.querySelector("form");
formCarga?.addEventListener("submit", (e) => {
  e.preventDefault();
  const botao = formCarga.querySelector("button");
  ocupado(botao, true, "A pagar…");
  setTimeout(() => ocupado(botao, false, "Pagamento concluído."), 2500);
});

// Botões de exemplo sem demo: não submetem nada
document.querySelectorAll('.doc-preview:not([data-example="carga"]) button[type="submit"]').forEach((b) =>
  b.addEventListener("click", (e) => e.preventDefault())
);
