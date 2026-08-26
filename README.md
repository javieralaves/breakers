# Breakers

Household fuse-box dashboard for weekly Grok Bot usage — scan the sample week, pick a hot breaker, set a weekly cap.

## What it is

An app demo (not a marketing page). `/` is the panel.

- Roster: Wick, Gro, Sol, Cinder, Lanny, Summy, Pico, Atlas, Ink, Stock, Dusk, Hale, Tide, Paola, Reed, Flick, Iris, Ash
- Usage numbers are **sample / demo week data** (invented for the UI). Not live telemetry.
- One action: set a weekly usage cap on a bot. Caps persist in `localStorage`.

## Stack

Next.js App Router + TypeScript + Tailwind CSS. Ready for Vercel.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
