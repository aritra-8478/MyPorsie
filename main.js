/* ============================================
   MYPORSIA — MAIN JS
   ============================================ */

// ── CUSTOM CURSOR ──────────────────────────
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
})();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '20px'; cursor.style.height = '20px';
    ring.style.width    = '52px'; ring.style.height   = '52px';
    ring.style.borderColor = 'rgba(255,92,26,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '12px'; cursor.style.height = '12px';
    ring.style.width    = '36px'; ring.style.height   = '36px';
    ring.style.borderColor = 'rgba(255,92,26,0.5)';
  });
});


// ── HERO CANVAS — 3D PARTICLE FIELD ────────
const canvas = document.getElementById('hero-canvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [], mouse = { x: 0, y: 0 };

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initParticles(); });
window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

function rand(a, b) { return Math.random() * (b - a) + a; }

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = rand(0, W); this.y = rand(0, H);
    this.z  = rand(0.1, 1);
    this.vx = rand(-0.3, 0.3); this.vy = rand(-0.3, 0.3);
    this.size    = rand(1, 2.5) * this.z;
    this.opacity = rand(0.2, 0.8) * this.z;
    const colors = ['255,92,26', '255,210,30', '0,212,180'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  update() {
    this.x += this.vx + (mouse.x / W - 0.5) * 0.5 * this.z;
    this.y += this.vy + (mouse.y / H - 0.5) * 0.5 * this.z;
    if (this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const n = Math.min(Math.floor(W * H / 7000), 180);
  for (let i = 0; i < n; i++) particles.push(new Particle());
}
initParticles();

function drawConnections() {
  const lim = 110;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < lim) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255,92,26,${(1 - d / lim) * 0.1})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function drawGrid() {
  ctx.strokeStyle = 'rgba(255,255,255,0.022)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

const orbs = [
  { x: 0.15, y: 0.3,  r: 200, c: '255,92,26',  spx:  0.0007, spy:  0.0005 },
  { x: 0.85, y: 0.5,  r: 160, c: '0,212,180',  spx: -0.0005, spy:  0.0007 },
  { x: 0.5,  y: 0.85, r: 120, c: '255,210,30', spx:  0.0006, spy: -0.0004 },
];

function drawOrbs() {
  const t = performance.now();
  orbs.forEach(o => {
    const cx = (o.x + Math.sin(t * o.spx) * 0.06) * W;
    const cy = (o.y + Math.cos(t * o.spy) * 0.05) * H;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
    g.addColorStop(0, `rgba(${o.c},0.13)`);
    g.addColorStop(1, `rgba(${o.c},0)`);
    ctx.beginPath(); ctx.arc(cx, cy, o.r, 0, Math.PI * 2);
    ctx.fillStyle = g; ctx.fill();
  });
}

let ringAngle = 0;
function drawRing() {
  ringAngle += 0.003;
  const cx  = W / 2, cy = H / 2;
  const rx2 = Math.min(W, H) * 0.32;
  const ry2 = rx2 * 0.28;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ringAngle);
  ctx.beginPath(); ctx.ellipse(0, 0, rx2, ry2, 0, 0, Math.PI * 2);
  const grad = ctx.createLinearGradient(-rx2, 0, rx2, 0);
  grad.addColorStop(0,   'rgba(255,92,26,0)');
  grad.addColorStop(0.3, 'rgba(255,92,26,0.3)');
  grad.addColorStop(0.5, 'rgba(255,210,30,0.5)');
  grad.addColorStop(0.7, 'rgba(0,212,180,0.3)');
  grad.addColorStop(1,   'rgba(0,212,180,0)');
  ctx.strokeStyle = grad; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, W, H);
  drawGrid(); drawOrbs(); drawRing();
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animate);
}
animate();


// ── SCROLL REVEAL ──────────────────────────
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));


// ── ANIMATED WHATSAPP CHAT DEMO ────────────
const chatMessages = [
  { type: 'in',  text: "Hi! 👋 I'm your AI assistant from Dr. Sharma's Clinic. How can I help you today?", delay: 400  },
  { type: 'out', text: "I need to book an appointment for tomorrow morning.",                                 delay: 1200 },
  { type: 'in',  text: "Of course! We have slots at 9 AM, 11 AM, and 2 PM tomorrow. Which works best? 📅", delay: 2200 },
  { type: 'out', text: "11 AM please.",                                                                      delay: 3200 },
  { type: 'in',  text: "✅ Done! Booked for tomorrow at 11 AM. You'll get a reminder 1 hour before. See you then! 😊", delay: 4200 },
];

const chatBody = document.getElementById('chat-body');

function addTyping() {
  const el = document.createElement('div');
  el.className = 'typing';
  el.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
  return el;
}

function addMessage(m) {
  const el = document.createElement('div');
  el.className = `msg ${m.type}`;
  el.innerHTML = m.text + '<div class="msg-time">' +
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) +
    '</div>';
  el.style.cssText = 'opacity:0;transform:translateY(8px);transition:opacity 0.3s,transform 0.3s';
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
  requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; });
}

let msgIdx = 0;
function runChat() {
  if (msgIdx >= chatMessages.length) {
    setTimeout(() => { chatBody.innerHTML = ''; msgIdx = 0; runChat(); }, 3000);
    return;
  }
  const m = chatMessages[msgIdx];
  if (m.type === 'in') {
    const typing = addTyping();
    setTimeout(() => { typing.remove(); addMessage(m); msgIdx++; setTimeout(runChat, 700); }, m.delay);
  } else {
    setTimeout(() => { addMessage(m); msgIdx++; setTimeout(runChat, 400); }, m.delay);
  }
}
runChat();
