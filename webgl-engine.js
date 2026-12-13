/* ==========================================================================
   AETHERIA // Real-Time Three.js WebGL Engine & Custom GLSL Shaders
   Supports 12-page scene choreography + Live Observatory Uniform Controls
   ========================================================================== */

(function () {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const sceneMode = document.body.getAttribute('data-scene') || 'home';

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Scene & Camera
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050608, 0.042);

  const camera = new THREE.PerspectiveCamera(
    52,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 0.4, 9.5);

  // Global interactive parameters (accessible by Observatory controls)
  const params = {
    distortion: sceneMode === 'observatory' ? 0.55 : 0.35,
    speed: 1.0,
    wireframe: sceneMode === 'studio' || sceneMode === 'services',
    colorA: new THREE.Color('#d9a441'), // Accretion Gold
    colorB: new THREE.Color('#4cc9f0'), // Ion Cyan
    particleScale: 1.0
  };

  // Custom GLSL Vertex Shader (3D Simplex-style Harmonic Displacement)
  const vertexShader = `
    uniform float uTime;
    uniform float uDistortion;
    uniform vec2 uMouse;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying float vDisplacement;

    float wave(vec3 p, float t) {
      return sin(p.x * 2.4 + t * 1.1) * cos(p.y * 2.2 - t * 0.9) * sin(p.z * 2.6 + t * 0.7);
    }

    void main() {
      vNormal = normalize(normalMatrix * normal);
      float disp = wave(position, uTime) * uDistortion;
      disp += sin(length(position.xy) * 4.0 - uTime * 2.0) * (uDistortion * 0.25);
      vDisplacement = disp;
      vec3 displaced = position + normal * disp;
      displaced.x += uMouse.x * 0.25;
      displaced.y += uMouse.y * 0.25;
      vPosition = (modelViewMatrix * vec4(displaced, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
    }
  `;

  // Custom GLSL Fragment Shader (Fresnel Rim + Orbital Accretion Palette)
  const fragmentShader = `
    uniform float uTime;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying float vDisplacement;

    void main() {
      vec3 viewDir = normalize(-vPosition);
      float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.6);
      float energy = smoothstep(-0.35, 0.45, vDisplacement);
      vec3 baseColor = mix(vec3(0.03, 0.04, 0.06), uColorA, energy * 0.55);
      vec3 rimColor = mix(uColorA, uColorB, 0.5 + 0.5 * sin(uTime * 0.6 + vDisplacement * 4.0));
      vec3 finalColor = baseColor + rimColor * fresnel * 1.45;
      gl_FragColor = vec4(finalColor, 0.95);
    }
  `;

  const shaderUniforms = {
    uTime: { value: 0 },
    uDistortion: { value: params.distortion },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uColorA: { value: params.colorA },
    uColorB: { value: params.colorB }
  };

  // Master Group
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // Page-specific Primary Geometry
  let primaryGeom;
  if (sceneMode === 'projects' || sceneMode === 'case-study') {
    primaryGeom = new THREE.TorusKnotGeometry(1.75, 0.46, 180, 36);
  } else if (sceneMode === 'studio' || sceneMode === 'services') {
    primaryGeom = new THREE.IcosahedronGeometry(2.25, 4);
  } else if (sceneMode === 'pricing' || sceneMode === 'journal') {
    primaryGeom = new THREE.OctahedronGeometry(2.1, 4);
  } else {
    // home, observatory, contact, legal
    primaryGeom = new THREE.SphereGeometry(2.05, 96, 96);
  }

  const shaderMat = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: shaderUniforms,
    wireframe: params.wireframe,
    transparent: true
  });

  const primaryMesh = new THREE.Mesh(primaryGeom, shaderMat);
  coreGroup.add(primaryMesh);

  // Outer Orbital Astrolabe Rings
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: 0xd9a441,
    wireframe: true,
    transparent: true,
    opacity: 0.24
  });
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.015, 16, 120), ringMat1);
  ring1.rotation.x = Math.PI * 0.36;
  coreGroup.add(ring1);

  const ringMat2 = new THREE.MeshBasicMaterial({
    color: 0x4cc9f0,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.012, 16, 140), ringMat2);
  ring2.rotation.x = -Math.PI * 0.28;
  ring2.rotation.y = Math.PI * 0.2;
  coreGroup.add(ring2);

  // Accretion Disc Particle Ring (3,600 particles)
  const discCount = 3600;
  const discPos = new Float32Array(discCount * 3);
  const discColors = new Float32Array(discCount * 3);
  const cGold = new THREE.Color('#d9a441');
  const cCyan = new THREE.Color('#4cc9f0');
  const cWhite = new THREE.Color('#e8e6e1');

  for (let i = 0; i < discCount; i++) {
    const radius = 2.6 + Math.random() * 4.4;
    const angle = Math.random() * Math.PI * 2;
    const spreadY = (Math.random() - 0.5) * (0.28 + (radius - 2.6) * 0.14);

    discPos[i * 3] = Math.cos(angle) * radius;
    discPos[i * 3 + 1] = spreadY;
    discPos[i * 3 + 2] = Math.sin(angle) * radius;

    const mixVal = (radius - 2.6) / 4.4;
    const col = mixVal < 0.5
      ? cGold.clone().lerp(cWhite, mixVal * 2)
      : cWhite.clone().lerp(cCyan, (mixVal - 0.5) * 2);

    discColors[i * 3] = col.r;
    discColors[i * 3 + 1] = col.g;
    discColors[i * 3 + 2] = col.b;
  }

  const discGeom = new THREE.BufferGeometry();
  discGeom.setAttribute('position', new THREE.BufferAttribute(discPos, 3));
  discGeom.setAttribute('color', new THREE.BufferAttribute(discColors, 3));

  const discMat = new THREE.PointsMaterial({
    size: 0.036,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const accretionDisc = new THREE.Points(discGeom, discMat);
  accretionDisc.rotation.z = 0.24;
  accretionDisc.rotation.x = 0.35;
  coreGroup.add(accretionDisc);

  // Deep-Space Starfield (1,800 stars)
  const starCount = 1800;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 70;
    starPos[i * 3 + 1] = (Math.random() - 0.5) * 50;
    starPos[i * 3 + 2] = (Math.random() - 0.5) * 60 - 10;
  }
  const starGeom = new THREE.BufferGeometry();
  starGeom.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xe8e6e1,
    size: 0.045,
    transparent: true,
    opacity: 0.55
  });
  const starField = new THREE.Points(starGeom, starMat);
  scene.add(starField);

  // Position offset for secondary pages so typography stays ultra-legible
  if (sceneMode !== 'home' && sceneMode !== 'observatory') {
    coreGroup.position.set(2.4, 0.2, -1.6);
  }

  // Mouse & Scroll Reactivity
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scrollProgress = 0;
  let isDragging = false;
  let dragRotX = 0;
  let dragRotY = 0;
  let prevDrag = { x: 0, y: 0 };

  window.addEventListener('mousemove', (e) => {
    mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    if (isDragging && sceneMode === 'observatory') {
      dragRotY += (e.clientX - prevDrag.x) * 0.008;
      dragRotX += (e.clientY - prevDrag.y) * 0.008;
      prevDrag = { x: e.clientX, y: e.clientY };
    }
  });

  if (sceneMode === 'observatory') {
    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      prevDrag = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
  }

  window.addEventListener('scroll', () => {
    const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
    scrollProgress = window.scrollY / maxScroll;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Expose Live API for Observatory Page Controls
  window.AETHERIA_WEBGL = {
    setDistortion(val) {
      params.distortion = parseFloat(val);
      shaderUniforms.uDistortion.value = params.distortion;
    },
    setSpeed(val) {
      params.speed = parseFloat(val);
    },
    setWireframe(flag) {
      params.wireframe = Boolean(flag);
      shaderMat.wireframe = params.wireframe;
    },
    setParticleSize(val) {
      discMat.size = parseFloat(val);
    },
    setPalette(hexA, hexB) {
      shaderUniforms.uColorA.value.set(hexA);
      shaderUniforms.uColorB.value.set(hexB);
      ringMat1.color.set(hexA);
      ringMat2.color.set(hexB);
    }
  };

  // Animation Loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    shaderUniforms.uTime.value += dt * params.speed;

    mouse.x += (mouse.targetX - mouse.x) * 0.06;
    mouse.y += (mouse.targetY - mouse.y) * 0.06;
    shaderUniforms.uMouse.value.set(mouse.x, mouse.y);

    primaryMesh.rotation.y += dt * 0.22 * params.speed;
    primaryMesh.rotation.x += dt * 0.09 * params.speed;

    ring1.rotation.z += dt * 0.18 * params.speed;
    ring2.rotation.z -= dt * 0.13 * params.speed;
    accretionDisc.rotation.y += dt * 0.11 * params.speed;
    starField.rotation.y += dt * 0.015;

    // Smooth camera choreography with scroll & mouse
    const targetCamX = mouse.x * 0.85;
    const targetCamY = 0.4 + mouse.y * 0.55 - scrollProgress * 1.4;
    const targetCamZ = 9.5 - scrollProgress * 1.8;

    camera.position.x += (targetCamX - camera.position.x) * 0.05;
    camera.position.y += (targetCamY - camera.position.y) * 0.05;
    camera.position.z += (targetCamZ - camera.position.z) * 0.05;
    camera.lookAt(0, -scrollProgress * 0.6, 0);

    if (sceneMode === 'observatory') {
      coreGroup.rotation.y += (dragRotY - coreGroup.rotation.y) * 0.08;
      coreGroup.rotation.x += (dragRotX - coreGroup.rotation.x) * 0.08;
    }

    renderer.render(scene, camera);
  }
  animate();
})();
