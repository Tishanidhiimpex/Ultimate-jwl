import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

/*
  A 3D round brilliant diamond (three.js, loaded only when the section comes near).
  The section is 75vh tall. Its facets float apart as shards; when it reaches the middle of the
  screen they fly together into the stone over BUILD_MS, while the page scroll is held
  so the visitor stays on this screen until the diamond is whole. Then it is set into a ring
  (RING_MS): the stone shrinks and rises, a gold band draws itself round from the bottom, a collar
  forms under the stone and four prongs grow up to hold it. After that it turns slowly; it can be
  turned any way by dragging, and the cursor works as a lamp that moves the sparkle.
*/

const TAU = Math.PI * 2;
const ease = (t) => t * t * (3 - 2 * t);
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const BUILD_MS = 2000; // how long the shards take to come together
const RING_MS = 1800; // how long the ring takes to form round the finished stone
const span = (t, a, b) => ease(clamp01((t - a) / (b - a))); // eased 0..1 between a and b

// Proportions of the stone (girdle radius 1)
const TABLE = 0.56;
const GIRDLE = 0.018;
const CROWN = 0.32;
const PAVILION = 0.86;

// ---- Round brilliant geometry: table, stars, kites, upper and lower girdle, pavilion ----
function diamondGeometry(THREE) {
  const at = (angle, r, y) => new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
  const crownY = (r) => GIRDLE + ((1 - r) / (1 - TABLE)) * CROWN;
  const pavY = (r) => -GIRDLE - (1 - r) * PAVILION;

  const step = TAU / 8;
  const T = [];
  const S = [];
  const M = [];
  const G = [];
  const B = [];
  for (let k = 0; k < 8; k += 1) {
    T.push(at(k * step, TABLE, crownY(TABLE)));
    S.push(at(k * step + step / 2, 0.8, crownY(0.8)));
    M.push(at(k * step, 0.3, pavY(0.3)));
  }
  for (let j = 0; j < 16; j += 1) {
    G.push(at((j * step) / 2, 1, GIRDLE));
    B.push(at((j * step) / 2, 1, -GIRDLE));
  }
  const top = new THREE.Vector3(0, crownY(TABLE), 0);
  const culet = new THREE.Vector3(0, -GIRDLE - PAVILION, 0);

  const tris = [];
  const tri = (a, b, c) => tris.push([a, b, c]);
  for (let k = 0; k < 8; k += 1) {
    const k1 = (k + 1) % 8;
    const g0 = G[2 * k];
    const g1 = G[2 * k + 1];
    const g2 = G[(2 * k + 2) % 16];
    tri(top, T[k], T[k1]); // table
    tri(T[k], T[k1], S[k]); // star
    tri(T[k1], S[k], g2); // kite (two halves)
    tri(T[k1], g2, S[k1]);
    tri(S[k], g0, g1); // upper girdle
    tri(S[k], g1, g2);
    const b0 = B[2 * k];
    const b1 = B[2 * k + 1];
    const b2 = B[(2 * k + 2) % 16];
    tri(M[k], b0, b1); // lower girdle
    tri(M[k], b1, M[k1]);
    tri(M[k1], b1, b2);
    tri(culet, M[k], M[k1]); // pavilion main
  }
  for (let j = 0; j < 16; j += 1) {
    const j1 = (j + 1) % 16;
    tri(G[j], G[j1], B[j1]); // girdle band
    tri(G[j], B[j1], B[j]);
  }

  // Flat facets: every triangle gets its own vertices and outward normal. Each facet also
  // gets its centre, a scatter offset and a delay, so the stone can assemble from shards.
  const pos = [];
  const nor = [];
  const cen = [];
  const off = [];
  const del = [];
  const centre = new THREE.Vector3(0, -0.2, 0);
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const n = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const fly = new THREE.Vector3();
  tris.forEach(([a, b0, c0]) => {
    let b = b0;
    let c = c0;
    n.crossVectors(ab.subVectors(b, a), ac.subVectors(c, a)).normalize();
    mid.copy(a).add(b).add(c).divideScalar(3);
    if (n.dot(fly.copy(mid).sub(centre)) < 0) {
      [b, c] = [c, b];
      n.negate();
    }
    fly
      .copy(mid)
      .sub(centre)
      .add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5))
      .normalize()
      .multiplyScalar(1.4 + Math.random() * 2.6);
    const delay = Math.random();
    [a, b, c].forEach((v) => {
      pos.push(v.x, v.y, v.z);
      nor.push(n.x, n.y, n.z);
      cen.push(mid.x, mid.y, mid.z);
      off.push(fly.x, fly.y, fly.z);
      del.push(delay);
    });
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('aCenter', new THREE.Float32BufferAttribute(cen, 3));
  geo.setAttribute('aOffset', new THREE.Float32BufferAttribute(off, 3));
  geo.setAttribute('aDelay', new THREE.Float32BufferAttribute(del, 1));
  return geo;
}

// A dark studio with champagne and gold soft boxes: what the facets reflect and refract
function studioTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#2e2820');
  sky.addColorStop(0.5, '#0e0c09');
  sky.addColorStop(1, '#030303');
  x.fillStyle = sky;
  x.fillRect(0, 0, 1024, 512);
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // Champagne and gold lights, like the site's palette, with a few white ones for sparkle
  const tones = ['#fff6e6', '#e6cf9c', '#ffffff', '#f3dfb4', '#b8975a'];
  for (let i = 0; i < 110; i += 1) {
    x.globalAlpha = 0.55 + rnd() * 0.45;
    x.fillStyle = tones[i % tones.length];
    const w = 8 + rnd() * 55;
    const h = 6 + rnd() * 38;
    x.fillRect(rnd() * 1024, rnd() * 470, w, h);
  }
  x.globalAlpha = 0.9;
  x.fillStyle = '#fff';
  x.fillRect(0, 238, 1024, 6); // ring light along the horizon
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

const VERT = /* glsl */ `
  attribute vec3 aCenter;
  attribute vec3 aOffset;
  attribute float aDelay;
  uniform float uScatter;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vShard;
  varying float vSeed;
  void main() {
    // Each facet flies in from its own direction, shrunk, then locks into place
    float s = clamp(uScatter * 1.7 - aDelay * 0.7, 0.0, 1.0);
    s = s * s * (3.0 - 2.0 * s);
    vec3 p = aCenter + (position - aCenter) * (1.0 - 0.45 * s) + aOffset * s;
    vShard = s;
    vSeed = aDelay;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

// Reflection + a faked trip through the stone (refract, two pavilion bounces) per colour
// channel with slightly different indices, which splits white light into fire. uLight is
// the cursor lamp: its glint follows the mouse.
const FRAG = /* glsl */ `
  uniform sampler2D envMap;
  uniform vec3 tint;
  uniform float spin;
  uniform vec3 uLight;
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vShard;
  varying float vSeed;

  vec3 env(vec3 d) {
    float u = atan(d.z, d.x) * 0.15915 + 0.5 + spin;
    float v = asin(clamp(d.y, -1.0, 1.0)) * 0.31831 + 0.5;
    return texture2D(envMap, vec2(u, v)).rgb;
  }
  vec3 through(vec3 V, vec3 N, float ior) {
    vec3 t = refract(V, N, 1.0 / ior);
    t = reflect(t, normalize(vec3(N.x, -0.65, N.z) + 1e-4));
    t = reflect(t, normalize(vec3(-N.z, -0.65, N.x) + 1e-4));
    return t;
  }
  void main() {
    vec3 V = normalize(vWorldPos - cameraPosition);
    vec3 N = normalize(vNormal);
    float F = 0.17 + 0.83 * pow(1.0 - max(dot(-V, N), 0.0), 5.0);
    vec3 R = reflect(V, N);
    vec3 inner = vec3(
      env(through(V, N, 2.39)).r,
      env(through(V, N, 2.42)).g,
      env(through(V, N, 2.45)).b
    );
    vec3 col = inner * tint * 0.8 + env(R) * F * 1.1;
    float glint = pow(max(dot(R, normalize(uLight)), 0.0), 90.0) * 1.4
                + pow(max(dot(R, normalize(vec3(-0.6, 0.55, 0.6))), 0.0), 180.0);
    col += glint * 2.2 * vec3(1.0, 0.93, 0.8);
    // Shards in flight shine like zari: warm gold, and each one flashes in its own turn as it
    // tumbles, plus a broad glow when it faces the cursor lamp
    float flash = pow(0.5 + 0.5 * sin(uTime * 4.0 + vSeed * 40.0), 8.0);
    float facing = pow(max(dot(R, normalize(uLight)), 0.0), 6.0);
    col = mix(col, col * vec3(1.15, 0.95, 0.65) + vec3(0.12, 0.08, 0.03), vShard * 0.6);
    col += vShard * vec3(1.0, 0.8, 0.45) * (0.25 + 1.8 * flash + 0.8 * facing);
    gl_FragColor = vec4(min(col, vec3(1.8)), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// ---- The ring: band, collar and prongs, sized for the stone at GEM_SCALE ----
const GEM_SCALE = 0.44;
const BAND_R = 0.78;
const RING_OFF = -0.32; // moves the whole ring down so it sits centred
const GEM_Y = BAND_R + 0.03 + (GIRDLE + PAVILION) * GEM_SCALE; // culet just touches the band

// Each part gets an aGrow value per vertex (0..1): the part is drawn up to uGrow, so it grows
function withGrow(THREE, geo, grow) {
  const p = geo.attributes.position;
  const uv = geo.attributes.uv;
  const g = new Float32Array(p.count);
  for (let i = 0; i < p.count; i += 1) g[i] = grow(p.getX(i), p.getY(i), p.getZ(i), uv ? uv.getX(i) : 0);
  geo.setAttribute('aGrow', new THREE.BufferAttribute(g, 1));
  return geo;
}

// Polished gold that draws itself: hidden past uGrow, with a hot glowing edge while it grows
function goldMaterial(THREE, env) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xe0b872,
    metalness: 0.86, // a touch of diffuse gold, so the dark reflections are not black
    roughness: 0.16, // polished
    envMap: env,
    envMapIntensity: 1.9,
  });
  mat.userData.grow = { value: 0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uGrow = mat.userData.grow;
    shader.vertexShader = `attribute float aGrow;
varying float vGrow;
${shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vGrow = aGrow;')}`;
    shader.fragmentShader = `uniform float uGrow;
varying float vGrow;
${shader.fragmentShader
  .replace('#include <clipping_planes_fragment>', 'if (vGrow > uGrow) discard;\n#include <clipping_planes_fragment>')
  .replace(
    '#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\n  totalEmissiveRadiance += vec3(1.0, 0.78, 0.42) * smoothstep(0.08, 0.0, uGrow - vGrow) * (1.0 - step(1.0, uGrow)) * 1.6;',
  )}`;
  };
  return mat;
}

function ringParts(THREE, env) {
  const fromBottom = (x, y) => Math.abs(Math.atan2(x, -y)) / Math.PI; // 0 at the bottom, 1 at the top
  // Band: a torus standing upright, flattened into a wider comfort-fit band; grows up both sides
  const bandGeo = withGrow(THREE, new THREE.TorusGeometry(BAND_R, 0.06, 20, 96), fromBottom);
  // Collar under the stone, flat; grows round
  const collarGeo = withGrow(THREE, new THREE.TorusGeometry(GEM_SCALE * 0.48, 0.02, 10, 48), (x, y) =>
    fromBottom(x, y),
  );
  // Prong: from inside the band top, curving out to grip the girdle; grows along its length
  const tipY = GEM_Y + 0.05;
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0.08, BAND_R + 0.02, 0),
    new THREE.Vector3(GEM_SCALE * 0.76, GEM_Y - GEM_SCALE * 0.5, 0),
    new THREE.Vector3(GEM_SCALE * 1.04, tipY, 0),
  );
  const prongGeo = withGrow(THREE, new THREE.TubeGeometry(curve, 24, 0.026, 8), (x, y, z, u) => u);
  const beadGeo = withGrow(THREE, new THREE.SphereGeometry(0.042, 12, 10), () => 0);

  const bandMat = goldMaterial(THREE, env);
  const collarMat = goldMaterial(THREE, env);
  const prongMat = goldMaterial(THREE, env);

  const group = new THREE.Group();
  group.position.y = RING_OFF;
  const band = new THREE.Mesh(bandGeo, bandMat);
  band.scale.z = 1.7;
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = GEM_Y - GEM_SCALE * 0.5;
  group.add(band, collar);
  const beads = [];
  for (let k = 0; k < 4; k += 1) {
    const arm = new THREE.Group();
    arm.rotation.y = Math.PI / 4 + (k * Math.PI) / 2;
    const bead = new THREE.Mesh(beadGeo, prongMat);
    bead.position.set(GEM_SCALE * 1.04, tipY, 0);
    beads.push(bead);
    arm.add(new THREE.Mesh(prongGeo, prongMat), bead);
    group.add(arm);
  }

  const update = (t) => {
    group.visible = t > 0;
    bandMat.userData.grow.value = span(t, 0.15, 0.7) * 1.02;
    collarMat.userData.grow.value = span(t, 0.45, 0.75) * 1.02;
    prongMat.userData.grow.value = span(t, 0.6, 0.95) * 1.02;
    const b = clamp01((t - 0.9) / 0.1);
    beads.forEach((bead) => bead.scale.setScalar(Math.max(b, 0.001)));
  };
  const dispose = () =>
    [bandGeo, collarGeo, prongGeo, beadGeo, bandMat, collarMat, prongMat].forEach((o) => o.dispose());
  return { group, update, dispose };
}

function buildScene(THREE, canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  // Light on the GPU: capped pixel ratio and no post-processing (the glow behind is CSS)
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);

  const env = studioTexture(THREE);
  env.mapping = THREE.EquirectangularReflectionMapping; // also lights the gold of the ring
  const geo = diamondGeometry(THREE);
  const uniforms = {
    envMap: { value: env },
    tint: { value: new THREE.Color(1, 0.97, 0.92) }, // a touch warm, to sit with the gold
    spin: { value: 0 },
    uScatter: { value: 1 },
    uLight: { value: new THREE.Vector3(0.4, 0.8, 0.5) },
    uTime: { value: 0 },
  };
  const stoneMat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
  });
  const stone = new THREE.Mesh(geo, stoneMat);

  // Faint gold facet lines, shown once the stone is whole
  const edgeGeo = new THREE.EdgesGeometry(geo, 8);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xe6cf9c,
    transparent: true,
    opacity: 0,
    depthTest: false,
  });
  const edges = new THREE.LineSegments(edgeGeo, edgeMat);
  edges.scale.setScalar(1.002);

  // pivot: place, size, resting tilt and wobble
  //   spinner: the slow auto-turn
  //     orient: the user's drag, kept as a quaternion and always applied in the pivot's axes, so
  //             a sideways drag turns it sideways even after it has been tipped face-on (no gimbal lock)
  const pivot = new THREE.Group();
  const spinner = new THREE.Group();
  const orient = new THREE.Group();
  const gem = new THREE.Group(); // the stone, which shrinks and rises into the setting
  gem.add(stone, edges);
  const ring = ringParts(THREE, env);
  orient.add(gem, ring.group);
  spinner.add(orient);
  pivot.add(spinner);
  scene.add(pivot);

  const UP = new THREE.Vector3(0, 1, 0);
  const tipAxis = new THREE.Vector3();
  const turnQ = new THREE.Quaternion();
  // Turn by a drag: dx spins it left/right, dy tips it toward/away from the viewer
  const turn = (dx, dy) => {
    if (dx) orient.quaternion.premultiply(turnQ.setFromAxisAngle(UP, dx));
    if (dy) {
      // The pivot's x axis, seen from inside the auto-turning spinner
      tipAxis.set(1, 0, 0).applyAxisAngle(UP, -spinner.rotation.y);
      orient.quaternion.premultiply(turnQ.setFromAxisAngle(tipAxis, dy));
    }
    orient.quaternion.normalize();
  };

  // Key light for the gold, plus one that follows the cursor lamp
  const key = new THREE.DirectionalLight(0xfff1d6, 2.6);
  key.position.set(-2, 3, 4);
  const lampLight = new THREE.DirectionalLight(0xfff6e6, 2.0);
  // Rim light from behind: a bright line of shine along the edges of the band
  const rimLight = new THREE.DirectionalLight(0xffe2a8, 1.4);
  rimLight.position.set(1.5, 1, -3);
  // Soft warm fill from all round: lifts the shadowed parts of the gold out of black
  const fill = new THREE.HemisphereLight(0xfff1d6, 0x5a4428, 1.3);
  scene.add(key, lampLight, rimLight, fill);

  // Gold dust drifting around the stone
  const DUST = 140;
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i += 1) {
    const r = 1.8 + Math.random() * 2.6;
    const a = Math.random() * TAU;
    dustPos[i * 3] = Math.cos(a) * r;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 4;
    dustPos[i * 3 + 2] = Math.sin(a) * r - 1;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dot = document.createElement('canvas');
  dot.width = dot.height = 32;
  const dx = dot.getContext('2d');
  const grad = dx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  dx.fillStyle = grad;
  dx.fillRect(0, 0, 32, 32);
  const dotTex = new THREE.CanvasTexture(dot);
  const dustMat = new THREE.PointsMaterial({
    color: 0xe6cf9c,
    size: 0.045,
    map: dotTex,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  const render = (time, lamp, scatter, ringT) => {
    const wide = camera.aspect > 1.1; // desktop: stone sits right of the caption
    const loose = ease(scatter);
    const set = span(ringT, 0, 0.55); // stone moving into the setting
    gem.scale.setScalar(1 - (1 - GEM_SCALE) * set);
    gem.position.y = (GEM_Y + RING_OFF) * set;
    ring.update(ringT);
    pivot.rotation.set(0.45 - 0.2 * set + Math.sin(time * 0.8) * 0.04, 0, Math.sin(time * 0.5) * 0.05);
    // Desktop: centred in the right half (71% across), filling the space beside the caption
    const halfW = Math.tan((camera.fov * Math.PI) / 360) * 6.6 * camera.aspect;
    pivot.position.set(wide ? 0.42 * halfW : 0, (wide ? 0 : 0.75) + Math.sin(time * 1.1) * 0.05, 0);
    pivot.scale.setScalar((wide ? 1.15 : 0.95) - 0.12 * set);
    // Turns faster while it assembles, as if it is being cut, then settles to a slow turn
    spinner.rotation.y = time * 0.22 + loose * 2.2;

    edgeMat.opacity = 0.2 * clamp01(1 - scatter * 1.5);
    uniforms.spin.value = time * 0.01;
    uniforms.uTime.value = time;
    uniforms.uScatter.value = scatter;
    uniforms.uLight.value.set(lamp.x * 1.3, 0.55 + lamp.y * 0.7, 0.75);
    lampLight.position.copy(uniforms.uLight.value);

    dust.rotation.y = time * 0.03;
    // The gold dust glitters bigger and brighter while the stone is in pieces
    dustMat.size = 0.045 + 0.04 * loose;
    dustMat.opacity = 0.55 + 0.4 * loose;
    camera.position.set(0, 0, 6.6 * (wide ? 1 : 1.45));
    camera.lookAt(0, wide ? 0 : 0.35, 0);
    renderer.render(scene, camera);
  };

  const dispose = () => {
    [geo, edgeGeo, dustGeo, stoneMat, edgeMat, dustMat, env, dotTex].forEach((o) => o.dispose());
    ring.dispose();
    renderer.dispose();
  };

  return { render, resize, dispose, turn };
}

export default function DiamondShowcase() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    let stage = null;
    let frame = 0;
    let running = false;
    let cancelled = false;
    let yawVel = 0; // left/right spin still running after a drag
    let pitchVel = 0; // up/down tip still running after a drag
    let drag = null;
    let resizeObserver = null;
    let scatter = 1;
    let ringT = 0; // 0 = loose stone, 1 = set in the ring
    let phase = 'apart'; // apart -> building -> setting -> built
    let buildStart = 0;
    let last = 0;
    let held = false;
    const hold = (on) => {
      const lenis = window.__lenis;
      if (!lenis || held === on) return;
      held = on;
      if (on) lenis.stop();
      else lenis.start();
    };
    const lamp = { x: 0.3, y: 0.3, tx: 0.3, ty: 0.3 };
    let lastRender = 0;
    let lastActive = 0; // last pointer activity: full frame rate while someone plays with it

    const tick = (now) => {
      frame = running ? requestAnimationFrame(tick) : 0;
      const dt = last ? Math.min(100, now - last) : 16;
      last = now;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;

      const centred = (vh - r.height) / 2; // section top when it sits in the middle of the screen
      if (phase === 'apart' && stage && r.top <= centred) {
        if (r.bottom > 0) {
          // The section reached the middle of the screen (or a fast scroll ran past it): line it
          // up in the middle, hold the scroll and build the stone
          window.__lenis?.scrollTo(r.top + window.scrollY - centred, { immediate: true });
          hold(true);
          phase = 'building';
          buildStart = now;
        } else {
          phase = 'built'; // jumped straight past (e.g. a link): just show the stone
        }
      }
      if (phase === 'building') {
        scatter = 1 - clamp01((now - buildStart) / BUILD_MS); // each facet eases in the shader
        if (scatter === 0) {
          phase = 'setting';
          buildStart = now;
        }
      } else if (phase === 'setting') {
        ringT = clamp01((now - buildStart) / RING_MS); // the ring forms; scroll stays held
        if (ringT === 1) {
          phase = 'built';
          hold(false);
        }
      } else if (phase === 'built') {
        scatter = Math.max(0, scatter - dt / 600);
        ringT = Math.min(1, ringT + dt / 600);
        if (r.top > vh * 0.9) phase = 'apart'; // scrolled back above: take it apart again
      } else {
        ringT = Math.max(0, ringT - dt / 600);
        scatter = Math.min(1, scatter + dt / 900);
      }

      if (!drag && (Math.abs(yawVel) > 1e-5 || Math.abs(pitchVel) > 1e-5)) {
        stage?.turn(yawVel, pitchVel);
        yawVel *= 0.94; // drag spin keeps turning a moment, then settles
        pitchVel *= 0.94;
      }
      lamp.x += (lamp.tx - lamp.x) * 0.1;
      lamp.y += (lamp.ty - lamp.y) * 0.1;
      // Once the stone is whole and nobody is touching it, 30 fps is plenty for the slow turn
      const idle = phase === 'built' && scatter === 0 && ringT === 1 && !drag && now - lastActive > 1500;
      if (idle && now - lastRender < 32) return;
      lastRender = now;
      stage?.render(now / 1000, lamp, scatter, ringT);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      last = 0;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // Drag to turn the stone any way: left/right spins it, up/down tips it over. On touch only
    // sideways drags turn it, so a vertical swipe still scrolls the page;
    // otherwise the cursor moves the lamp that makes the facets flash
    const onDown = (e) => {
      drag = { x: e.clientX, y: e.clientY, tilt: e.pointerType !== 'touch' };
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      lastActive = performance.now();
      lamp.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      lamp.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
      if (!drag) return;
      const d = (e.clientX - drag.x) * 0.008;
      const u = drag.tilt ? (e.clientY - drag.y) * 0.008 : 0;
      drag.x = e.clientX;
      drag.y = e.clientY;
      stage?.turn(d, u);
      yawVel = d;
      pitchVel = u;
    };
    const onUp = () => {
      drag = null;
    };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    // Load three.js only when the section gets close, then render only while it is on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          stop();
          return;
        }
        if (!stage) {
          import('three')
            .then((THREE) => {
              if (cancelled) return;
              try {
                stage = buildScene(THREE, canvas);
                resizeObserver = new ResizeObserver(() => stage.resize());
                resizeObserver.observe(canvas);
              } catch (err) {
                stage = null; // no WebGL: the caption still shows
              }
            })
            .catch(() => {});
        }
        start();
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(section);

    return () => {
      cancelled = true;
      hold(false);
      stop();
      observer.disconnect();
      resizeObserver?.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      stage?.dispose();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[75vh] min-h-[520px] overflow-hidden bg-black">
      {/* Soft gold glow behind the stone (cheaper than a bloom pass) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_71%_50%,rgba(230,207,156,0.13),transparent_34%)] max-md:bg-[radial-gradient(circle_at_50%_38%,rgba(230,207,156,0.13),transparent_45%)]" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      />
      {/* Blend the black stage into the page colour above and below */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-noir to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-noir to-transparent" />

      <div className="pointer-events-none relative mx-auto flex h-full w-full max-w-[1600px] items-end px-5 pb-24 sm:px-8 md:items-center md:pb-0 lg:px-12">
        <div className="max-w-lg">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <span className="text-[11px] font-medium uppercase tracking-wide4 text-accent">Certified Diamonds</span>
          </div>
          <h2 className="mt-5 font-heading text-[clamp(40px,5vw,72px)] font-light leading-[1.02] text-white">
            Built facet <span className="italic text-gold-shimmer">by facet</span>
          </h2>
          <p className="mt-5 max-w-sm border-l border-accent/50 pl-5 text-[15px] leading-relaxed text-white/60">
            Natural and lab-grown, each one cut by hand and graded by GIA or IGI.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-noir transition-colors hover:bg-accent"
            >
              Shop Diamonds
            </Link>
            <Link
              to="/education"
              className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-accent hover:text-champagne"
            >
              Learn the 4Cs
            </Link>
          </div>

          {/* Quick facts, as stated elsewhere on the site */}
          <div className="mt-10 hidden max-w-sm grid-cols-2 sm:grid border-t border-white/10 pt-6">
            {[
              { value: 'GIA · IGI', label: 'Graded & certified' },
              { value: '30 Days', label: 'No-questions returns' },
            ].map((item, i) => (
              <div key={item.label} className={i ? 'border-l border-white/10 pl-5' : 'pr-5'}>
                <p className="font-heading text-[26px] font-light leading-none text-champagne tabular-nums lg:text-[30px]">
                  {item.value}
                </p>
                <p className="mt-2 text-[10px] uppercase leading-snug tracking-[0.18em] text-white/45">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] md:left-[71%] uppercase tracking-[0.3em] text-white/35">
        Drag to turn · move to light it
      </p>
    </section>
  );
}
