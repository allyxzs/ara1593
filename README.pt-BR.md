<p align="center"><img src="assets/demo.gif" alt="ARA 1593 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1593 logo" width="120"></p>

# ARA 1593 — Court Hearing Prep

**Uma lista de preparo para audiência em linha do tempo: prontidão, tarefas atrasadas, originais para levar e minutos que faltam.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1593/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1593 é um agente local e privado (hearing room timeline). Você fornece uma lista JSON de itens — cada um com valor (min), peso/prioridade, estado (ready / to do), sinal de atenção (bring originals), deslocamento em dias e grupo — e ele calcula pontuação ponderada, totais, sinalizados, atrasados e observações concretas, como lacunas de alta prioridade. Tudo roda na sua máquina; a demo usa dados fictícios fixos (data de referência 2026-12-18).

- Trilingual interface EN (default) / PT / ES with selector and saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- TypeScript, standard library only, zero dependencies

## Interface

![ARA 1593](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

```bash
./bin/ara1593 demo
./bin/ara1593 prep exemplo/audiencia.json
./bin/ara1593 grafico assets/grafico.svg
./bin/ara1593 serve   # http://127.0.0.1:15930
make check
```

## Demo determinística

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

## Entrada de exemplo

`exemplo/audiencia.json` — fictional, fixed data, fully offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1593","porta":15930}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/prep` | analyze a JSON body in the example format |

## Testes

Os testes cobrem a pontuação central, o gráfico determinístico, a demo e a interface trilíngue (dicionários EN/PT/ES com as mesmas chaves, seletor de idioma e os três READMEs linkados).

```bash
make check
```

## Privacidade

Escuta somente em 127.0.0.1, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências. Seus dados nunca saem da máquina.

## Limites honestos

Limites honestos: esta ferramenta só organiza as informações que você fornece. Não é aconselhamento jurídico e não substitui advogado, defensor público, tribunal, mediador, árbitro, órgão de defesa do consumidor, regulador funerário ou de cemitérios, nem qualquer outro profissional qualificado ou órgão oficial. Regras, taxas, direitos e prazos variam por lugar e mudam com o tempo — confirme tudo com a autoridade competente ou um profissional qualificado antes de agir.

## Licença

MIT © 2026 allyxzs
