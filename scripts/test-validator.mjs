// Garante que o validador apanha temas inválidos: cada tema em tests/fixtures tem de falhar.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./lib/tokens.mjs";

const report = join(ROOT, "tests", ".fixtures-report.json");
const run = spawnSync(process.execPath, [join(ROOT, "scripts", "validate-contrast.mjs"), "--themes", join(ROOT, "tests", "fixtures"), "--report", report], { encoding: "utf8" });
const data = JSON.parse(readFileSync(report, "utf8"));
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
