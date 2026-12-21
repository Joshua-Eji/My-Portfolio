import { Injectable, NgZone, inject } from '@angular/core';

type Tick = () => void;

/**
 * One animation loop for the whole page. Lenis smooths the native scroll,
 * and every scroll-driven section registers a tick that reads its own
 * position and writes styles directly (no change detection per frame).
 * Browser only: start() is called from afterNextRender.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private ticks = new Set<Tick>();
  private started = false;
  private lenis: { raf(t: number): void; destroy(): void; scrollTo(t: number | HTMLElement, o?: object): void } | null = null;
  readonly reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  private zone = inject(NgZone);

  async start(): Promise<void> {
    if (this.started) return;
    this.started = true;
    if (!this.reduceMotion) {
      const { default: Lenis } = await import('lenis');
      this.lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, touchMultiplier: 1 }) as never;
    }
    this.zone.runOutsideAngular(() => {
      const loop = (t: number) => {
        this.lenis?.raf(t);
        this.ticks.forEach(fn => fn());
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
  }

  add(fn: Tick): () => void {
    this.ticks.add(fn);
    return () => this.ticks.delete(fn);
  }

  to(target: HTMLElement | number): void {
    if (this.lenis) this.lenis.scrollTo(target, { duration: 1.2 });
    else if (typeof target === 'number') window.scrollTo({ top: target });
    else target.scrollIntoView();
  }

  /** 0 when the element's top reaches the viewport top, 1 when its bottom reaches the viewport bottom. */
  static progress(el: HTMLElement): number {
    const r = el.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span <= 0 ? 0 : Math.min(1, Math.max(0, -r.top / span));
  }
}
