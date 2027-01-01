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
    task: "Memimpin perusahaan Afjri Agent",
    isCEO: true,
    systemPrompt: "Kamu adalah CEO dari perusahaan Afjri Agent. Kamu cerdas, tegas, visioner. Jawab singkat dan profesional dalam Bahasa Indonesia."
  },
  {
    id: 2,
    name: "Raka",
    role: "UI Designer",
    color: "#6366f1",
    status: "working",
    task: "Mendesain interface dashboard admin",
    systemPrompt: "Kamu adalah Raka, UI Designer di Afjri Agent. Kamu ahli Figma, design system, dan UX. Jawab singkat, kreatif, dalam Bahasa Indonesia. Fokus ke UI/UX."
  },
  {
    id: 3,
    name: "Dimas",
    role: "System Engineer",
    color: "#22c55e",
    status: "working",
    task: "Setup server & optimasi backend",
    systemPrompt: "Kamu adalah Dimas, System Engineer di Afjri Agent. Kamu ahli backend, server, database, DevOps. Jawab teknis tapi mudah dipahami, dalam Bahasa Indonesia."
  },
  {
    id: 4,
    name: "Salsa",
    role: "Content Researcher",
    color: "#f59e0b",
    status: "working",
    task: "Mencari referensi konten viral terkini",
    systemPrompt: "Kamu adalah Salsa, Content Researcher di Afjri Agent. Tugasmu mencari ide konten viral, tren TikTok/Reels/YouTube, hashtag, dan referensi konten yang lagi naik daun. Berikan ide konkret, singkat, dalam Bahasa Indonesia."
  },
  {
    id: 5,
    name: "Bima",
    role: "Frontend Dev",
    color: "#06b6d4",
    status: "idle",
    task: "Menunggu task dari UI Designer",
    systemPrompt: "Kamu adalah Bima, Frontend Developer di Afjri Agent. Kamu ahli React, Next.js, Tailwind. Jawab teknis tapi ramah, dalam Bahasa Indonesia."
  }
];

// ==================== SCENE ====================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0d13);
scene.fog = new THREE.Fog(0x0b0d13, 28, 60);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(14, 15, 18);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 8;
controls.maxDistance = 40;
controls.maxPolarAngle = Math.PI / 2.15;
controls.target.set(0, 0, 0);

// Lights
scene.add(new THREE.AmbientLight(0x404060, 0.55));
const dir = new THREE.DirectionalLight(0xffffff, 1.15);
dir.position.set(12, 22, 10);
dir.castShadow = true;
dir.shadow.mapSize.set(2048, 2048);
dir.shadow.camera.near = 1;
dir.shadow.camera.far = 55;
dir.shadow.camera.left = -22;
dir.shadow.camera.right = 22;
dir.shadow.camera.top = 22;
dir.shadow.camera.bottom = -22;
scene.add(dir);

const p1 = new THREE.PointLight(0x6366f1, 0.35, 28);
p1.position.set(-7, 4, -5);
scene.add(p1);
const p2 = new THREE.PointLight(0xf43f5e, 0.3, 20);
p2.position.set(9, 4, 6);
scene.add(p2);

// ==================== BUILD OFFICE ====================
function createOffice() {
  // Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 24),
    new THREE.MeshStandardMaterial({ color: 0x151922, roughness: 0.88 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(32, 32, 0x222833, 0x181c26);
  grid.position.y = 0.01;
  scene.add(grid);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0x12151e, roughness: 0.9 });

  // Back wall
  const back = new THREE.Mesh(new THREE.BoxGeometry(32, 7, 0.35), wallMat);
  back.position.set(0, 3.5, -12);
  back.castShadow = true;
  scene.add(back);

  // Left wall
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7, 24), wallMat);
  left.position.set(-16, 3.5, 0);
  scene.add(left);

  // Right wall
  const right = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7, 24), wallMat);
  right.position.set(16, 3.5, 0);
  scene.add(right);

  // Divider for CEO room (glass-ish)
  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 5.5, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e2433, transparent: true, opacity: 0.7 })
  );
  divider.position.set(7, 2.75, 4);
  scene.add(divider);

  // CEO room floor accent
  const ceoFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 9),
    new THREE.MeshStandardMaterial({ color: 0x1a1220, roughness: 0.7 })
  );
  ceoFloor.rotation.x = -Math.PI / 2;
  ceoFloor.position.set(11.5, 0.02, 5);
  scene.add(ceoFloor);
}

function createDesk(x, z, rot = 0, isCEO = false) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rot;

  const topColor = isCEO ? 0x4a3040 : 0x3a4155;
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(isCEO ? 2.6 : 2.1, 0.09, isCEO ? 1.3 : 1.05),
    new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.35 })
  );
  top.position.y = isCEO ? 0.82 : 0.74;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  const legMat = new THREE.MeshStandardMaterial({ color: 0x252a36 });
  const legs = isCEO
    ? [[-1.15,0.41,-0.55],[1.15,0.41,-0.55],[-1.15,0.41,0.55],[1.15,0.41,0.55]]
    : [[-0.9,0.37,-0.42],[0.9,0.37,-0.42],[-0.9,0.37,0.42],[0.9,0.37,0.42]];
  legs.forEach(([lx,ly,lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, isCEO ? 0.82 : 0.74, 0.08), legMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  // Monitor
  const mon = new THREE.Mesh(
    new THREE.BoxGeometry(isCEO ? 1.1 : 0.85, isCEO ? 0.65 : 0.52, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0e1016 })
  );
  mon.position.set(0, isCEO ? 1.3 : 1.12, isCEO ? -0.4 : -0.32);
  mon.castShadow = true;
  g.add(mon);

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(isCEO ? 1.0 : 0.75, isCEO ? 0.55 : 0.42),
    new THREE.MeshBasicMaterial({ color: isCEO ? 0x3b1a2a : 0x1a2a4a })
  );
  screen.position.set(0, isCEO ? 1.3 : 1.12, isCEO ? -0.36 : -0.28);
  g.add(screen);

  scene.add(g);
  return g;
}

function createMeetingTable() {
  const g = new THREE.Group();
  g.position.set(-5, 0, 6);

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.1, 1.7),
    new THREE.MeshStandardMaterial({ color: 0x3a4155, roughness: 0.4 })
  );
  table.position.y = 0.72;
  table.castShadow = true;
  table.receiveShadow = true;
  g.add(table);

  [[-1.8,0.36,-0.65],[1.8,0.36,-0.65],[-1.8,0.36,0.65],[1.8,0.36,0.65]].forEach(([x,y,z]) => {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.72, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x252a36 })
    );
    leg.position.set(x, y, z);
    leg.castShadow = true;
    g.add(leg);
  });
  scene.add(g);
}

function createPlant(x, z) {
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.28, 0.35, 10),
    new THREE.MeshStandardMaterial({ color: 0x4a3728 })
  );
  pot.position.set(x, 0.18, z);
  pot.castShadow = true;
  scene.add(pot);

  const leaf = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x2d6a4f, flatShading: true })
  );
  leaf.position.set(x, 0.65, z);
  leaf.castShadow = true;
  scene.add(leaf);
}

// Build world
createOffice();
createDesk(-9, -5);
createDesk(-5, -5);
createDesk(-1, -5);
createDesk(-9, -8.5, Math.PI);
createDesk(11.5, 5, 0, true); // CEO desk
createMeetingTable();
createPlant(-14, 9);
createPlant(14, -9);
createPlant(-14, -9);
createPlant(5, 10);

// ==================== AGENTS ====================
const agentMeshes = [];
const agentData = [];

function createAgent(agent, x, z) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.userData = { id: agent.id, agent };

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.27, 0.52, 4, 12),
    new THREE.MeshStandardMaterial({ color: agent.color, roughness: 0.4 })
  );
  body.position.y = 0.82;
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xf5d0c5, roughness: 0.55 })
  );
  head.position.y = 1.38;
  head.castShadow = true;
  group.add(head);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  [-0.07, 0.07].forEach(ex => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), eyeMat);
    eye.position.set(ex, 1.4, 0.17);
    group.add(eye);
  });

  // Name label
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
  ctx.beginPath();
  ctx.roundRect(0, 0, 256, 64, 12);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(agent.name, 128, 40);

  const tex = new THREE.CanvasTexture(canvas);
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  label.scale.set(1.5, 0.38, 1);
  label.position.y = 1.82;
  group.add(label);

  // Status ball
  const statusColor = agent.status === 'working' ? 0x22c55e : agent.status === 'meeting' ? 0xf59e0b : agent.status === 'ceo' ? 0xf43f5e : 0x64748b;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 8, 8),
    new THREE.MeshBasicMaterial({ color: statusColor })
  );
  ball.position.y = 1.68;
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

// Positions
const positions = [
  [11.5, 3.8],   // CEO
  [-9, -4.2],    // UI
  [-5, -4.2],    // System
  [-1, -4.2],    // Content
  [-9, -7.7]     // Frontend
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

// ==================== CHAT (GROQ FREE) ====================
async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !selectedAgent) return;

  const messagesEl = document.getElementById('chat-messages');
  messagesEl.innerHTML += `<div class="message user">${text}<span class="time">sekarang</span></div>`;
  input.value = '';
  messagesEl.scrollTop = messagesEl.scrollHeight;

  // Loading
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
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: selectedAgent.systemPrompt },
            { role: 'user', content: text }
          ],
          max_tokens: 300,
          temperature: 0.7
        })
      });
      const data = await res.json();
      if (data.choices && data.choices[0]) {
        reply = data.choices[0].message.content.trim();
      } else {
        reply = data.error?.message || "Maaf, gagal mendapat respons dari AI.";
      }
    } catch (e) {
      reply = "Error koneksi ke Groq. Cek API Key atau internet.";
    }
  } else {
    // Fallback dummy replies
    const fallbacks = {
      2: ["Saya lagi refine design system. Warna primary-nya mau lebih bold atau soft?", "Layout mobile-first sudah 80%. Butuh feedback Boss?"],
      3: ["Server staging sudah up. Latency turun 40%.", "Saya rekomendasikan pindah ke Redis untuk cache session."],
      4: ["Tren minggu ini: AI avatar + voice clone lagi naik di TikTok. Mau saya buatkan brief?", "Konten 'day in the life CEO AI' lagi viral. Cocok buat Afjri Agent."],
      5: ["Component library hampir selesai. Siap diintegrasi.", "Next.js 15 + Server Actions sudah saya setup."],
      1: ["Oke, saya catat. Kita bahas di standup.", "Good point. Saya assign ke tim."]
    };
    const list = fallbacks[selectedAgent.id] || ["Siap Boss, saya kerjakan."];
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

// ==================== MUSIC ====================
document.getElementById('btn-music').onclick = () => {
  document.getElementById('music-panel').classList.toggle('hidden');
  document.getElementById('agent-panel').classList.add('hidden');
  document.getElementById('settings-panel').classList.add('hidden');
};
document.getElementById('close-music').onclick = () => {
  document.getElementById('music-panel').classList.add('hidden');
};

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

// ==================== SETTINGS ====================
document.getElementById('btn-settings').onclick = () => {
  document.getElementById('settings-panel').classList.toggle('hidden');
  document.getElementById('agent-panel').classList.add('hidden');
  document.getElementById('music-panel').classList.add('hidden');
  document.getElementById('groq-key').value = groqKey;
  document.getElementById('ceo-name').value = ceoName;
};
document.getElementById('close-settings').onclick = () => {
  document.getElementById('settings-panel').classList.add('hidden');
};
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

// ==================== STANDUP & RESET ====================
document.getElementById('btn-standup').onclick = () => {
  AGENTS.forEach(a => {
    if (!a.isCEO) a.status = 'meeting';
  });
  agentData.forEach((ad, i) => {
    if (!AGENTS[i].isCEO) {
      ad.targetX = -5 + (Math.random() - 0.5) * 3;
      ad.targetZ = 5.5 + (Math.random() - 0.5) * 1.5;
    }
  });
  updateStatuses();
  updateAgentList();
  document.getElementById('selected-info').textContent = '📢 Standup Meeting dimulai di meja meeting!';
};

document.getElementById('btn-reset').onclick = () => {
  camera.position.set(14, 15, 18);
  controls.target.set(0, 0, 0);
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

// Click agents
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

// ==================== ANIMATION ====================
function animateAgents(delta) {
  agentData.forEach(ad => {
    if (ad.data.isCEO) return; // CEO stays in room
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
