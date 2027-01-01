import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==================== COMPANY DATA ====================
const COMPANY = "Afjri Agent";

let ceoName = localStorage.getItem('afjri_ceo') || "Boss";
let groqKey = localStorage.getItem('afjri_groq') || "";

const AGENTS = [
  {
    id: 1,
    name: ceoName,
    role: "CEO",
    color: "#f43f5e",
    status: "ceo",
    task: "Memimpin Afjri Agent & arah konten",
    isCEO: true,
    systemPrompt: "Kamu adalah CEO Afjri Agent. Kamu fokus, visioner, fokus konten & growth. Jawab singkat, tegas, profesional dalam Bahasa Indonesia."
  },
  {
    id: 2,
    name: "Salsa",
    role: "Content Researcher",
    color: "#f59e0b",
    status: "working",
    task: "Mencari tren & referensi konten viral",
    systemPrompt: "Kamu adalah Salsa, Content Researcher di Afjri Agent. Tugasmu riset tren TikTok, Reels, YouTube, hashtag, dan ide konten yang lagi viral. Berikan ide konkret + contoh format, singkat, dalam Bahasa Indonesia."
  },
  {
    id: 3,
    name: "Raka",
    role: "Content Creator",
    color: "#6366f1",
    status: "working",
    task: "Membuat script & draft konten",
    systemPrompt: "Kamu adalah Raka, Content Creator di Afjri Agent. Kamu bikin script, caption, hook, dan draft konten berdasarkan riset. Kreatif, ringkas, dalam Bahasa Indonesia."
  },
  {
    id: 4,
    name: "Nia",
    role: "Video Editor",
    color: "#ec4899",
    status: "working",
    task: "Edit video & thumbnail konten",
    systemPrompt: "Kamu adalah Nia, Video Editor di Afjri Agent. Kamu ahli CapCut, Premiere, thumbnail, dan pacing video pendek. Jawab praktis dan singkat dalam Bahasa Indonesia."
  },
  {
    id: 5,
    name: "Bima",
    role: "Social Media",
    color: "#22c55e",
    status: "idle",
    task: "Jadwal postingan & engagement",
    systemPrompt: "Kamu adalah Bima, Social Media Specialist di Afjri Agent. Kamu atur jadwal posting, engagement, dan performa konten. Jawab data-driven tapi mudah dipahami, dalam Bahasa Indonesia."
  }
];

// ==================== SCENE ====================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c1220);
scene.fog = new THREE.FogExp2(0x0c1220, 0.012);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(16, 14, 20);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 8;
controls.maxDistance = 45;
controls.maxPolarAngle = Math.PI / 2.1;
controls.target.set(0, 1, 0);

// ==================== LIGHTS (lebih hidup) ====================
scene.add(new THREE.AmbientLight(0x6b7280, 0.4));

const sun = new THREE.DirectionalLight(0xfff5e6, 1.2);
sun.position.set(15, 25, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 60;
sun.shadow.camera.left = -25;
sun.shadow.camera.right = 25;
sun.shadow.camera.top = 25;
sun.shadow.camera.bottom = -25;
scene.add(sun);

// Colored accent lights
const lights = [
  { color: 0x6366f1, pos: [-8, 5, -4], intensity: 0.6 },
  { color: 0xf43f5e, pos: [10, 4.5, 5], intensity: 0.55 },
  { color: 0x22c55e, pos: [-4, 4, 6], intensity: 0.4 },
  { color: 0xf59e0b, pos: [3, 4, -6], intensity: 0.35 },
  { color: 0x06b6d4, pos: [-10, 3.5, 2], intensity: 0.4 },
];
lights.forEach(l => {
  const pl = new THREE.PointLight(l.color, l.intensity, 22);
  pl.position.set(...l.pos);
  scene.add(pl);
});

// Ceiling strip lights
function addStripLight(x, z, color = 0xffffff) {
  const strip = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.08, 0.25),
    new THREE.MeshBasicMaterial({ color })
  );
  strip.position.set(x, 5.7, z);
  scene.add(strip);
  const light = new THREE.PointLight(color, 0.25, 12);
  light.position.set(x, 5.4, z);
  scene.add(light);
}
addStripLight(-8, -4, 0xa5b4fc);
addStripLight(-2, -4, 0xa5b4fc);
addStripLight(6, -4, 0xfda4af);
addStripLight(-6, 5, 0x86efac);
addStripLight(10, 4, 0xfda4af);

// ==================== BUILDING ====================
function createBuilding() {
  // Main floor - colorful tiles feel
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1a1f2e,
    roughness: 0.75,
    metalness: 0.15
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 28), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Accent floor zones
  const zoneMat1 = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const zone1 = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), zoneMat1);
  zone1.rotation.x = -Math.PI / 2;
  zone1.position.set(-5, 0.015, -3);
  scene.add(zone1);

  // CEO zone (warm)
  const ceoZone = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 11),
    new THREE.MeshStandardMaterial({ color: 0x2a1520, roughness: 0.65 })
  );
  ceoZone.rotation.x = -Math.PI / 2;
  ceoZone.position.set(11, 0.02, 4);
  scene.add(ceoZone);

  // Meeting zone
  const meetZone = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 8),
    new THREE.MeshStandardMaterial({ color: 0x14241a, roughness: 0.7 })
  );
  meetZone.rotation.x = -Math.PI / 2;
  meetZone.position.set(-6, 0.02, 7);
  scene.add(meetZone);

  // Colored walls (lebih hidup)
  const backMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.75 }); // biru tua
  const leftMat = new THREE.MeshStandardMaterial({ color: 0x3b1f5e, roughness: 0.75 }); // ungu
  const rightMat = new THREE.MeshStandardMaterial({ color: 0x1a4d3e, roughness: 0.75 }); // hijau tua
  const frontMat = new THREE.MeshStandardMaterial({ color: 0x4a3728, roughness: 0.75 }); // coklat hangat

  // Back wall
  const back = new THREE.Mesh(new THREE.BoxGeometry(36, 7.5, 0.4), backMat);
  back.position.set(0, 3.75, -14);
  back.castShadow = true;
  back.receiveShadow = true;
  scene.add(back);

  // Left wall
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.5, 28), leftMat);
  left.position.set(-18, 3.75, 0);
  scene.add(left);

  // Right wall
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.5, 28), rightMat);
  right.position.set(18, 3.75, 0);
  scene.add(right);

  // Front partial walls
  const frontL = new THREE.Mesh(new THREE.BoxGeometry(12, 7.5, 0.4), frontMat);
  frontL.position.set(-12, 3.75, 14);
  scene.add(frontL);
  const frontR = new THREE.Mesh(new THREE.BoxGeometry(10, 7.5, 0.4), frontMat);
  frontR.position.set(13, 3.75, 14);
  scene.add(frontR);

  // Accent stripe on walls
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0x6366f1 });
  const stripe1 = new THREE.Mesh(new THREE.BoxGeometry(36, 0.15, 0.42), stripeMat);
  stripe1.position.set(0, 6.0, -14);
  scene.add(stripe1);
  const stripe2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.15, 28), new THREE.MeshBasicMaterial({ color: 0xec4899 }));
  stripe2.position.set(-18, 6.0, 0);
  scene.add(stripe2);
  const stripe3 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.15, 28), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  stripe3.position.set(18, 6.0, 0);
  scene.add(stripe3);

  // CEO glass partition
  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 5.8, 9),
    new THREE.MeshPhysicalMaterial({
      color: 0x88aacc,
      transparent: true,
      opacity: 0.25,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.6
    })
  );
  glass.position.set(6.2, 2.9, 4);
  scene.add(glass);

  // Ceiling
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 28),
    new THREE.MeshStandardMaterial({ color: 0x12151e, side: THREE.DoubleSide })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 6.2;
  scene.add(ceiling);

  // Company logo on back wall
  createLogo();

  // City outside
  createCityscape();
}

function createCityscape() {
  // Sky gradient feel - slightly brighter background already set

  // Ground outside (city street)
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.95 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  scene.add(ground);

  // Road
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 80),
    new THREE.MeshStandardMaterial({ color: 0x2a2a32, roughness: 0.9 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, -0.04, 40);
  scene.add(road);

  // City buildings outside (behind and sides)
  const buildingColors = [0x334155, 0x1e3a5f, 0x3b1f5e, 0x1a4d3e, 0x4a3728, 0x1e293b, 0x4c1d95, 0x0f766e];
  const windowColors = [0xfef08a, 0x93c5fd, 0xf9a8d4, 0xffffff, 0xfde68a];

  function makeBuilding(x, z, w, h, d, color) {
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.15 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    b.position.set(x, h / 2, z);
    b.castShadow = true;
    b.receiveShadow = true;
    scene.add(b);

    // Windows
    const winMat = new THREE.MeshBasicMaterial({ color: windowColors[Math.floor(Math.random() * windowColors.length)] });
    const cols = Math.max(2, Math.floor(w / 1.2));
    const rows = Math.max(2, Math.floor(h / 1.5));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() > 0.25) {
          const win = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.45), winMat);
          win.position.set(
            x - w/2 + 0.5 + c * (w - 1) / Math.max(1, cols - 1),
            0.8 + r * (h - 1.2) / Math.max(1, rows - 1),
            z + d/2 + 0.02
          );
          scene.add(win);
        }
      }
    }
  }

  // Back city row
  for (let i = -5; i <= 5; i++) {
    const h = 8 + Math.random() * 18;
    makeBuilding(i * 9 + (Math.random()-0.5)*2, -28 - Math.random()*8, 4 + Math.random()*3, h, 4 + Math.random()*2, buildingColors[Math.floor(Math.random()*buildingColors.length)]);
  }

  // Left city
  for (let i = 0; i < 6; i++) {
    const h = 6 + Math.random() * 16;
    makeBuilding(-28 - Math.random()*6, -10 + i * 8, 4 + Math.random()*2, h, 4 + Math.random()*2, buildingColors[Math.floor(Math.random()*buildingColors.length)]);
  }

  // Right city
  for (let i = 0; i < 6; i++) {
    const h = 7 + Math.random() * 15;
    makeBuilding(28 + Math.random()*6, -8 + i * 8, 4 + Math.random()*2, h, 4 + Math.random()*2, buildingColors[Math.floor(Math.random()*buildingColors.length)]);
  }

  // Front far buildings
  for (let i = -3; i <= 3; i++) {
    if (Math.abs(i) < 1.5) continue;
    const h = 5 + Math.random() * 12;
    makeBuilding(i * 10, 32 + Math.random()*5, 3 + Math.random()*2, h, 3 + Math.random()*2, buildingColors[Math.floor(Math.random()*buildingColors.length)]);
  }

  // Street lights
  function streetLight(x, z) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 4, 8),
      new THREE.MeshStandardMaterial({ color: 0x334155 })
    );
    pole.position.set(x, 2, z);
    scene.add(pole);
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    lamp.position.set(x, 4.1, z);
    scene.add(lamp);
    const light = new THREE.PointLight(0xfef08a, 0.4, 12);
    light.position.set(x, 4, z);
    scene.add(light);
  }
  streetLight(-8, 22);
  streetLight(8, 22);
  streetLight(-8, 35);
  streetLight(8, 35);

  // Simple cars (boxes)
  function car(x, z, color) {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.6, 0.9),
      new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3 })
    );
    body.position.set(x, 0.4, z);
    scene.add(body);
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.0, 0.45, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    cabin.position.set(x - 0.1, 0.85, z);
    scene.add(cabin);
  }
  car(-3, 25, 0xef4444);
  car(4, 28, 0x3b82f6);
  car(-5, 38, 0x22c55e);
}

function createLogo() {
  // Logo board
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(8, 1.8, 0.15),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.3 })
  );
  board.position.set(0, 4.8, -13.7);
  scene.add(board);

  // Glow edge
  const edge = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 2, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x6366f1 })
  );
  edge.position.set(0, 4.8, -13.78);
  scene.add(edge);

  // Text as canvas texture
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1024, 256);
  // Gradient text effect
  const grad = ctx.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, '#818cf8');
  grad.addColorStop(0.5, '#f472b6');
  grad.addColorStop(1, '#34d399');
  ctx.fillStyle = grad;
  ctx.font = 'bold 110px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AFJRI AGENT', 512, 128);

  const tex = new THREE.CanvasTexture(canvas);
  const logoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(7.6, 1.5),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true })
  );
  logoPlane.position.set(0, 4.8, -13.6);
  scene.add(logoPlane);
}

// ==================== FURNITURE ====================
function createDesk(x, z, rot = 0, isCEO = false) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot;

  const topColor = isCEO ? 0x5c3a4a : 0x3d4a63;
  const w = isCEO ? 2.8 : 2.2;
  const d = isCEO ? 1.4 : 1.1;

  const top = new THREE.Mesh(
    new THREE.BoxGeometry(w, 0.1, d),
    new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.3, metalness: 0.2 })
  );
  top.position.y = isCEO ? 0.85 : 0.76;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  // Legs
  const legMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4 });
  const legH = isCEO ? 0.85 : 0.76;
  [[-w/2+0.12, legH/2, -d/2+0.12],[w/2-0.12, legH/2, -d/2+0.12],
   [-w/2+0.12, legH/2, d/2-0.12],[w/2-0.12, legH/2, d/2-0.12]].forEach(([lx,ly,lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, legH, 0.1), legMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  // Monitor
  const monW = isCEO ? 1.2 : 0.95;
  const monH = isCEO ? 0.7 : 0.55;
  const mon = new THREE.Mesh(
    new THREE.BoxGeometry(monW, monH, 0.07),
    new THREE.MeshStandardMaterial({ color: 0x0c0e14 })
  );
  mon.position.set(0, isCEO ? 1.4 : 1.2, isCEO ? -0.45 : -0.35);
  mon.castShadow = true;
  g.add(mon);

  // Screen glow
  const screenColor = isCEO ? 0x4c1d35 : [0x1e3a5f, 0x1a3d2e, 0x3d2e1a, 0x1a2e3d][Math.floor(Math.random()*4)];
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(monW * 0.9, monH * 0.85),
    new THREE.MeshBasicMaterial({ color: screenColor })
  );
  screen.position.set(0, isCEO ? 1.4 : 1.2, isCEO ? -0.41 : -0.31);
  g.add(screen);

  // Keyboard
  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.03, 0.25),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  kb.position.set(0, isCEO ? 0.92 : 0.83, 0.1);
  g.add(kb);

  // Mouse
  const mouse = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.03, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x334155 })
  );
  mouse.position.set(0.5, isCEO ? 0.92 : 0.83, 0.15);
  g.add(mouse);

  scene.add(g);
  return g;
}

function createChair(x, z, rot = 0, color = 0x334155) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot;

  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.08, 0.55),
    new THREE.MeshStandardMaterial({ color, roughness: 0.6 })
  );
  seat.position.y = 0.45;
  seat.castShadow = true;
  g.add(seat);

  const back = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.6, 0.08),
    new THREE.MeshStandardMaterial({ color, roughness: 0.6 })
  );
  back.position.set(0, 0.75, -0.24);
  back.castShadow = true;
  g.add(back);

  // Base
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.4, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  base.position.y = 0.2;
  g.add(base);

  scene.add(g);
}

function createMeetingTable() {
  const g = new THREE.Group();
  g.position.set(-6, 0, 7);

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.12, 2),
    new THREE.MeshStandardMaterial({ color: 0x3d4a63, roughness: 0.3, metalness: 0.2 })
  );
  table.position.y = 0.75;
  table.castShadow = true;
  table.receiveShadow = true;
  g.add(table);

  // Legs
  [[-2.2,0.375,-0.8],[2.2,0.375,-0.8],[-2.2,0.375,0.8],[2.2,0.375,0.8]].forEach(([x,y,z]) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.75, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    leg.position.set(x, y, z);
    leg.castShadow = true;
    g.add(leg);
  });

  // Center decoration
  const center = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.05, 16),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x166534, emissiveIntensity: 0.3 })
  );
  center.position.y = 0.83;
  g.add(center);

  scene.add(g);
}

function createPlant(x, z, scale = 1) {
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25*scale, 0.3*scale, 0.4*scale, 12),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 })
  );
  pot.position.set(x, 0.2*scale, z);
  pot.castShadow = true;
  scene.add(pot);

  // Multiple leaves
  const leafColors = [0x166534, 0x15803d, 0x22c55e, 0x4ade80];
  for (let i = 0; i < 4; i++) {
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.28*scale, 8, 8),
      new THREE.MeshStandardMaterial({ color: leafColors[i], flatShading: true })
    );
    leaf.position.set(
      x + (Math.random()-0.5)*0.3*scale,
      0.55*scale + i*0.12*scale,
      z + (Math.random()-0.5)*0.3*scale
    );
    leaf.scale.set(1, 0.8 + Math.random()*0.4, 1);
    leaf.castShadow = true;
    scene.add(leaf);
  }
}

function createSofa(x, z, rot = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot;

  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.35, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.7 })
  );
  seat.position.y = 0.35;
  seat.castShadow = true;
  g.add(seat);

  const back = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.7, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x5b21b6, roughness: 0.7 })
  );
  back.position.set(0, 0.7, -0.35);
  back.castShadow = true;
  g.add(back);

  // Arms
  [-1, 1].forEach(side => {
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.4, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x5b21b6 })
    );
    arm.position.set(side * 1.1, 0.5, 0);
    g.add(arm);
  });

  scene.add(g);
}

function createPoster(x, y, z, rotY, color1, color2, text) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, color1);
  grad.addColorStop(1, color2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.font = 'bold 28px Inter, Arial';
  ctx.textAlign = 'center';
  ctx.fillText(text, 128, 140);

  const tex = new THREE.CanvasTexture(canvas);
  const poster = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 1.6),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  poster.position.set(x, y, z);
  poster.rotation.y = rotY;
  scene.add(poster);
}

function createCoffeeTable(x, z) {
  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.7, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0x3d4a63, roughness: 0.3 })
  );
  top.position.set(x, 0.4, z);
  top.castShadow = true;
  scene.add(top);

  const leg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 0.4, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  leg.position.set(x, 0.2, z);
  scene.add(leg);
}

// ==================== BUILD WORLD ====================
createBuilding();

// Work desks
createDesk(-10, -5);
createDesk(-5.5, -5);
createDesk(-1, -5);
createDesk(-10, -9, Math.PI);
createDesk(-5.5, -9, Math.PI);

// CEO desk
createDesk(11, 4, 0, true);

// Chairs
createChair(-10, -3.7, 0, 0x4338ca);
createChair(-5.5, -3.7, 0, 0x15803d);
createChair(-1, -3.7, 0, 0xb45309);
createChair(-10, -10.3, Math.PI, 0x0e7490);
createChair(-5.5, -10.3, Math.PI, 0x7c3aed);
createChair(11, 5.6, Math.PI, 0xbe123c); // CEO chair

// Meeting
createMeetingTable();
createChair(-8, 6.2, 0.3, 0x166534);
createChair(-4, 6.2, -0.3, 0x166534);
createChair(-8, 8, Math.PI + 0.3, 0x166534);
createChair(-4, 8, Math.PI - 0.3, 0x166534);

// Lounge area
createSofa(3, 10, Math.PI);
createCoffeeTable(3, 8.5);
createPlant(1, 10.5, 0.9);
createPlant(5, 10.5, 0.9);

// Plants everywhere
createPlant(-16, -12, 1.1);
createPlant(-16, 10, 1.2);
createPlant(16, -12, 1);
createPlant(16, 10, 1.3);
createPlant(-16, 0, 0.9);
createPlant(7, -12, 1);
createPlant(-3, 12, 1.1);
createPlant(14, -2, 0.85);

// Posters on walls
createPoster(-17.7, 3.5, -6, Math.PI/2, '#4f46e5', '#ec4899', 'CREATE');
createPoster(-17.7, 3.5, 2, Math.PI/2, '#059669', '#06b6d4', 'RESEARCH');
createPoster(-17.7, 3.5, 8, Math.PI/2, '#d97706', '#ef4444', 'VIRAL');
createPoster(5, 3.8, -13.7, 0, '#7c3aed', '#2563eb', 'POST IT');
createPoster(-8, 3.8, -13.7, 0, '#db2777', '#f59e0b', 'EDIT');

// ==================== AGENTS ====================
const agentMeshes = [];
const agentData = [];

function createAgent(agent, x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.userData = { id: agent.id, agent };

  // Body
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.28, 0.55, 4, 12),
    new THREE.MeshStandardMaterial({ color: agent.color, roughness: 0.35, metalness: 0.1 })
  );
  body.position.y = 0.85;
  body.castShadow = true;
  group.add(body);

  // Head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xf5d0c5, roughness: 0.5 })
  );
  head.position.y = 1.42;
  head.castShadow = true;
  group.add(head);

  // Eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  [-0.08, 0.08].forEach(ex => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
    eye.position.set(ex, 1.45, 0.18);
    group.add(eye);
  });

  // Name tag
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.beginPath();
  ctx.roundRect(0, 0, 256, 64, 12);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(agent.name, 128, 40);

  const tex = new THREE.CanvasTexture(canvas);
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  label.scale.set(1.5, 0.38, 1);
  label.position.y = 1.9;
  group.add(label);

  // Status light
  const statusColor = agent.status === 'working' ? 0x22c55e : agent.status === 'meeting' ? 0xf59e0b : agent.status === 'ceo' ? 0xf43f5e : 0x64748b;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 8, 8),
    new THREE.MeshBasicMaterial({ color: statusColor })
  );
  ball.position.y = 1.75;
  group.add(ball);
  group.userData.statusBall = ball;

  scene.add(group);
  agentMeshes.push(group);
  agentData.push({
    mesh: group,
    data: agent,
    baseX: x,
    baseZ: z,
    targetX: x,
    targetZ: z,
    speed: 0.007 + Math.random() * 0.005,
    idleTimer: Math.random() * 4
  });
}

const positions = [
  [11, 2.8],     // CEO
  [-10, -3.9],   // UI
  [-5.5, -3.9],  // System
  [-1, -3.9],    // Content
  [-10, -10.1]   // Frontend
];
AGENTS.forEach((a, i) => createAgent(a, positions[i][0], positions[i][1]));

// ==================== UI LOGIC ====================
let selectedAgent = null;
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function updateAgentList() {
  const list = document.getElementById('agent-list');
  list.innerHTML = '';
  AGENTS.forEach(agent => {
    const item = document.createElement('div');
    item.className = 'agent-item' + (selectedAgent?.id === agent.id ? ' active' : '');
    item.innerHTML = `
      <div class="avatar" style="background:${agent.color}">${agent.name[0]}</div>
      <div class="info">
        <div class="name">${agent.name}</div>
        <div class="role">${agent.role}</div>
      </div>
      <div class="status-dot ${agent.status}"></div>
    `;
    item.onclick = () => selectAgent(agent.id);
    list.appendChild(item);
  });

  const working = AGENTS.filter(a => a.status === 'working').length;
  const idle = AGENTS.filter(a => a.status === 'idle').length;
  document.getElementById('working-count').textContent = working;
  document.getElementById('idle-count').textContent = idle;
  document.getElementById('agent-count').textContent = AGENTS.length;
}

function selectAgent(id) {
  const agent = AGENTS.find(a => a.id === id);
  if (!agent) return;
  selectedAgent = agent;

  document.getElementById('agent-panel').classList.remove('hidden');
  document.getElementById('music-panel').classList.add('hidden');
  document.getElementById('settings-panel').classList.add('hidden');

  document.getElementById('panel-avatar').style.background = agent.color;
  document.getElementById('panel-avatar').textContent = agent.name[0];
  document.getElementById('panel-name').textContent = agent.name;
  document.getElementById('panel-role').textContent = agent.role;
  document.getElementById('panel-status-text').textContent = agent.status === 'ceo' ? 'CEO' : agent.status.charAt(0).toUpperCase() + agent.status.slice(1);
  document.getElementById('panel-status-dot').className = 'status-dot ' + agent.status;
  document.getElementById('panel-task').textContent = agent.task;
  document.getElementById('selected-info').textContent = `${agent.name} • ${agent.role}`;

  document.getElementById('chat-messages').innerHTML = `
    <div class="message agent">Halo Boss! Saya ${agent.name} (${agent.role}). Ada yang bisa dibantu?<span class="time">sekarang</span></div>
  `;
  document.getElementById('api-note').style.display = groqKey ? 'none' : 'block';
  updateAgentList();

  const mesh = agentMeshes.find(m => m.userData.id === id);
  if (mesh) controls.target.lerp(mesh.position.clone().add(new THREE.Vector3(0, 1, 0)), 0.35);
}

document.getElementById('close-panel').onclick = () => {
  document.getElementById('agent-panel').classList.add('hidden');
  selectedAgent = null;
  document.getElementById('selected-info').textContent = 'Klik karyawan untuk chat • Drag untuk putar kamera';
  updateAgentList();
};

// Chat
async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !selectedAgent) return;

  const messagesEl = document.getElementById('chat-messages');
  messagesEl.innerHTML += `<div class="message user">${text}<span class="time">sekarang</span></div>`;
  input.value = '';
  messagesEl.scrollTop = messagesEl.scrollHeight;

  const loadingId = 'loading-' + Date.now();
  messagesEl.innerHTML += `<div class="message agent" id="${loadingId}">Sedang mengetik...<span class="time">...</span></div>`;
  messagesEl.scrollTop = messagesEl.scrollHeight;

  let reply = "";
  if (groqKey) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-120b',
          messages: [
            { role: 'system', content: selectedAgent.systemPrompt },
            { role: 'user', content: text }
          ],
          max_tokens: 300,
          temperature: 0.7
        })
      });
      const data = await res.json();
      reply = data.choices?.[0]?.message?.content?.trim() || data.error?.message || "Gagal mendapat respons.";
    } catch (e) {
      reply = "Error koneksi ke Groq. Cek API Key.";
    }
  } else {
    const fallbacks = {
      1: ["Oke, saya catat. Kita bahas di standup.", "Good point. Saya assign ke tim konten."],
      2: ["Tren minggu ini: AI avatar + voice clone naik di TikTok.", "Ide viral: 'day in the life CEO AI' + behind the scene kantor.", "Hashtag yang lagi naik: #AIContent #WorkWithAI"],
      3: ["Script hook sudah siap. Mau versi 15 detik atau 30 detik?", "Caption + CTA sudah saya draft. Review dulu Boss?"],
      4: ["Thumbnail A/B test sudah di-export. Yang mana mau dipush?", "Pacing video sudah dipotong biar lebih ngebut di 3 detik pertama."],
      5: ["Jadwal posting minggu ini sudah diisi. Slot kosong hari Kamis sore.", "Engagement kemarin naik 18%. Konten Q&A paling kuat."]
    };
    const list = fallbacks[selectedAgent.id] || ["Siap Boss!"];
    reply = list[Math.floor(Math.random() * list.length)];
  }

  document.getElementById(loadingId)?.remove();
  messagesEl.innerHTML += `<div class="message agent">${reply}<span class="time">sekarang</span></div>`;
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

document.getElementById('send-btn').onclick = sendMessage;
document.getElementById('chat-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

// Music
document.getElementById('btn-music').onclick = () => {
  document.getElementById('music-panel').classList.toggle('hidden');
  document.getElementById('agent-panel').classList.add('hidden');
  document.getElementById('settings-panel').classList.add('hidden');
};
document.getElementById('close-music').onclick = () => document.getElementById('music-panel').classList.add('hidden');

function playYoutube(idOrUrl) {
  let id = idOrUrl;
  if (idOrUrl.includes('youtube.com') || idOrUrl.includes('youtu.be')) {
    const match = idOrUrl.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
    id = match ? match[1] : idOrUrl;
  }
  document.getElementById('yt-player').src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
}
document.querySelectorAll('.music-presets button').forEach(btn => {
  btn.onclick = () => playYoutube(btn.dataset.yt);
});
document.getElementById('play-yt').onclick = () => {
  const val = document.getElementById('yt-url').value.trim();
  if (val) playYoutube(val);
};

// Settings
document.getElementById('btn-settings').onclick = () => {
  document.getElementById('settings-panel').classList.toggle('hidden');
  document.getElementById('agent-panel').classList.add('hidden');
  document.getElementById('music-panel').classList.add('hidden');
  document.getElementById('groq-key').value = groqKey;
  document.getElementById('ceo-name').value = ceoName;
};
document.getElementById('close-settings').onclick = () => document.getElementById('settings-panel').classList.add('hidden');
document.getElementById('save-settings').onclick = () => {
  groqKey = document.getElementById('groq-key').value.trim();
  ceoName = document.getElementById('ceo-name').value.trim() || "Boss";
  localStorage.setItem('afjri_groq', groqKey);
  localStorage.setItem('afjri_ceo', ceoName);
  AGENTS[0].name = ceoName;
  document.getElementById('settings-panel').classList.add('hidden');
  updateAgentList();
  alert('Settings disimpan!');
};

// Standup & Reset
document.getElementById('btn-standup').onclick = () => {
  AGENTS.forEach(a => { if (!a.isCEO) a.status = 'meeting'; });
  agentData.forEach((ad, i) => {
    if (!AGENTS[i].isCEO) {
      ad.targetX = -6 + (Math.random() - 0.5) * 3.5;
      ad.targetZ = 6.5 + (Math.random() - 0.5) * 2;
    }
  });
  updateStatuses();
  updateAgentList();
  document.getElementById('selected-info').textContent = '📢 Standup Meeting dimulai!';
};

document.getElementById('btn-reset').onclick = () => {
  camera.position.set(16, 14, 20);
  controls.target.set(0, 1, 0);
  AGENTS.forEach(a => {
    if (!a.isCEO) a.status = Math.random() > 0.4 ? 'working' : 'idle';
  });
  agentData.forEach((ad, i) => {
    ad.targetX = ad.baseX;
    ad.targetZ = ad.baseZ;
  });
  updateStatuses();
  updateAgentList();
};

function updateStatuses() {
  agentData.forEach((ad, i) => {
    const s = AGENTS[i].status;
    const c = s === 'working' ? 0x22c55e : s === 'meeting' ? 0xf59e0b : s === 'ceo' ? 0xf43f5e : 0x64748b;
    ad.mesh.userData.statusBall.material.color.setHex(c);
  });
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(agentMeshes, true);
  if (hits.length) {
    let obj = hits[0].object;
    while (obj.parent && !obj.userData.id) obj = obj.parent;
    if (obj.userData.id) selectAgent(obj.userData.id);
  }
});

// Animation
function animateAgents(delta) {
  agentData.forEach(ad => {
    if (ad.data.isCEO) return;
    ad.idleTimer -= delta;
    if (ad.idleTimer <= 0 && ad.data.status !== 'meeting') {
      if (Math.random() > 0.55) {
        ad.targetX = ad.baseX + (Math.random() - 0.5) * 2.2;
        ad.targetZ = ad.baseZ + (Math.random() - 0.5) * 1.6;
      }
      ad.idleTimer = 3 + Math.random() * 5;
    }
    const dx = ad.targetX - ad.mesh.position.x;
    const dz = ad.targetZ - ad.mesh.position.z;
    const dist = Math.sqrt(dx*dx + dz*dz);
    if (dist > 0.06) {
      ad.mesh.position.x += (dx/dist) * ad.speed * 60 * delta;
      ad.mesh.position.z += (dz/dist) * ad.speed * 60 * delta;
      ad.mesh.rotation.y = Math.atan2(dx, dz);
      ad.mesh.position.y = Math.sin(Date.now() * 0.012) * 0.025;
    } else {
      ad.mesh.position.y = 0;
    }
  });
}

setInterval(() => {
  const idx = Math.floor(Math.random() * AGENTS.length);
  if (!AGENTS[idx].isCEO && AGENTS[idx].status !== 'meeting') {
    AGENTS[idx].status = AGENTS[idx].status === 'working' ? 'idle' : 'working';
    updateStatuses();
    updateAgentList();
  }
}, 9000);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  controls.update();
  animateAgents(delta);
  renderer.render(scene, camera);
}

updateAgentList();
animate();
setTimeout(() => document.getElementById('loader').classList.add('hidden'), 700);
