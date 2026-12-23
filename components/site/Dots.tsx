'use client';
import { useEffect, useRef } from 'react';

/** The dot from the logo as a liquid. Loose drops drift above one big dot and run together when they touch.
    `calm` (the visitor has told us the problem) lets every drop fall in and settle.
    Without WebGL the plain circle in site.css stands in. */
const frag = `
precision highp float;
uniform vec2 size; uniform float scale; uniform float pull; uniform vec3 big; uniform vec3 drops[12];
float join(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * scale - gl_FragCoord.y) / scale;
  float d = length(p - big.xy) - big.z;
  for (int i = 0; i < 12; i++) if (drops[i].z > .5) d = join(d, length(p - drops[i].xy) - drops[i].z, pull);
  float inside = smoothstep(.75, -.75, d);
  float rim = exp(d / 26.) * .5;
  vec3 blue = mix(vec3(31., 77., 243.) / 255., vec3(116., 150., 255.) / 255., rim);
  gl_FragColor = vec4(blue * inside, inside);
}`;
const vert = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';

/** Resting places: x and y as a share of the opening above the big dot, radius as a share of its width, pace. */
const rest = [
  [.07, .44, .040, .9], [.145, .74, .021, 1.3], [.02, .80, .028, .7], [.19, .30, .010, 1.6], [.115, .18, .013, 1.1],
  [.93, .36, .050, .8], [.855, .66, .017, 1.4], [.985, .74, .032, .6], [.80, .22, .011, 1.5], [.885, .87, .024, 1.0], [.30, .90, .012, 1.2],
];

export function Dots({ calm }: { calm: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const settle = useRef(calm);
  const wake = useRef(() => {});
  useEffect(() => { settle.current = calm; wake.current(); }, [calm]);

  useEffect(() => {
    const canvas = ref.current!, section = canvas.parentElement!, box = section.querySelector('form')!;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    if (!gl) return;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, 'p'); gl.linkProgram(program); gl.useProgram(program);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uSize = at('size'), uScale = at('scale'), uPull = at('pull'), uBig = at('big'), uDrops = at('drops');

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const drops = new Float32Array(36);
    const sunk = rest.map((): number => still ? 0 : 1);
    const mouse = { x: 0, y: 0, toX: 0, toY: 0, r: 0, on: false };
    let w = 0, h = 0, top = 0, scale = 1, frame = 0, before = 0, time = 0, seen = true;

    const draw = (now: number) => {
      frame = 0;
      if (w < 700 && !still && now - before < 30 && now > before) { frame = requestAnimationFrame(draw); return; } // half the frames on phones, to save battery
      const step = Math.min(.05, (now - before) / 1000 || 0); before = now; time += step;
      const R = w * .95, unit = Math.max(w, 440);
      rest.forEach(([x, y, r, pace], i) => {
        const target = settle.current ? 1 : 0;
        sunk[i] = still ? target : sunk[i] + (target - sunk[i]) * Math.min(1, step * (target ? 3.2 : 1.5) * (.6 + pace * .4));
        const across = w > 700 ? x : x < .5 ? x * .45 : 1 - (1 - x) * .45; // clear of the text on phones
        const px = across * w + Math.sin(time * .33 * pace + i * 2.1) * unit * .012;
        const py = y * top + Math.cos(time * .41 * pace + i * 1.3) * unit * .02;
        const floor = top + R - Math.sqrt(Math.max(0, R * R - (px - w / 2) ** 2)) + r * unit + 130;
        drops.set([px, py + (floor - py) * sunk[i], r * unit], i * 3);
      });
      mouse.x += (mouse.toX - mouse.x) * Math.min(1, step * 7); mouse.y += (mouse.toY - mouse.y) * Math.min(1, step * 7);
      mouse.r += ((mouse.on ? 30 : 0) - mouse.r) * Math.min(1, step * 5);
      drops.set([mouse.x, mouse.y, mouse.r], 33);
      gl.uniform2f(uSize, w, h); gl.uniform1f(uScale, scale); gl.uniform1f(uPull, w < 700 ? 40 : 90); gl.uniform3f(uBig, w / 2, top + R, R); gl.uniform3fv(uDrops, drops);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (seen && !still) frame = requestAnimationFrame(draw);
    };
    const start = () => { if (!frame && seen) { before = performance.now(); frame = requestAnimationFrame(draw); } };
    wake.current = start;

    const measure = () => {
      const s = section.getBoundingClientRect(), b = box.getBoundingClientRect();
      w = s.width; h = s.height; top = b.top - s.top + b.height / 2; scale = Math.min(devicePixelRatio || 1, w < 700 ? 1.5 : 2);
      const cw = Math.round(w * scale), ch = Math.round(h * scale);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; gl.viewport(0, 0, cw, ch); }
      if (frame) cancelAnimationFrame(frame);
      before = 0; draw(performance.now());
    };
    const sizes = new ResizeObserver(measure); sizes.observe(section); sizes.observe(box);
    const view = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; start(); }); view.observe(section);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || still) return;
      const s = section.getBoundingClientRect();
      mouse.toX = e.clientX - s.left; mouse.toY = e.clientY - s.top;
      if (mouse.r < 1) { mouse.x = mouse.toX; mouse.y = mouse.toY; }
      mouse.on = true;
    };
    const leave = () => { mouse.on = false; };
    section.addEventListener('pointermove', move); section.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame); seen = false; sizes.disconnect(); view.disconnect(); wake.current = () => {};
      section.removeEventListener('pointermove', move); section.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
