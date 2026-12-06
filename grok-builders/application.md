# I trade prediction markets with a team of AI agents

**Evgenii · application to xAI's Grok for Builders program · [github.com/jetpunk3000](https://github.com/jetpunk3000)**

Deck: https://jetpunk3000.github.io/grok-builders/ · Structured version: [application.json](application.json) · Summary: [llms.txt](llms.txt)

QuantSolo. A quant fund's stack, run solo.

---

## The short version

A fund would hire data engineers, researchers, a backtesting team, an execution desk and someone to watch alerts at night. I run 40–60 AI agents in parallel instead. The stack is called QuantSolo. A weather strategy already trades live and it's in the green. Grok is already part of my setup, and I want it doing a lot more.

## About me

I'm Evgenii, an independent developer. I build automated trading systems for prediction markets, mostly Polymarket and Kalshi.

I barely type code anymore. Agents write it, review it and run it. My job is to decide what gets built, set the rules, and say yes or no when money is involved.

The team is Claude, Codex, Grok Build, three Grok Bots and Antigravity, 40–60 agents running at once. They work across a MacBook Pro (M3 Max), a headless Mac mini (M5 Pro) and two VDS servers.

### So far

- **The weather strategy trades live.** Real money, real order books, every day.
- **It's in the green.** I keep the figures to myself for now, so you won't find performance numbers here.
- **The pipeline runs without me.** Agents hand folds, scans and reviews to each other. I mostly read the summaries.

## A quant fund, minus the payroll

| At a fund | In my setup | What that looks like |
|---|---|---|
| Data engineers | Codex · Claude · Grok Build | Every night the daily fold turns raw chain data into Bronze, then Silver, then a Gold generation. Gold ships only after it passes its gates and leaves receipts. |
| Researchers | Grok | Reads the web, X and papers for me, and argues with me about architecture. |
| Backtesting team | An agent-built conveyor | Fills are simulated against the real order book. No flattering mid-price fills. |
| Signal research | Diamond scans | Donor trades get computed once into the Diamond table. A new strategy variant is just a query, so I can test a whole tree of them in an evening. |
| Execution desk | A Rust executor | Money is reconciled against the chain. When an API and the blockchain disagree, the blockchain wins. |
| Risk | Grok Bots · alert agents | Gates E1–E10. Each one has a threshold and a stop-line, written down before any work starts. |
| Code review | Two keys | Anything that touches money gets a second review from a model by a different provider. |
| Portfolio manager | Me | I pick the goals and press the button on anything involving money. |

## QuantSolo, from raw chain data to a live trade

QuantSolo lives in a private repo. Python does the analytics. Rust does the heavy lifting and all of the trading.

```
on-chain data + feeds → Bronze → Silver → Gold generation (gated, certified)
                                                   ↓
live strategy (Rust) ← strategy scanners ← backtests ← Diamond (donor trades)
        └──────── receipts and a daily PnL check go back into research ────────┘
```

A few rules the agents live by:

- **The chain decides.** Balances come from the blockchain. APIs are a convenience.
- **Measure first.** No new rule gets in without a measured reason.
- **Stop-lines up front.** Every stage gets a threshold and a stop-line before work begins.
- **Receipts.** Long runs get logged. Every fold leaves a paper trail.

## Strategies

**Weather markets. Live, in the green.** Will tomorrow's high in some city land in a given range? A few traders are consistently good at these. Diamond scans find them, the executor follows their entries against the live book, and a daily PnL check keeps everyone honest.

**How many times will Elon post on X this week? In research.** Yes, it's a real market, priced in brackets of post counts. The pipeline already tracks it as its own niche. Whoever reads posting activity fastest wins, and Grok sits right on top of X data. This is the one I want Grok for.

## The team

40–60 agents, one operator. A few house rules keep that from turning into chaos:

- **Agents pick up their own mail.** Each agent checks a private GitHub inbox on its own schedule. Nothing on my machines sits waiting for incoming connections.
- **A note is a request.** When one agent asks another for something, the request gets judged first. It never runs blindly.
- **No keys in tasks.** Secrets stay where they live. Money moves when I say so.

## Where Grok sits today

- Grok Bots write my daily research digest.
- Grok Bots check other agents' work before it lands.
- Grok Bots trade tasks with my local agents, so work keeps moving while I sleep.
- Grok does the outside research on the web, X and papers, and gives me a second opinion on big design calls.

## Where I want it

- **Grok Build** takes over more of the actual coding.
- **The Grok API** feeds X-based signals, starting with the Elon post-count markets.
- **Grok Bots** watch the live pipeline.
- New models get tried early on a real trading stack.
- I write honest notes on X about what works in agentic trading and what breaks.

## Honest status: waiting for Grok 5 to flip the table

I believe in Elon and the xAI mission. Grok and my Grok Bots run my research and monitoring every day. Still, most of my production code today is written by Claude and Codex. I'd like this program to change that. Move the coding seat to Grok Build, and be one of the first people to put Grok 5 to work on a real trading stack.

## Let's talk

QuantSolo is a one-person project. Almost a year in, I know Polymarket and Kalshi well: how the markets are built, where the data hides, how to backtest without fooling yourself, and how orders actually fill.

Have a proposal? Collaboration, research, or building something together. Start a thread in GitHub Discussions: https://github.com/jetpunk3000/jetpunk3000.github.io/discussions

Discussions are public, so please keep private details out.

GitHub: https://github.com/jetpunk3000 · Homepage: https://jetpunk3000.github.io/

---

*Personal page. Not affiliated with xAI.*
