"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gpu from "../../public/images/b300-gpu.png";
import depth from "../../public/images/b300-depth.png";
import parts from "../../public/images/b300-parts.webp";

/**
 * The hero GPU as a 3D model. The product photo is split into four parts
 * (chassis, rear modules, front modules, posts) in `b300-parts.webp`; `b300-depth.png`
 * holds the depth of every pixel, solved from the box edges in the photo. The
 * photo is projected back onto that geometry, so facing forwards the model
 * matches the picture. The eight modules are boxes textured from it. On arrival
 * they sit in their sockets, then lift out one by one into the pose of
 * the picture, which stays in the page as the accessible image and the fallback.
 */
const W = 491;
const H = 594;
/** Extra canvas on each side, as a fraction of the picture, for the model to turn in. */
const PAD = 0.24;
const STEP = 3;
/** Atlas columns drawn as depth-mapped photo. */
const CHASSIS = 0;
const POSTS = 3;

/**
 * The eight GPU modules are true boxes, so their edges stay straight at any
 * angle. Corners of each top face, in photo pixels: front-left, front-right,
 * back-left, back-right. `clean` marks tops the photo's cut-out left intact.
 */
type Point = readonly [number, number];
type Module = { row: 1 | 2; top: readonly [Point, Point, Point, Point]; clean?: boolean };
const MODULES: Module[] = [
  { row: 1, top: [[350, 42], [382.5, 42], [311, 4.5], [341, 4.5]] },
  { row: 1, top: [[311, 44.5], [342.5, 45], [270.5, 7], [301, 7]] },
  { row: 1, top: [[268, 50.5], [301.5, 51], [229, 14.5], [261, 14.5]] },
  { row: 1, top: [[227, 58.5], [259.5, 59], [190, 20.5], [220, 20.5]] },
  { row: 2, top: [[417, 126.5], [451, 126.5], [376, 87.5], [407.5, 87.5]] },
  { row: 2, top: [[377.5, 132.5], [409, 132.5], [337, 93.5], [365, 93.5]] },
  { row: 2, top: [[336, 137], [368.5, 137], [297, 97.5], [325, 97.5]], clean: true },
  { row: 2, top: [[293, 143], [327.5, 143.5], [253, 102.5], [285, 102.5]], clean: true },
];
/** Down the side of a module in the photo, and depth along each of its axes. */
const DOWN: Point = [-34, 89];
const DEEP = { right: -25, back: -49, down: -50 };
const ROW_DEPTH = { 1: -136.6, 2: -46.6 };
/** How far each row floats above its sockets. */
const FLOAT = { 1: 65, 2: 82 };
/** The sockets sit closer together than the floating modules, by this much each. */
const TUCK = { 1: 8, 2: 5 };

/** The opening, in seconds: a pause, then the modules rise one after another. */
const RISE = { wait: 0.8, gap: 0.2, time: 1.9 };
const RISEN = RISE.wait + RISE.gap * 7 + RISE.time;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const settle = (v: number) => 1 - (1 - v) ** 4;
const rise = (v: number) => 1 - (1 - v ** 1.6) ** 3;

/** x, y, z, atlas x, atlas y, face (0 side, 1 front, 2 top), tint, module: six vertices per face. */
function moduleVertices() {
  const out: number[] = [];
  const intact = MODULES[6];
  for (const [number, m] of MODULES.entries()) {
    const mates = MODULES.filter((n) => n.row === m.row);
    const nearest = mates[mates.length - 1];
    const [fl, fr, bl] = m.top;
    const z = ROW_DEPTH[m.row] - (136.1 * (fl[0] - nearest.top[0][0])) / 180;
    const drop = (p: Point, by = 1): Point => [p[0] + DOWN[0] * by, p[1] + DOWN[1] * by];
    // Stop short of the photo's fringe along the lower edge of the rear row
    const reach = m.row === 1 ? 0.94 : 1;
    // The last module in each row borders the cut-out, so it borrows its neighbour's front
    const [ffl, ffr] = (m === mates[0] ? mates[1] : m).top;
    const quad = (p: Point[], depths: number[], tex: Point[], column: number, face: number, tint: number) => {
      for (const i of [0, 1, 2, 2, 1, 3]) out.push(p[i][0], p[i][1], z + depths[i], column * W + tex[i][0], tex[i][1], face, tint, number);
    };
    const { right, back, down } = DEEP;
    const side = [fl, bl, drop(fl), drop(bl)];
    const [nfl, , nbl] = nearest.top;
    // Sides behind a neighbour sit in its shadow, as in the photo
    quad(side, [0, back, down, back + down], [nfl, nbl, drop(nfl, reach), drop(nbl, reach)], m.row, 0, m === nearest ? 1 : 0.24);
    const front = [fl, fr, drop(fl), drop(fr)];
    quad(front, [0, right, down, right + down], [ffl, ffr, drop(ffl, reach), drop(ffr, reach)], m.row, 1, 1);
    quad([...m.top], [0, right, back, right + back], [...(m.clean ? m : intact).top], m.clean ? m.row : intact.row, 2, 1);
  }
  return new Float32Array(out);
}

const VERTEX = `#version 300 es
precision highp float;
in vec2 grid;
uniform sampler2D depthMap;
uniform float part;
uniform mat3 turn;
uniform vec2 pad;
out vec2 uv;
out float change;
out float front;
out float tint;
out vec2 photo;
const vec2 SIZE = vec2(${W}., ${H}.);
const vec3 PIVOT = vec3(250., 330., -70.);
const float EYE = 2400.;
const vec3 SIDE = vec3(-.7975, .0222, .603), FRONT = vec3(.5058, .5690, .6482), TOP = vec3(.3286, -.8214, .4650);
const vec3 HALFWAY = vec3(.36, .42, .833);
float shine(vec3 n) { return pow(max(dot(n, HALFWAY), 0.), 22.); }
// Lighting change for the face at a point, averaged so edges blend instead of stepping
vec2 light(ivec2 t) {
  int face = int(texelFetch(depthMap, clamp(t, ivec2(0), ivec2(245, 296)) + ivec2(int(part) * 246, 0), 0).b * 2.55 + .5);
  vec3 n = face == 0 ? SIDE : face == 1 ? FRONT : TOP;
  // Only the change from the photo's own lighting is added
  return vec2(shine(turn * n) - shine(n), face == 1 ? 1. : 0.);
}
void main() {
  ivec2 t = ivec2(clamp(grid * vec2(246., 297.), vec2(0.), vec2(245., 296.)));
  vec4 d = texelFetch(depthMap, t + ivec2(int(part) * 246, 0), 0);
  float z = (floor(d.r * 255. + .5) * 256. + floor(d.g * 255. + .5)) / 32. - 1024. - PIVOT.z;
  vec2 l = vec2(0.);
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) l += light(t + ivec2(x, y));
  change = l.x / 25.;
  front = l.y / 25.;
  photo = grid * SIZE;
  tint = 1.;
  // Undo the lens, turn, then photograph again: at rest this is the identity
  vec3 p = vec3((photo - PIVOT.xy) * (EYE - z) / EYE, z);
  p = turn * p;
  vec2 s = p.xy * EYE / (EYE - p.z) + PIVOT.xy;
  vec2 c = (s / SIZE + pad) / (1. + 2. * pad);
  gl_Position = vec4(c.x * 2. - 1., 1. - c.y * 2., -p.z / 2000., 1.);
  // Keep off the column borders, where filtering would pick up the next part as a thin line
  uv = vec2((clamp(grid.x, .002, .998) + part) / 4., grid.y);
}`;

const MODULE_VERTEX = `#version 300 es
precision highp float;
in vec3 place;
in vec2 texel;
in vec3 look;
uniform mat3 turn;
uniform vec2 pad;
uniform float lifts[8], slides[8];
out vec2 uv, photo;
out float change, front, tint;
const vec2 SIZE = vec2(${W}., ${H}.);
const vec3 PIVOT = vec3(250., 330., -70.);
const float EYE = 2400.;
const vec3 SIDE = vec3(-.7975, .0222, .603), FRONT = vec3(.5058, .5690, .6482), TOP = vec3(.3286, -.8214, .4650);
const vec3 HALFWAY = vec3(.36, .42, .833);
float shine(vec3 n) { return pow(max(dot(n, HALFWAY), 0.), 22.); }
void main() {
  float z = place.z - PIVOT.z;
  vec3 p = vec3((place.xy - PIVOT.xy) * (EYE - z) / EYE, z);
  p += vec3(66., -165., 93.4) / 201. * lifts[int(look.z + .5)] + vec3(1., -.028, -.756) * slides[int(look.z + .5)];
  p = turn * p;
  vec2 c = ((p.xy * EYE / (EYE - p.z) + PIVOT.xy) / SIZE + pad) / (1. + 2. * pad);
  gl_Position = vec4(c.x * 2. - 1., 1. - c.y * 2., -p.z / 2000., 1.);
  vec3 n = look.x < .5 ? SIDE : look.x < 1.5 ? FRONT : TOP;
  change = shine(turn * n) - shine(n);
  front = 0.;
  tint = look.y;
  photo = place.xy;
  uv = texel / vec2(SIZE.x * 4., SIZE.y);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
in float change;
in float front;
in float tint;
in vec2 photo;
uniform sampler2D colour;
uniform float glint;
out vec4 o;
void main() {
  vec4 c = texture(colour, uv);
  if (c.a < .01) discard;
  c.rgb *= tint;
  float metal = smoothstep(.16, .5, max(c.r, max(c.g, c.b)) / max(c.a, .01));
  c.rgb *= 1. + change * mix(.5, .85, metal);
  // A slow glint crossing the gold front plate
  float band = photo.x * .82 + photo.y * .36 - glint;
  float plate = photo.y > 385. ? metal * front : 0.;
  c.rgb += c.rgb * plate * (.32 * exp(-band * band / 700.) + .2 * exp(-(band + 58.) * (band + 58.) / 60.));
  o = vec4(min(c.rgb, vec3(c.a)), c.a);
}`;

function program(gl: WebGL2RenderingContext, vertex: string) {
  const p = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      if (process.env.NODE_ENV !== "production") console.error(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(p, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

/** Column-major rotation: yaw about the vertical axis, then pitch. */
function rotation(yaw: number, pitch: number) {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  return [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy];
}

const bitmap = async (src: string, premultiplyAlpha: PremultiplyAlpha, signal: AbortSignal) => {
  const response = await fetch(src, { signal });
  if (!response.ok) throw new Error(`${response.status} ${src}`);
  return createImageBitmap(await response.blob(), { premultiplyAlpha, colorSpaceConversion: "none" });
};

const overscan = {
  left: `${-PAD * 100}%`,
  top: `${-PAD * 100}%`,
  width: `${(1 + 2 * PAD) * 100}%`,
  height: `${(1 + 2 * PAD) * 100}%`,
};

export function HeroModel() {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLCanvasElement>(null);
  const mirror = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = root.current;
    const canvas = view.current;
    const floor = mirror.current;
    const picture = host?.querySelector("img");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!host || !canvas || !floor || !picture || still.matches) return;

    const abort = new AbortController();
    const { signal } = abort;
    let frame = 0;
    let release = () => {};

    const start = async () => {
      const [photo, map] = await Promise.all([bitmap(parts.src, "premultiply", signal), bitmap(depth.src, "none", signal)]);
      if (signal.aborted) return;
      const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
      const p = gl && program(gl, VERTEX);
      const boxes = gl && program(gl, MODULE_VERTEX);
      const reflection = floor.getContext("2d");
      if (!gl || !p || !boxes || !reflection) return;
      gl.useProgram(p);

      const cols = Math.ceil(W / STEP);
      const rows = Math.ceil(H / STEP);
      const points = new Float32Array((cols + 1) * (rows + 1) * 2);
      const index = new Uint32Array(cols * rows * 6);
      for (let y = 0, i = 0; y <= rows; y++) for (let x = 0; x <= cols; x++) points.set([x / cols, y / rows], 2 * i++);
      for (let y = 0, i = 0; y < rows; y++)
        for (let x = 0; x < cols; x++, i += 6) {
          const a = y * (cols + 1) + x;
          const b = a + cols + 1;
          index.set([a, b, a + 1, a + 1, b, b + 1], i);
        }
      const photoShape = gl.createVertexArray();
      gl.bindVertexArray(photoShape);
      const vertices = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      const elements = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
      const grid = gl.getAttribLocation(p, "grid");
      gl.enableVertexAttribArray(grid);
      gl.vertexAttribPointer(grid, 2, gl.FLOAT, false, 0, 0);

      const solid = moduleVertices();
      const rowSize = solid.length / 8 / 2;
      const boxShape = gl.createVertexArray();
      gl.bindVertexArray(boxShape);
      const corners = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, corners);
      gl.bufferData(gl.ARRAY_BUFFER, solid, gl.STATIC_DRAW);
      [["place", 3, 0], ["texel", 2, 12], ["look", 3, 20]].forEach(([name, count, offset]) => {
        const slot = gl.getAttribLocation(boxes, name as string);
        gl.enableVertexAttribArray(slot);
        gl.vertexAttribPointer(slot, count as number, gl.FLOAT, false, 32, offset as number);
      });

      const textures = [photo, map].map((image, unit) => {
        const texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        const filter = unit === 0 ? gl.LINEAR : gl.NEAREST;
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        image.close();
        return texture;
      });

      const at = (name: string) => gl.getUniformLocation(p, name);
      const u = { part: at("part"), turn: at("turn"), glint: at("glint") };
      gl.uniform1i(at("colour"), 0);
      gl.uniform1i(at("depthMap"), 1);
      gl.uniform2f(at("pad"), PAD, PAD);
      const b = { turn: gl.getUniformLocation(boxes, "turn"), lifts: gl.getUniformLocation(boxes, "lifts"), slides: gl.getUniformLocation(boxes, "slides") };
      gl.useProgram(boxes);
      gl.uniform1i(gl.getUniformLocation(boxes, "colour"), 0);
      gl.uniform2f(gl.getUniformLocation(boxes, "pad"), PAD, PAD);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);

      const size = () => {
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        for (const c of [canvas, floor]) {
          c.width = Math.max(1, Math.round(canvas.clientWidth * scale));
          c.height = Math.max(1, Math.round(canvas.clientHeight * scale));
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const pointer = { x: 0, y: 0 };
      const eased = { x: 0, y: 0 };
      const drag = { on: false, id: 0, fromX: 0, fromY: 0, x: 0, y: 0 };
      const turned = { x: 0, y: 0 };
      const lifts = new Float32Array(MODULES.length);
      const slides = new Float32Array(MODULES.length);
      // On a slow connection the picture is already up: the modules slide in first
      const seen = Number(getComputedStyle(picture).opacity) > 0.05;
      const open = seen ? 0.7 : 0;
      let begun = false;
      let clock = 0;
      let last = 0;

      const draw = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (begun) clock += dt;
        const ease = 1 - Math.exp(-dt * 4);
        eased.x += (pointer.x - eased.x) * ease;
        eased.y += (pointer.y - eased.y) * ease;
        const pull = 1 - Math.exp(-dt * (drag.on ? 14 : 3));
        turned.x += (drag.x - turned.x) * pull;
        turned.y += (drag.y - turned.y) * pull;

        // The model turns to face you as the modules rise, then idles gently
        const arrive = 1 - settle(clamp01((clock - open) / RISEN));
        const amount = smooth(clamp01((clock - open - RISEN * 0.6) / 2.4));
        const yaw = Math.max(-0.21, Math.min(0.21, (seen ? 0 : -0.2 * arrive) + amount * (Math.sin((clock - open) * 0.55) * 0.11 + eased.x * 0.08) + turned.x));
        const pitch = Math.max(-0.09, Math.min(0.09, amount * (Math.sin((clock - open) * 0.41) * 0.035 + eased.y * 0.045) + turned.y));
        const inside = seen ? smooth(clamp01(clock / 0.7)) : 1;
        MODULES.forEach((m, i) => {
          // Rear row first, each row from left to right
          const turnOf = (m.row === 1 ? 0 : 4) + 3 - (i % 4);
          const out = rise(clamp01((clock - open - RISE.wait - turnOf * RISE.gap) / RISE.time));
          lifts[i] = -FLOAT[m.row] * inside * (1 - out);
          slides[i] = -TUCK[m.row] * (3 - (i % 4)) * smooth(clamp01(-lifts[i] / FLOAT[m.row]));
        });

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const pose = rotation(yaw, pitch);
        gl.useProgram(p);
        gl.uniformMatrix3fv(u.turn, false, pose);
        gl.uniform1f(u.glint, ((clock * 130) % 1100) + 60);
        gl.useProgram(boxes);
        gl.uniformMatrix3fv(b.turn, false, pose);
        gl.uniform1fv(b.lifts, lifts);
        gl.uniform1fv(b.slides, slides);
        const drawPhoto = (part: number) => {
          gl.useProgram(p);
          gl.bindVertexArray(photoShape);
          gl.clear(gl.DEPTH_BUFFER_BIT);
          gl.uniform1f(u.part, part);
          gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
        };
        const drawRow = (row: number) => {
          gl.useProgram(boxes);
          gl.bindVertexArray(boxShape);
          gl.clear(gl.DEPTH_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLES, row * rowSize, rowSize);
        };
        // Back to front
        drawPhoto(CHASSIS);
        drawRow(0);
        drawPhoto(POSTS);
        drawRow(1);
        reflection.clearRect(0, 0, floor.width, floor.height);
        reflection.drawImage(canvas, 0, 0);
      };

      const loop = (now: number) => {
        draw(now);
        frame = requestAnimationFrame(loop);
      };
      const resize = new ResizeObserver(() => {
        size();
        draw(last);
      });
      const inView = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        last = performance.now();
        frame = requestAnimationFrame(loop);
      });
      // The opening waits until enough of the model is on screen to watch it
      const watch = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          begun = true;
          watch.disconnect();
        },
        { threshold: 0.35 },
      );
      size();
      last = performance.now();
      draw(last);
      host.dataset.live = seen ? "seen" : "fresh";
      resize.observe(canvas);
      inView.observe(host);
      watch.observe(host);

      const move = (e: PointerEvent) => {
        if (drag.on && e.pointerId === drag.id) {
          drag.x = Math.max(-0.21, Math.min(0.21, (e.clientX - drag.fromX) / 420));
          drag.y = Math.max(-0.09, Math.min(0.09, -(e.clientY - drag.fromY) / 700));
        } else if (e.pointerType === "mouse") {
          pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
          pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
        }
      };
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return;
        Object.assign(drag, { on: true, id: e.pointerId, fromX: e.clientX, fromY: e.clientY });
        host.setPointerCapture(e.pointerId);
      };
      const up = () => Object.assign(drag, { on: false, x: 0, y: 0 });
      const stop = () => {
        abort.abort();
        release();
      };
      window.addEventListener("pointermove", move, { passive: true, signal });
      host.addEventListener("pointerdown", down, { signal });
      host.addEventListener("pointerup", up, { signal });
      host.addEventListener("pointercancel", up, { signal });
      canvas.addEventListener("webglcontextlost", stop, { signal });
      still.addEventListener("change", stop, { signal });

      release = () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        inView.disconnect();
        watch.disconnect();
        delete host.dataset.live;
        textures.forEach((t) => gl.deleteTexture(t));
        gl.deleteBuffer(vertices);
        gl.deleteBuffer(elements);
        gl.deleteBuffer(corners);
        gl.deleteVertexArray(photoShape);
        gl.deleteVertexArray(boxShape);
        gl.deleteProgram(p);
        gl.deleteProgram(boxes);
      };
    };

    // Offline, blocked or unsupported: the photo takes its place
    start()
      .catch(() => {})
      .finally(() => {
        if (!signal.aborted && !("live" in host.dataset)) host.dataset.still = "";
      });
    return () => {
      abort.abort();
      release();
    };
  }, []);

  return (
    <div ref={root} className="group/gpu relative touch-pan-y select-none data-live:cursor-grab data-live:active:cursor-grabbing">
      <Image
        src={gpu}
        alt="NVIDIA B300 GPU module with eight Blackwell Ultra SXM units and gold NVIDIA heatsink"
        preload
        loading="eager"
        fetchPriority="high"
        draggable={false}
        sizes="(min-width: 640px) 420px, 78vw"
        className="relative h-auto late-photo w-full drop-shadow-[0_40px_60px_rgb(0_0_0/0.7)] group-data-live/gpu:invisible"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0" style={{ aspectRatio: `${W} / ${H}` }}>
        <canvas
          ref={view}
          className="invisible absolute max-w-none drop-shadow-[0_40px_60px_rgb(0_0_0/0.7)] group-data-live/gpu:visible group-data-[live=fresh]/gpu:animate-[fade_0.7s_ease_both]"
          style={overscan}
        />
      </div>
      {/* floor reflection */}
      <div aria-hidden className="pointer-events-none -mt-2 h-28 overflow-hidden opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]">
        <div className="relative -scale-y-100 blur-[1px]">
          <Image src={gpu} alt="" sizes="420px" className="late-photo h-auto w-full group-data-live/gpu:invisible" />
          <canvas ref={mirror} className="invisible absolute max-w-none group-data-live/gpu:visible" style={overscan} />
        </div>
      </div>
    </div>
  );
}
