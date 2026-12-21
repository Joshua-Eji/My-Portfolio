import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollService } from './scroll.service';
import { createExplodeScene, webglAvailable } from './explode-scene';

const LAYERS = [
  { name: 'Interface', sub: 'what people touch', proof: 'React, TypeScript, Angular. Tested on real phones.' },
  { name: 'Logic', sub: 'rules and state', proof: 'Edge Functions, AI calls with automatic key rotation.' },
  { name: 'Data', sub: 'what is stored', proof: 'Supabase data, migrations and centralised logging.' },
  { name: 'Access', sub: 'who may do what', proof: 'Role-based access. Admin actions checked on the server.' },
];

@Component({
  selector: 'v2-explode-hero',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" id="index" #section [class.still]="still()">
      <div class="stage">
        <canvas #canvas aria-hidden="true"></canvas>
        @if (still()) {
          <img class="fallback" src="rebrand/explode_071.webp" alt="Line drawing of an app pulled apart into four layers: interface, logic, data and access" width="1080" height="1080">
        }
        <svg class="leaders" #leaders aria-hidden="true"></svg>
        <div class="copy" #copy>
          <p class="kicker">Software engineer, frontend-focused · React, TypeScript</p>
          <h1>The parts people never see are the parts that <em>have to hold.</em></h1>
          <p class="lede">I build web applications for things people can't afford to get wrong, like a food allergy or a sponsor licence.</p>
          <div class="ctas"><a class="btn solid" href="#work" (click)="toWork($event)">See the work</a><a class="btn" routerLink="/resume">Résumé</a></div>
        </div>
        <ol class="labels" #labels aria-label="What the layers stand for">
          @for (l of layers; track l.name) {
            <li><strong>{{ l.name }}</strong> <span>{{ l.sub }}</span><small>{{ l.proof }}</small></li>
          }
        </ol>
        <p class="note" #note>Every product I build has these four layers. Each label points to where I proved it.</p>
        <p class="hint" #hint>Scroll to take it apart</p>
        <p class="fig">Fig. 1 · One product, four layers</p>
      </div>
    </section>
  `,
  styles: [`
    :host{display:block}
    .hero{position:relative;height:420vh}
    .hero.still{height:auto}
    .stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden}
    .still .stage{position:relative}
    canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 1.2s var(--e-out) .15s}
    canvas.ready{opacity:1}
    .copy>*{animation:rise .9s var(--e-out) both}
    .copy>:nth-child(2){animation-delay:.07s}.copy>:nth-child(3){animation-delay:.14s}.copy>:nth-child(4){animation-delay:.21s}
    @keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
    .fallback{position:absolute;right:4vw;top:50%;transform:translateY(-50%);width:min(60vh,48vw);height:auto}
    .leaders{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .copy{z-index:2;position:absolute;left:clamp(24px,6.5vw,104px);top:50%;transform:translateY(-46%);max-width:min(560px,42vw);will-change:opacity,transform}
    .kicker{margin:0 0 22px;font:12px var(--f-mono);color:var(--muted)}
    h1{margin:0;font-size:clamp(40px,5vw,72px);line-height:1.02;font-weight:500;letter-spacing:-.025em}
    h1 em{font-family:var(--f-serif);font-weight:400;letter-spacing:0}
    .lede{margin:24px 0 0;font-size:clamp(16px,1.35vw,19px);line-height:1.5;color:var(--muted);max-width:46ch}
    .ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
    .btn{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;border:1px solid var(--rule);color:var(--ink);text-decoration:none;font-weight:500;font-size:15px;transition:background .2s var(--e-ui),color .2s var(--e-ui)}
    .btn:hover{background:var(--surface)}.btn.solid{background:var(--ink);color:var(--bg);border-color:var(--ink)}.btn.solid:hover{background:#fff}
    .btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
    .labels{list-style:none;margin:0;padding:0;pointer-events:none}
    .labels li{position:absolute;left:0;top:0;opacity:0;transform:translateY(-50%);width:min(34vw,420px);will-change:transform,opacity}
    .labels strong{font-weight:500;font-size:clamp(16px,1.5vw,22px)}
    .labels span{font:12px var(--f-mono);color:var(--muted);margin-left:6px}
    .labels small{display:block;margin-top:5px;font:12px/1.5 var(--f-mono);color:var(--muted)}
    .note{pointer-events:none;position:absolute;left:clamp(24px,6.5vw,104px);bottom:clamp(80px,12vh,140px);margin:0;max-width:30ch;font-size:clamp(16px,1.4vw,20px);line-height:1.45;color:var(--muted);opacity:0}
    .hint,.fig{pointer-events:none;position:absolute;bottom:clamp(36px,5vh,52px);margin:0;font:12px var(--f-mono);color:var(--muted)}
    .hint{left:clamp(24px,6.5vw,104px)}.fig{right:clamp(24px,6.5vw,104px)}
    .still .labels{position:relative;display:grid;gap:14px;padding:0 clamp(24px,6.5vw,104px) 72px}
    .still .labels li{position:static;opacity:1;transform:none;width:auto}
    .still .copy{position:relative;transform:none;top:auto;left:auto;padding:140px clamp(24px,6.5vw,104px) 40px;max-width:640px}
    .still .fallback{position:relative;right:auto;top:auto;transform:none;display:block;margin:0 auto;width:min(90vw,560px)}
    .still .hint{display:none}
    .still .note{position:relative;left:auto;bottom:auto;opacity:1;padding:0 clamp(24px,6.5vw,104px) 24px}
    @media (max-width:760px){
      .copy{top:96px;transform:none;max-width:none;right:24px}
      h1{font-size:clamp(34px,9.6vw,44px)}
      .lede{display:none}.ctas{margin-top:18px}
      .labels li{width:124px}.labels span{display:block;margin:2px 0 0}.labels small{display:none}
      .fig{display:none}
      .note{bottom:56px;right:24px;font-size:15px}
    }
  `]
})
export class ExplodeHeroComponent {
  layers = LAYERS;
  still = signal(false);
  private section = viewChild.required<ElementRef<HTMLElement>>('section');
  private canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private leaders = viewChild.required<ElementRef<SVGSVGElement>>('leaders');
  private copy = viewChild.required<ElementRef<HTMLElement>>('copy');
  private labels = viewChild.required<ElementRef<HTMLElement>>('labels');
  private hint = viewChild.required<ElementRef<HTMLElement>>('hint');
  private note = viewChild.required<ElementRef<HTMLElement>>('note');
  private scroll = inject(ScrollService);
  private destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => { this.init().catch(() => this.still.set(true)); });
  }

  private async init(): Promise<void> {
    if (this.scroll.reduceMotion || !webglAvailable()) { this.still.set(true); return; }
    const cv = this.canvas().nativeElement;
    const s = await createExplodeScene(cv);
    let w = 0, h = 0, portrait = false, last = -1;
    const resize = () => { w = cv.clientWidth; h = cv.clientHeight; portrait = w < 760; s.resize(w, h); last = -1; };
    const ro = new ResizeObserver(resize); ro.observe(cv); resize();
    // Camera framing moves with the explode: the object starts beside the headline and,
    // as the headline fades, slides toward the centre and pulls back so the tall stack fits.
    const frame = (e: number) => {
      if (portrait) { const k = Math.max(1, .64 / (w / h)) * (1 + .12 * e); s.camera([0, 9.6 * k, 12.8 * k], [(.35 + .45 * e) * k, 1.1 - .9 * e, 0]); }
      else { const k = 1 + .42 * e; s.camera([-.6 * k, 7.6 * k, 9.8 * k], [-1.55 + 1.05 * e, -.2 + .5 * e, 0]); }
    };
    const ease = (x: number) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const section = this.section().nativeElement, svg = this.leaders().nativeElement, copy = this.copy().nativeElement, hint = this.hint().nativeElement, note = this.note().nativeElement;
    const labels = Array.from(this.labels().nativeElement.children) as HTMLElement[];
    const tick = () => {
      const r = section.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = ScrollService.progress(section);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      const e = ease(Math.min(1, Math.max(0, (p - .06) / .7)));
      s.pose(e, -.72 + .62 * p); frame(e); s.render();
      const fade = 1 - Math.min(1, e * 1.7);
      copy.style.opacity = String(fade); copy.style.transform = portrait ? `translateY(${-e * 40}px)` : `translateY(calc(-46% - ${e * 40}px))`;
      copy.style.pointerEvents = fade < .2 ? 'none' : 'auto';
      hint.style.opacity = String(fade);
      note.style.opacity = String(Math.max(0, (e - .75) * 4));
      const pts = s.anchors(w, h);
      const reach = Math.max(...pts.map(q => q[0]));
      const lx = portrait ? w - 128 : Math.min(w - 440, Math.max(w * .56, reach + 90));
      let d = '';
      pts.forEach(([ax, ay], k) => {
        d += `M${ax.toFixed(1)} ${ay.toFixed(1)}L${(lx - 18).toFixed(1)} ${ay.toFixed(1)}H${(lx - 8).toFixed(1)}`;
        const el = labels[k]; el.style.transform = `translate(${lx}px, ${ay}px) translateY(-50%)`; el.style.opacity = String(e);
      });
      svg.innerHTML = `<path d="${d}" fill="none" stroke="#FF5B35" stroke-width="1.2" opacity="${e}"/>`;
    };
    const off = this.scroll.add(tick);
    tick();
    cv.classList.add('ready');
    this.destroy.onDestroy(() => { off(); ro.disconnect(); s.dispose(); });
  }

  toWork(e: Event): void {
    const el = document.getElementById('work');
    if (el) { e.preventDefault(); this.scroll.to(el); }
  }
}
