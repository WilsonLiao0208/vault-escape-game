// First-person 3D / VR stage for 金庫大逃脫. Only draws; the rules live in Index.html.
// Build: npx esbuild src/stage3d.js --bundle --minify --format=esm --outfile=assets/stage3d.js   (needs: npm i three esbuild)
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, PlaneGeometry, CylinderGeometry, RingGeometry, CircleGeometry, BufferGeometry,
  ShaderMaterial, MeshBasicMaterial, LineBasicMaterial, Line, TextureLoader, CanvasTexture, Vector3, Matrix4, Raycaster, SRGBColorSpace, LinearFilter,
  ConeGeometry, AdditiveBlending, BackSide, DoubleSide, Float32BufferAttribute,
} from "three";

const VERT = `varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vec4 p=modelViewMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*p; }`;
// Night look: the photo is dark except where the player's flashlight points.
const FRAG = `uniform sampler2D map; uniform float amb, torch, alphaCut, opacity, alarm; varying vec2 vUv; varying vec3 vP;
void main(){ vec4 t=texture2D(map,vUv); if(t.a<alphaCut) discard; float d=dot(normalize(vP),vec3(0.,-.04,-1.));
 float s=smoothstep(.80,.985,d); gl_FragColor=vec4(t.rgb*(amb*mix(vec3(.80,.90,1.12),vec3(1.9,.42,.36),alarm)+torch*s*vec3(1.,.96,.86)),t.a*opacity);
 #include <colorspace_fragment>
}`;
const lit = (map, o = {}) => new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { map: { value: map }, amb: { value: o.amb ?? .34 }, torch: { value: .85 }, alphaCut: { value: o.cut ?? 0 }, opacity: { value: 1 }, alarm: { value: 0 } }, ...o.mat });

// The 360° photo is projected from the camera point (height H) onto a real room: a flat floor, upright round walls at distance R and a
// ceiling C above the camera, with soft corners. So the player can walk around in the photo and the walls stay straight.
function roomGeometry(H, R, C) {
  const g = new SphereGeometry(1, 256, 160); g.scale(1, 1, -1);
  const p = g.getAttribute("position"), v = new Vector3(), k = 10;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const a = Math.hypot(v.x, v.z) / R, b = v.y < 0 ? -v.y / H : v.y / C; v.multiplyScalar((a ** k + b ** k) ** (-1 / k)); v.toArray(p.array, i * 3); }
  return g;
}
const glow = (color, opacity, side = DoubleSide) => new MeshBasicMaterial({ color, transparent: true, opacity, blending: AdditiveBlending, depthWrite: false, side });

export function createStage(canvas, hud, base) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType("local-floor");
  const scene = new Scene(), rig = new Group(), camera = new PerspectiveCamera(74, 16 / 9, .05, 80), room = new Group();
  scene.add(rig, room); rig.add(camera); camera.rotation.order = "YXZ";
  const loader = new TextureLoader(); loader.setCrossOrigin("anonymous");
  const tex = async (n) => { const t = await loader.loadAsync(base + n); t.colorSpace = SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); t.generateMipmaps = false; t.minFilter = LinearFilter; return t; };
  const guardTex = tex("guard.webp"), rooms = new Map();
  let S = null, ar = false, loadId = 0;

  function label(text, sub) {
    const c = document.createElement("canvas"); c.width = 512; c.height = 160; const x = c.getContext("2d");
    x.fillStyle = "rgba(10,18,32,.88)"; x.beginPath(); x.roundRect(6, 6, 500, 148, 26); x.fill(); x.strokeStyle = "#f0a83a"; x.lineWidth = 5; x.stroke();
    x.textAlign = "center"; x.fillStyle = "#fff"; let s = 52; do { x.font = `700 ${s}px system-ui,"Microsoft JhengHei"`; s -= 3; } while (x.measureText(text).width > 460 && s > 20);
    x.fillText(text, 256, sub ? 76 : 98); if (sub) { x.font = '600 32px system-ui,"Microsoft JhengHei"'; x.fillStyle = "#ffd36a"; x.fillText(sub, 256, 126); }
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  }
  function fileCard() {
    const c = document.createElement("canvas"); c.width = 256; c.height = 320; const x = c.getContext("2d");
    x.fillStyle = "#d9a04a"; x.beginPath(); x.roundRect(14, 26, 228, 280, 14); x.fill(); x.fillStyle = "#c58c38"; x.beginPath(); x.roundRect(26, 8, 96, 40, 10); x.fill();
    x.fillStyle = "#fbf7ec"; x.fillRect(34, 52, 188, 232); x.fillStyle = "#1d3550"; x.fillRect(50, 70, 110, 14); x.fillStyle = "#8a94a3"; for (let i = 0; i < 7; i++) x.fillRect(50, 104 + i * 22, 150 - (i % 3) * 26, 7);
    x.save(); x.translate(158, 240); x.rotate(-.25); x.strokeStyle = "#c0392b"; x.lineWidth = 5; x.strokeRect(-52, -20, 104, 40); x.fillStyle = "#c0392b"; x.font = "800 26px system-ui"; x.textAlign = "center"; x.fillText("SECRET", 0, 9); x.restore();
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  }
  const cardTex = fileCard();
  const dispose = (o) => { o.traverse((m) => { m.geometry?.dispose(); for (const q of [m.material].flat()) if (q) { const t = q.map || q.uniforms?.map?.value; if (t && t.userData?.own) t.dispose(); q.dispose(); } }); o.clear(); };
  function beam(len, r = .012) { const g = new Group(), c = new Mesh(new CylinderGeometry(r, r, len, 8), new MeshBasicMaterial({ color: 0xffd9d9 })), h = new Mesh(new CylinderGeometry(r * 4.5, r * 4.5, len, 10, 1, true), glow(0xff2020, .5)); g.add(c, h); g.userData = { c, h }; return g; }

  /* Builds one room from its map. names = clue file names, ui = {exit, open} */
  async function load(id, map, names, ui) {
    const me = ++loadId; dispose(room); S = null; while (rooms.size > 2) { const [k, t] = rooms.entries().next().value; if (k === id) break; t.then((x) => x.dispose()); rooms.delete(k); }
    if (!rooms.has(id)) rooms.set(id, tex("room" + id + ".webp").catch((e) => { rooms.delete(id); throw e; }));
    const [pano, gt] = await Promise.all([rooms.get(id), guardTex]); if (me !== loadId) return;
    const dome = new Mesh(roomGeometry(map.H, map.R, map.C), lit(pano, { amb: map.amb, mat: { side: BackSide } })); dome.material.side = DoubleSide; dome.position.y = map.H; dome.visible = !ar; room.add(dome);
    const s = { id, map, dome, clues: [], beams: [], gates: [], guards: [] };
    map.clues.forEach(([x, z], i) => {
      const g = new Group(); g.position.set(x, 0, z);
      const card = new Mesh(new PlaneGeometry(.42, .52), new MeshBasicMaterial({ map: cardTex, transparent: true, side: DoubleSide })); card.position.y = 1.22;
      const ring = new Mesh(new RingGeometry(.34, .42, 40), glow(0xf0a83a, .9)); ring.rotation.x = -Math.PI / 2; ring.position.y = .02;
      const ray = new Mesh(new CylinderGeometry(.38, .38, 2.2, 28, 1, true), glow(0xf0a83a, .13)); ray.position.y = 1.1;
      const tx = label(names[i], ui.open); tx.userData.own = true; const tag = new Mesh(new PlaneGeometry(.9, .28), new MeshBasicMaterial({ map: tx, transparent: true, depthTest: false })); tag.position.y = 1.78; tag.renderOrder = 5;
      g.add(card, ring, ray, tag); room.add(g); s.clues.push({ g, card, ring, ray, tag });
    });
    for (const b of map.beams) { const m = beam(b.len * 2); m.children.forEach((c) => c.rotateZ(Math.PI / 2)); m.position.set(b.c?.[0] || 0, b.h, b.c?.[1] || 0); const post = new Mesh(new CylinderGeometry(.05, .07, b.h + .06, 12), new MeshBasicMaterial({ color: 0x20262f })); post.position.set(m.position.x, (b.h + .06) / 2, m.position.z); room.add(m, post); s.beams.push(m); }
    for (const q of map.gates) { const g = new Group(), dx = q.b[0] - q.a[0], dz = q.b[1] - q.a[1], len = Math.hypot(dx, dz); g.position.set((q.a[0] + q.b[0]) / 2, 0, (q.a[1] + q.b[1]) / 2); g.rotation.y = -Math.atan2(dz, dx);
      const lines = [.3, .75, 1.2, 1.65].map((y) => { const m = beam(len); m.children.forEach((c) => c.rotateZ(Math.PI / 2)); m.position.y = y; g.add(m); return m; });
      for (const sx of [-1, 1]) { const p = new Mesh(new CylinderGeometry(.04, .05, 1.85, 10), new MeshBasicMaterial({ color: 0x20262f })); p.position.set(sx * len / 2, .92, 0); g.add(p); } room.add(g); s.gates.push(lines); }
    for (const q of map.guards) { const g = new Group(), h = 1.86, w = h * gt.image.width / gt.image.height, m = new Mesh(new PlaneGeometry(w, h), lit(gt, { amb: Math.max(.5, map.amb + .1), cut: .35, mat: { side: DoubleSide, transparent: true } })); m.position.y = h / 2 - .01;
      const sh = new Mesh(new CircleGeometry(.38, 24), new MeshBasicMaterial({ color: 0, transparent: true, opacity: .5, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .012;
      const n = 20, R = q.see || 3.2, A = .42, vs = []; for (let i = 0; i < n; i++) { const a = -A + 2 * A * i / n, b = -A + 2 * A * (i + 1) / n; vs.push(0, 0, 0, Math.cos(a) * R, 0, Math.sin(a) * R, Math.cos(b) * R, 0, Math.sin(b) * R); }
      const cg = new BufferGeometry(); cg.setAttribute("position", new Float32BufferAttribute(vs, 3)); const cone = new Mesh(cg, glow(0xffe28a, .26)); cone.position.y = .03;
      // the beam of the flashlight, and the ball of light that grows before a shot
      const bg = new ConeGeometry(.75, R, 24, 1, true); bg.translate(0, -R / 2, 0); bg.rotateZ(Math.PI / 2); const beamL = new Mesh(bg, glow(0xffe9b0, .1)); beamL.position.y = 1.2;
      const orb = new Group(); orb.add(new Mesh(new SphereGeometry(.045, 16, 12), new MeshBasicMaterial({ color: 0xf2fdff })), new Mesh(new SphereGeometry(.08, 16, 12), glow(0x2fb4ff, .6)), new Mesh(new SphereGeometry(.13, 16, 12), glow(0x1f7dff, .35))); orb.position.y = 1.2; orb.visible = false;
      g.add(m, sh, cone, beamL, orb); room.add(g); s.guards.push({ g, m, cone, beamL, orb }); }
    s.shots = Array.from({ length: 6 }, () => { const o = new Group(), core = new Mesh(new CylinderGeometry(.018, .018, .5, 8), new MeshBasicMaterial({ color: 0xf2fdff })), h = new Mesh(new CylinderGeometry(.06, .03, .75, 12), glow(0x2fb4ff, .6)); for (const c of [core, h]) c.rotation.z = -Math.PI / 2; o.add(core, h); o.visible = false; room.add(o); return o; });
    { const [x, z] = map.exit, g = new Group(); g.position.set(x, 0, z); g.lookAt(0, 0, 0);
      const mk = (c) => { const tx = label(c ? ui.exitOpen : ui.exitShut); tx.userData.own = true; const t = new Mesh(new PlaneGeometry(1.1, .34), new MeshBasicMaterial({ map: tx, transparent: true, depthTest: false })); t.position.y = 2.42; t.renderOrder = 5; return t; };
      const fr = new Mesh(new PlaneGeometry(1.1, 2.1), glow(0xff5040, .16)); fr.position.y = 1.05; const parts = [[-.55, 1.05, .05, 2.1], [.55, 1.05, .05, 2.1], [0, 2.1, 1.15, .05]].map(([px, py, w, h]) => { const p = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: 0xff5040, side: DoubleSide })); p.position.set(px, py, 0); return p; });
      const shut = mk(false), open = mk(true); g.add(fr, ...parts, shut, open); room.add(g); s.exit = { g, fr, parts, shut, open }; }
    S = s;
  }

  const camPos = new Vector3(), v = new Vector3();
  function sync(w, now) {
    if (!S || !w || S.id !== w.id) return; const p = w.p, xr = renderer.xr.isPresenting;
    rig.position.set(p.x, xr ? p.lift - (p.duck ? .55 : 0) : 0, p.z); rig.rotation.y = xr ? p.yaw : 0;
    if (!xr) { camera.position.set(0, p.lift + p.eye + (p.bob || 0), 0); camera.rotation.set(p.pitch, p.yaw, w.shake > 0 ? (Math.random() - .5) * .05 * w.shake : 0); }
    camera.updateWorldMatrix(true, false); camera.getWorldPosition(camPos);
    const face = (o) => { o.getWorldPosition(v); return Math.atan2(camPos.x - v.x, camPos.z - v.z); };
    S.clues.forEach((c, i) => { const t = w.terms[i], near = t === w.near; c.g.visible = !t.done && !panel.visible; c.card.rotation.y = face(c.g) + Math.sin(now * 1.3 + i) * .5; c.card.position.y = 1.22 + Math.sin(now * 2 + i) * .04; c.tag.rotation.y = face(c.g); const dist = Math.hypot(camPos.x - t.x, camPos.z - t.y), k = Math.max(.8, dist / 2.6); c.tag.scale.setScalar(k); c.ring.material.opacity = near ? 1 : .55 + .3 * Math.sin(now * 4); c.ray.material.opacity = .15 * Math.min(1, Math.max(0, (dist - .9) / 1.6)); });
    const off = w.freeze > 0;
    S.beams.forEach((m, i) => { m.rotation.y = -w.beams[i].a; m.userData.c?.material.color.setHex(off ? 0x7ee0ff : 0xffd9d9); m.children[1].material.opacity = off ? .06 : .42 + .1 * Math.sin(now * 25 + i); m.children[0].visible = !off; });
    S.gates.forEach((ls, i) => { const q = w.gates[i]; ls.forEach((m) => { m.visible = off || q.on || (q.warn && Math.floor(now * 12) % 2 === 0); m.children[0].visible = q.on && !off; m.children[1].material.opacity = off ? .05 : q.on ? .5 : .16; }); });
    S.guards.forEach((o, i) => { const d = w.guards[i]; o.g.visible = !d.out; o.g.position.set(d.x, 0, d.z); const a = face(o.g); o.m.rotation.y = a; // the photo shows the guard walking to the right: mirror it when he walks to the viewer's left
      const right = Math.cos(a) * Math.cos(d.dir) - Math.sin(a) * Math.sin(d.dir); o.m.scale.x = right >= 0 ? 1 : -1; o.m.position.y = .92 + (d.moving ? Math.abs(Math.sin(now * (d.chase ? 10 : 6) + i)) * (d.chase ? .06 : .025) : 0);
      o.m.rotation.z = d.moving ? Math.sin(now * (d.chase ? 10 : 6) + i) * (d.chase ? .035 : .015) - (d.chase ? .09 * o.m.scale.x : 0) : 0; o.cone.rotation.y = -d.dir; o.cone.visible = d.stun <= 0 && w.cloak <= 0; const hot = d.see > 0 || d.chase; o.cone.material.color.setHex(hot ? 0xff5a40 : 0xffe28a);
      o.beamL.visible = o.cone.visible; o.beamL.rotation.y = -d.dir; o.beamL.material.color.setHex(hot ? 0xff8a70 : 0xffe9b0); o.orb.visible = d.charge > 0; if (d.charge > 0) { o.orb.position.set(Math.cos(d.dir) * .4, 1.2, Math.sin(d.dir) * .4); o.orb.scale.setScalar(.4 + 1.3 * (1 - d.charge / .6)); } });
    S.shots.forEach((o, i) => { const q = w.shots[i]; o.visible = !!q; if (q) { o.position.set(q.x, q.y, q.z); o.rotation.y = -Math.atan2(q.dz, q.dx); } });
    S.dome.material.uniforms.alarm.value = w.siren;
    { const k = Math.max(1, Math.hypot(camPos.x - S.map.exit[0], camPos.z - S.map.exit[1]) / 3); S.exit.open.scale.setScalar(k); S.exit.shut.scale.setScalar(k); }
    const open = w.open, col = open ? 0x5cf29a : 0xff5040; S.exit.open.visible = open; S.exit.shut.visible = !open; S.exit.parts.forEach((q) => q.material.color.setHex(col)); S.exit.fr.material.color.setHex(col); S.exit.fr.material.opacity = open ? .3 + .12 * Math.sin(now * 5) : .12;
  }

  /* ---------- VR ---------- */
  const hudTex = new CanvasTexture(hud); hudTex.colorSpace = SRGBColorSpace; hudTex.generateMipmaps = false; hudTex.minFilter = LinearFilter;
  const hudMesh = new Mesh(new PlaneGeometry(1.9, 1.07), new MeshBasicMaterial({ map: hudTex, transparent: true, depthTest: false, depthWrite: false })); hudMesh.position.set(0, 0, -1.5); hudMesh.renderOrder = 20; hudMesh.visible = false; camera.add(hudMesh);
  const pc = document.createElement("canvas"); pc.width = 1024; pc.height = 768; const pTex = new CanvasTexture(pc); pTex.colorSpace = SRGBColorSpace;
  const panel = new Mesh(new PlaneGeometry(1.6, 1.2), new MeshBasicMaterial({ map: pTex, depthTest: false })); panel.renderOrder = 30; panel.visible = false; scene.add(panel);
  const ray = new Raycaster(), rot = new Matrix4(), ctrls = [0, 1].map((i) => { const c = renderer.xr.getController(i), l = new Line(new BufferGeometry().setFromPoints([new Vector3(), new Vector3(0, 0, -4)]), new LineBasicMaterial({ color: 0x9fd8ff })); l.renderOrder = 40; c.add(l); rig.add(c); return c; });
  const dot = new Mesh(new RingGeometry(.012, .02, 20), new MeshBasicMaterial({ color: 0xffd36a, depthTest: false })); dot.position.z = -1.2; dot.renderOrder = 41; dot.visible = false; camera.add(dot);
  const vr = { onSelect: null, onEnd: null, onSqueeze: null };
  // What the controller (or the viewer's gaze) points at: a place on the panel, or a spot on the floor.
  function aim(c) { rot.identity().extractRotation(c.matrixWorld); ray.ray.origin.setFromMatrixPosition(c.matrixWorld); ray.ray.direction.set(0, 0, -1).applyMatrix4(rot);
    if (panel.visible) { const h = ray.intersectObject(panel)[0]; return h ? { panel: [h.uv.x * 1024, (1 - h.uv.y) * 768] } : {}; }
    const { origin: o, direction: d } = ray.ray; if (d.y < -.05) { const k = -o.y / d.y; return { floor: [o.x + d.x * k, o.z + d.z * k] }; } return {}; }
  ctrls.forEach((c) => { c.addEventListener("select", () => vr.onSelect?.(aim(c))); c.addEventListener("squeezestart", () => vr.onSqueeze?.()); });
  async function enterVR() {
    const s = await navigator.xr.requestSession("immersive-vr", { optionalFeatures: ["local-floor"] }); await renderer.xr.setSession(s); hudMesh.visible = true;
    dot.visible = ![...s.inputSources].some((q) => q.targetRayMode === "tracked-pointer"); s.addEventListener("inputsourceschange", () => { dot.visible = ![...s.inputSources].some((q) => q.targetRayMode === "tracked-pointer"); });
    s.addEventListener("end", () => { hudMesh.visible = dot.visible = panel.visible = false; vr.onEnd?.(); });
  }
  function sticks() { const out = { x: 0, y: 0, turn: 0, up: 0 }; const s = renderer.xr.getSession(); if (!s) return out; for (const q of s.inputSources) { const a = q.gamepad?.axes; if (!a || a.length < 4) continue; if (q.handedness === "right") { out.turn = a[2]; out.up = a[3]; } else { out.x = a[2]; out.y = a[3]; } } return out; }
  const head = () => { camera.getWorldPosition(camPos); camera.getWorldDirection(v); return { x: camPos.x, y: camPos.y, z: camPos.z, yaw: Math.atan2(-v.x, -v.z) }; };
  function showPanel(draw) { hudMesh.visible = !draw && renderer.xr.isPresenting; if (!draw) { panel.visible = false; return; } draw(pc.getContext("2d"), 1024, 768); pTex.needsUpdate = true; if (!panel.visible) { const h = head(); panel.position.set(h.x - Math.sin(h.yaw) * 1.5, h.y - .05, h.z - Math.cos(h.yaw) * 1.5); panel.rotation.y = h.yaw; panel.visible = true; } }

  return {
    load, sync, enterVR, sticks, head, showPanel, vr, renderer,
    ready: (id) => S?.id === id,
    get inVR() { return renderer.xr.isPresenting; },
    endVR: () => renderer.xr.getSession()?.end(),
    vrSupported: async () => { try { return !!(await navigator.xr?.isSessionSupported("immersive-vr")); } catch { return false; } },
    setAR(on) { ar = on; if (S) S.dome.visible = !on; },
    draw() { if (!renderer.xr.isPresenting) { const r = canvas.getBoundingClientRect(), W = Math.max(1, Math.round(r.width)), H = Math.max(1, Math.round(r.height)), q = renderer.getPixelRatio(); if (canvas.width !== Math.floor(W * q) || canvas.height !== Math.floor(H * q)) { renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); } } else hudTex.needsUpdate = true; renderer.render(scene, camera); },
    loop: (cb) => renderer.setAnimationLoop(cb),
  };
}
