// Toast: insere a mensagem numa região role="status" que já existe na página.
// Tempo mínimo de 6 s, com pausa enquanto o rato ou o foco estão no toast (2.2.1);
// com uma ação, não fecha sozinho. Esc fecha.
export function mostrarToast(regiao, { texto, acao, duracao = 6000 }) {
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<p></p>${acao ? `<button type="button" data-acao></button>` : ""}<button type="button" data-fechar aria-label="Fechar aviso">✕</button>`;
  t.querySelector("p").textContent = texto;
  if (acao) t.querySelector("[data-acao]").textContent = acao.texto;
  regiao.append(t);
  let restante = duracao, inicio = Date.now(), timer = null;
  const fechar = () => { clearTimeout(timer); t.remove(); };
  const arrancar = () => { if (!acao) { inicio = Date.now(); timer = setTimeout(fechar, restante); } };
  const pausar = () => { clearTimeout(timer); restante -= Date.now() - inicio; };
  t.addEventListener("mouseenter", pausar); t.addEventListener("focusin", pausar);
  t.addEventListener("mouseleave", arrancar); t.addEventListener("focusout", arrancar);
  t.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
  t.querySelector("[data-fechar]").addEventListener("click", fechar);
  t.querySelector("[data-acao]")?.addEventListener("click", () => { acao.aoClicar?.(); fechar(); });
  arrancar();
  return t;
}
