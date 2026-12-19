// 6,000 points = 6,000 members, orbiting a living "voice" orb.
export async function mountHero(canvas: HTMLCanvasElement) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Skip the 750 KB 3D scene on data-saver, very low-memory or very low-core devices. The static hero stays.
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '') || (nav.deviceMemory ?? 8) < 2 || (navigator.hardwareConcurrency ?? 8) < 3) return;
  let THREE: typeof import('three');
  try { THREE = await import('three'); } catch { return; }
  let renderer: import('three').WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { return; }
  const host = canvas.parentElement!;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 1.6, 10);
  const group = new THREE.Group(); scene.add(group);

  const noise = `float h(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n3(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.0-2.0*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
  const uni = { uTime: { value: 0 }, uAmp: { value: 0.35 }, uPx: { value: 1 } };

  const orb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.7, 48),
    new THREE.ShaderMaterial({
      uniforms: uni,
      vertexShader: `${noise} uniform float uTime; uniform float uAmp; varying vec3 vP; varying vec3 vV;
        void main(){ float d=n3(position*1.1+vec3(0.,uTime*.45,uTime*.2))*2.-1.; d+=.5*(n3(position*2.4-uTime*.3)*2.-1.); vec3 p=position*(1.+d*uAmp*.5);
        vec4 mv=modelViewMatrix*vec4(p,1.); vP=mv.xyz; vV=position; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vP; varying vec3 vV; uniform float uTime;
        void main(){ vec3 n=normalize(cross(dFdx(vP),dFdy(vP))); vec3 v=normalize(-vP); float f=pow(1.-max(dot(n,v),0.),2.2);
        vec3 a=vec3(.94,.75,.016), b=vec3(.76,.69,.40), c=vec3(.97,.96,.94);
        float t=.5+.5*sin(vV.y*1.6+uTime*.6+f*3.); vec3 col=mix(a,b,t); col=mix(col,c,smoothstep(.5,1.,f)*.5);
        float l=.25+.75*max(dot(n,normalize(vec3(.4,.8,.6))),0.);
        gl_FragColor=vec4(col*l*.5+col*f*1.1+vec3(1.,.97,.88)*pow(f,5.)*.7,1.); }`
    })
  );
  group.add(orb);

  // members
  const N = innerWidth < 700 ? 2500 : 6000, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), seed = new Float32Array(N);
  const cA = new THREE.Color('#EFBF04'), cB = new THREE.Color('#C2B067'), cC = new THREE.Color('#F8F6F0');
  for (let i = 0; i < N; i++) {
    const r = 2.6 + Math.pow(Math.random(), 0.7) * 8, arm = (i % 3) * (Math.PI * 2 / 3), a = r * 0.55 + arm + (Math.random() - 0.5) * 0.9;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = (Math.random() - 0.5) * (0.4 + r * 0.12); pos[i * 3 + 2] = Math.sin(a) * r;
    const c = new THREE.Color().copy(cA).lerp(cB, Math.min(1, (r - 2.6) / 8)).lerp(cC, Math.random() < 0.12 ? 0.8 : 0);
    col.set([c.r, c.g, c.b], i * 3); seed[i] = Math.random();
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.BufferAttribute(col, 3)); pg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const points = new THREE.Points(pg, new THREE.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    vertexShader: `uniform float uTime; uniform float uPx; attribute float aSeed; varying vec3 vC; varying float vA;
      void main(){ vC=color; vec3 p=position; p.y+=sin(uTime*.8+aSeed*40.)*.05; vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
      gl_PointSize=(1.4+aSeed*2.4)*uPx*(9./-mv.z); vA=.35+.65*aSeed; }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(vC,smoothstep(.5,0.,d)*vA); }`
  }));
  group.add(points);

  const ring = (r: number, o: number) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 220), new THREE.MeshBasicMaterial({ color: 0xEFBF04, transparent: true, opacity: o })); m.rotation.x = Math.PI / 2.3; group.add(m); return m; };
  const r1 = ring(2.5, 0.18), r2 = ring(3.1, 0.1); r2.rotation.y = 0.4;

  const mouse = { x: 0, y: 0, sx: 0, sy: 0, v: 0, lx: 0, ly: 0 };
  addEventListener('pointermove', (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  let vis = true, w = 0, h = 0;
  const resize = () => {
    w = host.clientWidth; h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; uni.uPx.value = renderer.getPixelRatio() * (h / 900 + .5);
    const wide = w / h > 1.15; group.position.set(wide ? 3.3 : 0, wide ? -0.1 : 2.6, 0); group.scale.setScalar(wide ? 1 : 0.62); camera.updateProjectionMatrix();
    if (reduce) draw(0);
  };
  const draw = (t: number) => {
    uni.uTime.value = t;
    mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;
    mouse.v += ((Math.abs(mouse.x - mouse.lx) + Math.abs(mouse.y - mouse.ly)) * 3 - mouse.v) * 0.08; mouse.lx = mouse.x; mouse.ly = mouse.y;
    uni.uAmp.value = 0.35 + Math.min(mouse.v, 1.2) * 0.7;
    const s = Math.min(1, scrollY / (h || 1));
    group.rotation.y = t * 0.06 + mouse.sx * 0.35 + s * 1.2; group.rotation.x = mouse.sy * 0.12 - s * 0.3;
    r1.rotation.z = t * 0.2; r2.rotation.z = -t * 0.14;
    camera.position.z = 10 + s * 3;
    renderer.render(scene, camera);
  };
  new ResizeObserver(resize).observe(host); resize();
  canvas.classList.add('ready');
  if (reduce) return;
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(host);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => { if (vis && !document.hidden) draw(clock.getElapsedTime()); });
}
