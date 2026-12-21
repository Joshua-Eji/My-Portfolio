import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollService } from './scroll.service';

export interface Chapter { id: string; label: string }

@Component({
  selector: 'v2-frame',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="frame" aria-hidden="true"></div>
    <header class="bar">
      <a routerLink="/" class="name">Joshua Ejiobih</a>
      <nav class="index" aria-label="Chapters">
        @for (c of chapters(); track c.id) {
          <a [href]="'#' + c.id" [class.on]="active() === c.id" (click)="go($event, c.id)">{{ c.label }}</a>
        }
      </nav>
      <div class="right">
        <span class="clock" aria-label="Local time in Lagos">Lagos {{ time() }} WAT</span>
        <button type="button" class="menu" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="v2menu">{{ open() ? 'Close' : 'Menu' }}</button>
      </div>
    </header>
    <div class="sheet" id="v2menu" [class.show]="open()" [attr.aria-hidden]="!open()">
      <nav aria-label="Site">
        @for (c of chapters(); track c.id) {
          <a [href]="'#' + c.id" (click)="go($event, c.id)"><span>{{ c.label.slice(0, 2) }}</span>{{ c.label.slice(3) }}</a>
        }
        <a routerLink="/resume" (click)="open.set(false)"><span>R</span>Résumé</a>
      </nav>
      <p class="foot">Software engineer, frontend-focused · Lagos</p>
    </div>
  `,
  styles: [`
    :host{position:fixed;inset:0;z-index:50;pointer-events:none;font-family:var(--f-body)}
    .frame{position:absolute;inset:var(--edge);border:1px solid var(--rule);border-radius:4px}
    .bar{position:absolute;top:var(--edge);left:var(--edge);right:var(--edge);height:56px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 clamp(14px,2vw,28px);border-bottom:1px solid var(--rule);background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);pointer-events:auto}
    .name{font-weight:500;font-size:15px;color:var(--ink);text-decoration:none}
    .index{display:flex;gap:20px;font:12px var(--f-mono);color:var(--muted)}
    .index a{color:inherit;text-decoration:none;transition:color .2s var(--e-ui)}
    .index a:hover{color:var(--ink)}.index a.on{color:var(--accent)}
    .right{display:flex;align-items:center;gap:16px}
    .clock{font:12px var(--f-mono);color:var(--muted);white-space:nowrap}
    .menu{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid var(--rule);background:var(--surface);color:var(--ink);font:500 14px var(--f-body);cursor:pointer;transition:background .2s var(--e-ui)}
    .menu:hover{background:#262826}.menu:focus-visible,.index a:focus-visible,.sheet a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
    .sheet{position:absolute;inset:calc(var(--edge) + 56px) var(--edge) var(--edge);background:var(--bg);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(24px,5vw,72px);opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .24s var(--e-ui),transform .24s var(--e-ui),visibility 0s .24s;pointer-events:auto}
    .sheet.show{opacity:1;visibility:visible;transform:none;transition:opacity .24s var(--e-ui),transform .24s var(--e-ui)}
    .sheet nav{display:flex;flex-direction:column;gap:4px}
    .sheet a{font:500 clamp(34px,6vw,72px)/1.08 var(--f-body);letter-spacing:-.025em;color:var(--ink);text-decoration:none;display:flex;gap:18px;align-items:baseline}
    .sheet a span{font:12px var(--f-mono);color:var(--muted);width:2.4em;letter-spacing:0}
    .sheet a:hover{color:var(--accent)}
    .foot{margin:0;font:12px var(--f-mono);color:var(--muted)}
    @media (max-width:900px){.index{display:none}}
    @media (max-width:520px){.clock{display:none}}
  `]
})
export class SiteFrameComponent {
  chapters = input<Chapter[]>([]);
  active = input<string>('');
  open = signal(false);
  time = signal('--:--');
  private destroy = inject(DestroyRef);
  private scroll = inject(ScrollService);

  constructor() {
    afterNextRender(() => {
      const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' });
      const set = () => this.time.set(fmt.format(new Date()));
      set();
      const id = setInterval(set, 15000);
      const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') this.open.set(false); };
      addEventListener('keydown', esc);
      this.destroy.onDestroy(() => { clearInterval(id); removeEventListener('keydown', esc); });
    });
  }

  go(e: Event, id: string): void {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    this.open.set(false);
    this.scroll.to(el);
  }
}
