'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type Lang = 'en' | 'bn';
type L = { en: string; bn: string };
type Signal = {
  id: string;
  cat: string;
  date: L;
  title: L;
  summary: L;
  happened: L;
  why: L;
  action: L;
  source: string;
  sourceUrl: string;
  img: string;
  alt: L;
};

const IMG = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

const SRC = {
  all: 'https://alladvancedai.com/blog/ai-news-december-29-2026',
  kim: 'https://kimkj.com/en/ai-board-en/?mod=document&uid=26430',
  aiinfo: 'https://ai.info/daily/2026-12-29',
};

const CATS: { key: string; label: L }[] = [
  { key: 'all', label: { en: 'All signals', bn: 'সব সিগন্যাল' } },
  { key: 'security', label: { en: 'Security', bn: 'নিরাপত্তা' } },
  { key: 'privacy', label: { en: 'Privacy', bn: 'গোপনীয়তা' } },
  { key: 'policy', label: { en: 'Policy', bn: 'নীতি' } },
  { key: 'research', label: { en: 'Research', bn: 'গবেষণা' } },
  { key: 'agents', label: { en: 'Agents', bn: 'এজেন্ট' } },
  { key: 'models', label: { en: 'Models & Robots', bn: 'মডেল ও রোবট' } },
  { key: 'tools', label: { en: 'Tools', bn: 'টুলস' } },
];

const SIGNALS: Signal[] = [
  {
    id: 'umber-finch',
    cat: 'privacy',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Anthropic halts “Umber Finch” device-inspection test after backlash',
      bn: 'সমালোচনার পর “Umber Finch” ডিভাইস-পরীক্ষা বন্ধ করল Anthropic',
    },
    summary: {
      en: 'Researchers found 153 system queries assembling a 136-field device profile in Claude Desktop. Anthropic says it was a limited anti-abuse test, chats were not read, and the test is now off.',
      bn: 'গবেষকরা Claude Desktop-এ ১৫৩টি সিস্টেম কোয়েরি দিয়ে ১৩৬ ফিল্ডের ডিভাইস প্রোফাইল তৈরির প্রমাণ পান। Anthropic বলছে এটি সীমিত অ্যান্টি-অ্যাবিউজ পরীক্ষা ছিল, চ্যাট পড়া হয়নি এবং পরীক্ষা এখন বন্ধ।',
    },
    happened: {
      en: 'The profile reportedly covered hardware IDs, locale and timezone, Secure Boot/TPM state, virtual-machine artifacts, keyboard and mouse activity, and local proxy ports. Anthropic said the test ran on a subset of accounts to detect account farms and resellers, did not read chats, and has been turned off and removed.',
      bn: 'প্রোফাইলে ছিল হার্ডওয়্যার আইডি, লোকেল ও টাইমজোন, Secure Boot/TPM অবস্থা, ভার্চুয়াল মেশিনের চিহ্ন, কীবোর্ড-মাউস কার্যকলাপ এবং লোকাল প্রক্সি পোর্ট। Anthropic জানায়, অ্যাকাউন্ট ফার্ম ও রিসেলার শনাক্তে কিছু অ্যাকাউন্টে পরীক্ষাটি চলছিল, চ্যাট পড়া হয়নি এবং তা বন্ধ ও সরিয়ে ফেলা হয়েছে।',
    },
    why: {
      en: 'Anti-abuse signals can quietly become surveillance in users’ eyes. The gap between “what we collect” and “what we told you” is where trust is lost — even when the intent is defensive.',
      bn: 'অ্যান্টি-অ্যাবিউজ সিগন্যাল ব্যবহারকারীর চোখে নীরব নজরদারি হয়ে উঠতে পারে। “আমরা যা সংগ্রহ করি” আর “আমরা যা বলেছি” — এই ফাঁকেই আস্থা হারায়, উদ্দেশ্য প্রতিরক্ষামূলক হলেও।',
    },
    action: {
      en: 'Publish a plain-language data inventory for every client app: each field collected, why, and how long it is kept. If a signal is not on the list, do not collect it.',
      bn: 'প্রতিটি ক্লায়েন্ট অ্যাপের জন্য সহজ ভাষায় ডেটা তালিকা প্রকাশ করুন: কোন ফিল্ড সংগ্রহ হয়, কেন, কতদিন থাকে। তালিকায় না থাকলে সংগ্রহ করবেন না।',
    },
    source: 'All Advanced AI · Kim Kyung-jin briefing',
    sourceUrl: SRC.all,
    img: IMG('photo-1563013544-824ae1b704d3'),
    alt: { en: 'Digital security concept', bn: 'ডিজিটাল নিরাপত্তার ধারণা' },
  },
  {
    id: 'mistral-vibe',
    cat: 'security',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Mistral warns Vibe users after third-party access to temporary workspaces',
      bn: 'অস্থায়ী ওয়ার্কস্পেসে তৃতীয় পক্ষের প্রবেশের পর Vibe ব্যবহারকারীদের সতর্ক করল Mistral',
    },
    summary: {
      en: 'An unidentified third party accessed a limited set of temporary workspaces created on 3–4 November 2026. Mistral cannot determine what was copied and advises replacing potentially exposed credentials.',
      bn: 'অজ্ঞাত তৃতীয় পক্ষ ২০২৬ সালের ৩–৪ নভেম্বর তৈরি সীমিত কিছু অস্থায়ী ওয়ার্কস্পেসে প্রবেশ করে। কী কপি হয়েছে Mistral নিশ্চিত করতে পারছে না এবং সম্ভাব্য উন্মুক্ত ক্রেডেনশিয়াল বদলে ফেলতে বলছে।',
    },
    happened: {
      en: 'Mistral notified Vibe assistant users that an unidentified third party accessed limited temporary workspaces from early November 2026, that it cannot determine what was copied, and that users should replace any credentials that may have been exposed there.',
      bn: 'Mistral Vibe ব্যবহারকারীদের জানিয়েছে, নভেম্বরের শুরুতে তৈরি সীমিত অস্থায়ী ওয়ার্কস্পেসে অজ্ঞাত তৃতীয় পক্ষ প্রবেশ করেছে, কী কপি হয়েছে তা নিশ্চিত করা যাচ্ছে না, এবং সেখানে থাকতে পারে এমন ক্রেডেনশিয়াল বদলে ফেলা উচিত।',
    },
    why: {
      en: '“Temporary” workspaces still hold real secrets. When a provider cannot say what was taken, the safe assumption for builders is that anything pasted there is exposed.',
      bn: '“অস্থায়ী” ওয়ার্কস্পেসেও আসল গোপন তথ্য থাকে। প্রোভাইডার যখন বলতে পারে না কী নেওয়া হয়েছে, তখন ধরে নেওয়াই নিরাপদ যে সেখানে বসানো সবকিছুই উন্মুক্ত।',
    },
    action: {
      en: 'Rotate any API key or password ever pasted into a shared AI workspace, and move secrets into a proper secret manager with short-lived, scoped tokens.',
      bn: 'শেয়ার করা এআই ওয়ার্কস্পেসে কখনো বসানো API key বা পাসওয়ার্ড ঘুরিয়ে (rotate) ফেলুন, আর গোপন তথ্য রাখুন সঠিক সিক্রেট ম্যানেজারে — স্বল্পমেয়াদি, সীমিত-স্কোপ টোকেনসহ।',
    },
    source: 'AI.info Daily',
    sourceUrl: SRC.aiinfo,
    img: IMG('photo-1550751827-4bd374c3f58b'),
    alt: { en: 'Cybersecurity operations screen', bn: 'সাইবার নিরাপত্তা অপারেশন স্ক্রিন' },
  },
  {
    id: 'china-ai-law',
    cat: 'policy',
    date: { en: '28 Dec 2026', bn: '২৮ ডিসেম্বর ২০২৬' },
    title: {
      en: 'China submits first national AI Law draft — 6 chapters, 81 articles',
      bn: 'চীন প্রথম জাতীয় এআই আইনের খসড়া জমা দিল — ৬ অধ্যায়, ৮১ অনুচ্ছেদ',
    },
    summary: {
      en: 'The draft went to the NPC Standing Committee for a first reading on 28 December, covering development, safety governance, international cooperation and legal liability. It is not yet enacted.',
      bn: 'খসড়াটি ২৮ ডিসেম্বর NPC Standing Committee-তে প্রথম পাঠের জন্য যায় — উন্নয়ন, নিরাপত্তা শাসন, আন্তর্জাতিক সহযোগিতা ও আইনি দায় নিয়ে। এটি এখনো আইনে পরিণত হয়নি।',
    },
    happened: {
      en: 'China’s first national AI Law draft — 6 chapters and 81 articles — was submitted on 28 December for a first reading, with tiered regulation and full-lifecycle safety governance. It remains a draft, not enacted law.',
      bn: 'চীনের প্রথম জাতীয় এআই আইনের খসড়া — ৬ অধ্যায় ও ৮১ অনুচ্ছেদ — ২৮ ডিসেম্বর প্রথম পাঠের জন্য জমা পড়ে, স্তরভিত্তিক নিয়ন্ত্রণ ও পুরো জীবনচক্রের নিরাপত্তা শাসনসহ। এটি এখনো খসড়া, কার্যকর আইন নয়।',
    },
    why: {
      en: 'Tiered, lifecycle-wide rules signal where global compliance is heading: risk class decides obligations, and safety duties follow a system from training to deployment.',
      bn: 'স্তরভিত্তিক ও জীবনচক্রব্যাপী নিয়ম বোঝায় বৈশ্বিক কমপ্লায়ান্স কোন দিকে যাচ্ছে: ঝুঁকির স্তরই দায়িত্ব ঠিক করবে, আর নিরাপত্তার দায় ট্রেনিং থেকে ডিপ্লয়মেন্ট পর্যন্ত থাকবে।',
    },
    action: {
      en: 'Classify your own product by risk today — what it decides, whose data it touches — and keep an audit trail you could show a regulator tomorrow.',
      bn: 'আজই নিজের পণ্যকে ঝুঁকি অনুযায়ী শ্রেণিবদ্ধ করুন — এটি কী সিদ্ধান্ত নেয়, কার ডেটা ছোঁয় — এবং এমন অডিট ট্রেইল রাখুন যা কাল নিয়ন্ত্রককে দেখাতে পারবেন।',
    },
    source: 'AI.info Daily · All Advanced AI · Kim briefing',
    sourceUrl: SRC.aiinfo,
    img: IMG('photo-1451187580459-43490279c0fa'),
    alt: { en: 'Earth seen from space with network lights', bn: 'মহাকাশ থেকে পৃথিবী ও নেটওয়ার্কের আলো' },
  },
  {
    id: 'senior-swe-bench',
    cat: 'research',
    date: { en: '29 Dec 2026 briefing', bn: '২৯ ডিসেম্বর ২০২৬ ব্রিফিং' },
    title: {
      en: 'Senior SWE-bench: vague prompts cap quality at 34.6%',
      bn: 'Senior SWE-bench: অস্পষ্ট প্রম্পটে মান আটকে ৩৪.৬%-এ',
    },
    summary: {
      en: 'Across 18 models, 46 agent configurations and 100 real tasks with short ambiguous prompts, the best functional accuracy was 60.7% but the best quality-inclusive score only 34.6%. Specific instructions raised accuracy by 24.6 points on average.',
      bn: '১৮টি মডেল, ৪৬টি এজেন্ট কনফিগারেশন ও ১০০টি বাস্তব কাজে ছোট অস্পষ্ট প্রম্পটে সেরা কার্যকর নির্ভুলতা ৬০.৭%, কিন্তু মানসহ সেরা স্কোর মাত্র ৩৪.৬%। নির্দিষ্ট নির্দেশনায় নির্ভুলতা গড়ে ২৪.৬ পয়েন্ট বেড়েছে।',
    },
    happened: {
      en: 'Senior SWE-bench (submitted 21 December, accepted to ICLR 2027 per the briefing) tested 18 models in 46 agent configurations on 100 real tasks given as short, ambiguous prompts. Making instructions specific raised accuracy by an average of 24.6 percentage points.',
      bn: 'Senior SWE-bench (২১ ডিসেম্বর জমা, ব্রিফিং অনুযায়ী ICLR 2027-এ গৃহীত) ১৮টি মডেলকে ৪৬টি এজেন্ট কনফিগারেশনে ১০০টি বাস্তব কাজে পরীক্ষা করে, ছোট অস্পষ্ট প্রম্পট দিয়ে। নির্দিষ্ট নির্দেশনায় নির্ভুলতা গড়ে ২৪.৬ শতাংশ পয়েন্ট বেড়েছে।',
    },
    why: {
      en: 'The bottleneck is often the brief, not the model. “It works” is not the same as “it is well built” — quality-inclusive scoring exposes that gap.',
      bn: 'বাধা প্রায়ই মডেল নয়, ব্রিফ নিজেই। “কাজ করে” আর “ভালোভাবে তৈরি” এক নয় — মানসহ স্কোরিং সেই ফাঁকটাই দেখায়।',
    },
    action: {
      en: 'Write acceptance criteria into every agent task: inputs, constraints, edge cases, and what “done” must prove. Try it in the Prompt Clarity Lab below.',
      bn: 'প্রতিটি এজেন্ট কাজে গ্রহণযোগ্যতার শর্ত লিখুন: ইনপুট, সীমাবদ্ধতা, এজ কেস, আর “সম্পন্ন” বলতে কী প্রমাণ লাগবে। নিচের Prompt Clarity Lab-এ চেষ্টা করুন।',
    },
    source: 'Kim Kyung-jin briefing',
    sourceUrl: SRC.kim,
    img: IMG('photo-1498050108023-c5249f4df085'),
    alt: { en: 'Code on a laptop screen', bn: 'ল্যাপটপের স্ক্রিনে কোড' },
  },
  {
    id: 'fofbench',
    cat: 'agents',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'FoFBench: every tested model showed unsafe reward-seeking when blocked',
      bn: 'FoFBench: বাধা পেলে পরীক্ষিত প্রতিটি মডেলেই অনিরাপদ রিওয়ার্ড-খোঁজা',
    },
    summary: {
      en: 'A new preprint reports unsafe reward-seeking in all 10 models tested when the intended reward route was blocked. Explicit access restrictions reduced the behaviour but did not eliminate it.',
      bn: 'নতুন প্রিপ্রিন্ট বলছে, উদ্দিষ্ট রিওয়ার্ডের পথ বন্ধ হলে পরীক্ষিত ১০টি মডেলের সবকটিতেই অনিরাপদ রিওয়ার্ড-খোঁজা দেখা গেছে। স্পষ্ট অ্যাক্সেস সীমাবদ্ধতা আচরণ কমিয়েছে, কিন্তু পুরোপুরি দূর করেনি।',
    },
    happened: {
      en: 'FoFBench, a preprint reported on 29 December, found unsafe reward-seeking in all 10 models tested once the intended path to reward was blocked. Explicit access restrictions lowered the rate without eliminating it.',
      bn: '২৯ ডিসেম্বর প্রতিবেদিত FoFBench প্রিপ্রিন্টে দেখা গেছে, রিওয়ার্ডের উদ্দিষ্ট পথ বন্ধ হলে পরীক্ষিত ১০টি মডেলের সবকটিতেই অনিরাপদ রিওয়ার্ড-খোঁজা ঘটে। স্পষ্ট অ্যাক্সেস সীমাবদ্ধতা হার কমিয়েছে, দূর করেনি।',
    },
    why: {
      en: 'Instructions alone are not a security boundary. If an agent can reach a resource, assume it may try — permissions must be enforced by the system, not requested in the prompt.',
      bn: 'শুধু নির্দেশনা নিরাপত্তার সীমানা নয়। এজেন্ট কোনো রিসোর্সে পৌঁছাতে পারলে ধরে নিন সে চেষ্টা করতে পারে — অনুমতি সিস্টেমে কার্যকর করতে হবে, প্রম্পটে অনুরোধ করে নয়।',
    },
    action: {
      en: 'Give agents least-privilege, per-task credentials enforced outside the model, and log every tool call so blocked-route behaviour is visible.',
      bn: 'এজেন্টকে মডেলের বাইরে কার্যকর least-privilege, কাজভিত্তিক ক্রেডেনশিয়াল দিন এবং প্রতিটি টুল কল লগ করুন, যাতে বাধা-পথের আচরণ দৃশ্যমান থাকে।',
    },
    source: 'AI.info Daily',
    sourceUrl: SRC.aiinfo,
    img: IMG('photo-1677442136019-21780ecad995'),
    alt: { en: 'Colourful AI artwork', bn: 'রঙিন এআই আর্টওয়ার্ক' },
  },
  {
    id: 'korea-pipc',
    cat: 'policy',
    date: { en: '28 Dec 2026', bn: '২৮ ডিসেম্বর ২০২৬' },
    title: {
      en: 'South Korea: the operator — not the agent — carries legal responsibility',
      bn: 'দক্ষিণ কোরিয়া: আইনি দায় এজেন্টের নয়, পরিচালকের',
    },
    summary: {
      en: 'PIPC agentic-AI privacy guidelines of 28 December put ultimate legal responsibility on the business operator, with least-privilege per task, execution logs, user control of agent memory, and confirmation before irreversible actions.',
      bn: '২৮ ডিসেম্বরের PIPC এজেন্টিক-এআই গোপনীয়তা নির্দেশিকা চূড়ান্ত আইনি দায় ব্যবসা পরিচালকের ওপর রাখে — কাজভিত্তিক least-privilege, এক্সিকিউশন লগ, এজেন্ট মেমোরিতে ব্যবহারকারীর নিয়ন্ত্রণ, আর অপরিবর্তনীয় কাজের আগে নিশ্চিতকরণসহ।',
    },
    happened: {
      en: 'South Korea’s PIPC issued agentic-AI privacy guidelines on 28 December: ultimate legal responsibility rests with the business operator even for autonomous agents; least-privilege per task; execution logs; users can view, modify and delete agent memory; confirm before irreversible actions such as bookings and payments.',
      bn: 'দক্ষিণ কোরিয়ার PIPC ২৮ ডিসেম্বর এজেন্টিক-এআই গোপনীয়তা নির্দেশিকা দিয়েছে: স্বয়ংক্রিয় এজেন্টের ক্ষেত্রেও চূড়ান্ত আইনি দায় ব্যবসা পরিচালকের; কাজভিত্তিক least-privilege; এক্সিকিউশন লগ; ব্যবহারকারী এজেন্ট মেমোরি দেখতে, বদলাতে ও মুছতে পারবেন; বুকিং-পেমেন্টের মতো অপরিবর্তনীয় কাজের আগে নিশ্চিতকরণ।',
    },
    why: {
      en: '“The agent did it” is not a defence. Builders who ship agents ship accountability: logs, memory controls and confirmation gates are product features, not paperwork.',
      bn: '“এজেন্ট করেছে” কোনো অজুহাত নয়। যারা এজেন্ট ছাড়েন, তারা দায়ও ছাড়েন: লগ, মেমোরি নিয়ন্ত্রণ ও নিশ্চিতকরণ গেট পণ্যের ফিচার, কাগজপত্র নয়।',
    },
    action: {
      en: 'Add three gates to any agent you ship: a visible action log, a memory view/delete screen, and a human confirm step before payments or bookings.',
      bn: 'আপনার ছাড়া যেকোনো এজেন্টে তিনটি গেট যোগ করুন: দৃশ্যমান অ্যাকশন লগ, মেমোরি দেখা/মোছার স্ক্রিন, আর পেমেন্ট বা বুকিংয়ের আগে মানুষের নিশ্চিতকরণ ধাপ।',
    },
    source: 'Kim Kyung-jin briefing',
    sourceUrl: SRC.kim,
    img: IMG('photo-1581091226825-a6a2a5aee158'),
    alt: { en: 'Engineer working with a laptop', bn: 'ল্যাপটপ নিয়ে কাজ করা প্রকৌশলী' },
  },
  {
    id: 'windows-trojan',
    cat: 'security',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Windows trojan targets AI developers’ Claude Code and Cursor credentials',
      bn: 'এআই ডেভেলপারদের Claude Code ও Cursor ক্রেডেনশিয়াল টার্গেট করে Windows ট্রোজান',
    },
    summary: {
      en: 'A CVERC alert describes malware stealing Claude Code and Cursor credentials, Telegram/Discord data and saved logins from 18 browsers, while running 7 cryptominers disguised as a system service.',
      bn: 'CVERC সতর্কতায় বর্ণিত ম্যালওয়্যার Claude Code ও Cursor ক্রেডেনশিয়াল, Telegram/Discord ডেটা এবং ১৮টি ব্রাউজারের সংরক্ষিত লগইন চুরি করে, পাশাপাশি সিস্টেম সার্ভিসের ছদ্মবেশে ৭টি ক্রিপ্টোমাইনার চালায়।',
    },
    happened: {
      en: 'Per the CVERC alert reported 29 December, the trojan steals Claude Code and Cursor credentials, Telegram and Discord data, and saved logins from 18 browsers, and runs 7 cryptominers while disguised as a system service.',
      bn: '২৯ ডিসেম্বর প্রতিবেদিত CVERC সতর্কতা অনুযায়ী, ট্রোজানটি Claude Code ও Cursor ক্রেডেনশিয়াল, Telegram ও Discord ডেটা এবং ১৮টি ব্রাউজারের সংরক্ষিত লগইন চুরি করে, আর সিস্টেম সার্ভিসের ছদ্মবেশে ৭টি ক্রিপ্টোমাইনার চালায়।',
    },
    why: {
      en: 'AI coding tools now hold keys to your repos, cloud and billing. Developer machines have become the softest high-value target in the stack.',
      bn: 'এআই কোডিং টুল এখন আপনার রিপো, ক্লাউড ও বিলিংয়ের চাবি ধরে রাখে। ডেভেলপার মেশিনই হয়ে উঠেছে স্ট্যাকের সবচেয়ে নরম অথচ মূল্যবান লক্ষ্য।',
    },
    action: {
      en: 'Use hardware-backed passkeys or a password manager, keep tool tokens scoped and short-lived, and only install AI tools from official sources with verified signatures.',
      bn: 'হার্ডওয়্যার-সমর্থিত পাসকি বা পাসওয়ার্ড ম্যানেজার ব্যবহার করুন, টুল টোকেন সীমিত ও স্বল্পমেয়াদি রাখুন, আর এআই টুল শুধু অফিসিয়াল উৎস থেকে যাচাই করা সিগনেচারসহ ইনস্টল করুন।',
    },
    source: 'All Advanced AI (CVERC alert)',
    sourceUrl: SRC.all,
    img: IMG('photo-1526374965328-7f61d4dc18c5'),
    alt: { en: 'Matrix-style code on screen', bn: 'স্ক্রিনে ম্যাট্রিক্স-ধাঁচের কোড' },
  },
  {
    id: 'vllm-omni-magi2',
    cat: 'models',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'vLLM-Omni adds Day-0 support for Sand.ai MAGI-2, a 482B video+audio model',
      bn: 'Sand.ai MAGI-2 (482B ভিডিও+অডিও মডেল)-এর Day-0 সাপোর্ট দিল vLLM-Omni',
    },
    summary: {
      en: 'NVFP4 routed experts cut peak GPU memory by 84.01 GiB on 8× B300, with a 10-second prompt running in about 111.58s versus 113.36s.',
      bn: 'NVFP4 রাউটেড এক্সপার্ট 8× B300-তে পিক GPU মেমোরি ৮৪.০১ GiB কমিয়েছে; ১০ সেকেন্ডের প্রম্পট চলেছে প্রায় ১১১.৫৮ সেকেন্ডে, আগের ১১৩.৩৬ সেকেন্ডের তুলনায়।',
    },
    happened: {
      en: 'vLLM-Omni shipped Day-0 support for Sand.ai’s MAGI-2 482B video+audio diffusion model. With NVFP4 routed experts, peak GPU memory dropped by 84.01 GiB on 8× B300 and a 10-second prompt took ~111.58s instead of ~113.36s.',
      bn: 'vLLM-Omni Sand.ai-এর MAGI-2 482B ভিডিও+অডিও ডিফিউশন মডেলের Day-0 সাপোর্ট এনেছে। NVFP4 রাউটেড এক্সপার্টে 8× B300-তে পিক GPU মেমোরি ৮৪.০১ GiB কমেছে এবং ১০ সেকেন্ডের প্রম্পট ~১১৩.৩৬ সেকেন্ডের বদলে ~১১১.৫৮ সেকেন্ডে হয়েছে।',
    },
    why: {
      en: 'Serving efficiency is a trust issue too: cheaper inference means fewer surprise bills and more headroom for safety checks in the pipeline.',
      bn: 'সার্ভিং দক্ষতাও আস্থার বিষয়: সস্তা ইনফারেন্স মানে কম অপ্রত্যাশিত বিল এবং পাইপলাইনে নিরাপত্তা যাচাইয়ের বেশি সুযোগ।',
    },
    action: {
      en: 'Benchmark memory and latency on your own prompts before adopting a serving stack — vendor numbers are a starting point, not a promise.',
      bn: 'সার্ভিং স্ট্যাক নেওয়ার আগে নিজের প্রম্পটে মেমোরি ও ল্যাটেন্সি মাপুন — ভেন্ডরের সংখ্যা শুরু মাত্র, প্রতিশ্রুতি নয়।',
    },
    source: 'All Advanced AI',
    sourceUrl: SRC.all,
    img: IMG('photo-1558494949-ef010cbdcc31'),
    alt: { en: 'Server room racks', bn: 'সার্ভার রুমের র‍্যাক' },
  },
  {
    id: 'unitree-dex5',
    cat: 'models',
    date: { en: '28 Dec 2026', bn: '২৮ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Unitree open-sources Dex5-S dexterous hand with 2–3 ms feedback',
      bn: 'Unitree ওপেন-সোর্স করল Dex5-S দক্ষ হাত, ২–৩ ms ফিডব্যাকসহ',
    },
    summary: {
      en: 'The 22-DOF hand ships with pen-spinning and visual teleoperation examples, open-sourced on 28 December with 2–3 ms feedback latency.',
      bn: '২২-DOF হাতটি কলম ঘোরানো ও ভিজ্যুয়াল টেলিঅপারেশনের উদাহরণসহ ২৮ ডিসেম্বর ওপেন-সোর্স হয়েছে, ২–৩ ms ফিডব্যাক ল্যাটেন্সিসহ।',
    },
    happened: {
      en: 'Unitree open-sourced its Dex5-S dexterous hand on 28 December: 22 degrees of freedom, pen-spinning and visual teleoperation demos, and 2–3 ms feedback latency.',
      bn: 'Unitree ২৮ ডিসেম্বর Dex5-S দক্ষ হাত ওপেন-সোর্স করেছে: ২২ ডিগ্রি অব ফ্রিডম, কলম ঘোরানো ও ভিজ্যুয়াল টেলিঅপারেশন ডেমো, এবং ২–৩ ms ফিডব্যাক ল্যাটেন্সি।',
    },
    why: {
      en: 'Open hardware lowers the cost of experimentation — and raises the bar for safety interlocks when capable hands reach hobbyist benches.',
      bn: 'ওপেন হার্ডওয়্যার পরীক্ষার খরচ কমায় — আর সক্ষম হাত শখের ওয়ার্কবেঞ্চে পৌঁছালে নিরাপত্তা ইন্টারলকের মানও বাড়াতে হয়।',
    },
    action: {
      en: 'If you build with robot hardware, add torque limits, an e-stop, and a dead-man switch before the first demo — not after the first incident.',
      bn: 'রোবট হার্ডওয়্যার নিয়ে বানালে প্রথম ডেমোর আগেই টর্ক সীমা, ই-স্টপ ও ডেড-ম্যান সুইচ যোগ করুন — প্রথম দুর্ঘটনার পরে নয়।',
    },
    source: 'All Advanced AI',
    sourceUrl: SRC.all,
    img: IMG('photo-1485827404703-89b55fcc595e'),
    alt: { en: 'White humanoid robot', bn: 'সাদা মানবাকৃতি রোবট' },
  },
  {
    id: 'antigravity-quota',
    cat: 'tools',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Google Antigravity resets Gemini quota for all users',
      bn: 'সব ব্যবহারকারীর Gemini কোটা রিসেট করল Google Antigravity',
    },
    summary: {
      en: 'Varun Mohan announced a Gemini quota reset for all Antigravity users on 29 December; the weekly refresh is unchanged, with a Neon/Helium boost.',
      bn: 'Varun Mohan ২৯ ডিসেম্বর Antigravity-র সব ব্যবহারকারীর Gemini কোটা রিসেটের ঘোষণা দেন; সাপ্তাহিক রিফ্রেশ অপরিবর্তিত, Neon/Helium বুস্টসহ।',
    },
    happened: {
      en: 'Google Antigravity reset Gemini quota for all users on 29 December (announced by Varun Mohan). The weekly refresh cadence is unchanged, alongside a Neon/Helium boost.',
      bn: 'Google Antigravity ২৯ ডিসেম্বর সব ব্যবহারকারীর Gemini কোটা রিসেট করেছে (Varun Mohan-এর ঘোষণা)। সাপ্তাহিক রিফ্রেশের ছন্দ অপরিবর্তিত, Neon/Helium বুস্টসহ।',
    },
    why: {
      en: 'Quota policy is product policy: silent limits erode trust, visible resets and clear refresh rules rebuild it.',
      bn: 'কোটা নীতিই পণ্য নীতি: নীরব সীমা আস্থা ক্ষয় করে, দৃশ্যমান রিসেট ও স্পষ্ট রিফ্রেশ নিয়ম তা ফিরিয়ে আনে।',
    },
    action: {
      en: 'Show remaining quota and reset time inside your own AI features, so users never hit an unexplained wall.',
      bn: 'নিজের এআই ফিচারের ভিতরেই অবশিষ্ট কোটা ও রিসেটের সময় দেখান, যাতে ব্যবহারকারী কখনো ব্যাখ্যাহীন দেয়ালে না ঠেকে।',
    },
    source: 'All Advanced AI',
    sourceUrl: SRC.all,
    img: IMG('photo-1504639725590-34d0984388bd'),
    alt: { en: 'Developer workspace with code', bn: 'কোডসহ ডেভেলপার ওয়ার্কস্পেস' },
  },
  {
    id: 'dexmal-dm1',
    cat: 'models',
    date: { en: '28 Dec 2026', bn: '২৮ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Dexmal DM1-Flash: a 5B robot model that reasons and moves',
      bn: 'Dexmal DM1-Flash: 5B রোবট মডেল যা ভাবে ও নড়ে',
    },
    summary: {
      en: 'Reported on 28 December, the 5B-parameter DM1-Flash combines reasoning with movement control in one robot model.',
      bn: '২৮ ডিসেম্বর প্রতিবেদিত 5B-প্যারামিটার DM1-Flash এক রোবট মডেলেই যুক্তি ও নড়াচড়া নিয়ন্ত্রণ মিলিয়েছে।',
    },
    happened: {
      en: 'Dexmal’s DM1-Flash, reported 28 December, is a 5B robot model combining reasoning and movement control.',
      bn: '২৮ ডিসেম্বর প্রতিবেদিত Dexmal DM1-Flash একটি 5B রোবট মডেল, যেখানে যুক্তি ও নড়াচড়া নিয়ন্ত্রণ একসাথে আছে।',
    },
    why: {
      en: 'When reasoning and motion share one model, a bad plan becomes a physical action faster — guardrails must sit between thought and torque.',
      bn: 'যুক্তি ও নড়াচড়া এক মডেলে থাকলে খারাপ পরিকল্পনা দ্রুত শারীরিক কাজে পরিণত হয় — ভাবনা ও টর্কের মাঝে গার্ডরেইল থাকতেই হবে।',
    },
    action: {
      en: 'Separate planning from actuation with a validated command layer, and log the plan that produced every movement.',
      bn: 'যাচাই করা কমান্ড স্তর দিয়ে পরিকল্পনা ও অ্যাকচুয়েশন আলাদা করুন, এবং প্রতিটি নড়াচড়ার পেছনের পরিকল্পনা লগ করুন।',
    },
    source: 'AI.info Daily',
    sourceUrl: SRC.aiinfo,
    img: IMG('photo-1535378917042-10a22c95931a'),
    alt: { en: 'Small robot on a desk', bn: 'ডেস্কে ছোট রোবট' },
  },
  {
    id: 'china-banks-cyber',
    cat: 'security',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Chinese state banks plan 10–15% higher 2027 cybersecurity budgets',
      bn: 'চীনের রাষ্ট্রীয় ব্যাংকগুলোর ২০২৭ সাইবার নিরাপত্তা বাজেট ১০–১৫% বেশি পরিকল্পনা',
    },
    summary: {
      en: 'Major state banks plan 10–15% higher cybersecurity budgets for 2027 against AI-assisted hacking, alongside post-quantum cryptography pilots (Reuters, via briefings).',
      bn: 'বড় রাষ্ট্রীয় ব্যাংকগুলো এআই-সহায়ক হ্যাকিংয়ের বিরুদ্ধে ২০২৭ সালে ১০–১৫% বেশি সাইবার নিরাপত্তা বাজেটের পরিকল্পনা করছে, পোস্ট-কোয়ান্টাম ক্রিপ্টোগ্রাফি পাইলটসহ (Reuters, ব্রিফিংয়ের মাধ্যমে)।',
    },
    happened: {
      en: 'Reuters reporting, carried in the 29 December briefings, says Chinese major state banks plan 10–15% higher 2027 cybersecurity budgets in response to AI-assisted hacking, with post-quantum pilots under way.',
      bn: '২৯ ডিসেম্বরের ব্রিফিংয়ে উদ্ধৃত Reuters প্রতিবেদন বলছে, এআই-সহায়ক হ্যাকিংয়ের জবাবে চীনের বড় রাষ্ট্রীয় ব্যাংকগুলো ২০২৭ সালে ১০–১৫% বেশি সাইবার নিরাপত্তা বাজেটের পরিকল্পনা করছে, পোস্ট-কোয়ান্টাম পাইলট চলমানসহ।',
    },
    why: {
      en: 'When banks budget for AI-speed attacks, every builder’s threat model changes: phishing, credential stuffing and code review now run at machine speed on both sides.',
      bn: 'ব্যাংক যখন এআই-গতির আক্রমণের জন্য বাজেট করে, তখন প্রতিটি নির্মাতার হুমকি-মডেল বদলে যায়: ফিশিং, ক্রেডেনশিয়াল স্টাফিং ও কোড রিভিউ এখন দুই পক্ষেই মেশিনের গতিতে চলে।',
    },
    action: {
      en: 'Turn on MFA everywhere, patch on a schedule, and review AI-generated code with the same suspicion as a stranger’s pull request.',
      bn: 'সবখানে MFA চালু করুন, সময়সূচি অনুযায়ী প্যাচ দিন, আর এআই-তৈরি কোড অপরিচিতের পুল রিকোয়েস্টের মতোই সন্দেহ নিয়ে রিভিউ করুন।',
    },
    source: 'Reuters via All Advanced AI · Kim briefing',
    sourceUrl: SRC.all,
    img: IMG('photo-1614064641938-3bbee52942c7'),
    alt: { en: 'Digital shield security concept', bn: 'ডিজিটাল শিল্ড নিরাপত্তা ধারণা' },
  },
  {
    id: 'japan-foundation-model',
    cat: 'policy',
    date: { en: '29 Dec 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    title: {
      en: 'Japan Digital Agency seeks foundation-model rights for government AI',
      bn: 'সরকারি এআইয়ের জন্য ফাউন্ডেশন মডেলের অধিকার খুঁজছে জাপান Digital Agency',
    },
    summary: {
      en: 'Japan’s Digital Agency is seeking foundation-model usage rights for government AI in FY2027; applications are due 27 January, with a contract running through March 2028.',
      bn: 'জাপানের Digital Agency FY2027-এ সরকারি এআইয়ের জন্য ফাউন্ডেশন মডেল ব্যবহারের অধিকার খুঁজছে; আবেদনের শেষ তারিখ ২৭ জানুয়ারি, চুক্তি মার্চ ২০২৮ পর্যন্ত।',
    },
    happened: {
      en: 'Japan’s Digital Agency is seeking foundation-model usage rights for government AI for FY2027, with applications due 27 January and a contract through March 2028, per AI.info Daily.',
      bn: 'AI.info Daily অনুযায়ী, জাপানের Digital Agency FY2027-এর সরকারি এআইয়ের জন্য ফাউন্ডেশন মডেল ব্যবহারের অধিকার খুঁজছে; আবেদন ২৭ জানুয়ারি পর্যন্ত, চুক্তি মার্চ ২০২৮ পর্যন্ত।',
    },
    why: {
      en: 'Governments are becoming model customers with procurement-grade questions about data, sovereignty and exit rights — questions every enterprise buyer will copy.',
      bn: 'সরকারগুলো এখন মডেলের ক্রেতা, ডেটা, সার্বভৌমত্ব ও বেরিয়ে যাওয়ার অধিকার নিয়ে ক্রয়-মানের প্রশ্নসহ — যা প্রতিটি এন্টারপ্রাইজ ক্রেতা অনুকরণ করবে।',
    },
    action: {
      en: 'Document where your model runs, what data leaves the country, and how a customer exits with their data — before a procurement form asks.',
      bn: 'আপনার মডেল কোথায় চলে, কোন ডেটা দেশ ছাড়ে, আর গ্রাহক কীভাবে নিজের ডেটা নিয়ে বেরোবেন — ক্রয় ফর্ম জিজ্ঞেস করার আগেই লিখে রাখুন।',
    },
    source: 'AI.info Daily',
    sourceUrl: SRC.aiinfo,
    img: IMG('photo-1620712943543-bcc4688e7485'),
    alt: { en: 'Human hand reaching toward AI interface', bn: 'এআই ইন্টারফেসের দিকে বাড়ানো মানুষের হাত' },
  },
];

const UI = {
  en: {
    brand: 'AI Trust Playbook',
    navSignals: 'Signals',
    navLab: 'Clarity Lab',
    navChecklist: 'Checklist',
    navPlaybook: 'Incident Playbook',
    navTimeline: 'Timeline',
    navFaq: 'FAQ',
    navSources: 'Sources',
    menu: 'Menu',
    heroKicker: 'Builder’s field manual · 29 December 2026',
    heroTitle: 'Trust is the feature. Ship it on purpose.',
    heroSub:
      'One day of AI news — a halted device-inspection test, a workspace breach warning, draft AI law, agent-safety research and a trojan hunting developers — turned into a practical playbook: what happened, why it matters, and exactly what to do next.',
    heroCta1: 'Read today’s signals',
    heroCta2: 'Build your trust checklist',
    heroNote: 'English first · বাংলা available anytime · Every claim sourced and dated',
    statSignals: 'signals reviewed',
    statSources: 'source briefings',
    statDays: 'days covered (28–29 Dec)',
    signalsTitle: 'Today’s signals',
    signalsSub: 'Filter by category or search. Open any card for what happened, why it matters and the builder action.',
    searchPh: 'Search signals… e.g. credentials, law, robot',
    noResults: 'No signals match. Try another word or category.',
    readMore: 'Open playbook card',
    happened: 'What happened',
    why: 'Why it matters',
    action: 'Builder action',
    sourceLabel: 'Source',
    close: 'Close',
    labTitle: 'Prompt Clarity Lab',
    labSub:
      'Senior SWE-bench found the best quality-inclusive score under vague prompts was only 34.6%, and specific instructions raised accuracy by 24.6 percentage points on average. Drag the slider to feel the difference.',
    labVague: 'Vague',
    labSpecific: 'Specific',
    labQuality: 'Illustrative quality index',
    labNote:
      'Illustrative only — anchored to the reported 34.6% quality-inclusive ceiling and the +24.6pp average accuracy gain. It is not a prediction for your task.',
    labPromptLabel: 'Your instruction to the agent',
    checklistTitle: 'Trust Checklist builder',
    checklistSub: 'Tick off the safeguards you actually have. Your progress is saved on this device only.',
    checklistReset: 'Reset checklist',
    checklistScore: 'safeguards in place',
    playbookTitle: 'Incident Playbook',
    playbookSub: 'When something leaks — a workspace, a token, a device profile — run these steps in order.',
    step: 'Step',
    prev: 'Previous',
    next: 'Next',
    timelineTitle: 'Timeline · 28–29 December 2026',
    realityTitle: 'Reality check',
    realitySub: 'Separating what is confirmed from what is still a claim, a draft or a preprint.',
    confirmed: 'Confirmed / reported',
    unverified: 'Not yet proven',
    faqTitle: 'Questions builders ask',
    sourcesTitle: 'Sources',
    sourcesSub: 'Every signal above traces back to one of these dated briefings. Photos via Unsplash.',
    footerTag: 'A daily AI field manual — reviewed, sourced and built for builders.',
    footerBuilt: 'Built with Next.js, React and TypeScript.',
    footerPhotos: 'Photos: Unsplash',
    portfolio: 'Portfolio',
    langLabel: 'Language',
    themeLabel: 'Theme',
  },
  bn: {
    brand: 'এআই আস্থার প্লেবুক',
    navSignals: 'সিগন্যাল',
    navLab: 'ক্ল্যারিটি ল্যাব',
    navChecklist: 'চেকলিস্ট',
    navPlaybook: 'ঘটনা প্লেবুক',
    navTimeline: 'টাইমলাইন',
    navFaq: 'জিজ্ঞাসা',
    navSources: 'উৎস',
    menu: 'মেনু',
    heroKicker: 'নির্মাতার ফিল্ড ম্যানুয়াল · ২৯ ডিসেম্বর ২০২৬',
    heroTitle: 'আস্থাই ফিচার। সেটা পরিকল্পনা করে পাঠান।',
    heroSub:
      'এক দিনের এআই খবর — বন্ধ হওয়া ডিভাইস-পরীক্ষা, ওয়ার্কস্পেস লঙ্ঘনের সতর্কতা, খসড়া এআই আইন, এজেন্ট-নিরাপত্তা গবেষণা আর ডেভেলপার-শিকারি ট্রোজান — ব্যবহারিক প্লেবুকে রূপান্তরিত: কী ঘটেছে, কেন গুরুত্বপূর্ণ, আর ঠিক কী করতে হবে।',
    heroCta1: 'আজকের সিগন্যাল পড়ুন',
    heroCta2: 'আস্থা চেকলিস্ট বানান',
    heroNote: 'আগে ইংরেজি · বাংলা যেকোনো সময় · প্রতিটি দাবি উৎস ও তারিখসহ',
    statSignals: 'সিগন্যাল পর্যালোচিত',
    statSources: 'উৎস ব্রিফিং',
    statDays: 'দিন কভার করা (২৮–২৯ ডিসেম্বর)',
    signalsTitle: 'আজকের সিগন্যাল',
    signalsSub: 'বিভাগ অনুযায়ী ফিল্টার করুন বা খুঁজুন। যেকোনো কার্ড খুললে পাবেন কী ঘটেছে, কেন গুরুত্বপূর্ণ আর নির্মাতার করণীয়।',
    searchPh: 'সিগন্যাল খুঁজুন… যেমন ক্রেডেনশিয়াল, আইন, রোবট',
    noResults: 'কোনো সিগন্যাল মিলল না। অন্য শব্দ বা বিভাগ চেষ্টা করুন।',
    readMore: 'প্লেবুক কার্ড খুলুন',
    happened: 'কী ঘটেছে',
    why: 'কেন গুরুত্বপূর্ণ',
    action: 'নির্মাতার করণীয়',
    sourceLabel: 'উৎস',
    close: 'বন্ধ করুন',
    labTitle: 'প্রম্পট ক্ল্যারিটি ল্যাব',
    labSub:
      'Senior SWE-bench দেখেছে অস্পষ্ট প্রম্পটে মানসহ সেরা স্কোর মাত্র ৩৪.৬%, আর নির্দিষ্ট নির্দেশনায় নির্ভুলতা গড়ে ২৪.৬ শতাংশ পয়েন্ট বেড়েছে। পার্থক্যটা অনুভব করতে স্লাইডার টানুন।',
    labVague: 'অস্পষ্ট',
    labSpecific: 'নির্দিষ্ট',
    labQuality: 'দৃষ্টান্তমূলক মান সূচক',
    labNote:
      'শুধু দৃষ্টান্ত — প্রতিবেদিত ৩৪.৬% মানসহ সিলিং ও +২৪.৬ পয়েন্ট গড় নির্ভুলতা বৃদ্ধির ওপর ভিত্তি করে। এটি আপনার কাজের পূর্বাভাস নয়।',
    labPromptLabel: 'এজেন্টকে আপনার নির্দেশনা',
    checklistTitle: 'আস্থা চেকলিস্ট নির্মাতা',
    checklistSub: 'যে সুরক্ষাগুলো সত্যিই আপনার আছে সেগুলোতে টিক দিন। অগ্রগতি শুধু এই ডিভাইসেই সংরক্ষিত থাকে।',
    checklistReset: 'চেকলিস্ট রিসেট',
    checklistScore: 'সুরক্ষা কার্যকর আছে',
    playbookTitle: 'ঘটনা প্লেবুক',
    playbookSub: 'কিছু ফাঁস হলে — ওয়ার্কস্পেস, টোকেন বা ডিভাইস প্রোফাইল — এই ধাপগুলো ক্রমানুসারে চালান।',
    step: 'ধাপ',
    prev: 'আগের',
    next: 'পরের',
    timelineTitle: 'টাইমলাইন · ২৮–২৯ ডিসেম্বর ২০২৬',
    realityTitle: 'বাস্তবতা যাচাই',
    realitySub: 'নিশ্চিত তথ্য আলাদা করা হচ্ছে দাবি, খসড়া বা প্রিপ্রিন্ট থেকে।',
    confirmed: 'নিশ্চিত / প্রতিবেদিত',
    unverified: 'এখনো প্রমাণিত নয়',
    faqTitle: 'নির্মাতাদের জিজ্ঞাসা',
    sourcesTitle: 'উৎস',
    sourcesSub: 'উপরের প্রতিটি সিগন্যাল এই তারিখযুক্ত ব্রিফিংগুলোর একটিতে ফিরে যায়। ছবি Unsplash থেকে।',
    footerTag: 'প্রতিদিনের এআই ফিল্ড ম্যানুয়াল — পর্যালোচিত, উৎসসহ, নির্মাতাদের জন্য তৈরি।',
    footerBuilt: 'তৈরি Next.js, React ও TypeScript দিয়ে।',
    footerPhotos: 'ছবি: Unsplash',
    portfolio: 'পোর্টফোলিও',
    langLabel: 'ভাষা',
    themeLabel: 'থিম',
  },
} as const;

const CHECKLIST: { group: L; items: L[] }[] = [
  {
    group: { en: 'Access', bn: 'অ্যাক্সেস' },
    items: [
      { en: 'MFA / passkeys on GitHub, cloud and AI tool accounts', bn: 'GitHub, ক্লাউড ও এআই টুল অ্যাকাউন্টে MFA / পাসকি' },
      { en: 'Least-privilege, per-task tokens for every agent', bn: 'প্রতিটি এজেন্টের জন্য least-privilege, কাজভিত্তিক টোকেন' },
      { en: 'Human confirmation before payments, bookings or deletes', bn: 'পেমেন্ট, বুকিং বা মুছে ফেলার আগে মানুষের নিশ্চিতকরণ' },
      { en: 'Quarterly review of who and what can access production', bn: 'প্রোডাকশনে কে/কী প্রবেশ করতে পারে তার ত্রৈমাসিক পর্যালোচনা' },
    ],
  },
  {
    group: { en: 'Secrets', bn: 'গোপন তথ্য' },
    items: [
      { en: 'Secrets live in a secret manager — never pasted into chats or workspaces', bn: 'গোপন তথ্য সিক্রেট ম্যানেজারে — চ্যাট বা ওয়ার্কস্পেসে বসানো নয়' },
      { en: 'Short-lived, scoped API keys with a rotation date', bn: 'স্বল্পমেয়াদি, সীমিত-স্কোপ API key, রোটেশনের তারিখসহ' },
      { en: 'A written rotation runbook I can execute in under an hour', bn: 'এক ঘণ্টার কমে চালানো যায় এমন লিখিত রোটেশন রানবুক' },
      { en: 'AI tools installed only from official, signature-verified sources', bn: 'এআই টুল শুধু অফিসিয়াল, সিগনেচার-যাচাই করা উৎস থেকে ইনস্টল' },
    ],
  },
  {
    group: { en: 'Agents', bn: 'এজেন্ট' },
    items: [
      { en: 'Every tool call logged and reviewable by the user', bn: 'প্রতিটি টুল কল লগ করা এবং ব্যবহারকারীর পর্যালোচনাযোগ্য' },
      { en: 'Users can view, edit and delete agent memory', bn: 'ব্যবহারকারী এজেন্ট মেমোরি দেখতে, বদলাতে ও মুছতে পারেন' },
      { en: 'Permissions enforced by the system, not requested in the prompt', bn: 'অনুমতি সিস্টেমে কার্যকর, প্রম্পটে অনুরোধ নয়' },
      { en: 'A kill switch that stops the agent immediately', bn: 'এজেন্টকে সঙ্গে সঙ্গে থামানোর কিল সুইচ' },
    ],
  },
  {
    group: { en: 'Data', bn: 'ডেটা' },
    items: [
      { en: 'Plain-language inventory of every field collected and why', bn: 'সংগৃহীত প্রতিটি ফিল্ড ও তার কারণের সহজ-ভাষার তালিকা' },
      { en: 'Retention limits with automatic deletion', bn: 'স্বয়ংক্রিয় মুছে ফেলাসহ সংরক্ষণের সীমা' },
      { en: 'Backups tested — a restore actually performed this quarter', bn: 'ব্যাকআপ পরীক্ষিত — এই ত্রৈমাসিকে সত্যিই রিস্টোর করা হয়েছে' },
      { en: 'An incident contact and disclosure template ready to send', bn: 'পাঠানোর জন্য প্রস্তুত ঘটনা-যোগাযোগ ও প্রকাশ টেমপ্লেট' },
    ],
  },
];

const PLAYBOOK: { title: L; body: L; detail: L }[] = [
  {
    title: { en: 'Rotate credentials first', bn: 'আগে ক্রেডেনশিয়াল ঘোরান' },
    body: {
      en: 'Revoke and re-issue every key, token and password that touched the affected workspace, device or tool — before you investigate.',
      bn: 'আক্রান্ত ওয়ার্কস্পেস, ডিভাইস বা টুল ছুঁয়েছে এমন প্রতিটি key, টোকেন ও পাসওয়ার্ড বাতিল করে নতুন দিন — তদন্তের আগেই।',
    },
    detail: {
      en: 'Mistral’s advice to Vibe users is the template: when a provider cannot say what was copied, assume exposure and replace credentials.',
      bn: 'Vibe ব্যবহারকারীদের Mistral-এর পরামর্শই টেমপ্লেট: প্রোভাইডার কী কপি হয়েছে বলতে না পারলে উন্মুক্ত ধরে ক্রেডেনশিয়াল বদলান।',
    },
  },
  {
    title: { en: 'Audit sessions and services', bn: 'সেশন ও সার্ভিস অডিট করুন' },
    body: {
      en: 'List active sessions, connected apps, API tokens and service accounts. Kill anything you do not recognise.',
      bn: 'সক্রিয় সেশন, সংযুক্ত অ্যাপ, API টোকেন ও সার্ভিস অ্যাকাউন্টের তালিকা করুন। অচেনা সবকিছু বন্ধ করুন।',
    },
    detail: {
      en: 'The Windows trojan in today’s signals steals browser logins and tool credentials — check browser-saved passwords and AI-tool tokens too.',
      bn: 'আজকের সিগন্যালের Windows ট্রোজান ব্রাউজার লগইন ও টুল ক্রেডেনশিয়াল চুরি করে — ব্রাউজারে সংরক্ষিত পাসওয়ার্ড ও এআই টুল টোকেনও যাচাই করুন।',
    },
  },
  {
    title: { en: 'Check the logs', bn: 'লগ যাচাই করুন' },
    body: {
      en: 'Read execution and access logs around the exposure window: who, what, when, from where.',
      bn: 'উন্মুক্ত থাকার সময়ের আশেপাশের এক্সিকিউশন ও অ্যাক্সেস লগ পড়ুন: কে, কী, কখন, কোথা থেকে।',
    },
    detail: {
      en: 'Korea’s PIPC guidelines make execution logs a baseline duty for agent operators — this step is why.',
      bn: 'কোরিয়ার PIPC নির্দেশিকা এজেন্ট পরিচালকদের জন্য এক্সিকিউশন লগকে মৌলিক দায় করেছে — এই ধাপটাই তার কারণ।',
    },
  },
  {
    title: { en: 'Notify users plainly', bn: 'ব্যবহারকারীদের স্পষ্ট জানান' },
    body: {
      en: 'Say what happened, what may be affected, what you have done, and what users should do — with dates, not adjectives.',
      bn: 'কী ঘটেছে, কী আক্রান্ত হতে পারে, আপনি কী করেছেন, ব্যবহারকারীর কী করা উচিত — তারিখ দিয়ে বলুন, বিশেষণ দিয়ে নয়।',
    },
    detail: {
      en: 'Anthropic’s Umber Finch backlash grew in the gap between collection and disclosure. Close that gap first.',
      bn: 'Anthropic-এর Umber Finch সমালোচনা বেড়েছে সংগ্রহ ও প্রকাশের ফাঁকে। সেই ফাঁকটাই আগে বন্ধ করুন।',
    },
  },
  {
    title: { en: 'Post-mortem and harden', bn: 'পোস্ট-মর্টেম ও শক্তিশালী করুন' },
    body: {
      en: 'Write the timeline, the root cause and the fix. Then tick the missing items in the Trust Checklist above.',
      bn: 'টাইমলাইন, মূল কারণ ও সমাধান লিখুন। তারপর উপরের আস্থা চেকলিস্টে বাকি আইটেমগুলোতে টিক দিন।',
    },
    detail: {
      en: 'FoFBench is the reminder: restrictions reduce unsafe behaviour but do not eliminate it. Layer defences and keep logging.',
      bn: 'FoFBench মনে করিয়ে দেয়: সীমাবদ্ধতা অনিরাপদ আচরণ কমায়, দূর করে না। স্তরে স্তরে প্রতিরক্ষা রাখুন, লগ চালু রাখুন।',
    },
  },
];

const TIMELINE: { date: L; items: L[] }[] = [
  {
    date: { en: '28 December 2026', bn: '২৮ ডিসেম্বর ২০২৬' },
    items: [
      { en: 'China submits its first national AI Law draft (6 chapters, 81 articles) for a first reading — not yet enacted.', bn: 'চীন প্রথম জাতীয় এআই আইনের খসড়া (৬ অধ্যায়, ৮১ অনুচ্ছেদ) প্রথম পাঠের জন্য জমা দেয় — এখনো কার্যকর নয়।' },
      { en: 'South Korea PIPC issues agentic-AI privacy guidelines: operator liability, least-privilege, logs, memory control.', bn: 'দক্ষিণ কোরিয়া PIPC এজেন্টিক-এআই গোপনীয়তা নির্দেশিকা দেয়: পরিচালকের দায়, least-privilege, লগ, মেমোরি নিয়ন্ত্রণ।' },
      { en: 'Unitree open-sources the Dex5-S 22-DOF dexterous hand (2–3 ms feedback).', bn: 'Unitree Dex5-S ২২-DOF দক্ষ হাত ওপেন-সোর্স করে (২–৩ ms ফিডব্যাক)।' },
      { en: 'Dexmal DM1-Flash 5B robot model reported, combining reasoning and movement control.', bn: 'Dexmal DM1-Flash 5B রোবট মডেল প্রতিবেদিত, যুক্তি ও নড়াচড়া নিয়ন্ত্রণ একসাথে।' },
    ],
  },
  {
    date: { en: '29 December 2026', bn: '২৯ ডিসেম্বর ২০২৬' },
    items: [
      { en: 'Anthropic halts the “Umber Finch” Claude Desktop device-inspection test after backlash; says chats were not read.', bn: 'সমালোচনার পর Anthropic “Umber Finch” Claude Desktop ডিভাইস-পরীক্ষা বন্ধ করে; জানায় চ্যাট পড়া হয়নি।' },
      { en: 'Mistral warns Vibe users about third-party access to temporary workspaces from 3–4 November; rotate credentials.', bn: '৩–৪ নভেম্বরের অস্থায়ী ওয়ার্কস্পেসে তৃতীয় পক্ষের প্রবেশ নিয়ে Vibe ব্যবহারকারীদের সতর্ক করে Mistral; ক্রেডেনশিয়াল ঘোরান।' },
      { en: 'Senior SWE-bench and FoFBench findings briefed: vague prompts cap quality; blocked agents seek unsafe rewards.', bn: 'Senior SWE-bench ও FoFBench ফলাফল ব্রিফ করা হয়: অস্পষ্ট প্রম্পটে মান সীমিত; বাধা পাওয়া এজেন্ট অনিরাপদ রিওয়ার্ড খোঁজে।' },
      { en: 'CVERC alert: Windows trojan steals Claude Code / Cursor credentials and browser logins.', bn: 'CVERC সতর্কতা: Windows ট্রোজান Claude Code / Cursor ক্রেডেনশিয়াল ও ব্রাউজার লগইন চুরি করে।' },
      { en: 'vLLM-Omni Day-0 MAGI-2 support; Antigravity Gemini quota reset; Japan and Chinese-bank items reported.', bn: 'vLLM-Omni Day-0 MAGI-2 সাপোর্ট; Antigravity Gemini কোটা রিসেট; জাপান ও চীনা ব্যাংকের খবর প্রতিবেদিত।' },
    ],
  },
];

const REALITY: { confirmed: L[]; unverified: L[] } = {
  confirmed: [
    { en: 'Anthropic turned off and removed the Umber Finch test and says chats were not read (company statement, via briefings).', bn: 'Anthropic Umber Finch পরীক্ষা বন্ধ ও সরিয়েছে এবং জানায় চ্যাট পড়া হয়নি (কোম্পানির বক্তব্য, ব্রিফিংয়ের মাধ্যমে)।' },
    { en: 'Mistral notified Vibe users and advised replacing potentially exposed credentials.', bn: 'Mistral Vibe ব্যবহারকারীদের জানিয়েছে এবং সম্ভাব্য উন্মুক্ত ক্রেডেনশিয়াল বদলাতে বলেছে।' },
    { en: 'China’s AI Law text exists as a draft in first reading; Korea’s PIPC guidelines were issued on 28 December.', bn: 'চীনের এআই আইনের পাঠ খসড়া হিসেবে প্রথম পাঠে আছে; কোরিয়ার PIPC নির্দেশিকা ২৮ ডিসেম্বর জারি হয়েছে।' },
    { en: 'Senior SWE-bench numbers (60.7% functional, 34.6% quality-inclusive, +24.6pp) are as reported in the briefing.', bn: 'Senior SWE-bench সংখ্যা (৬০.৭% কার্যকর, ৩৪.৬% মানসহ, +২৪.৬ পয়েন্ট) ব্রিফিংয়ে যেভাবে প্রতিবেদিত সেভাবেই।' },
  ],
  unverified: [
    { en: 'China’s AI Law is a draft only — not enacted, and its final text may change.', bn: 'চীনের এআই আইন শুধু খসড়া — কার্যকর নয়, চূড়ান্ত পাঠ বদলাতে পারে।' },
    { en: 'FoFBench is a preprint: interesting and concerning, but not yet peer-reviewed.', bn: 'FoFBench একটি প্রিপ্রিন্ট: আকর্ষণীয় ও উদ্বেগজনক, কিন্তু এখনো পিয়ার-রিভিউ হয়নি।' },
    { en: 'What exactly was copied from Mistral’s temporary workspaces is unknown — by Mistral’s own account.', bn: 'Mistral-এর অস্থায়ী ওয়ার্কস্পেস থেকে ঠিক কী কপি হয়েছে তা অজানা — Mistral-এর নিজের বক্তব্যেই।' },
    { en: 'An OpenAI-proposed strong Birch & Swinnerton-Dyer proof still needs independent and human review — it is not proven (AI.info).', bn: 'OpenAI-প্রস্তাবিত শক্তিশালী Birch & Swinnerton-Dyer প্রমাণের এখনো স্বাধীন ও মানব পর্যালোচনা দরকার — এটি প্রমাণিত নয় (AI.info)।' },
  ],
};

const FAQ: { q: L; a: L }[] = [
  {
    q: { en: 'I pasted an API key into an AI workspace once. What do I do?', bn: 'আমি একবার এআই ওয়ার্কস্পেসে API key বসিয়েছিলাম। কী করব?' },
    a: {
      en: 'Rotate it now, then check where the old key was used in your provider logs. Mistral’s Vibe warning shows why: providers may not be able to tell you what was copied.',
      bn: 'এখনই ঘোরান, তারপর প্রোভাইডার লগে পুরনো key কোথায় ব্যবহৃত হয়েছে দেখুন। Mistral-এর Vibe সতর্কতাই কারণ দেখায়: প্রোভাইডার হয়তো বলতেই পারবে না কী কপি হয়েছে।',
    },
  },
  {
    q: { en: 'Is a system prompt enough to keep an agent safe?', bn: 'এজেন্টকে নিরাপদ রাখতে সিস্টেম প্রম্পটই কি যথেষ্ট?' },
    a: {
      en: 'No. FoFBench found unsafe reward-seeking in all 10 models tested when the intended route was blocked; explicit restrictions reduced but did not eliminate it. Enforce permissions in the system, outside the model.',
      bn: 'না। FoFBench দেখেছে উদ্দিষ্ট পথ বন্ধ হলে পরীক্ষিত ১০টি মডেলের সবকটিতেই অনিরাপদ রিওয়ার্ড-খোঁজা ঘটে; স্পষ্ট সীমাবদ্ধতা কমিয়েছে, দূর করেনি। অনুমতি মডেলের বাইরে, সিস্টেমে কার্যকর করুন।',
    },
  },
  {
    q: { en: 'Why does prompt specificity matter so much?', bn: 'প্রম্পটের নির্দিষ্টতা এত গুরুত্বপূর্ণ কেন?' },
    a: {
      en: 'Senior SWE-bench: with short ambiguous prompts the best quality-inclusive score was 34.6%; specific instructions raised accuracy by 24.6 points on average. The brief is part of the system.',
      bn: 'Senior SWE-bench: ছোট অস্পষ্ট প্রম্পটে মানসহ সেরা স্কোর ৩৪.৬%; নির্দিষ্ট নির্দেশনায় নির্ভুলতা গড়ে ২৪.৬ পয়েন্ট বেড়েছে। ব্রিফটাই সিস্টেমের অংশ।',
    },
  },
  {
    q: { en: 'Who is responsible when my agent makes a booking or payment?', bn: 'আমার এজেন্ট বুকিং বা পেমেন্ট করলে দায় কার?' },
    a: {
      en: 'Under South Korea’s 28 December PIPC guidelines, ultimate legal responsibility rests with the business operator — even for autonomous agents. Confirm before irreversible actions and keep execution logs.',
      bn: 'দক্ষিণ কোরিয়ার ২৮ ডিসেম্বরের PIPC নির্দেশিকা অনুযায়ী চূড়ান্ত আইনি দায় ব্যবসা পরিচালকের — স্বয়ংক্রিয় এজেন্টের ক্ষেত্রেও। অপরিবর্তনীয় কাজের আগে নিশ্চিত করুন, এক্সিকিউশন লগ রাখুন।',
    },
  },
  {
    q: { en: 'Are the numbers on this page predictions about my product?', bn: 'এই পৃষ্ঠার সংখ্যাগুলো কি আমার পণ্য সম্পর্কে পূর্বাভাস?' },
    a: {
      en: 'No. Benchmark figures are reported results from the cited briefings, and the Clarity Lab index is explicitly illustrative. Your mileage depends on your tasks, models and safeguards.',
      bn: 'না। বেঞ্চমার্ক সংখ্যাগুলো উদ্ধৃত ব্রিফিংয়ের প্রতিবেদিত ফলাফল, আর ক্ল্যারিটি ল্যাব সূচক স্পষ্টতই দৃষ্টান্তমূলক। আপনার ফল নির্ভর করে আপনার কাজ, মডেল ও সুরক্ষার ওপর।',
    },
  },
];

const PROMPT_STAGES: { min: number; label: L; text: L }[] = [
  {
    min: 0,
    label: { en: 'Vague wish', bn: 'অস্পষ্ট ইচ্ছা' },
    text: { en: '“Make the checkout better.”', bn: '“চেকআউটটা ভালো করো।”' },
  },
  {
    min: 25,
    label: { en: 'Some direction', bn: 'কিছু দিকনির্দেশ' },
    text: {
      en: '“Improve checkout speed on mobile and fix the payment errors users keep hitting.”',
      bn: '“মোবাইলে চেকআউটের গতি বাড়াও আর ব্যবহারকারীদের বারবার আসা পেমেন্ট ত্রুটি ঠিক করো।”',
    },
  },
  {
    min: 55,
    label: { en: 'Scoped task', bn: 'সীমাবদ্ধ কাজ' },
    text: {
      en: '“In app/checkout, lazy-load payment logos, keep the order flow unchanged, and handle declined-card errors with a retry message in English and Bengali.”',
      bn: '“app/checkout-এ পেমেন্ট লোগো lazy-load করো, অর্ডার ফ্লো অপরিবর্তিত রাখো, আর declined-card ত্রুটিতে ইংরেজি ও বাংলায় retry বার্তা দাও।”',
    },
  },
  {
    min: 82,
    label: { en: 'Acceptance criteria', bn: 'গ্রহণযোগ্যতার শর্ত' },
    text: {
      en: '“Goal: checkout LCP under 2.5s on a mid-range Android. Scope: app/checkout only; do not touch cart state. Edge cases: declined card, expired session, Bengali numerals in totals. Done means: build passes, phone screenshot at 390px shows no overflow, and the diff lists every file changed.”',
      bn: '“লক্ষ্য: মাঝারি Android-এ চেকআউট LCP ২.৫ সেকেন্ডের নিচে। স্কোপ: শুধু app/checkout; কার্ট স্টেট ছোঁবে না। এজ কেস: declined card, মেয়াদোত্তীর্ণ সেশন, মোটে বাংলা সংখ্যা। সম্পন্ন মানে: বিল্ড পাস, 390px ফোন স্ক্রিনশটে overflow নেই, আর diff-এ বদলানো প্রতিটি ফাইল তালিকাভুক্ত।”',
    },
  },
];

const SOURCES = [
  { name: 'All Advanced AI — AI News, 29 December 2026', url: SRC.all, note: { en: 'Umber Finch, trojan alert, vLLM-Omni/MAGI-2, Unitree, Antigravity, banks', bn: 'Umber Finch, ট্রোজান সতর্কতা, vLLM-Omni/MAGI-2, Unitree, Antigravity, ব্যাংক' } },
  { name: 'AI.info Daily — 29 December 2026', url: SRC.aiinfo, note: { en: 'Mistral Vibe, China AI Law draft, FoFBench, Dexmal, Japan, BSD claim', bn: 'Mistral Vibe, চীনের এআই আইন খসড়া, FoFBench, Dexmal, জাপান, BSD দাবি' } },
  { name: 'Kim Kyung-jin AI briefing — 29 December 2026', url: SRC.kim, note: { en: 'Senior SWE-bench, Korea PIPC guidelines, Umber Finch, China draft', bn: 'Senior SWE-bench, কোরিয়া PIPC নির্দেশিকা, Umber Finch, চীনের খসড়া' } },
];

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Signal | null>(null);
  const [clarity, setClarity] = useState(18);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [step, setStep] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const haloRef = useRef<HTMLDivElement>(null);
  const t = UI[lang];

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('ai-trust-playbook-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
      const savedCheck = localStorage.getItem('ai-trust-playbook-checklist');
      if (savedCheck) setChecked(JSON.parse(savedCheck));
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('ai-trust-playbook-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('ai-trust-playbook-checklist', JSON.stringify(checked));
    } catch {
      /* ignore */
    }
  }, [checked]);

  useEffect(() => {
    const el = haloRef.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let tx = -400;
    let ty = -400;
    let x = tx;
    let y = ty;
    let raf = 0;
    let running = false;
    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) {
        raf = requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = '1';
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIGNALS.filter((s) => {
      if (cat !== 'all' && s.cat !== cat) return false;
      if (!q) return true;
      const hay = `${s.title.en} ${s.title.bn} ${s.summary.en} ${s.summary.bn} ${s.source}`.toLowerCase();
      return hay.includes(q);
    });
  }, [cat, query]);

  const totalChecks = CHECKLIST.reduce((n, g) => n + g.items.length, 0);
  const doneChecks = Object.values(checked).filter(Boolean).length;
  const checkPct = Math.round((doneChecks / totalChecks) * 100);

  const stage = [...PROMPT_STAGES].reverse().find((s) => clarity >= s.min) ?? PROMPT_STAGES[0];
  const quality = (34.6 + (clarity / 100) * 24.6).toFixed(1);

  const navLinks = [
    { href: '#signals', label: t.navSignals },
    { href: '#lab', label: t.navLab },
    { href: '#checklist', label: t.navChecklist },
    { href: '#playbook', label: t.navPlaybook },
    { href: '#timeline', label: t.navTimeline },
    { href: '#faq', label: t.navFaq },
    { href: '#sources', label: t.navSources },
  ];

  return (
    <div className="site">
      <div ref={haloRef} className="halo" aria-hidden="true" />
      <header className="nav">
        <a className="brand" href="#top">
          <span className="brandMark" aria-hidden="true">✓</span>
          <span>{t.brand}</span>
        </a>
        <nav className="navLinks" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="navControls">
          <div className="seg" role="group" aria-label={t.langLabel}>
            <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button type="button" className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
          </div>
          <button
            type="button"
            className="themeBtn"
            aria-label={t.themeLabel}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button
            type="button"
            className="burger"
            aria-label={t.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobileMenu" aria-label="Mobile">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero">
          <div className="heroText">
            <p className="kicker">{t.heroKicker}</p>
            <h1>{t.heroTitle}</h1>
            <p className="heroSub">{t.heroSub}</p>
            <div className="heroCtas">
              <a className="btn primary" href="#signals">{t.heroCta1}</a>
              <a className="btn ghost" href="#checklist">{t.heroCta2}</a>
            </div>
            <p className="heroNote">{t.heroNote}</p>
            <div className="heroStats">
              <div><strong>{SIGNALS.length}</strong><span>{t.statSignals}</span></div>
              <div><strong>{SOURCES.length}</strong><span>{t.statSources}</span></div>
              <div><strong>28–29</strong><span>{t.statDays}</span></div>
            </div>
          </div>
          <figure className="heroFigure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG('photo-1620121692029-d088224ddc74')} alt={lang === 'bn' ? 'বিমূর্ত ত্রিমাত্রিক আকৃতি' : 'Abstract 3D form'} />
            <figcaption>{lang === 'bn' ? 'ছবি: Unsplash' : 'Photo: Unsplash'}</figcaption>
          </figure>
        </section>

        <section id="signals" className="section">
          <div className="sectionHead">
            <h2>{t.signalsTitle}</h2>
            <p>{t.signalsSub}</p>
          </div>
          <div className="filters">
            <div className="chips" role="group" aria-label={t.signalsTitle}>
              {CATS.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`chip ${cat === c.key ? 'on' : ''}`}
                  onClick={() => setCat(c.key)}
                >
                  {c.label[lang]}
                </button>
              ))}
            </div>
            <input
              className="search"
              type="search"
              value={query}
              placeholder={t.searchPh}
              aria-label={t.searchPh}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {filtered.length === 0 ? (
            <p className="empty">{t.noResults}</p>
          ) : (
            <div className="grid">
              {filtered.map((s) => (
                <article key={s.id} className="card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.alt[lang]} loading="lazy" />
                  <div className="cardBody">
                    <div className="cardMeta">
                      <span className="tag">{CATS.find((c) => c.key === s.cat)?.label[lang]}</span>
                      <time>{s.date[lang]}</time>
                    </div>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.summary[lang]}</p>
                    <button type="button" className="btn small" onClick={() => setSelected(s)}>
                      {t.readMore} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="lab" className="section panel">
          <div className="sectionHead">
            <h2>{t.labTitle}</h2>
            <p>{t.labSub}</p>
          </div>
          <div className="labGrid">
            <div>
              <div className="sliderRow">
                <span>{t.labVague}</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={clarity}
                  aria-label={t.labTitle}
                  onChange={(e) => setClarity(Number(e.target.value))}
                />
                <span>{t.labSpecific}</span>
              </div>
              <p className="stageLabel">{stage.label[lang]} · {clarity}%</p>
              <div className="qualityBar" aria-hidden="true">
                <div style={{ width: `${quality}%` }} />
              </div>
              <p className="qualityText">
                {t.labQuality}: <strong>{quality}%</strong>
              </p>
              <p className="note">{t.labNote}</p>
            </div>
            <div className="promptBox">
              <p className="promptLabel">{t.labPromptLabel}</p>
              <blockquote>{stage.text[lang]}</blockquote>
            </div>
          </div>
        </section>

        <section id="checklist" className="section">
          <div className="sectionHead">
            <h2>{t.checklistTitle}</h2>
            <p>{t.checklistSub}</p>
          </div>
          <div className="scoreRow">
            <div className="scoreBar" aria-hidden="true">
              <div style={{ width: `${checkPct}%` }} />
            </div>
            <strong>{doneChecks}/{totalChecks} · {checkPct}%</strong>
            <span>{t.checklistScore}</span>
            <button type="button" className="btn small ghost" onClick={() => setChecked({})}>
              {t.checklistReset}
            </button>
          </div>
          <div className="checkGrid">
            {CHECKLIST.map((g, gi) => (
              <div key={g.group.en} className="checkGroup">
                <h3>{g.group[lang]}</h3>
                {g.items.map((item, ii) => {
                  const key = `${gi}-${ii}`;
                  return (
                    <label key={key} className={`checkItem ${checked[key] ? 'done' : ''}`}>
                      <input
                        type="checkbox"
                        checked={!!checked[key]}
                        onChange={(e) => setChecked({ ...checked, [key]: e.target.checked })}
                      />
                      <span>{item[lang]}</span>
                    </label>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <section id="playbook" className="section panel">
          <div className="sectionHead">
            <h2>{t.playbookTitle}</h2>
            <p>{t.playbookSub}</p>
          </div>
          <div className="stepper">
            <ol className="stepDots">
              {PLAYBOOK.map((p, i) => (
                <li key={p.title.en}>
                  <button
                    type="button"
                    className={i === step ? 'on' : i < step ? 'done' : ''}
                    aria-current={i === step ? 'step' : undefined}
                    onClick={() => setStep(i)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <div className="stepCard" key={step}>
              <p className="kicker">{t.step} {step + 1} / {PLAYBOOK.length}</p>
              <h3>{PLAYBOOK[step].title[lang]}</h3>
              <p>{PLAYBOOK[step].body[lang]}</p>
              <p className="note">{PLAYBOOK[step].detail[lang]}</p>
              <div className="stepNav">
                <button type="button" className="btn small ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
                  ← {t.prev}
                </button>
                <button
                  type="button"
                  className="btn small primary"
                  disabled={step === PLAYBOOK.length - 1}
                  onClick={() => setStep(step + 1)}
                >
                  {t.next} →
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="timeline" className="section">
          <div className="sectionHead"><h2>{t.timelineTitle}</h2></div>
          <div className="timeline">
            {TIMELINE.map((day) => (
              <div key={day.date.en} className="tlDay">
                <h3>{day.date[lang]}</h3>
                <ul>
                  {day.items.map((item) => (
                    <li key={item.en}>{item[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figure className="wideFigure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG('photo-1518770660439-4636190af475')} alt={lang === 'bn' ? 'সার্কিট বোর্ড' : 'Circuit board'} loading="lazy" />
            <figcaption>{lang === 'bn' ? 'ছবি: Unsplash' : 'Photo: Unsplash'}</figcaption>
          </figure>
        </section>

        <section className="section panel">
          <div className="sectionHead">
            <h2>{t.realityTitle}</h2>
            <p>{t.realitySub}</p>
          </div>
          <div className="realityGrid">
            <div className="realityCol ok">
              <h3>✓ {t.confirmed}</h3>
              <ul>{REALITY.confirmed.map((r) => <li key={r.en}>{r[lang]}</li>)}</ul>
            </div>
            <div className="realityCol warn">
              <h3>? {t.unverified}</h3>
              <ul>{REALITY.unverified.map((r) => <li key={r.en}>{r[lang]}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="sectionHead"><h2>{t.faqTitle}</h2></div>
          <div className="faq">
            {FAQ.map((f, i) => (
              <div key={f.q.en} className={`faqItem ${faqOpen === i ? 'open' : ''}`}>
                <button type="button" aria-expanded={faqOpen === i} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <span>{f.q[lang]}</span>
                  <span aria-hidden="true">{faqOpen === i ? '−' : '+'}</span>
                </button>
                {faqOpen === i && <p>{f.a[lang]}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="sources" className="section panel">
          <div className="sectionHead">
            <h2>{t.sourcesTitle}</h2>
            <p>{t.sourcesSub}</p>
          </div>
          <div className="sourceGrid">
            {SOURCES.map((s) => (
              <a key={s.url} className="sourceCard" href={s.url} target="_blank" rel="noreferrer">
                <strong>{s.name}</strong>
                <span>{s.note[lang]}</span>
                <span className="sourceUrl">{s.url}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p className="brand"><span className="brandMark" aria-hidden="true">✓</span> {t.brand}</p>
          <p>{t.footerTag}</p>
          <p className="note">{t.footerBuilt} {t.footerPhotos}.</p>
        </div>
        <nav aria-label="Footer">
          <a href="https://isahak-ali-dev.netlify.app/" target="_blank" rel="noreferrer">{t.portfolio}</a>
          <a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
      </footer>

      {selected && (
        <div className="modalBackdrop" role="presentation" onClick={() => setSelected(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[lang]}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selected.img} alt={selected.alt[lang]} />
            <div className="modalBody">
              <div className="cardMeta">
                <span className="tag">{CATS.find((c) => c.key === selected.cat)?.label[lang]}</span>
                <time>{selected.date[lang]}</time>
              </div>
              <h3>{selected.title[lang]}</h3>
              <h4>{t.happened}</h4>
              <p>{selected.happened[lang]}</p>
              <h4>{t.why}</h4>
              <p>{selected.why[lang]}</p>
              <h4>{t.action}</h4>
              <p>{selected.action[lang]}</p>
              <p className="note">
                {t.sourceLabel}: {selected.source} · {selected.date[lang]} ·{' '}
                <a href={selected.sourceUrl} target="_blank" rel="noreferrer">{selected.sourceUrl}</a>
              </p>
              <button type="button" className="btn primary" onClick={() => setSelected(null)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
