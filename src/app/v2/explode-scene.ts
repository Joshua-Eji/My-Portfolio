/**
 * The line-drawn app used by the hero (coming apart) and the footer (coming back together).
 * Browser only: call from afterNextRender. Three.js is loaded on demand so it never blocks first paint.
 */
export interface ExplodeScene {
  /** e: 0 assembled .. 1 exploded; rot: turn around the vertical axis in radians. */
  pose(e: number, rot: number): void;
  /** Camera position and look-at target, in world units. */
  camera(pos: [number, number, number], target: [number, number, number]): void;
  resize(w: number, h: number): void;
  render(): void;
  /** Screen position (CSS px) of each layer's right edge, top layer first. */
  anchors(w: number, h: number): [number, number][];
  dispose(): void;
}

export function webglAvailable(): boolean {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

export async function createExplodeScene(cv: HTMLCanvasElement): Promise<ExplodeScene> {
  const THREE = await import('three');
  const { LineSegments2 } = await import('three/examples/jsm/lines/LineSegments2.js');
  const { LineSegmentsGeometry } = await import('three/examples/jsm/lines/LineSegmentsGeometry.js');
  const { LineMaterial } = await import('three/examples/jsm/lines/LineMaterial.js');

  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const W = 1.8, H = 3.7, R = 0.24, T = 0.07;
  type P = [number, number, number];
  const rr = (y: number, n = 6): P[] => {
    const p: P[] = [];
    const c: [number, number, number][] = [[W / 2 - R, H / 2 - R, 0], [-W / 2 + R, H / 2 - R, Math.PI / 2], [-W / 2 + R, -H / 2 + R, Math.PI], [W / 2 - R, -H / 2 + R, 1.5 * Math.PI]];
    c.forEach(([cx, cz, a0]) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI / 2; p.push([cx + R * Math.cos(a), y, cz + R * Math.sin(a)]); } });
    return p;
  };
  const loop = (pts: P[]) => { const s: number[] = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; s.push(...a, ...b); }); return s; };
  const seg = (x1: number, z1: number, x2: number, z2: number, y: number) => [x1, y, z1, x2, y, z2];
  const rect = (x: number, z: number, w: number, h: number, y: number) => loop([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]);
  const circ = (x: number, z: number, r: number, y: number, n = 16) => { const p: P[] = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; p.push([x + r * Math.cos(a), y, z + r * Math.sin(a)]); } return loop(p); };
  const g = T / 2 + 0.002;
  const glyphs = [
    [...rect(-.72, -1.6, 1.44, .42, g), ...seg(-.72, -1.02, .72, -1.02, g), ...rect(-.72, -.86, 1.44, .6, g), ...rect(-.72, -.14, .68, .56, g), ...rect(.04, -.14, .68, .56, g), ...seg(-.6, .62, .5, .62, g), ...seg(-.6, .78, .2, .78, g), ...rect(-.72, 1.02, 1.44, .3, g), ...circ(-.4, 1.6, .06, g), ...circ(0, 1.6, .06, g), ...circ(.4, 1.6, .06, g)],
    [...circ(0, -1.2, .13, g), ...circ(-.45, -.3, .13, g), ...circ(.45, -.3, .13, g), ...circ(0, .6, .13, g), ...circ(0, 1.4, .13, g), ...seg(-.07, -1.09, -.38, -.42, g), ...seg(.07, -1.09, .38, -.42, g), ...seg(-.38, -.18, -.07, .49, g), ...seg(.38, -.18, .07, .49, g), ...seg(0, .73, 0, 1.27, g)],
    [...rect(-.72, -1.5, 1.44, 3, g), ...[-1.1, -.7, -.3, .1, .5, .9].flatMap(z => seg(-.72, z, .72, z, g)), ...seg(-.24, -1.5, -.24, 1.5, g), ...seg(.3, -1.5, .3, 1.5, g)],
    [...loop([[0, g, -1.1], [.6, g, -.8], [.55, g, .2], [0, g, .9], [-.55, g, .2], [-.6, g, -.8]]), ...circ(0, -.25, .16, g), ...seg(0, -.09, 0, .3, g), ...rect(-.36, 1.15, .72, .42, g)],
  ];
  const group = new THREE.Group(); scene.add(group);
  const matEdge = new LineMaterial({ color: 0xECEEE6, linewidth: 1.6, worldUnits: false, transparent: true });
  const matIn = new LineMaterial({ color: 0x8E9188, linewidth: 1.1, worldUnits: false, transparent: true });
  const fill = new THREE.MeshBasicMaterial({ color: 0x1A1C1A, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const geos: { dispose(): void }[] = [];
  const plates = glyphs.map(gl => {
    const p = new THREE.Group();
    const top = rr(T / 2), bot = rr(-T / 2);
    const edges = [...loop(top), ...loop(bot)];
    ([[W / 2, H / 2 - R], [-W / 2, H / 2 - R], [-W / 2, -H / 2 + R], [W / 2, -H / 2 + R]] as [number, number][]).forEach(([x, z]) => edges.push(x, T / 2, z, x, -T / 2, z));
    const eg = new LineSegmentsGeometry().setPositions(edges), ig = new LineSegmentsGeometry().setPositions(gl);
    p.add(new LineSegments2(eg, matEdge)); p.add(new LineSegments2(ig, matIn));
    const shape = new THREE.Shape(top.map(q => new THREE.Vector2(q[0], q[2])));
    const xg = new THREE.ExtrudeGeometry(shape, { depth: T * .96, bevelEnabled: false });
    const m = new THREE.Mesh(xg, fill); m.rotation.x = Math.PI / 2; m.position.y = T * .48; p.add(m);
    geos.push(eg, ig, xg);
    group.add(p); return p;
  });
  const v = new THREE.Vector3(), local = new THREE.Vector3(W / 2, 0, .35);

  return {
    pose(e, rot) { plates.forEach((pl, k) => { pl.position.y = (1.5 - k) * (.13 + 1.05 * e); }); group.rotation.set(0, rot, 0); },
    camera(pos, target) { cam.position.set(...pos); cam.lookAt(...target); },
    resize(w, h) { renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); [matEdge, matIn].forEach(m => m.resolution.set(w, h)); },
    render() { renderer.render(scene, cam); },
    anchors(w, h) { return plates.map(pl => { v.copy(local); pl.localToWorld(v); v.project(cam); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h] as [number, number]; }); },
    dispose() { geos.forEach(x => x.dispose()); [matEdge, matIn, fill].forEach(m => m.dispose()); renderer.dispose(); },
  };
}
