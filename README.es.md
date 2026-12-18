<p align="center"><img src="assets/demo.gif" alt="ARA 1593 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1593 logo" width="120"></p>

# ARA 1593 — Court Hearing Prep

**Una lista de preparación para la audiencia en línea de tiempo: preparación, tareas vencidas, originales para llevar y minutos que faltan.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1593/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1593 es un agente local y privado (hearing room timeline). Usted proporciona una lista JSON de elementos — cada uno con importe (min), peso/prioridad, estado (ready / to do), marca de atención (bring originals), desplazamiento en días y grupo — y calcula una puntuación ponderada, totales, marcados, vencidos y observaciones concretas, como lagunas de alta prioridad. Todo se ejecuta en su máquina; la demo usa datos ficticios fijos (fecha de referencia 2026-12-18).

- Trilingual interface EN (default) / PT / ES with selector and saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- TypeScript, standard library only, zero dependencies

## Interfaz

![ARA 1593](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

```bash
./bin/ara1593 demo
./bin/ara1593 prep exemplo/audiencia.json
./bin/ara1593 grafico assets/grafico.svg
./bin/ara1593 serve   # http://127.0.0.1:15930
make check
```

## Demo determinista

```text
ARA 1593 — Court Hearing Prep (demo, 2026-12-18)
score 52/100 · items 8 · total 315.00 min · done 4/8 · flagged 3 · overdue 1
- Review the case file 90.00 min ready
- Organize exhibits 60.00 min ready · bring originals
- Witness confirmations 30.00 min to do
- Print copies (3 sets) 25.00 min to do · bring originals
- Travel and arrival plan 20.00 min ready
- Opening statement outline 45.00 min to do
- ID and court notice 5.00 min ready · bring originals
- Questions for the other party 40.00 min to do
insight: High-priority gap: Witness confirmations (to do).
insight: High-priority gap: Opening statement outline (to do).
insight: Overdue by 1 day(s): Opening statement outline.
insight: Bring originals items: 3 of 8, 29% of the total min.
insight: Partly ready; close the high-priority gaps first.
```

## Entrada de ejemplo

`exemplo/audiencia.json` — fictional, fixed data, fully offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1593","porta":15930}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/prep` | analyze a JSON body in the example format |

## Pruebas

Las pruebas cubren la puntuación central, el gráfico determinista, la demo y la interfaz trilingüe (diccionarios EN/PT/ES con las mismas claves, selector de idioma y los tres README enlazados).

```bash
make check
```

## Privacidad

Escucha solo en 127.0.0.1, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias. Sus datos nunca salen de la máquina.

## Límites honestos

Límites honestos: esta herramienta solo organiza la información que usted proporciona. No es asesoramiento legal y no sustituye a un abogado, defensor público, tribunal, mediador, árbitro, organismo de protección al consumidor, regulador funerario o de cementerios, ni a ningún otro profesional cualificado u organismo oficial. Las reglas, tarifas, derechos y plazos varían según el lugar y cambian con el tiempo: confirme todo con la autoridad competente o un profesional cualificado antes de actuar.

## Licencia

MIT © 2026 allyxzs
