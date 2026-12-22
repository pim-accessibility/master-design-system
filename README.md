# Master Design System

Base pessoal e reutilizável para começar qualquer projeto. Fonte oficial dos tokens, dos componentes e da sua documentação.

- **Core:** tokens no formato DTCG 2025.10 (primitivos, semânticos por tema, de componente) e pisos de acessibilidade.
- **Web:** componentes em HTML, CSS e ARIA, responsivos. Piloto: Botão.
- **Apps:** fase 2, a partir dos mesmos tokens.

Documentação: `docs/index.html`. A página `index.html` na raiz redireciona para lá, para funcionar no GitHub Pages.

Repositório independente: não depende de nenhum projeto. A fonte Atkinson Hyperlegible Next (SIL OFL, licença em `assets/fonts/`) é usada pelo tema Modo escuro.

## Papel de cada ferramenta

| Onde | Para quê |
|---|---|
| Git (aqui) | Fonte oficial: tokens, código, fichas e documentação HTML |
| Figma | Desenho: bibliotecas Master Foundations (variáveis) e Master Web (componentes); a descrição de cada componente aponta para a sua página |
| Notion | Notas, dúvidas e aprendizagens; liga para a ficha oficial |

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `tokens/core/` | Primitivos e pisos de acessibilidade (`a11y.*`). Os temas não os podem redefinir |
| `tokens/themes/` | Um ficheiro por tema, só com tokens semânticos (`color.*`, `shape.*`, `typography.*`) |
| `tokens/components/` | Tokens de cada componente; só referenciam semânticos ou pisos |
| `components/<nome>/` | CSS, JS, exemplos (`examples/*.html`), ficha (`*.doc.mjs`) e regras de contraste (`*.a11y.json`) |
| `css/utilities.css` | Utilitários partilhados (`.visually-hidden`) |
| `dist/components.css` | Gerado. CSS de todos os componentes num só ficheiro |
| `scripts/` | Build do CSS, validador de contraste e gerador da documentação (sem dependências) |
| `dist/tokens.css` | Gerado. Um bloco `[data-theme]` por tema |
| `docs/` | Gerado. Não editar à mão |
| `assets/fonts/` | Fonte do tema Modo escuro (SIL OFL) |
| `tests/` | Testes automáticos de acessibilidade (o teste do validador cria temas inválidos em cada execução) |

## Comandos

    npm run build      # tokens → CSS, valida contraste e pisos, testa o validador, gera a documentação
    npm run test:a11y  # axe-core, reflow a 320 px, texto a 200 %, espaçamento (precisa do Chromium do Playwright)

O GitHub Actions (`.github/workflows/validar.yml`) corre tudo isto em cada alteração. Um tema com um par de contraste obrigatório abaixo do mínimo, ou que tente baixar um piso, faz falhar o build.

## Criar um tema para um projeto

1. Copiar `tokens/themes/neutro.tokens.json` para `tokens/themes/<projeto>.tokens.json` e mudar o nome em `$extensions`.
2. Alterar só as referências semânticas (cores, raio, família).
3. `npm run build`. Se falhar, a mensagem diz que par e que rácio.
4. No projeto: `<html data-theme="<projeto>">`.

## Acrescentar um componente

1. Tokens em `tokens/components/<nome>.tokens.json`.
2. `components/<nome>/`: `<nome>.css`, exemplos, `<nome>.a11y.json` (pares e pisos) e `<nome>.doc.mjs` (ficha).
3. `npm run build` e `npm run test:a11y`.
4. Teste manual com teclado, NVDA e VoiceOver antes de dar o componente como concluído.
