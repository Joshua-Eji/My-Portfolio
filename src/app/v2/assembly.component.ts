import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { ScrollService } from './scroll.service';
import { createExplodeScene, webglAvailable } from './explode-scene';

/** The footer's closing shot: the same app comes back together as the footer scrolls into view. */
@Component({
  selector: 'v2-assembly',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (still()) {
      <img src="rebrand/explode_000.webp" alt="The app drawing, whole again" width="1080" height="1080" loading="lazy">
    } @else {
      <canvas #canvas role="img" aria-label="The app drawing, coming back together"></canvas>
    }
  `,
  styles: [`
    :host{display:block;aspect-ratio:1/1;position:relative}
    canvas,img{position:absolute;inset:0;width:100%;height:100%;display:block}
  `]
})
export class AssemblyComponent {
  still = signal(false);
  private canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private host = inject(ElementRef<HTMLElement>);
  private scroll = inject(ScrollService);
  private destroy = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (this.scroll.reduceMotion || !webglAvailable()) { this.still.set(true); return; }
      // Build the scene only when the footer gets close, so it costs nothing at page load.
      const el = this.host.nativeElement as HTMLElement;
      const io = new IntersectionObserver(async es => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect();
        const cv = this.canvas()?.nativeElement; if (!cv) return;
        try { await this.run(cv, el); } catch { this.still.set(true); }
      }, { rootMargin: '600px 0px' });
      io.observe(el);
      this.destroy.onDestroy(() => io.disconnect());
    });
  }

  private async run(cv: HTMLCanvasElement, el: HTMLElement): Promise<void> {
    const s = await createExplodeScene(cv);
    let last = -1;
    const resize = () => { s.resize(cv.clientWidth, cv.clientHeight); last = -1; };
    const ro = new ResizeObserver(resize); ro.observe(cv); resize();
    const tick = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .85)));
      if (Math.abs(t - last) < 0.0005) return;
      last = t;
      const done = 1 - Math.pow(1 - t, 3);
      // The camera eases in as the parts close up, so the finished object fills the frame.
      const k = .58 + .42 * (1 - done);
      s.camera([-.9 * k, 8.6 * k, 11.6 * k], [0, .1 * (1 - done), 0]);
      s.pose(1 - done, .25 - .97 * done); s.render();
    };
    const off = this.scroll.add(tick);
    tick();
    this.destroy.onDestroy(() => { off(); ro.disconnect(); s.dispose(); });
  }
}
