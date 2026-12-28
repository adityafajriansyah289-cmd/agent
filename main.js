import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ==================== DATA ====================
const AGENTS = [
  { id: 1, name: 'Nova', role: 'Frontend Engineer', color: '#6366f1', status: 'working', task: 'Implementing new dashboard components' },
  { id: 2, name: 'Atlas', role: 'Backend Engineer', color: '#22c55e', status: 'working', task: 'Optimizing database queries for user service' },
  { id: 3, name: 'Luna', role: 'AI Researcher', color: '#ec4899', status: 'idle', task: 'Waiting for next experiment batch' },
  { id: 4, name: 'Orion', role: 'DevOps', color: '#f59e0b', status: 'working', task: 'Deploying staging environment' },
  { id: 5, name: 'Pixel', role: 'UI/UX Designer', color: '#06b6d4', status: 'idle', task: 'Reviewing design system tokens' },
  { id: 6, name: 'Cipher', role: 'Security Analyst', color: '#8b5cf6', status: 'idle', task: 'Scanning dependency vulnerabilities' },
];

const AGENT_REPLIES = [
  "Sedang mengerjakan task ini, progress bagus!",
  "Saya butuh review dari lead untuk bagian ini.",
  "Hampir selesai, estimasi 20 menit lagi.",
  "Ada blocker di API response, lagi debug.",
  "Sudah push ke branch feature, silakan cek PR.",
  "Oke, saya catat. Akan saya prioritaskan.",
  "Status update: 70% complete.",
  "Bisa dibantu dengan context tambahan?",
];

// ==================== SCENE SETUP ====================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f1117);
scene.fog = new THREE.Fog(0x0f1117, 25, 55);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(12, 14, 16);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 8;
controls.maxDistance = 35;
controls.maxPolarAngle = Math.PI / 2.1;
controls.target.set(0, 0, 0);

// ==================== LIGHTS ====================
const ambient = new THREE.AmbientLight(0x404060, 0.6);
scene.add(ambient);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
dirLight.position.set(10, 20, 8);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.camera.near = 1;
dirLight.shadow.camera.far = 50;
dirLight.shadow.camera.left = -20;
dirLight.shadow.camera.right = 20;
dirLight.shadow.camera.top = 20;
dirLight.shadow.camera.bottom = -20;
scene.add(dirLight);

const point1 = new THREE.PointLight(0x6366f1, 0.4, 30);
point1.position.set(-6, 4, -4);
scene.add(point1);

const point2 = new THREE.PointLight(0x22c55e, 0.3, 25);
point2.position.set(6, 4, 4);
scene.add(point2);

// ==================== OFFICE FLOOR ====================
function createOffice() {
  const floorGeo = new THREE.PlaneGeometry(28, 20);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1e2230,
    roughness: 0.85,
    metalness: 0.1,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Grid helper subtle
  const grid = new THREE.GridHelper(28, 28, 0x2a2e3a, 0x1a1d27);
  grid.position.y = 0.01;
  scene.add(grid);

  // Walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.9 });
  
  // Back wall
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(28, 6, 0.3), wallMat);
  backWall.position.set(0, 3, -10);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Left wall
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6, 20), wallMat);
  leftWall.position.set(-14, 3, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  // Right wall
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6, 20), wallMat);
  rightWall.position.set(14, 3, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // Ceiling (partial)
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 20),
    new THREE.MeshStandardMaterial({ color: 0x12151e, side: THREE.DoubleSide })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 6;
  scene.add(ceiling);
}

// ==================== FURNITURE ====================
function createDesk(x, z, rotation = 0) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotation;

  // Desktop
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.08, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x3d4455, roughness: 0.4 })
  );
  deskTop.position.y = 0.75;
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  group.add(deskTop);

  // Legs
  const legMat = new THREE.MeshStandardMaterial({ color: 0x2a2e3a });
  const legPositions = [[-0.95, 0.375, -0.45], [0.95, 0.375, -0.45], [-0.95, 0.375, 0.45], [0.95, 0.375, 0.45]];
  legPositions.forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.75, 0.08), legMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    group.add(leg);
  });

  // Monitor
  const monitor = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.55, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x111318 })
  );
  monitor.position.set(0, 1.15, -0.35);
  monitor.castShadow = true;
  group.add(monitor);

  // Screen glow
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.8, 0.45),
    new THREE.MeshBasicMaterial({ color: 0x1e3a5f })
  );
  screen.position.set(0, 1.15, -0.31);
  group.add(screen);

  // Keyboard
  const kb = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.03, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x22262f })
  );
  kb.position.set(0, 0.81, 0.05);
  group.add(kb);

  scene.add(group);
  return group;
}

function createMeetingTable() {
  const group = new THREE.Group();
  group.position.set(0, 0, 5.5);

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(4, 0.1, 1.6),
    new THREE.MeshStandardMaterial({ color: 0x3d4455, roughness: 0.35 })
  );
  table.position.y = 0.7;
  table.castShadow = true;
  table.receiveShadow = true;
  group.add(table);

  // Legs
  [[-1.7, 0.35, -0.6], [1.7, 0.35, -0.6], [-1.7, 0.35, 0.6], [1.7, 0.35, 0.6]].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.7, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x2a2e3a })
    );
    leg.position.set(x, y, z);
    leg.castShadow = true;
    group.add(leg);
  });

  scene.add(group);
}

function createPlant(x, z) {
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.3, 0.4, 12),
    new THREE.MeshStandardMaterial({ color: 0x4a3728 })
  );
  pot.position.set(x, 0.2, z);
  pot.castShadow = true;
  scene.add(pot);

  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x2d6a4f, flatShading: true })
  );
  leaves.position.set(x, 0.7, z);
  leaves.castShadow = true;
  scene.add(leaves);
}

// ==================== AGENTS (3D Characters) ====================
const agentMeshes = [];
const agentData = [];

function createAgent(agent, x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.userData = { id: agent.id, agent };

  // Body
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.28, 0.55, 4, 12),
    new THREE.MeshStandardMaterial({ color: agent.color, roughness: 0.4 })
  );
  body.position.y = 0.85;
  body.castShadow = true;
  group.add(body);

  // Head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xf5d0c5, roughness: 0.6 })
  );
  head.position.y = 1.45;
  head.castShadow = true;
  group.add(head);

  // Eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
  leftEye.position.set(-0.08, 1.48, 0.18);
  group.add(leftEye);
  const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
  rightEye.position.set(0.08, 1.48, 0.18);
  group.add(rightEye);

  // Name label (sprite-like using CSS2D would be better, but keep simple with canvas texture)
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.roundRect(0, 0, 256, 64, 12);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(agent.name, 128, 42);

  const texture = new THREE.CanvasTexture(canvas);
  const labelMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const label = new THREE.Sprite(labelMat);
  label.scale.set(1.6, 0.4, 1);
  label.position.y = 1.9;
  group.add(label);

  // Status indicator (small sphere above head)
  const statusColor = agent.status === 'working' ? 0x22c55e : agent.status === 'meeting' ? 0xf59e0b : 0x64748b;
  const statusBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 8, 8),
    new THREE.MeshBasicMaterial({ color: statusColor })
  );
  statusBall.position.y = 1.75;
  group.add(statusBall);
  group.userData.statusBall = statusBall;

  scene.add(group);
  agentMeshes.push(group);
  agentData.push({
    mesh: group,
    data: agent,
    baseX: x,
    baseZ: z,
    targetX: x,
    targetZ: z,
    speed: 0.008 + Math.random() * 0.006,
    idleTimer: Math.random() * 5,
    walkTimer: 0,
  });

  return group;
}

// ==================== BUILD SCENE ====================
createOffice();

// Desks layout
createDesk(-8, -4);
createDesk(-4.5, -4);
createDesk(-1, -4);
createDesk(3, -4);
createDesk(7, -4);

createDesk(-8, -7.5, Math.PI);
createDesk(-4.5, -7.5, Math.PI);
createDesk(-1, -7.5, Math.PI);

createMeetingTable();
createPlant(-12, 7);
createPlant(12, 7);
createPlant(-12, -8);
createPlant(12, -8);

// Place agents
const positions = [
  [-8, -3.2], [-4.5, -3.2], [-1, -3.2],
  [3, -3.2], [7, -3.2], [0, 4.2]
];
AGENTS.forEach((agent, i) => {
  createAgent(agent, positions[i][0], positions[i][1]);
});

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
    item.addEventListener('click', () => selectAgent(agent.id));
    list.appendChild(item);
  });

  // Update counts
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

  // Panel
  const panel = document.getElementById('agent-panel');
  panel.classList.remove('hidden');
  document.getElementById('panel-avatar').style.background = agent.color;
  document.getElementById('panel-avatar').textContent = agent.name[0];
  document.getElementById('panel-name').textContent = agent.name;
  document.getElementById('panel-role').textContent = agent.role;
  document.getElementById('panel-status-text').textContent = agent.status.charAt(0).toUpperCase() + agent.status.slice(1);
  document.getElementById('panel-status-dot').className = 'status-dot ' + agent.status;
  document.getElementById('panel-task').textContent = agent.task;
  document.getElementById('selected-info').textContent = `Selected: ${agent.name} — ${agent.role}`;

  // Clear chat
  document.getElementById('chat-messages').innerHTML = `
    <div class="message agent">Halo! Saya ${agent.name}. Ada yang bisa saya bantu?<span class="time">sekarang</span></div>
  `;

  updateAgentList();

  // Focus camera slightly toward agent
  const mesh = agentMeshes.find(m => m.userData.id === id);
  if (mesh) {
    controls.target.lerp(mesh.position.clone().add(new THREE.Vector3(0, 1, 0)), 0.3);
  }
}

document.getElementById('close-panel').addEventListener('click', () => {
  document.getElementById('agent-panel').classList.add('hidden');
  selectedAgent = null;
  document.getElementById('selected-info').textContent = 'Klik agent untuk melihat detail';
  updateAgentList();
});

// Chat
document.getElementById('send-btn').addEventListener('click', sendMessage);
document.getElementById('chat-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !selectedAgent) return;

  const messages = document.getElementById('chat-messages');
  messages.innerHTML += `<div class="message user">${text}<span class="time">sekarang</span></div>`;
  input.value = '';

  // Fake reply
  setTimeout(() => {
    const reply = AGENT_REPLIES[Math.floor(Math.random() * AGENT_REPLIES.length)];
    messages.innerHTML += `<div class="message agent">${reply}<span class="time">sekarang</span></div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 600 + Math.random() * 800);

  messages.scrollTop = messages.scrollHeight;
}

// Standup button
document.getElementById('btn-standup').addEventListener('click', () => {
  AGENTS.forEach(a => {
    if (Math.random() > 0.4) a.status = 'meeting';
  });
  // Move some agents to meeting table
  agentData.forEach((ad, i) => {
    if (AGENTS[i].status === 'meeting') {
      ad.targetX = (Math.random() - 0.5) * 3;
      ad.targetZ = 4.5 + (Math.random() - 0.5) * 1.2;
    }
  });
  updateStatuses();
  updateAgentList();
  document.getElementById('selected-info').textContent = '📢 Standup meeting dimulai!';
});

document.getElementById('btn-reset').addEventListener('click', () => {
  camera.position.set(12, 14, 16);
  controls.target.set(0, 0, 0);
  AGENTS.forEach(a => {
    a.status = Math.random() > 0.5 ? 'working' : 'idle';
  });
  agentData.forEach((ad, i) => {
    ad.targetX = ad.baseX;
    ad.targetZ = ad.baseZ;
  });
  updateStatuses();
  updateAgentList();
});

function updateStatuses() {
  agentData.forEach((ad, i) => {
    const status = AGENTS[i].status;
    const color = status === 'working' ? 0x22c55e : status === 'meeting' ? 0xf59e0b : 0x64748b;
    ad.mesh.userData.statusBall.material.color.setHex(color);
  });
}

// Click detection
renderer.domElement.addEventListener('pointerdown', (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(agentMeshes, true);
  if (intersects.length > 0) {
    let obj = intersects[0].object;
    while (obj.parent && !obj.userData.id) obj = obj.parent;
    if (obj.userData.id) selectAgent(obj.userData.id);
  }
});

// ==================== ANIMATION ====================
function animateAgents(delta) {
  agentData.forEach((ad) => {
    ad.idleTimer -= delta;
    ad.walkTimer -= delta;

    // Random walk when idle or sometimes
    if (ad.idleTimer <= 0 && ad.data.status !== 'meeting') {
      if (Math.random() > 0.6) {
        ad.targetX = ad.baseX + (Math.random() - 0.5) * 2.5;
        ad.targetZ = ad.baseZ + (Math.random() - 0.5) * 1.8;
      }
      ad.idleTimer = 3 + Math.random() * 6;
    }

    // Move toward target
    const dx = ad.targetX - ad.mesh.position.x;
    const dz = ad.targetZ - ad.mesh.position.z;
    const dist = Math.sqrt(dx * dx + dz * dz);

    if (dist > 0.05) {
      ad.mesh.position.x += (dx / dist) * ad.speed * 60 * delta;
      ad.mesh.position.z += (dz / dist) * ad.speed * 60 * delta;
      // Face direction
      ad.mesh.rotation.y = Math.atan2(dx, dz);
      // Bobbing walk
      ad.mesh.position.y = Math.sin(Date.now() * 0.01) * 0.03;
    } else {
      ad.mesh.position.y = 0;
    }
  });
}

// Random status change
setInterval(() => {
  const idx = Math.floor(Math.random() * AGENTS.length);
  if (AGENTS[idx].status !== 'meeting') {
    AGENTS[idx].status = AGENTS[idx].status === 'working' ? 'idle' : 'working';
    updateStatuses();
    updateAgentList();
  }
}, 8000);

// ==================== RESIZE & LOOP ====================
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

// Start
updateAgentList();
animate();

// Hide loader
setTimeout(() => {
  document.getElementById('loader').classList.add('hidden');
}, 800);
