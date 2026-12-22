// Resumo de erros: mostrar e mover o foco para a caixa (o leitor lê o título e a lista ao receber foco).
export function mostrarResumo(resumo) {
  resumo.hidden = false;
  resumo.focus();
}
// Links do resumo: levam ao campo e põem lá o foco.
document.addEventListener("click", (e) => {
  const a = e.target.closest?.(".error-summary a[href^='#']");
  if (!a) return;
  const alvo = document.getElementById(a.getAttribute("href").slice(1));
  if (alvo) { e.preventDefault(); alvo.focus(); alvo.scrollIntoView({ block: "center" }); }
});
