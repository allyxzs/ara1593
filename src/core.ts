export interface Item { label: string; amount: number; weight: number; done: boolean; flag: boolean; days: number; group: string; }
export interface Input { referenceDate?: string; items: Item[]; }
export interface Summary { score: number; total: number; done: number; flagged: number; overdue: number; items: Item[]; insights: string[]; }
export const PORT = 15930;
export const DEMO: Input = {
  "referenceDate": "2026-12-18",
  "items": [
    {
      "label": "Review the case file",
      "amount": 90,
      "weight": 5,
      "done": true,
      "flag": false,
      "days": 0,
      "group": "study"
    },
    {
      "label": "Organize exhibits",
      "amount": 60,
      "weight": 5,
      "done": true,
      "flag": true,
      "days": 0,
      "group": "documents"
    },
    {
      "label": "Witness confirmations",
      "amount": 30,
      "weight": 4,
      "done": false,
      "flag": false,
      "days": 2,
      "group": "people"
    },
    {
      "label": "Print copies (3 sets)",
      "amount": 25,
      "weight": 3,
      "done": false,
      "flag": true,
      "days": 1,
      "group": "documents"
    },
    {
      "label": "Travel and arrival plan",
      "amount": 20,
      "weight": 2,
      "done": true,
      "flag": false,
      "days": 0,
      "group": "logistics"
    },
    {
      "label": "Opening statement outline",
      "amount": 45,
      "weight": 5,
      "done": false,
      "flag": false,
      "days": -1,
      "group": "study"
    },
    {
      "label": "ID and court notice",
      "amount": 5,
      "weight": 4,
      "done": true,
      "flag": true,
      "days": 0,
      "group": "documents"
    },
    {
      "label": "Questions for the other party",
      "amount": 40,
      "weight": 3,
      "done": false,
      "flag": false,
      "days": 3,
      "group": "study"
    }
  ]
};
export function analyze(input: Input): Summary {
  const items = input.items ?? [];
  let tw = 0, dw = 0, total = 0, flagAmt = 0, done = 0, flagged = 0, overdue = 0;
  const insights: string[] = [];
  for (const it of items) {
    tw += it.weight; total += it.amount;
    if (it.done) { dw += it.weight; done++; }
    if (it.flag) { flagged++; flagAmt += it.amount; }
    if (!it.done && it.days < 0) overdue++;
    if (!it.done && it.weight >= 4) insights.push(`High-priority gap: ${it.label} (to do).`);
    if (!it.done && it.days < 0) insights.push(`Overdue by ${-it.days} day(s): ${it.label}.`);
  }
  const score = tw > 0 ? Math.round(100 * dw / tw) : 0;
  const share = total > 0 ? Math.round(100 * flagAmt / total) : 0;
  insights.push(`Bring originals items: ${flagged} of ${items.length}, ${share}% of the total min.`);
  insights.push(score >= 80 ? "Readiness is high; review the flagged items once more before acting."
    : score >= 50 ? "Partly ready; close the high-priority gaps first."
    : "Early stage; work through the highest-weight items first.");
  return { score, total, done, flagged, overdue, items, insights };
}
export function demoText(): string {
  const s = analyze(DEMO);
  const lines = [`ARA 1593 — Court Hearing Prep (demo, 2026-12-18)`,
    `score ${s.score}/100 · items ${DEMO.items.length} · total ${s.total.toFixed(2)} min · done ${s.done}/${DEMO.items.length} · flagged ${s.flagged} · overdue ${s.overdue}`];
  for (const it of DEMO.items) lines.push(`- ${it.label} ${it.amount.toFixed(2)} min ${it.done ? "ready" : "to do"}${it.flag ? " · bring originals" : ""}`);
  for (const x of s.insights) lines.push(`insight: ${x}`);
  return lines.join("\n");
}
export function graficoSvg(): string {
  const mx = Math.max(1, ...DEMO.items.map(i => i.amount));
  const h = 70 + DEMO.items.length * 34;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="${h}" viewBox="0 0 920 ${h}"><rect width="920" height="${h}" fill="#0b0f14"/><text x="16" y="32" fill="#e2e8f0" font-size="20" font-family="sans-serif">ARA 1593 — Court Hearing Prep (demo)</text>`;
  DEMO.items.forEach((it, i) => {
    const w = Math.trunc(520 * it.amount / mx); const y = 54 + i * 34;
    out += `<text x="16" y="${y + 15}" fill="#dbe4ee" font-size="13" font-family="sans-serif">${it.label}</text><rect x="300" y="${y}" width="${w}" height="18" rx="6" fill="#e2e8f0"/><text x="${308 + w}" y="${y + 15}" fill="#dbe4ee" font-size="13" font-family="sans-serif">${it.amount.toFixed(2)}</text>`;
  });
  return out + "</svg>\n";
}
export const PAGE = "<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>ARA 1593 — Court Hearing Prep</title>\n<style>\n*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:radial-gradient(900px 500px at 80% -10%,#e2e8f033,#0b0f14 60%);color:#e8edf2}\nmain{max-width:840px;margin:0 auto;padding:28px 18px 48px}\n.glass{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:22px;backdrop-filter:blur(10px);padding:22px;box-shadow:0 18px 50px rgba(0,0,0,.45)}\nh1{font-size:clamp(28px,5vw,46px);margin:.2em 0;color:#e2e8f0} .sub{color:#b9c4d0;line-height:1.55}\n.pills{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}button{border:1px solid #e2e8f0;background:transparent;color:#e8edf2;border-radius:999px;padding:8px 16px;cursor:pointer;font:inherit}\nbutton.on{background:#e2e8f0;color:#0b0f14;font-weight:700} .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:16px 0}\n.card{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:16px} .big{font-size:40px;color:#e2e8f0;font-weight:700}\ntable{width:100%;border-collapse:collapse}td,th{padding:9px 8px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left;overflow-wrap:anywhere}\n.hero{position:relative;height:120px;margin:10px 0 4px}\n.notebook .rule{height:26px;border-bottom:1px solid #e2e8f066} .notebook .candle{position:absolute;right:34px;top:8px;width:14px;height:64px;background:linear-gradient(#e2e8f0,transparent);border-radius:8px;box-shadow:0 0 34px #e2e8f0}\n.garden{display:grid;grid-template-columns:repeat(4,1fr);gap:10px} .garden i{border:1px solid #e2e8f088;border-radius:14px 14px 4px 4px;background:linear-gradient(180deg,#e2e8f02b,transparent)}\n.door{display:flex;gap:14px;align-items:flex-end;justify-content:center} .door .arch{width:110px;height:112px;border:3px solid #e2e8f0;border-bottom:none;border-radius:60px 60px 0 0} .door .col{width:22px;height:96px;background:linear-gradient(#e2e8f099,transparent);border-radius:6px}\n.chairs{display:flex;align-items:center;justify-content:center;gap:26px} .chair{width:74px;height:92px;border:3px solid #e2e8f0;border-radius:16px 16px 6px 6px} .chair.right{transform:scaleX(-1)} .table{width:150px;height:16px;background:#e2e8f0;border-radius:999px;box-shadow:0 0 26px #e2e8f088}\n.scale .beam{position:absolute;left:12%;right:12%;top:26px;height:5px;background:#e2e8f0;transform:rotate(-4deg);border-radius:4px} .scale .post{position:absolute;left:50%;top:26px;width:5px;height:82px;background:#e2e8f0} .pan{position:absolute;top:58px;width:96px;height:34px;border:3px solid #e2e8f0;border-top:none;border-radius:0 0 60px 60px} .pan.left{left:8%} .pan.right{right:8%}\n.timeline{display:flex;align-items:center;justify-content:space-between} .timeline:before{content:\"\";position:absolute;left:4%;right:4%;top:50%;height:4px;background:linear-gradient(90deg,#e2e8f0,transparent)} .timeline span{width:26px;height:26px;border-radius:50%;background:#0b0f14;border:4px solid #e2e8f0;z-index:1}\n.small{color:#93a3b4;font-size:14px;line-height:1.55} @media(max-width:560px){.big{font-size:30px}td,th{padding:7px 4px}}\n</style></head><body><main>\n<div class=\"pills\" role=\"group\" aria-label=\"Language\">\n<button data-lang=\"en\">EN</button><button data-lang=\"pt\">PT</button><button data-lang=\"es\">ES</button>\n<button id=\"run\"></button></div>\n<section class=\"glass\"><div class=\"small\" id=\"local\"></div><h1 id=\"title\"></h1><p class=\"sub\" id=\"subtitle\"></p>\n<div class=\"hero timeline\"><span></span><span></span><span></span><span></span><span></span></div>\n<div class=\"grid\" id=\"cards\"></div>\n<h2 id=\"itemsH\"></h2><div style=\"overflow-x:auto\"><table><thead><tr><th id=\"thItem\"></th><th id=\"thAmount\"></th><th id=\"thStatus\"></th></tr></thead><tbody id=\"rows\"></tbody></table></div>\n<h2 id=\"insightsH\"></h2><ul id=\"insights\"></ul>\n<p class=\"small\" id=\"disclaimer\"></p></section></main>\n<script>\nconst I18N = {\nen: {\"title\": \"ARA 1593 — Court Hearing Prep\", \"subtitle\": \"A hearing preparation checklist on a timeline: readiness, overdue tasks, originals to bring and minutes still needed.\", \"amount\": \"Minutes needed\", \"disclaimer\": \"Honest limits: this tool only organizes information you provide. It is not legal advice and does not replace a lawyer, public defender, court, mediator, arbitrator, consumer-protection body, funeral or cemetery regulator, or any other qualified professional or official body. Rules, fees, rights and deadlines vary by place and change over time — confirm everything with the competent authority or a qualified professional before acting.\", \"run\": \"Run demo\", \"score\": \"Score\", \"total\": \"Total\", \"done\": \"Done\", \"flagged\": \"Flagged\", \"overdue\": \"Overdue\", \"items\": \"Items\", \"item\": \"Item\", \"status\": \"Status\", \"insights\": \"Insights\", \"local\": \"Local only · 127.0.0.1\", \"ready\": \"Ready\", \"todo\": \"Pending\"},\npt: {\"title\": \"ARA 1593 — Court Hearing Prep\", \"subtitle\": \"Uma lista de preparo para audiência em linha do tempo: prontidão, tarefas atrasadas, originais para levar e minutos que faltam.\", \"amount\": \"Minutos necessários\", \"disclaimer\": \"Limites honestos: esta ferramenta só organiza as informações que você fornece. Não é aconselhamento jurídico e não substitui advogado, defensor público, tribunal, mediador, árbitro, órgão de defesa do consumidor, regulador funerário ou de cemitérios, nem qualquer outro profissional qualificado ou órgão oficial. Regras, taxas, direitos e prazos variam por lugar e mudam com o tempo — confirme tudo com a autoridade competente ou um profissional qualificado antes de agir.\", \"run\": \"Executar demo\", \"score\": \"Pontuação\", \"total\": \"Total\", \"done\": \"Concluídos\", \"flagged\": \"Sinalizados\", \"overdue\": \"Atrasados\", \"items\": \"Itens\", \"item\": \"Item\", \"status\": \"Situação\", \"insights\": \"Observações\", \"local\": \"Somente local · 127.0.0.1\", \"ready\": \"Pronto\", \"todo\": \"Pendente\"},\nes: {\"title\": \"ARA 1593 — Court Hearing Prep\", \"subtitle\": \"Una lista de preparación para la audiencia en línea de tiempo: preparación, tareas vencidas, originales para llevar y minutos que faltan.\", \"amount\": \"Minutos necesarios\", \"disclaimer\": \"Límites honestos: esta herramienta solo organiza la información que usted proporciona. No es asesoramiento legal y no sustituye a un abogado, defensor público, tribunal, mediador, árbitro, organismo de protección al consumidor, regulador funerario o de cementerios, ni a ningún otro profesional cualificado u organismo oficial. Las reglas, tarifas, derechos y plazos varían según el lugar y cambian con el tiempo: confirme todo con la autoridad competente o un profesional cualificado antes de actuar.\", \"run\": \"Ejecutar demo\", \"score\": \"Puntuación\", \"total\": \"Total\", \"done\": \"Completados\", \"flagged\": \"Marcados\", \"overdue\": \"Vencidos\", \"items\": \"Elementos\", \"item\": \"Elemento\", \"status\": \"Estado\", \"insights\": \"Observaciones\", \"local\": \"Solo local · 127.0.0.1\", \"ready\": \"Listo\", \"todo\": \"Pendiente\"}\n};\nlet lang = localStorage.getItem(\"ara1593-lang\") || \"en\"; if(!I18N[lang]) lang=\"en\";\nlet data=null;\nfunction t(k){return I18N[lang][k]}\nfunction render(){\n document.documentElement.lang = lang===\"pt\"?\"pt-BR\":lang;\n document.querySelectorAll(\"[data-lang]\").forEach(b=>b.classList.toggle(\"on\",b.dataset.lang===lang));\n for(const [id,k] of [[\"title\",\"title\"],[\"subtitle\",\"subtitle\"],[\"run\",\"run\"],[\"local\",\"local\"],[\"itemsH\",\"items\"],[\"thItem\",\"item\"],[\"thAmount\",\"amount\"],[\"thStatus\",\"status\"],[\"insightsH\",\"insights\"],[\"disclaimer\",\"disclaimer\"]]) document.getElementById(id).textContent=t(k);\n if(!data) return;\n const cards=[[t(\"score\"),data.score+\"/100\"],[t(\"total\"),data.total.toFixed(2)+\" min\"],[t(\"done\"),data.done+\"/\"+data.items.length],[t(\"flagged\"),data.flagged],[t(\"overdue\"),data.overdue]];\n document.getElementById(\"cards\").innerHTML=cards.map(c=>'<div class=\"card\"><div class=\"small\">'+c[0]+'</div><div class=\"big\">'+c[1]+'</div></div>').join(\"\");\n document.getElementById(\"rows\").innerHTML=data.items.map(i=>\"<tr><td>\"+i.label+\"</td><td>\"+i.amount.toFixed(2)+\"</td><td>\"+(i.done?t(\"ready\"):t(\"todo\"))+(i.flag?\" · ⚑\":\"\")+\"</td></tr>\").join(\"\");\n document.getElementById(\"insights\").innerHTML=data.insights.map(x=>\"<li>\"+x+\"</li>\").join(\"\");\n}\nasync function load(){ data=await (await fetch(\"/api/demo\")).json(); render(); }\ndocument.querySelectorAll(\"[data-lang]\").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem(\"ara1593-lang\",lang);render();});\ndocument.getElementById(\"run\").onclick=load; render(); load();\n</script></body></html>\n";
