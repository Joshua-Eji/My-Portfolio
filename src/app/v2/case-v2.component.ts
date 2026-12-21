import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteFrameComponent, Chapter } from './site-frame.component';
import { ScrollService } from './scroll.service';
import { CASES } from './case-data';

@Component({
  selector: 'app-case-v2',
  standalone: true,
  imports: [RouterLink, SiteFrameComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[style.--bg]': 'c().world.bg', '[style.--ink]': 'c().world.ink', '[style.--muted]': 'c().world.muted',
    '[style.--accent]': 'c().world.acc', '[style.--rule]': 'c().world.rule', '[style.--surface]': 'c().world.surface',
  },
  template: `
    <div class="wipe" aria-hidden="true"></div>
    <v2-frame [chapters]="chapters" active="top" />
    <article>
      <section class="open" id="top">
        <div class="txt rv">
          <a class="back" routerLink="/" fragment="work">Back to work</a>
          <p class="tag">Case study {{ c().n }} · {{ c().tag }}</p>
          <h1>{{ c().title }}</h1>
          <p class="lead">{{ c().lead }} <em>{{ c().leadEm }}</em></p>
          <dl class="spec">
            <dt class="head">Spec</dt><dd class="head"></dd>
            @for (s of c().spec; track s[0]) {<dt>{{ s[0] }}</dt><dd>{{ s[1] }}</dd>}
          </dl>
          @if (c().live; as l) {<a class="live" [href]="l.url" target="_blank" rel="noopener">{{ l.label }}</a>}
        </div>
        <figure class="obj rv">
          <img [src]="c().object.src" [alt]="c().object.alt" width="1100" height="1560">
          <figcaption>{{ c().object.caption }}</figcaption>
        </figure>
      </section>

      <section class="problem rv">
        <p class="kicker">{{ c().problemKicker }}</p>
        <p class="big">{{ c().problem }}</p>
      </section>

      <section class="decision" id="decision">
        <div class="txt rv">
          <p class="kicker">The decision</p>
          <h2>{{ c().decisionTitle }} <em>{{ c().decisionEm }}</em></h2>
          @for (d of c().decision; track $index) {<p [class.soft]="$index > 0">{{ d }}</p>}
        </div>
        <img class="rv" [src]="c().devices.src" [alt]="c().devices.alt" loading="lazy" decoding="async">
      </section>

      <section class="facts" id="more">
        <p class="kicker rv">What else I did</p>
        <ul>@for (f of c().facts; track f) {<li class="rv">{{ f }}</li>}</ul>
        @if (c().extra; as x) {
          <div class="extra rv"><h3>{{ x.title }}</h3><p>{{ x.body }}</p></div>
        }
      </section>

      <section class="lessons rv">
        <p class="kicker">What I took from it</p>
        <ol>@for (l of c().lessons; track l) {<li>{{ l }}</li>}</ol>
      </section>

      <a class="next" id="next" [routerLink]="'/engineering/' + next().slug">
        <span class="kicker">Next project · {{ next().n }}</span>
        <span class="nt">{{ next().title }}</span>
        <img [src]="next().object.src" alt="" loading="lazy" decoding="async">
      </a>
    </article>
  `,
  styles: [`
    :host{display:block;background:var(--bg);color:var(--ink);font-family:var(--f-body);transition:background .6s var(--e-world)}
    .wipe{position:fixed;inset:0;z-index:60;background:#151615;pointer-events:none;animation:wipe .9s var(--e-world) .05s both}
    @keyframes wipe{from{clip-path:inset(0 0 0 0)}to{clip-path:inset(0 0 100% 0)}}
    article{padding:0 clamp(24px,7vw,120px)}
    em{font-family:var(--f-serif);font-weight:400;letter-spacing:0}
    .kicker,.tag{margin:0;font:12px var(--f-mono);color:var(--accent)}
    .rv{opacity:0;transform:translateY(24px);transition:opacity .9s var(--e-out),transform .9s var(--e-out)}
    .rv.in{opacity:1;transform:none}

    .open{min-height:100svh;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(24px,5vw,72px);align-items:center;padding:110px 0 48px;box-sizing:border-box}
    .txt{display:flex;flex-direction:column;gap:20px;align-items:flex-start}
    .back{font-size:14px;color:var(--ink);text-decoration:none;border-bottom:1px solid var(--rule)}
    h1{margin:0;font-size:clamp(48px,7vw,104px);line-height:.95;font-weight:500;letter-spacing:-.035em}
    .lead{margin:0;font-size:clamp(19px,1.8vw,25px);line-height:1.4;max-width:30ch}
    .spec{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:8px 0 0;padding:16px 18px;border:1px solid var(--rule);border-radius:10px;background:var(--surface);font:12px/1.6 var(--f-mono);max-width:460px}
    .spec dt{color:var(--accent)}.spec dd{margin:0}.spec .head{grid-column:1/-1;margin-bottom:4px}
    .live{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;background:var(--ink);color:var(--bg);text-decoration:none;font-weight:500;font-size:15px}
    .live:focus-visible,.back:focus-visible,.next:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
    .obj{margin:0;position:relative;display:flex;flex-direction:column;align-items:center}
    .obj img{width:100%;max-width:520px;height:auto;max-height:78svh;object-fit:contain}
    .obj figcaption{align-self:flex-end;font:12px var(--f-mono);color:var(--muted)}

    .problem{padding:14vh 0;border-top:1px solid var(--rule);display:grid;gap:22px}
    .big{margin:0;font-size:clamp(28px,3.6vw,52px);line-height:1.14;font-weight:500;letter-spacing:-.02em;max-width:24ch}

    .decision{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(24px,5vw,72px);align-items:center;padding:8vh 0 12vh}
    h2{margin:0;font-size:clamp(34px,4.2vw,60px);line-height:1.02;font-weight:500;letter-spacing:-.025em}
    .decision p{margin:0;font-size:clamp(16px,1.4vw,19px);line-height:1.55;max-width:44ch}
    .decision p.soft{color:var(--muted)}
    .decision img{width:100%;height:auto}

    .facts{padding:10vh 0;border-top:1px solid var(--rule)}
    .facts ul{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
    .facts li{border-top:2px solid var(--rule);padding-top:14px;font-size:clamp(16px,1.3vw,19px);line-height:1.4}
    .facts li:first-child{border-top-color:var(--accent)}
    .extra{margin-top:56px;max-width:720px;padding:22px 24px;border:1px solid var(--rule);border-radius:12px;background:var(--surface)}
    .extra h3{margin:0 0 8px;font:12px var(--f-mono);color:var(--accent);font-weight:400}
    .extra p{margin:0;font-size:17px;line-height:1.55}

    .lessons{padding:12vh 0;border-top:1px solid var(--rule)}
    .lessons ol{margin:24px 0 0;padding:0;list-style:none;counter-reset:l;display:grid;gap:18px}
    .lessons li{counter-increment:l;font-size:clamp(24px,3vw,42px);line-height:1.15;font-weight:500;letter-spacing:-.018em;display:flex;gap:18px}
    .lessons li::before{content:"0" counter(l);font:12px var(--f-mono);color:var(--accent);padding-top:.7em;letter-spacing:0}

    .next{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);align-items:end;gap:24px;margin:0 calc(-1 * clamp(24px,7vw,120px));padding:10vh clamp(24px,7vw,120px) calc(var(--edge) + 48px);border-top:1px solid var(--rule);color:var(--ink);text-decoration:none}
    .next .kicker{grid-column:1/-1}
    .nt{font-size:clamp(40px,6vw,92px);line-height:1;font-weight:500;letter-spacing:-.035em;transition:transform .2s var(--e-ui)}
    .next:hover .nt{transform:translateX(8px)}
    .next img{width:100%;height:auto;opacity:.9}

    @media (max-width:820px){
      .open,.decision{grid-template-columns:minmax(0,1fr)}
      .open{padding-top:96px}.obj img{max-width:340px}
      .facts ul{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
      .next{grid-template-columns:minmax(0,1fr)}.next img{order:-1;width:150px;justify-self:end}.nt{font-size:clamp(36px,11vw,52px)}
    }
  `]
})
export class CaseV2Component {
  slug = input<string>('foodrisk');
  c = computed(() => CASES.find(x => x.slug === this.slug()) ?? CASES[0]);
  next = computed(() => CASES[(CASES.indexOf(this.c()) + 1) % CASES.length]);
  chapters: Chapter[] = [{ id: 'top', label: '00 Overview' }, { id: 'decision', label: '01 Decision' }, { id: 'more', label: '02 Details' }, { id: 'next', label: '03 Next' }];
  private host = inject(ElementRef<HTMLElement>);
  private scroll = inject(ScrollService);
  private destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      this.scroll.start();
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
      const watch = () => (this.host.nativeElement as HTMLElement).querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
      watch();
      const mo = new MutationObserver(watch); mo.observe(this.host.nativeElement, { childList: true, subtree: true });
      this.destroy.onDestroy(() => { io.disconnect(); mo.disconnect(); });
    });
  }
}
