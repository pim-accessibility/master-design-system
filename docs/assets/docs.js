// Comportamento da documentação: tema e escala de texto dos exemplos, altura dos iframes, copiar código.
const anunciar = (texto) => {
  const regiao = document.getElementById("doc-anuncio");
  if (!regiao) return;
  regiao.textContent = "";
  setTimeout(() => (regiao.textContent = texto), 50);
};

const frames = [...document.querySelectorAll("iframe[data-example-frame]")];
let tema = null;
try { tema = localStorage.getItem("ds-tema"); } catch { /* sem armazenamento */ }
let texto = "100";

const aplicar = (frame) => {
  const doc = frame.contentDocument;
  if (!doc?.documentElement) return;
  if (tema) doc.documentElement.dataset.theme = tema;
  if (frame.hasAttribute("data-text-scale")) doc.documentElement.style.fontSize = `${texto}%`;
  const link = frame.previousElementSibling?.querySelector("a");
  if (link) {
    const q = new URLSearchParams();
    if (tema) q.set("tema", tema);
    if (frame.hasAttribute("data-text-scale") && texto !== "100") q.set("texto", texto);
    link.href = frame.getAttribute("src") + (q.toString() ? `?${q}` : "");
  }
};

// Altura do iframe = altura do conteúdo (sem barra de deslocamento dentro do exemplo)
const ajustar = (frame) => {
  const doc = frame.contentDocument;
  if (doc?.documentElement) frame.style.height = `${doc.documentElement.scrollHeight}px`;
};

for (const frame of frames) {
  const ligar = () => {
    aplicar(frame);
    ajustar(frame);
    new ResizeObserver(() => ajustar(frame)).observe(frame.contentDocument.documentElement);
  };
  if (frame.contentDocument?.readyState === "complete") ligar();
  frame.addEventListener("load", ligar);
}
addEventListener("resize", () => frames.forEach(ajustar));

document.querySelectorAll('input[name="tema"]').forEach((r) => {
  if (tema && r.value === tema) r.checked = true;
  r.addEventListener("change", () => {
    tema = r.value;
    try { localStorage.setItem("ds-tema", tema); } catch { /* sem armazenamento */ }
    frames.forEach(aplicar);
  });
});
document.querySelectorAll('input[name="texto"]').forEach((r) =>
  r.addEventListener("change", () => {
    texto = r.value;
    frames.forEach((f) => { aplicar(f); ajustar(f); });
  })
);

document.querySelectorAll(".doc-copy").forEach((botao) => {
  botao.addEventListener("click", async () => {
    const codigo = botao.closest(".doc-code").querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(codigo);
      anunciar("Código copiado.");
    } catch {
      anunciar("Não foi possível copiar. Selecione o código e copie manualmente.");
    }
  });
});
