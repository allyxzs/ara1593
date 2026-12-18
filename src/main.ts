import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoText, graficoSvg, DEMO, PAGE, PORT } from "./core.ts";
const [cmd = "demo", arg] = process.argv.slice(2);
if (cmd === "--version" || cmd === "version") console.log("ara1593 1.0.0");
else if (cmd === "demo") console.log(demoText());
else if (cmd === "prep") {
  if (!arg) { console.error("usage: ara1593 prep <file.json>"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(arg, "utf8"))), null, 2));
} else if (cmd === "grafico") {
  if (arg) writeFileSync(arg, graficoSvg()); else process.stdout.write(graficoSvg());
} else if (cmd === "serve") {
  createServer((req, res) => {
    if (req.url === "/api/health") { res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ ok: true, agente: "ara1593", porta: PORT })); }
    else if (req.url === "/api/demo") { res.setHeader("content-type", "application/json"); res.end(JSON.stringify(analyze(DEMO))); }
    else if (req.url === "/api/prep" && req.method === "POST") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { res.setHeader("content-type", "application/json"); res.end(JSON.stringify(analyze(JSON.parse(body || "{}")))); });
    } else { res.setHeader("content-type", "text/html; charset=utf-8"); res.end(PAGE); }
  }).listen(PORT, "127.0.0.1", () => console.log(`ARA 1593 at http://127.0.0.1:${PORT}`));
} else { console.error(`unknown command ${cmd}`); process.exit(2); }
