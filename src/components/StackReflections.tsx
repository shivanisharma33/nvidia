"use client";

import { useEffect, useRef } from "react";

/** A raised block in plate coordinates. `z` is the height of the plate it stands on. */
export type ReflectBox = { x: number; y: number; z: number; w: number; d: number; h: number; live?: boolean };

type Props = {
  boxes: ReflectBox[];
  /** Heights of the glass sheets above the node, lowest first. */
  sheets: [number, number, number];
  chassisDepth: number;
  /** Centre of the node's top face in SVG units, and the SVG viewBox. */
  origin: [number, number];
  viewBox: [number, number, number, number];
};

const VERTEX = `#version 300 es
in vec2 p;
out vec2 uv;
void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

/**
 * Traces the same isometric scene the SVG draws and outputs reflected light
 * only; the canvas is screened over the artwork.
 */
const fragment = (count: number) => `#version 300 es
precision highp float;
#define COUNT ${count}
in vec2 uv;
out vec4 color;
uniform vec4 view;
uniform vec2 origin;
uniform vec3 lo[COUNT];
uniform vec3 hi[COUNT];
uniform float live[COUNT];
uniform vec3 sheets;
uniform float depth;
uniform float time;
uniform vec2 pointer;

const float HALF = 120., R = 22.;
const vec3 TO_EYE = vec3(1., 1., .84); // points along this line share a pixel
const int NONE = -1, GLASS = 100, TOP = 110, SIDE = 111;

float plate(vec2 p) {
  vec2 q = abs(p) - (HALF - R);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - R;
}

int trace(vec3 ro, vec3 rd, float tmin, out float t, out vec3 n) {
  t = 1e5; n = vec3(0., 0., 1.);
  int id = NONE;
  vec3 inv = 1. / rd;
  for (int i = 0; i < COUNT; i++) {
    vec3 a = (lo[i] - ro) * inv, b = (hi[i] - ro) * inv;
    vec3 near = min(a, b), far = max(a, b);
    float t0 = max(near.x, max(near.y, near.z)), t1 = min(far.x, min(far.y, far.z));
    if (t0 < t1 && t0 > tmin && t0 < t) {
      t = t0; id = i;
      n = -sign(rd) * step(vec3(t0 - 1e-3), near);
    }
  }
  for (int i = 0; i < 4; i++) {
    float h = i < 3 ? sheets[i] : 0.;
    float s = (h - ro.z) * inv.z;
    if (s > tmin && s < t && plate((ro + rd * s).xy) < 0.) {
      t = s; id = i < 3 ? GLASS + i : TOP; n = vec3(0., 0., -sign(rd.z));
    }
  }
  // Chassis sides: two flat faces and the rounded corners between them
  float sx = (HALF - ro.x) * inv.x, sy = (HALF - ro.y) * inv.y;
  vec3 px = ro + rd * sx, py = ro + rd * sy;
  if (sx > tmin && sx < t && abs(px.y) < HALF - R && px.z < 0. && px.z > -depth) { t = sx; id = SIDE; n = vec3(1., 0., 0.); }
  if (sy > tmin && sy < t && abs(py.x) < HALF - R && py.z < 0. && py.z > -depth) { t = sy; id = SIDE; n = vec3(0., 1., 0.); }
  for (int i = 0; i < 3; i++) {
    vec2 c = (HALF - R) * vec2(i == 1 ? -1. : 1., i == 2 ? -1. : 1.);
    vec2 o = ro.xy - c;
    float a = dot(rd.xy, rd.xy), b = dot(o, rd.xy), k = b * b - a * (dot(o, o) - R * R);
    if (k < 0.) continue;
    float s = (-b - sqrt(k)) / a;
    vec3 q = ro + rd * s;
    vec2 m = (q.xy - c) / R;
    if (s > tmin && s < t && q.z < 0. && q.z > -depth && all(greaterThan(m * sign(c), vec2(0.)))) { t = s; id = SIDE; n = vec3(m, 0.); }
  }
  return id;
}

float panel(float v, float centre, float halfWidth, float soft) {
  return smoothstep(halfWidth + soft, halfWidth - soft, abs(v - centre));
}

/** Studio: soft boxes and strip lights around the model, brighter than white. */
vec3 studio(vec3 p, vec3 r) {
  vec3 d = normalize(p - vec3(0., 0., 120.) + r * 460.);
  float turn = .42 * sin(time * .32) + pointer.x * .55;
  float a = atan(d.y, d.x) + 2.356 + turn;
  a = mod(a + 3.14159, 6.28318) - 3.14159;
  float e = d.z + pointer.y * .12;
  float tall = smoothstep(.12, .24, e) * smoothstep(.9, .74, e);
  vec3 c = vec3(.8, 1., .88) * .95 * panel(a, .3, .13, .05) * tall;
  c += vec3(.9, 1., .95) * 2.4 * panel(a, .08, .016, .008) * tall;
  c += vec3(.6, 1., .77) * .7 * panel(a, -.34, .1, .04) * tall;
  c += vec3(.9, 1., .95) * .9 * smoothstep(.82, 1., e);
  float ring = pow(.5 + .5 * cos(a * 5.), 14.);
  c += vec3(.8, 1., .88) * 1.7 * ring * smoothstep(.2, -.05, e);
  return c + vec3(.05, .07, .06) * smoothstep(-.6, .9, e);
}

/** What a mirrored ray sees: other parts of the model, or the studio. */
vec3 reflected(vec3 p, vec3 r) {
  float t; vec3 n;
  int id = trace(p, r, .05, t, n);
  if (id == NONE) return studio(p, r);
  vec3 q = p + r * t;
  if (id < COUNT) {
    vec3 base = live[id] > .5 ? vec3(.12, .85, .4) : vec3(.3, .37, .32);
    return base * (.45 + .55 * max(dot(n, normalize(vec3(.5, .8, .9))), 0.));
  }
  if (id < TOP) {
    // Undersides of the sheets carry the lit screen and chip
    float lit = 0.;
    if (id == GLASS) lit = .3 * step(max(abs(q.x - 59.), abs(q.y - 59.)), 39.);
    if (id == GLASS + 1) lit = .9 * step(max(abs(q.x - 59.), abs(q.y - 59.)), 20.);
    return vec3(.09, .11, .1) + vec3(.15, 1., .45) * lit + .35 * studio(q, r);
  }
  return vec3(.03, .12, .06);
}

void main() {
  vec2 s = view.xy + uv * view.zw - origin;
  float u = s.x / .866, v = s.y / .42;
  vec3 ro = vec3((u + v) * .5, (v - u) * .5, 0.) + TO_EYE * 800.;
  vec3 rd = -TO_EYE;
  vec3 sum = vec3(0.);
  float through = 1., tmin = 0.;

  for (int bounce = 0; bounce < 4; bounce++) {
    float t; vec3 n;
    int id = trace(ro, rd, tmin, t, n);
    if (id == NONE) break;
    vec3 p = ro + rd * t;
    float gain = id < COUNT ? .26 : id < TOP ? .3 : id == TOP ? .3 : .44;
    if (id == SIDE && p.z < -8. && p.z > -27.) {
      // Vents and drive bays are recessed, so they stay dark
      if (n.x > .99 && abs(p.y) < 97.) gain *= smoothstep(1.6, 2.6, abs(mod(p.y + 2., 8.) - 4.));
      if (n.y > .99 && p.x > -96. && p.x < 92. && mod(p.x + 96., 32.) < 28.) gain *= .2;
    }
    if (id == SIDE) n = normalize(n + vec3(0., 0., .05 * sin(p.z * 5.))); // brushed metal
    vec3 r = reflect(normalize(rd), n);
    float fresnel = .75 + .9 * pow(1. - max(dot(n, normalize(TO_EYE)), 0.), 3.);
    sum += through * gain * fresnel * reflected(p + n * .02, r);
    if (id < GLASS || id >= TOP) break;
    through *= .5;
    tmin = t + .01;
  }
  sum = 1. - exp(-sum * 1.15);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  color = vec4(max(sum + grain * step(1e-4, sum.g) / 160., 0.), 1.);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  if (process.env.NODE_ENV !== "production") console.error(gl.getShaderInfoLog(shader));
  return null;
}

/** Reflection shader laid over the SVG model. Without WebGL 2 the SVG's own painted reflections remain. */
export function StackReflections({ boxes, sheets, chassisDepth, origin, viewBox }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const gl = canvas?.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !host || !gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment(boxes.length));
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const at = (name: string) => gl.getUniformLocation(program, name);
    gl.uniform4f(at("view"), ...viewBox);
    gl.uniform2f(at("origin"), ...origin);
    gl.uniform3f(at("sheets"), ...sheets);
    gl.uniform1f(at("depth"), chassisDepth);
    gl.uniform3fv(at("lo"), boxes.flatMap((b) => [b.x, b.y, b.z]));
    gl.uniform3fv(at("hi"), boxes.flatMap((b) => [b.x + b.w, b.y + b.d, b.z + b.h]));
    gl.uniform1fv(at("live"), boxes.map((b) => (b.live ? 1 : 0)));
    const uTime = at("time");
    const uPointer = at("pointer");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = [0, 0];
    const eased = [0, 0];
    let frame = 0;
    let last = 0;
    let visible = false;

    const draw = (now: number) => {
      gl.uniform1f(uTime, still.matches ? 0 : now / 1000);
      gl.uniform2f(uPointer, eased[0], eased[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 32) return; // about 30 fps is plenty for slow light
      last = now;
      eased[0] += (target[0] - eased[0]) * 0.09;
      eased[1] += (target[1] - eased[1]) * 0.09;
      draw(now);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (still.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    });
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) host.dataset.reflections = "on";
      update();
    }, { threshold: 0.15 });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target[0] = (e.clientX / window.innerWidth) * 2 - 1;
      target[1] = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const lost = () => {
      cancelAnimationFrame(frame);
      inView.disconnect();
      delete host.dataset.reflections;
    };

    resize.observe(canvas);
    inView.observe(canvas);
    still.addEventListener("change", update);
    window.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("webglcontextlost", lost);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      inView.disconnect();
      still.removeEventListener("change", update);
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("webglcontextlost", lost);
      delete host.dataset.reflections;
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [boxes, sheets, chassisDepth, origin, viewBox]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-0 mix-blend-screen transition-opacity delay-700 duration-1000 group-data-[reflections=on]/model:opacity-10 motion-reduce:transition-none"
    />
  );
}
