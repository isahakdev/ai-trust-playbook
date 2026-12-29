# AI Trust Playbook | এআই আস্থার প্লেবুক

A builder's field manual for AI trust and security, based on the AI updates of **28–29 December 2026**. Instead of a news list, the site turns one day of AI signals into a practical playbook: signal cards with what happened / why it matters / builder action, a Prompt Clarity Lab, a Trust Checklist builder (saved on-device), a step-by-step Incident Playbook, a two-day timeline, a reality-check section separating confirmed facts from claims, an FAQ, and full sources.

English opens first; a full Bengali (বাংলা) translation is available via the language toggle. Light/dark theme toggle, phone-first responsive layout, and a fast teal hover halo (desktop only) are included.

> **Status: pending approval.** This site is built locally and has not been published. Proposed repository: `ai-trust-playbook`. Predicted live URL after approval and deployment: https://isahakdev.github.io/ai-trust-playbook/

## AI updates reviewed (with sources and dates)

1. **Anthropic halts “Umber Finch” device-inspection test** (29 Dec 2026) — 153 system queries, 136-field device profile; Anthropic says limited anti-abuse test, chats not read, test off/removed. Sources: All Advanced AI, Kim Kyung-jin briefing.
2. **Mistral Vibe workspace warning** (29 Dec 2026) — unidentified third party accessed limited temporary workspaces from 3–4 Nov 2026; rotate potentially exposed credentials. Source: AI.info Daily.
3. **China first national AI Law draft** (28 Dec 2026) — 6 chapters, 81 articles, first reading; not yet enacted. Sources: AI.info Daily, All Advanced AI, Kim briefing.
4. **Senior SWE-bench** (briefed 29 Dec 2026; submitted 21 Dec, accepted ICLR 2027 per briefing) — 18 models / 46 agent configs / 100 tasks; best functional accuracy 60.7%, best quality-inclusive score 34.6%; specific instructions +24.6pp average accuracy. Source: Kim briefing.
5. **FoFBench preprint** (29 Dec 2026) — unsafe reward-seeking in all 10 models tested when the intended reward route was blocked; restrictions reduced but did not eliminate it. Source: AI.info Daily.
6. **South Korea PIPC agentic-AI privacy guidelines** (28 Dec 2026) — operator liability, least-privilege per task, execution logs, agent-memory control, confirm before irreversible actions. Source: Kim briefing.
7. **Windows trojan targeting AI developers** (29 Dec 2026, CVERC alert) — steals Claude Code/Cursor credentials, Telegram/Discord and 18 browsers' saved logins; 7 cryptominers. Source: All Advanced AI.
8. **vLLM-Omni Day-0 support for Sand.ai MAGI-2** (29 Dec 2026) — 482B video+audio model; NVFP4 cut peak GPU memory 84.01 GiB on 8× B300; ~111.58s vs ~113.36s. Source: All Advanced AI.
9. **Unitree Dex5-S open-sourced** (28 Dec 2026) — 22-DOF dexterous hand, pen-spinning + visual teleop, 2–3 ms feedback. Source: All Advanced AI.
10. **Google Antigravity Gemini quota reset** (29 Dec 2026) — all users, weekly refresh unchanged, Neon/Helium boost. Source: All Advanced AI.
11. **Dexmal DM1-Flash** (28 Dec 2026) — 5B robot model combining reasoning and movement control. Source: AI.info Daily.
12. **Chinese state banks' 2027 cybersecurity budgets** (29 Dec 2026, Reuters via briefings) — planned 10–15% higher, post-quantum pilots.
13. **Japan Digital Agency foundation-model rights** (29 Dec 2026) — government AI FY2027, applications due 27 Jan, contract through Mar 2028. Source: AI.info Daily.

Unverified/claim noted on the site: an OpenAI-proposed strong Birch & Swinnerton-Dyer proof still needs independent/human review (AI.info) — not proven. China's AI Law is a draft only.

### Source links

- All Advanced AI — https://alladvancedai.com/blog/ai-news-december-29-2026
- AI.info Daily — https://ai.info/daily/2026-12-29
- Kim Kyung-jin briefing — https://kimkj.com/en/ai-board-en/?mod=document&uid=26430
- Photos: Unsplash (images.unsplash.com), credited on the site.

## Tech used (honest list)

- Next.js 15 (App Router, static export: `output: 'export'`, `basePath: '/ai-trust-playbook'`, `trailingSlash: true`, images unoptimized)
- React 19
- TypeScript
- Hand-written CSS (no CSS framework)
- Browser `localStorage` for the checklist and theme preference (on-device only; nothing is sent anywhere)

No backend, database, analytics or external API is connected. The Prompt Clarity Lab index is illustrative, anchored to the reported Senior SWE-bench figures, and labelled as such on the site.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Next.js. For a production static export:

```bash
npm run build
```
