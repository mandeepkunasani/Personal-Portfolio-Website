/* =========================================================
   Mandeep Kunasani · portfolio
   Developed by Mandeep Kunasani · mandeepkunasani@gmail.com · 9573462444
   ========================================================= */

const GH = 'https://github.com/mandeepkunasani/';

/* ---------- projects, in priority order ----------
   vis: 'public' | 'private'   live: demo URL   wip: still being built */
const TIERS = [
  {
    id: 'Tier 01', title: 'Live and deployed', note: 'Ranked by how official, neat and unique each live site is', layout: 'flag',
    items: [
      { name: 'Margadarsi One', repo: 'margadarsi-one', vis: 'public', live: 'https://margadarsi-one.onrender.com',
        desc: 'Official website and school ERP for Margadarsi High School, Bantumilli: admissions, academics, fees and holidays, with parent, staff and director portals and live GPS bus tracking.',
        stack: ['Python', 'PostgreSQL', 'Neon', 'Render', 'GPS'] },
      { name: 'AquaSmart', repo: 'AquaSmart', vis: 'public', live: 'https://aquasmart-5j58.onrender.com',
        desc: 'AI + IoT aquaculture platform for fish and shrimp farmers: water-quality monitoring, early alerts, camera monitoring and automated aerator control, connecting farmers with technicians, labs and feed suppliers.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'ESP32', 'ML'] },
      { name: 'WorkSpace Pro', repo: 'workspace-pro', vis: 'public', live: 'https://workspace-pro-mandeep.netlify.app',
        desc: 'Team workspace SaaS: shared workspaces, Kanban boards and real-time chat, with rupee plans through Razorpay (UPI, cards, netbanking) and GST-ready invoices.',
        stack: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Razorpay'] },
      { name: 'FoodDE', repo: 'FOOD-LABEL-ANALYSER', vis: 'public', live: 'https://foodde-mandeep.netlify.app',
        desc: 'Snap a food label and get a 0 to 100 health score with every point explained, allergen and diet warnings, and an AI nutritionist chat.',
        stack: ['React', 'FastAPI', 'Gemini'] },
      { name: 'LinkNova', repo: 'linknova', vis: 'public', live: 'https://linknova-mandeep.netlify.app',
        desc: 'Link management SaaS: branded short links, QR codes, campaigns with UTM tagging, privacy-first analytics, custom domains and a developer API.',
        stack: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Redis'] },
      { name: 'ConnectSphere', repo: 'connectsphere', vis: 'public', live: 'https://connectsphere-mandeep.netlify.app',
        desc: 'Real-time messaging: chats, groups, voice notes, stories and WebRTC voice and video calls, with read receipts and privacy controls.',
        stack: ['React', 'Socket.IO', 'Express', 'PostgreSQL', 'Redis'] },
      { name: 'EduInsight AI', repo: 'eduinsight-ai', vis: 'public', live: 'https://eduinsight-mandeep.netlify.app',
        desc: 'Student performance analytics with transparent ML: K-Means, GMM and Ward clustering, PCA, and a from-scratch Hidden Markov Model in NumPy.',
        stack: ['React', 'FastAPI', 'NumPy', 'scikit-learn'] },
      { name: 'SmartVision AI', repo: 'SmartVision-AI', vis: 'public', live: 'https://smartvision-ai-r8ys.onrender.com',
        desc: 'Face-recognition attendance system with a YOLO model and backend database, built like a real college system to stop proxy attendance.',
        stack: ['Python', 'YOLO', 'Java', 'Computer Vision'] },
      { name: 'CareerBridge', repo: 'careerbridge', vis: 'public', live: 'https://careerbridge-mandeep.netlify.app',
        desc: 'Job portal with an applicant tracking system for recruiters and candidates, plus an AI service.',
        stack: ['React', 'TypeScript', 'Express', 'FastAPI', 'PostgreSQL'] },
      { name: 'BlogSphere', repo: 'blogsphere', vis: 'public', live: 'https://blogsphere-mandeep.netlify.app',
        desc: 'Blogging and publishing platform: rich editor, editorial review, full-text search, analytics, moderation, newsletter and live notifications.',
        stack: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'] },
      { name: 'SRM Exam Portal', repo: 'Exam-Portal', vis: 'public', live: 'https://srm-exam-portal.onrender.com',
        desc: 'Online exams with admin and student roles, instant results and performance tracking.',
        stack: ['Streamlit', 'MySQL'] },
      { name: 'Hospital Management Portal', repo: 'Hospital-Management-Portal', vis: 'public', live: 'https://hospital-portal-duaw.onrender.com',
        desc: 'Admin, reception and doctor portals for patients, doctors and appointments.',
        stack: ['Python', 'Streamlit', 'SQL'] },
      { name: 'E-Court Pro', repo: 'E-Court-Pro', vis: 'public', live: 'https://e-court-pro.onrender.com',
        desc: 'Court management: case tracking with judge, lawyer, verdict and report records.',
        stack: ['Python', 'Streamlit', 'MySQL'] },
      { name: 'Smart Notes', repo: 'Smart-Notes', vis: 'public', live: 'https://smart-notes-pro-69qx.onrender.com',
        desc: 'Full-featured notes manager.',
        stack: ['Python', 'Streamlit', 'MySQL'] },
    ],
  },
  {
    id: 'Tier 02', title: 'Platform & systems engineering', note: 'Infrastructure-grade backends, code on GitHub',
    items: [
      { name: 'AgentOS', repo: 'agentos', vis: 'public', desc: 'Multi-agent AI orchestration platform: agents plan, hand off and use tools, with background jobs and vector memory.', stack: ['LangGraph', 'FastAPI', 'Celery', 'pgvector', 'React'] },
      { name: 'SentinelX', repo: 'sentinelx', vis: 'public', desc: 'Defensive AI-powered SOC/SIEM: ingests security events, flags anomalies with ML and drives analyst triage.', stack: ['FastAPI', 'Kafka', 'PostgreSQL', 'ML', 'React'] },
      { name: 'FinGuard', repo: 'finguard', vis: 'public', desc: 'Real-time fraud detection and risk scoring over a transaction stream, with an analyst dashboard.', stack: ['FastAPI', 'Kafka', 'ML', 'React'] },
      { name: 'DataPulse', repo: 'datapulse', vis: 'public', desc: 'Real-time data engineering platform: streaming ETL, orchestrated pipelines and an analytics layer.', stack: ['Kafka', 'Spark', 'Airflow', 'MinIO', 'DuckDB'] },
      { name: 'CloudOps', repo: 'cloudops', vis: 'public', desc: 'Cloud infrastructure and DevOps observability platform for services, deployments and incidents.', stack: ['Python', 'FastAPI', 'React'] },
      { name: 'QueryX', repo: 'queryx', vis: 'public', desc: 'PostgreSQL performance intelligence: finds slow queries and explains how to fix them.', stack: ['Python', 'PostgreSQL'] },
    ],
  },
  {
    id: 'Tier 03', title: 'More full-stack & AI work', note: 'Code on GitHub',
    items: [
      { name: 'Electronic Ecommerce Store', repo: 'Electronic-Ecommerce-Store', vis: 'public', desc: 'Electronics store with catalogue, cart and checkout flow.', stack: ['MongoDB', 'Express', 'React', 'Node.js'] },
      { name: 'SocialHub', repo: 'SocialHub', vis: 'public', desc: 'Social media app with auth, posts, image uploads, likes, comments, profiles and follows.', stack: ['React', 'Node.js', 'Express', 'MongoDB'] },
      { name: 'Stock Predictor', repo: 'python-stock-predictor', vis: 'public', desc: 'Predicts stock price movement from historical data.', stack: ['Python', 'ML'] },
      { name: 'COVID-19 Analysis', repo: 'covid-project', vis: 'public', desc: 'Data cleaning, aggregation and visualization of COVID-19 data (iStudio internship).', stack: ['Pandas', 'NumPy', 'Seaborn'] },
      { name: '8-Queens AI Solver', repo: '8-queens-ai-solver', vis: 'public', desc: 'Backtracking solver with interactive visualization and difficulty levels.', stack: ['Python', 'AI search'] },
      { name: 'Digital Wallet System', vis: 'none', desc: 'Simulated fintech: transfers, wallets, admin control and transaction tracking.', stack: ['Python', 'SQL'] },
    ],
  },
  {
    id: 'Tier 04', title: 'Python apps', note: 'Small tools, code on GitHub', layout: 'mini',
    items: [
      { name: 'Resume Parser', repo: 'python-resume-parser', vis: 'public', desc: 'Extracts structured fields from resumes.', stack: ['Python'] },
      { name: 'Job Tracker', repo: 'python-job-tracker', vis: 'public', desc: 'Tracks job applications in Notion.', stack: ['Python', 'Notion API'] },
      { name: 'Python Chatbot', repo: 'python-chatbot', vis: 'public', desc: 'Conversational chatbot.', stack: ['Python'] },
      { name: 'Weather App', repo: 'python-weather-app', vis: 'public', desc: 'Live weather lookup.', stack: ['Python', 'API'] },
      { name: 'CRUD Inventory', repo: 'python-crud-inventory', vis: 'public', desc: 'Inventory management with CRUD.', stack: ['Python'] },
      { name: 'File Organizer', repo: 'python-file-organizer', vis: 'public', desc: 'Sorts folders by file type automatically.', stack: ['Python'] },
      { name: 'Python Calculator', repo: 'python-calculator', vis: 'public', desc: 'Calculator application.', stack: ['Python'] },
    ],
  },
];

const ALL = TIERS.flatMap(t => t.items);
let rank = 0;
TIERS.forEach(t => t.items.forEach(p => { p.rank = ++rank; }));

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');

function card(p, layout) {
  const badges = [];
  if (p.live) badges.push('<span class="badge badge--live">● live</span>');
  if (p.wip) badges.push('<span class="badge badge--wip">building</span>');
  if (p.vis === 'private') badges.push('<span class="badge badge--private">private</span>');
  if (!p.live) badges.push('<span class="badge">code</span>');

  const links = [];
  if (p.live) links.push(`<a href="${esc(p.live)}" target="_blank" rel="noopener">live ↗</a>`);
  if (p.vis === 'public') links.push(`<a href="${GH}${esc(p.repo)}" target="_blank" rel="noopener">code ↗</a>`);
  if (p.vis === 'private') links.push('<span class="muted">code on request</span>');
  if (p.vis === 'none') links.push('<span class="muted">not on GitHub yet</span>');

  const stack = layout === 'mini' ? p.stack.slice(0, 2) : p.stack;
  return `
    <article class="card glass ${layout === 'flag' ? 'card--flag' : ''}" data-vis="${p.vis}" data-live="${p.live ? 1 : 0}"
      data-q="${esc((p.name + ' ' + (p.repo || '') + ' ' + p.stack.join(' ') + ' ' + p.desc).toLowerCase())}">
      <div class="card__top"><span class="card__rank">#${pad(p.rank)}</span><div class="badges">${badges.join('')}</div></div>
      <h4>${esc(p.name)}</h4>
      <p>${esc(p.desc)}</p>
      <div class="chips">${stack.map(s => `<i>${esc(s)}</i>`).join('')}</div>
      <div class="card__links">${links.join('')}</div>
    </article>`;
}

function renderProjects() {
  const root = document.getElementById('tiers');
  root.innerHTML = TIERS.map(t => `
    <div class="tier" data-tier>
      <div class="tier__head reveal">
        <span class="tier__id">// ${esc(t.id)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.note)} · ${t.items.length}</p>
      </div>
      <div class="${t.layout === 'mini' ? 'mini' : t.layout === 'flag' ? 'grid grid--flag' : 'grid'}">
        ${t.items.map(p => card(p, t.layout)).join('')}
      </div>
    </div>`).join('');

  const count = f => ALL.filter(f).length;
  document.getElementById('cAll').textContent = ALL.length;
  document.getElementById('cLive').textContent = count(p => p.live);
  document.getElementById('cCode').textContent = count(p => !p.live);
  document.getElementById('statProjects').dataset.count = ALL.length;
}

let filter = 'all', query = '';
function applyFilter() {
  let shown = 0;
  document.querySelectorAll('[data-tier]').forEach(tier => {
    let any = 0;
    tier.querySelectorAll('.card').forEach(c => {
      const okF = filter === 'all' || (filter === 'live' ? c.dataset.live === '1' : c.dataset.live === '0');
      const okQ = !query || c.dataset.q.includes(query);
      const ok = okF && okQ;
      c.hidden = !ok; if (ok) { any++; shown++; c.classList.add('is-in'); }
    });
    tier.hidden = !any;
  });
  document.getElementById('empty').hidden = shown > 0;
}

/* ---------- skill marquee ---------- */
function renderMarquee() {
  const a = [['ai', 'Machine Learning'], ['ai', 'Computer Vision'], ['ai', 'NLP'], ['ai', 'LSTM Forecasting'], ['ai', 'YOLO'], ['ai', 'LLMs & RAG'], ['ai', 'Generative AI'], ['data', 'Pandas'], ['data', 'Data Visualization'], ['iot', 'ESP32'], ['sci', 'Bioinformatics']];
  const b = [['lang', 'Python'], ['lang', 'Java'], ['lang', 'C / C++'], ['lang', 'JavaScript'], ['lang', 'TypeScript'], ['lang', 'Go'], ['lang', 'SQL'], ['web', 'React'], ['api', 'FastAPI'], ['api', 'Express'], ['db', 'PostgreSQL'], ['db', 'MySQL'], ['ops', 'Docker'], ['ops', 'Render'], ['ops', 'Git']];
  const html = arr => { const s = arr.map(([k, v]) => `<span><b>${k}</b>${v}</span>`).join(''); return s + s; };
  document.getElementById('marqueeA').innerHTML = html(a);
  document.getElementById('marqueeB').innerHTML = html(b);
}

/* ---------- boot sequence ---------- */
function boot(done) {
  const el = document.getElementById('boot');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = null;
  try { seen = sessionStorage.getItem('mk-booted'); } catch (e) { /* storage blocked */ }
  let finished = false;
  const finish = () => {
    if (finished) return; finished = true;
    el.classList.add('is-done');
    document.body.classList.remove('is-booting');
    try { sessionStorage.setItem('mk-booted', '1'); } catch (e) { /* storage blocked */ }
    done();
  };
  if (reduce || seen) { el.style.transition = 'none'; finish(); return; }

  const pct = document.getElementById('bootPct'), bar = document.getElementById('bootBar'), line = document.getElementById('bootLine');
  const steps = ['loading modules…', 'mounting /projects', 'linking internships', 'compiling research', 'warming up GPU', 'ready'];
  const total = 2200; let start = null, stopped = false;
  const tick = t => {
    if (stopped) return;
    if (!start) start = t;
    const k = Math.min(1, (t - start) / total);
    const e = 1 - Math.pow(1 - k, 3);
    const v = Math.round(e * 100);
    pct.textContent = v; bar.style.width = v + '%';
    line.textContent = steps[Math.min(steps.length - 1, Math.floor(e * steps.length))];
    if (k < 1) requestAnimationFrame(tick); else setTimeout(finish, 320);
  };
  requestAnimationFrame(tick);
  const skip = () => { if (stopped) return; stopped = true; finish(); };
  document.getElementById('bootSkip').addEventListener('click', skip);
  addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Escape') skip(); });
}

/* ---------- counters ---------- */
function countUp(el) {
  const to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
  const t0 = performance.now(), dur = 1200;
  const f = t => {
    const k = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
    el.textContent = (to * e).toFixed(dec);
    if (k < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/* ---------- typed role ---------- */
function typed() {
  const el = document.getElementById('typed');
  const words = ['building AI systems', 'shipping full-stack apps', 'writing distributed backends', 'researching AI data-center cooling'];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let w = 0, i = words[0].length, del = true;
  const loop = () => {
    const word = words[w];
    i += del ? -1 : 1;
    el.textContent = word.slice(0, i);
    let wait = del ? 28 : 55;
    if (!del && i === word.length) { del = true; wait = 1800; }
    else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
    setTimeout(loop, wait);
  };
  setTimeout(loop, 1800);
}

/* ---------- init ---------- */
renderProjects();
renderMarquee();

document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(x => x.classList.remove('is-on'));
  b.classList.add('is-on'); filter = b.dataset.filter; applyFilter();
}));
document.getElementById('search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); applyFilter(); });

boot(() => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .card').forEach(el => { if (el.classList.contains('card')) el.classList.add('reveal'); io.observe(el); });

  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { countUp(e.target); so.unobserve(e.target); }
  }));
  document.querySelectorAll('[data-count]').forEach(el => so.observe(el));
  typed();
});

/* spotlight follows the cursor on glass cards */
document.addEventListener('pointermove', e => {
  const g = e.target.closest && e.target.closest('.glass');
  if (!g) return;
  const r = g.getBoundingClientRect();
  g.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  g.style.setProperty('--my', (e.clientY - r.top) + 'px');
}, { passive: true });

/* nav: scrolled state, progress bar, active link, mobile menu */
const nav = document.getElementById('nav'), prog = document.getElementById('progress');
const links = [...document.querySelectorAll('.nav__links a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('is-scrolled', y > 20);
  prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  let cur = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) cur = i; });
  links.forEach((a, i) => a.classList.toggle('is-active', i === cur));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});
links.forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }));

/* live clock, Chennai time */
const clock = document.getElementById('clock');
const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
const tickClock = () => { clock.textContent = `Chennai · ${fmt.format(new Date())} IST`; };
tickClock(); setInterval(tickClock, 15000);

console.log('%cMK.OS', 'font:700 20px monospace;color:#a78bfa', '\nDeveloped by Mandeep Kunasani · mandeepkunasani@gmail.com · 9573462444');
