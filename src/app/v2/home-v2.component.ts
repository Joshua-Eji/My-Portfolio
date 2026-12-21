import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExplodeHeroComponent } from './explode-hero.component';
import { SiteFrameComponent, Chapter } from './site-frame.component';
import { ScrollService } from './scroll.service';
import { AssemblyComponent } from './assembly.component';

const STEPS = [
  { verb: 'brief', text: 'I start with the product, the users and the constraints, before any code.', proof: 'Requirement and product documents on client projects' },
  { verb: 'prototype', text: 'The first solution is rarely the best one. I test it, watch it and refine it.', proof: 'FoodRisk AI: dropped OCR once testing showed it was the wrong tool' },
  { verb: 'build', text: 'React, TypeScript and Supabase, from the client\u2019s brief to deployment.', proof: 'Built from scratch: FoodRisk AI, Spirit Connect' },
  { verb: 'ship', text: 'Hosted, deployed and checked on real devices, not only in developer tools.', proof: 'Vercel and Cloudflare Pages, custom domains configured' },
  { verb: 'hand over', text: 'Documentation and handover notes, so the software outlives its first developer.', proof: 'Migration guides, architecture diagrams, weekly reports' },
];

const WORK = [
  { n: '01', tag: 'Food safety · Live', title: 'FoodRisk AI', line: 'Reads food labels with AI image understanding and checks them against a person\u2019s allergies.',
    spec: [['Role', 'Primary engineer, frontend and backend'], ['Stack', 'React, TypeScript, Supabase, Gemini'], ['Hosting', 'Vercel']],
    img: 'rebrand/fr_phone.webp', alt: 'A line-drawn phone showing the FoodRisk AI home screen with made-up data', link: '/engineering/foodrisk',
    bg: '#EEF7EE', ink: '#0E2A22', acc: '#0C6B58', rule: '#C9DDCB' },
  { n: '02', tag: 'Compliance · Live', title: 'Sponsor Compliance System', line: 'Compliance management for UK Home Office licensed sponsors: workers, visas, right-to-work checks and alerts.',
    spec: [['Role', 'Frontend architecture, access control, logging'], ['Stack', 'React, TypeScript, Supabase, Edge Functions'], ['Status', 'Live on client-owned infrastructure']],
    img: 'rebrand/scs_laptop.webp', alt: 'A line-drawn laptop showing the compliance dashboard with made-up workers', link: '/engineering/scs',
    bg: '#EEF3F8', ink: '#0F1B2D', acc: '#0A6FA8', rule: '#C9D3DE' },
  { n: '03', tag: 'Guided prayer · Handed over', title: 'Spirit Connect', line: 'Guided prayer with narration and background audio kept in sync across browsers and phones.',
    spec: [['Role', 'Built from scratch'], ['Stack', 'React, TypeScript, Supabase, Speechmatics, Resend'], ['Hosting', 'Cloudflare Pages']],
    img: 'rebrand/sp_duo.webp', alt: 'Two line-drawn phones showing Spirit Connect with made-up prayers and testimonies', link: '/engineering/spiritconnect',
    bg: '#4A0D12', ink: '#F6EAD3', acc: '#E2B45A', rule: '#6E2A30' },
];

const ABOUT = [
  'Over fifteen months at Bincom Dev Center I worked on four client products and built two of them from scratch.',
  'I work across the stack in React, TypeScript and Supabase, from the client\u2019s brief to deployment and handover.',
  'I also taught web development to more than 100 people at Bincom Academy. Eight of them later became my colleagues.',
];

@Component({
  selector: 'app-home-v2',
  standalone: true,
  imports: [RouterLink, ExplodeHeroComponent, SiteFrameComponent, AssemblyComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <v2-frame [chapters]="chapters" [active]="active()" />
    <main class="v2">
      <v2-explode-hero />

      <section class="how" id="brief" #howSec [style.height.vh]="steps.length * 100">
        <div class="pin">
          <p class="eyebrow">How I work · {{ steps.length }} chapters</p>
          <ol class="verbs" #verbs>
            @for (s of steps; track s.verb) {
              <li>I <em>{{ s.verb }}</em></li>
            }
          </ol>
          <div class="num" aria-hidden="true"><div class="strip" #strip>@for (s of steps; track s.verb; let i = $index) {<span>0{{ i + 1 }}<b>.</b></span>}</div></div>
          <div class="texts" #texts>
            @for (s of steps; track s.verb) {
              <div class="t"><p>{{ s.text }}</p><div class="spec"><span>Proof</span>{{ s.proof }}</div></div>
            }
          </div>
          <div class="ticks" aria-hidden="true" #ticks>@for (s of steps; track s.verb) {<i></i>}</div>
        </div>
      </section>

      <section class="work" id="work" #workSec>
        <div class="pin">
          <p class="eyebrow">Selected work · 3 projects</p>
          <div class="track" #track>
            @for (p of work; track p.n) {
              <a class="frame" [routerLink]="p.link" [style.--bg]="p.bg" [style.--ink]="p.ink" [style.--acc]="p.acc" [style.--rl]="p.rule">
                <div class="info">
                  <p class="tag">{{ p.n }} · {{ p.tag }}</p>
                  <h2>{{ p.title }}</h2>
                  <p class="line">{{ p.line }}</p>
                  <dl>@for (s of p.spec; track s[0]) {<div><dt>{{ s[0] }}</dt><dd>{{ s[1] }}</dd></div>}</dl>
                  <span class="more">Read the case study</span>
                </div>
                <img [src]="p.img" [alt]="p.alt" loading="lazy" decoding="async">
              </a>
            }
          </div>
        </div>
      </section>

      <section class="about" id="about" #aboutSec>
        <p class="eyebrow">About</p>
        @for (a of about; track $index) {<p class="al">{{ a }}</p>}
      </section>

      <footer class="close" id="contact">
        <v2-assembly class="whole" />
        <h2>Open to frontend and full-stack roles, <em>remote or in Lagos.</em></h2>
        <div class="links">
          <a class="btn solid" href="mailto:joshuaejiobih&#64;gmail.com">Email me</a>
          <a href="https://www.linkedin.com/in/joshua-ejiobih" rel="noopener">LinkedIn</a>
          <a href="https://github.com/Joshua-Eji" rel="noopener">GitHub</a>
          <a routerLink="/resume">Résumé</a>
        </div>
        <p class="sig">Joshua Ejiobih · Lagos · Fig. 1, assembled</p>
      </footer>
    </main>
  `,
  styles: [`
    :host{display:block;background:var(--bg);color:var(--ink);font-family:var(--f-body)}
    .v2{position:relative}
    .eyebrow{margin:0;font:12px var(--f-mono);color:var(--muted)}
    em{font-family:var(--f-serif);font-weight:400;letter-spacing:0}
    .pin{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;box-sizing:border-box}

    .how .pin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:48px;padding:96px clamp(24px,7vw,120px) 80px}
    .how .eyebrow{position:absolute;top:96px;left:clamp(24px,7vw,120px)}
    .verbs{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
    .verbs li{font-size:clamp(22px,2.2vw,30px);font-weight:500;color:var(--dim);transform-origin:left center;transition:color .4s var(--e-out),transform .56s var(--e-page)}
    .verbs li.on{color:var(--ink);transform:scale(2.3);margin:.5em 0 .55em}
    .verbs li.past{color:#A3A69C}
    .num{grid-column:2;height:clamp(140px,19vw,300px);overflow:hidden;font-size:clamp(140px,19vw,300px);line-height:1;font-weight:500;letter-spacing:-.06em}
    .strip{display:flex;flex-direction:column;transition:transform .56s var(--e-page)}
    .strip span{height:1em;display:block}.strip b{color:var(--accent);font-weight:500}
    .texts{grid-column:2;position:relative;min-height:150px}
    .t{position:absolute;inset:0 auto auto 0;opacity:0;transform:translateY(14px);transition:opacity .4s var(--e-out),transform .56s var(--e-page)}
    .t.on{opacity:1;transform:none}
    .t p{margin:0 0 18px;font-size:clamp(18px,1.6vw,22px);line-height:1.45;max-width:32ch}
    .spec{display:inline-block;border:1px solid var(--rule);border-radius:10px;padding:12px 16px;font:12px/1.6 var(--f-mono);color:var(--muted);background:var(--surface)}
    .spec span{color:var(--accent);margin-right:10px}
    .how .pin>.verbs{grid-row:1/4}
    .ticks{position:absolute;left:clamp(24px,7vw,120px);right:clamp(24px,7vw,120px);bottom:48px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
    .ticks i{height:2px;background:var(--rule);transition:background .3s var(--e-ui)}
    .ticks i.past{background:var(--ink)}.ticks i.on{background:var(--accent)}
    @media (max-width:760px){
      .how .pin{grid-template-columns:minmax(0,1fr);align-content:center;gap:20px;padding-top:120px}
      .num,.texts{grid-column:1}.how .pin>.verbs{grid-row:auto}
      .verbs{flex-direction:row;flex-wrap:wrap;gap:4px 14px}.verbs li{font-size:16px}.verbs li.on{transform:none;margin:0;color:var(--accent)}
      .num{height:120px;font-size:120px}.texts{min-height:190px}
    }

    .work{height:320vh}
    .work .pin{display:flex;flex-direction:column;justify-content:center;gap:24px;padding:96px 0 56px}
    .work .eyebrow{padding-left:clamp(24px,7vw,120px)}
    .track{display:flex;gap:28px;padding:0 clamp(24px,7vw,120px);will-change:transform}
    .frame{flex:none;width:min(980px,86vw);height:min(640px,72svh);border-radius:20px;background:var(--bg);color:var(--ink);text-decoration:none;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:24px;padding:clamp(22px,3.4vw,48px);box-sizing:border-box;overflow:hidden;transition:transform .2s var(--e-ui)}
    .frame:hover{transform:translateY(-4px)}.frame:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
    .info{display:flex;flex-direction:column;gap:14px;min-height:0}
    .tag{margin:0;font:12px var(--f-mono);color:var(--acc)}
    .frame h2{margin:0;font-size:clamp(34px,4.4vw,64px);line-height:1;font-weight:500;letter-spacing:-.03em}
    .line{margin:0;font-size:clamp(15px,1.4vw,19px);line-height:1.45;max-width:28ch}
    dl{margin:auto 0 0;border:1px solid var(--rl);border-radius:10px;padding:12px 16px;font:12px/1.7 var(--f-mono)}
    dl div{display:flex;gap:8px}dt{color:var(--acc);min-width:5.5em}dd{margin:0}
    .more{font-size:14px;font-weight:500;border-bottom:1px solid currentColor;align-self:flex-start}
    .frame img{width:100%;height:100%;object-fit:contain;min-height:0}
    @media (max-width:760px){.frame{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);height:76svh}.frame dl,.more{display:none}}

    .about{padding:22vh clamp(24px,7vw,120px) 18vh;max-width:1100px;display:flex;flex-direction:column;gap:18px}
    .al{margin:0;font-size:clamp(26px,3.2vw,46px);line-height:1.18;font-weight:500;letter-spacing:-.018em;color:var(--dim);transition:color .3s linear}

    .close{position:relative;border-top:1px solid var(--rule);margin:0 var(--edge) var(--edge);padding:12vh clamp(24px,7vw,120px) 64px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:40px;align-items:end}
    .whole{grid-column:2;grid-row:1/3;width:100%;max-width:520px;justify-self:end}
    .close h2{margin:0;font-size:clamp(34px,4.6vw,64px);line-height:1.04;font-weight:500;letter-spacing:-.025em}
    .links{display:flex;flex-wrap:wrap;gap:20px;align-items:center}
    .links a{color:var(--ink);font-size:15px}
    .btn{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;text-decoration:none;font-weight:500}
    .btn.solid{background:var(--ink);color:var(--bg)!important}
    .sig{grid-column:1/-1;margin:24px 0 0;font:12px var(--f-mono);color:var(--muted)}
    @media (max-width:760px){.close{grid-template-columns:minmax(0,1fr)}.whole{grid-column:1;grid-row:auto;justify-self:center;max-width:320px}}
  `]
})
export class HomeV2Component {
  steps = STEPS;
  work = WORK;
  about = ABOUT;
  chapters: Chapter[] = [
    { id: 'index', label: '00 Index' }, { id: 'brief', label: '01 Brief' }, { id: 'work', label: '02 Work' },
    { id: 'about', label: '03 About' }, { id: 'contact', label: '04 Contact' },
  ];
  active = signal('index');
  private how = viewChild.required<ElementRef<HTMLElement>>('howSec');
  private verbs = viewChild.required<ElementRef<HTMLElement>>('verbs');
  private strip = viewChild.required<ElementRef<HTMLElement>>('strip');
  private texts = viewChild.required<ElementRef<HTMLElement>>('texts');
  private ticks = viewChild.required<ElementRef<HTMLElement>>('ticks');
  private workEl = viewChild.required<ElementRef<HTMLElement>>('workSec');
  private track = viewChild.required<ElementRef<HTMLElement>>('track');
  private aboutEl = viewChild.required<ElementRef<HTMLElement>>('aboutSec');
  private scroll = inject(ScrollService);
  private destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.scroll.start();
      const how = this.how().nativeElement, work = this.workEl().nativeElement, track = this.track().nativeElement, about = this.aboutEl().nativeElement;
      const verbs = Array.from(this.verbs().nativeElement.children) as HTMLElement[];
      const texts = Array.from(this.texts().nativeElement.children) as HTMLElement[];
      const ticks = Array.from(this.ticks().nativeElement.children) as HTMLElement[];
      const strip = this.strip().nativeElement;
      const lines = Array.from(about.querySelectorAll('.al')) as HTMLElement[];
      let step = -1;
      const setStep = (i: number) => {
        if (i === step) return; step = i;
        strip.style.transform = `translateY(${-i}em)`;
        [verbs, texts, ticks].forEach(list => list.forEach((el, k) => { el.classList.toggle('on', k === i); el.classList.toggle('past', k < i); }));
      };
      setStep(0);
      const sections: [string, HTMLElement][] = [['brief', how], ['work', work], ['about', about]];
      const tick = () => {
        setStep(Math.min(STEPS.length - 1, Math.floor(ScrollService.progress(how) * STEPS.length * 0.999)));
        const wr = work.getBoundingClientRect();
        if (wr.bottom > 0 && wr.top < innerHeight) {
          const span = track.scrollWidth - innerWidth;
          track.style.transform = `translate3d(${-ScrollService.progress(work) * Math.max(0, span)}px,0,0)`;
        }
        const mid = innerHeight * .55;
        lines.forEach(l => { const r = l.getBoundingClientRect(); const on = r.top < mid; l.style.color = on ? 'var(--ink)' : 'var(--dim)'; });
        let a = 'index';
        for (const [id, el] of sections) if (el.getBoundingClientRect().top < innerHeight * .5) a = id;
        if (document.documentElement.scrollHeight - scrollY - innerHeight < 40) a = 'contact';
        if (a !== this.active()) this.active.set(a);
      };
      const off = this.scroll.add(tick);
      this.destroy.onDestroy(off);
    });
  }
}
