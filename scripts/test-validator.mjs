// Garante que o validador apanha temas inválidos.
// Os temas de teste são criados a partir dos temas reais em cada execução (numa pasta temporária),
// para nunca ficarem desatualizados quando os temas ganham tokens novos.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ROOT, listThemes } from "./lib/tokens.mjs";

const themes = listThemes();
const dark = themes.find((t) => t.colorScheme === "dark") ?? themes[0];
const light = themes.find((t) => t.default) ?? themes[0];
const dir = mkdtempSync(join(tmpdir(), "ds-fixtures-"));

// 1. Contraste: texto branco sobre o fundo do botão principal do tema escuro (laranja).
const a = JSON.parse(readFileSync(dark.file, "utf8"));
a.$extensions["pt.pim.ds"] = { name: "Falha · contraste", default: false, colorScheme: "dark" };
a.color.action.primary.text = { $value: "{color.neutral.0}" };
writeFileSync(join(dir, "falha-contraste.tokens.json"), JSON.stringify(a));

// 2. Piso: um tema tenta baixar o anel de foco para 1 px.
const b = JSON.parse(readFileSync(light.file, "utf8"));
b.$extensions["pt.pim.ds"] = { name: "Falha · piso", default: false, colorScheme: "light" };
b.a11y = { focus: { $type: "dimension", width: { $value: "{border.width.1}" } } };
writeFileSync(join(dir, "falha-piso.tokens.json"), JSON.stringify(b));

const report = join(dir, "relatorio.json");
const run = spawnSync(process.execPath, [join(ROOT, "scripts", "validate-contrast.mjs"), "--themes", dir, "--report", report], { encoding: "utf8" });
const data = JSON.parse(readFileSync(report, "utf8"));
rmSync(dir, { recursive: true, force: true });

const problems = [];
if (run.status !== 1) problems.push(`O validador devia sair com código 1 e saiu com ${run.status}.`);
for (const tema of data.temas) {
  const falhou = tema.erro || Object.values(tema.componentes).some((c) => c.pares.some((p) => p.obrigatorio && !p.passa) || c.pisos.some((f) => !f.passa));
  if (!falhou) problems.push(`O tema de teste «${tema.nome}» devia falhar e passou.`);
  else console.log(`✓ O tema de teste «${tema.nome}» foi rejeitado${tema.erro ? `: ${tema.erro}` : " por contraste insuficiente"}.`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("✓ O validador rejeita os temas inválidos.");
