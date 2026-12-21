export interface CaseStudy {
  slug: string; n: string; title: string; tag: string;
  world: { bg: string; ink: string; muted: string; acc: string; rule: string; surface: string };
  lead: string; leadEm: string;
  spec: [string, string][];
  live?: { label: string; url: string };
  problemKicker: string; problem: string;
  decisionTitle: string; decisionEm: string; decision: string[];
  facts: string[];
  extra?: { title: string; body: string };
  lessons: string[];
  object: { src: string; alt: string; caption: string };
  devices: { src: string; alt: string };
}

export const CASES: CaseStudy[] = [
  {
    slug: 'foodrisk', n: '01', title: 'FoodRisk AI', tag: 'Food safety · Live',
    world: { bg: '#EEF7EE', ink: '#0E2A22', muted: '#3E5A50', acc: '#0C6B58', rule: '#C9DDCB', surface: '#F8FCF8' },
    lead: 'Most food apps stop at nutrition facts. This one had to tell a person whether a product is safe', leadEm: 'for them.',
    spec: [['Role', 'Primary engineer, frontend and backend'], ['Stack', 'React, TypeScript, Supabase, Gemini'], ['Key call', 'Replaced OCR with image understanding'], ['Hosting', 'Vercel']],
    live: { label: 'Open the live app', url: 'https://allergy-app-five.vercel.app/' },
    problemKicker: 'The problem',
    problem: 'People needed to know whether a product was safe for their own allergies, not just what was in it. Real labels are curved, glossy and badly lit.',
    decisionTitle: 'I replaced the OCR instead of', decisionEm: 'tuning it again.',
    decision: [
      'Text extraction kept failing on real packaging. I redesigned the flow so Gemini image understanding reads the label and interprets it in one step.',
      'Noticing I had spent a week optimising the wrong thing was the lesson.',
    ],
    facts: ['One step instead of several', 'API keys rotate automatically when one hits its limit', 'Central activity and error logging', 'Admin tools for products, users and AI behaviour'],
    lessons: ['Replacing a flawed approach beat optimising it.', 'Quota limits and outages are design inputs, not edge cases.', 'Logging paid for itself within days.'],
    object: { src: 'rebrand/fr_card.webp', alt: 'The FoodRisk sensitivity card with made-up allergens, floating above a line-drawn plinth', caption: 'Fig. 2 · The card that decides what is safe' },
    devices: { src: 'rebrand/fr_duo.webp', alt: 'Two line-drawn phones showing FoodRisk AI scan history and home screen with made-up data' },
  },
  {
    slug: 'scs', n: '02', title: 'Sponsor Compliance System', tag: 'Compliance · Live',
    world: { bg: '#EEF3F8', ink: '#0F1B2D', muted: '#4F5A6B', acc: '#0A6FA8', rule: '#C9D3DE', surface: '#F7FAFC' },
    lead: 'Licensed sponsors have to prove who works for them, on what visa, and with which checks done.', leadEm: 'Every date matters.',
    spec: [['Role', 'Frontend architecture, access control, logging, deployment'], ['Stack', 'React, TypeScript, Supabase, Edge Functions'], ['Users', 'HR teams, compliance officers, workers'], ['Status', 'Live on client-owned infrastructure']],
    live: { label: 'Open the live platform', url: 'https://sponsors.mgvprojects.co.uk/' },
    problemKicker: 'The product',
    problem: 'Employees, visas, right-to-work checks, DBS checks and deadlines in one place, with alerts before anything expires.',
    decisionTitle: 'Access is part of the product,', decisionEm: 'not an add-on.',
    decision: [
      'HR managers, compliance officers, super admins and the workers themselves each see and change different records. I built the role-based access control that decides what each of them can do.',
      'I added centralised logging so problems could be traced, then hosted and deployed the platform through the company\u2019s production checklist.',
    ],
    facts: ['Role-based access control', 'Centralised activity and error logging', 'Responsive layouts across the whole app', 'Deployment through a production checklist'],
    extra: { title: 'Moving the data', body: 'When the client moved to infrastructure they own, I moved the records across: 45 tables in dependency order, users and files separately, every table checked by row count, then an independent QA pass that caught what I had missed.' },
    lessons: ['The failures that hurt are the ones that succeed with the wrong shape.', 'You can\u2019t fully test your own work. You already know what it is supposed to do.'],
    object: { src: 'rebrand/scs_card.webp', alt: 'The compliance tasks panel with made-up workers, floating above a line-drawn plinth', caption: 'Fig. 2 · What is overdue, and for whom' },
    devices: { src: 'rebrand/scs_laptop.webp', alt: 'A line-drawn laptop showing the compliance dashboard with made-up workers' },
  },
  {
    slug: 'spiritconnect', n: '03', title: 'Spirit Connect', tag: 'Guided prayer · Handed over',
    world: { bg: '#4A0D12', ink: '#F6EAD3', muted: '#D9C4B8', acc: '#E2B45A', rule: '#6E2A30', surface: '#5A1418' },
    lead: 'A guided prayer that stutters isn\u2019t a bug.', leadEm: 'It\u2019s a broken moment.',
    spec: [['Role', 'Built from scratch'], ['Stack', 'React, TypeScript, Supabase, Speechmatics, Resend'], ['Hosting', 'Cloudflare Pages, custom domain'], ['Status', 'Handed over']],
    problemKicker: 'The product',
    problem: 'Structured prayer sessions with voice narration and background audio that advance on their own, plus a journal and community testimonies.',
    decisionTitle: 'I tested on real phones,', decisionEm: 'not in developer tools.',
    decision: [
      'Audio timing varied between browsers, iPhones blocked autoplay, and narration drifted out of sync. Instead of patching each device, I reworked how audio loads and starts.',
      'I cleaned the client\u2019s content before it reached the player, and checked every change on real devices.',
    ],
    facts: ['Sessions that advance on their own', 'Narration and background audio kept in step', 'Content cleaned before playback', 'DNS and custom domain on Cloudflare'],
    lessons: ['Test where people use it, not where you build it.', 'Flows that depend on timing have to allow for slow networks and browser rules.', 'Sometimes the experience is the product.'],
    object: { src: 'rebrand/sp_card.webp', alt: 'The Today\u2019s Prayer Focus card with a made-up prayer, floating above a line-drawn plinth', caption: 'Fig. 2 · One prayer, one day' },
    devices: { src: 'rebrand/sp_duo.webp', alt: 'Two line-drawn phones showing Spirit Connect with made-up prayers and testimonies' },
  },
];
