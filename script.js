/* =========================================================
   Mandeep Kunasani · portfolio
   Developed by Mandeep Kunasani · mandeepkunasani@gmail.com · 9573462444
   ========================================================= */

const GH = 'https://github.com/mandeepkunasani/';

/* ---------- projects, in priority order ----------
   vis: 'public' | 'private'   live: demo URL   wip: still being built */
const TIERS = [
  {
    id: 'Tier 01', title: 'Flagship', note: 'Real users, real hardware, real deployment', layout: 'flag',
    items: [
      { name: 'AquaSmart', repo: 'AquaSmart', vis: 'public', live: 'https://aquasmart-5j58.onrender.com',
        desc: 'AI + IoT aquaculture platform for fish and shrimp farmers: water-quality monitoring, early alerts, camera monitoring and automated aerator control, connecting farmers with technicians, labs and feed suppliers.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'ESP32', 'ML'] },
      { name: 'Margadarsi One', repo: 'margadarsi-one', vis: 'public', live: 'https://margadarsi-one.onrender.com',
        desc: 'School ERP with role-based portals and live GPS bus tracking, built for real deployment at Margadarsi High School, Andhra Pradesh.',
        stack: ['Python', 'PostgreSQL', 'Neon', 'Render', 'GPS'] },
      { name: 'SmartVision AI', repo: 'SmartVision-AI', vis: 'public',
        desc: 'Face-recognition attendance system with a YOLO model and backend database, built like a real college system to stop proxy attendance.',
        stack: ['Python', 'YOLO', 'Java', 'Computer Vision'] },
    ],
  },
  {
    id: 'Tier 02', title: 'Platform & systems engineering', note: 'Infrastructure-grade backends',
    items: [
      { name: 'Spindle', repo: 'spindle', vis: 'private', desc: 'Durable workflow engine with a Postgres event history, deterministic replay, retries, timers, signals, cron schedules and a web console.', stack: ['Go', 'PostgreSQL', 'Docker'] },
      { name: 'Portcullis', repo: 'portcullis', vis: 'private', desc: 'Plugin-driven API gateway: routing, load balancing, health checks, circuit breaking, auth, Redis rate limiting, caching, hot reload and a dashboard.', stack: ['Go', 'Redis', 'Docker'] },
      { name: 'Slipway', repo: 'slipway', vis: 'private', desc: 'Self-hosted PaaS: git push to deploy any app to your own server, with automatic HTTPS, zero-downtime releases, rollbacks and one-click databases.', stack: ['Go', 'Docker', 'Caddy'] },
      { name: 'Sightline', repo: 'sightline', vis: 'private', desc: 'Self-hosted OpenTelemetry observability: traces, logs, metrics, service map and alerts in one binary, on ClickHouse or SQLite.', stack: ['Go', 'OpenTelemetry', 'ClickHouse'] },
      { name: 'Basalt', repo: 'basalt', vis: 'private', desc: 'Open backend on Postgres: auth, instant REST API, realtime, file storage and an admin dashboard in one self-hosted server.', stack: ['TypeScript', 'PostgreSQL', 'WebSockets'] },
      { name: 'Vexil', repo: 'vexil', vis: 'private', desc: 'Feature flags and A/B experiments: targeting rules, percentage rollouts, live SSE updates, TypeScript and Python SDKs and a dashboard.', stack: ['Go', 'SSE', 'TypeScript', 'Python'] },
      { name: 'AgentOS', repo: 'agentos', vis: 'public', desc: 'Multi-agent AI orchestration platform: agents plan, hand off and use tools, with background jobs and vector memory.', stack: ['LangGraph', 'FastAPI', 'Celery', 'pgvector', 'React'] },
      { name: 'SentinelX', repo: 'sentinelx', vis: 'public', desc: 'Defensive AI-powered SOC/SIEM: ingests security events, flags anomalies with ML and drives analyst triage.', stack: ['FastAPI', 'Kafka', 'PostgreSQL', 'ML', 'React'] },
      { name: 'FinGuard', repo: 'finguard', vis: 'public', desc: 'Real-time fraud detection and risk scoring over a transaction stream, with an analyst dashboard.', stack: ['FastAPI', 'Kafka', 'ML', 'React'] },
      { name: 'DataPulse', repo: 'datapulse', vis: 'public', desc: 'Real-time data engineering platform: streaming ETL, orchestrated pipelines and an analytics layer.', stack: ['Kafka', 'Spark', 'Airflow', 'MinIO', 'DuckDB'] },
      { name: 'CloudOps', repo: 'cloudops', vis: 'public', desc: 'Cloud infrastructure and DevOps observability platform for services, deployments and incidents.', stack: ['Python', 'FastAPI', 'React'] },
      { name: 'QueryX', repo: 'queryx', vis: 'public', desc: 'PostgreSQL performance intelligence: finds slow queries and explains how to fix them.', stack: ['Python', 'PostgreSQL'] },
      { name: 'Quarry', repo: 'quarry', vis: 'private', wip: true, desc: 'Production RAG over internal docs: hybrid dense + BM25 search, reranking, GraphRAG and grounded answers with checked citations.', stack: ['Python', 'RAG', 'GraphRAG', 'LLMs'] },
    ],
  },
  {
    id: 'Tier 03', title: 'Full-stack products', note: 'Complete apps, auth to payments',
    items: [
      { name: 'WorkSpace Pro', repo: 'workspace-pro', vis: 'public', desc: 'Team workspace SaaS with subscriptions and Razorpay payments.', stack: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Razorpay'] },
      { name: 'CareerBridge', repo: 'careerbridge', vis: 'public', desc: 'Job portal with an applicant tracking system for recruiters and candidates.', stack: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'] },
      { name: 'ConnectSphere', repo: 'connectsphere', vis: 'public', desc: 'Real-time chat and calling platform.', stack: ['React', 'Socket.IO', 'Express', 'PostgreSQL', 'Redis'] },
      { name: 'LinkNova', repo: 'linknova', vis: 'public', desc: 'URL shortener with link analytics, as a SaaS.', stack: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Redis'] },
      { name: 'BlogSphere', repo: 'blogsphere', vis: 'public', desc: 'Blogging and publishing platform: rich editor, editorial review, full-text search, analytics, moderation, newsletter and live notifications.', stack: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL'] },
      { name: 'Electronic Ecommerce Store', repo: 'Electronic-Ecommerce-Store', vis: 'public', live: 'https://electronic-ecommerce-store-pearl.vercel.app', desc: 'Electronics store with catalogue, cart and checkout flow.', stack: ['MongoDB', 'Express', 'React', 'Node.js'] },
      { name: 'SocialHub', repo: 'SocialHub', vis: 'public', desc: 'Social media app with auth, posts, image uploads, likes, comments, profiles and follows.', stack: ['React', 'Node.js', 'Express', 'MongoDB'] },
      { name: 'EduInsight AI', repo: 'eduinsight-ai', vis: 'public', desc: 'AI-powered student academic performance prediction and analytics.', stack: ['Python', 'ML'] },
    ],
  },
  {
    id: 'Tier 04', title: 'Developer tools & apps', note: 'Small, sharp, shippable',
    items: [
      { name: 'DebtLens', repo: 'debtlens', vis: 'private', desc: 'VS Code extension that shows every TODO/FIXME with its real age from git blame, a debt score, owners and a shareable report.', stack: ['TypeScript', 'VS Code API'] },
      { name: 'EnvGuard', repo: 'envguard', vis: 'private', desc: 'Keeps .env files honest: typed schema validation, drift checks and secret scanning, as one static binary.', stack: ['Go', 'CLI'] },
      { name: 'GitSight', repo: 'gitsight', vis: 'private', desc: 'Finds risky code from git history: hotspots, bus factor, knowledge risk and hidden coupling, with an HTML report.', stack: ['Python', 'CLI'] },
      { name: 'Hookline', repo: 'hookline', vis: 'private', desc: 'Local-first webhook catcher: inspect, verify signatures, mock, forward and replay requests.', stack: ['TypeScript', 'React', 'Node.js'] },
      { name: 'Daystack', repo: 'daystack', vis: 'private', desc: 'Private habit tracker for iOS and Android.', stack: ['Expo', 'React Native', 'TypeScript'] },
      { name: 'Glowshot', repo: 'glowshot', vis: 'private', desc: 'Paste a screenshot, get a share-ready image, all in the browser.', stack: ['HTML', 'Canvas', 'JavaScript'] },
    ],
  },
  {
    id: 'Tier 05', title: 'AI, ML & data science', note: 'Models, NLP and analysis',
    items: [
      { name: 'AI Resume Analyzer', repo: 'AI-RESUME-ANALYZER', vis: 'public', desc: 'Scores resumes with AI agent concepts, suggests improvements, answers questions in a chatbot and exports reports.', stack: ['Python', 'LLMs', 'Streamlit'] },
      { name: 'Food Label Analyser', repo: 'FOOD-LABEL-ANALYSER', vis: 'public', desc: 'Reads a food label and explains its ingredients and nutrition.', stack: ['React', 'FastAPI', 'Gemini'] },
      { name: 'Hate Speech Detection', repo: 'hate-speech-detection', vis: 'public', desc: 'ML content moderation that detects harmful and offensive text (1Stop.ai internship).', stack: ['Python', 'NLP', 'scikit-learn'] },
      { name: 'Selective News Summarizer', repo: 'Selective-News-Summarizer', vis: 'public', desc: 'AI news summarizer that pulls the key points out of long articles.', stack: ['Python', 'Streamlit', 'LLMs'] },
      { name: 'GeoVision Pro', repo: 'GeoVision-Pro', vis: 'private', desc: 'Location services app: search, weather, Google Maps, history, favourites and nearby places.', stack: ['Python', 'Streamlit', 'Maps API'] },
      { name: 'Stock Predictor', repo: 'python-stock-predictor', vis: 'public', desc: 'Predicts stock price movement from historical data.', stack: ['Python', 'ML'] },
      { name: 'Loan Prediction', repo: 'loan-ml-project', vis: 'public', desc: 'Loan approval prediction with logistic regression, preprocessing, encoding and evaluation.', stack: ['Python', 'scikit-learn'] },
      { name: 'COVID-19 Analysis', repo: 'covid-project', vis: 'public', desc: 'Data cleaning, aggregation and visualization of COVID-19 data (iStudio internship).', stack: ['Pandas', 'NumPy', 'Seaborn'] },
      { name: 'Titanic Survival Prediction', repo: 'Titanic-Survival-Prediction', vis: 'public', desc: 'Survival prediction on the Titanic dataset.', stack: ['Python', 'ML'] },
      { name: 'DNA Sequence Matcher', repo: 'dna-sequence-matcher', vis: 'public', desc: 'Bioinformatics pattern matching with Rabin-Karp and real-time visualization.', stack: ['Python', 'Algorithms'] },
      { name: 'Plagiarism Detector', repo: 'plagiarism-detector', vis: 'public', desc: 'Compares texts with Rabin-Karp, highlights matches and generates reports.', stack: ['Python', 'Streamlit'] },
      { name: '8-Queens AI Solver', repo: '8-queens-ai-solver', vis: 'public', desc: 'Backtracking solver with interactive visualization and difficulty levels.', stack: ['Python', 'AI search'] },
    ],
  },
  {
    id: 'Tier 06', title: 'Management systems & Python apps', note: 'Databases and CRUD done properly', layout: 'mini',
    items: [
      { name: 'Hospital Management Portal', repo: 'Hospital-Management-Portal', vis: 'public', desc: 'Patients, doctors and appointments with full CRUD.', stack: ['Python', 'SQL'] },
      { name: 'E-Court Pro', repo: 'E-Court-Pro', vis: 'public', desc: 'Case tracking with judge, lawyer, verdict and report records.', stack: ['Python', 'MySQL'] },
      { name: 'ERP System', repo: 'ERP-SYSTEM', vis: 'public', desc: 'Business operations and resource management on a relational DB.', stack: ['Python', 'DBMS'] },
      { name: 'SRM Exam Portal', repo: 'Exam-Portal', vis: 'public', desc: 'Online exams with instant results and performance tracking.', stack: ['Streamlit', 'MySQL'] },
      { name: 'Smart Notes', repo: 'Smart-Notes', vis: 'public', desc: 'Full-featured notes manager.', stack: ['Streamlit', 'MySQL'] },
      { name: 'Digital Wallet System', vis: 'none', desc: 'Simulated fintech: transfers, wallets, admin control and transaction tracking.', stack: ['Python', 'SQL'] },
      { name: 'Resume Parser', repo: 'python-resume-parser', vis: 'public', desc: 'Extracts structured fields from resumes.', stack: ['Python'] },
      { name: 'Job Tracker', repo: 'python-job-tracker', vis: 'public', desc: 'Tracks job applications in Notion.', stack: ['Python', 'Notion API'] },
      { name: 'Python Chatbot', repo: 'python-chatbot', vis: 'public', desc: 'Conversational chatbot.', stack: ['Python'] },
      { name: 'Weather App', repo: 'python-weather-app', vis: 'public', desc: 'Live weather lookup.', stack: ['Python', 'API'] },
      { name: 'CRUD Inventory', repo: 'python-crud-inventory', vis: 'public', desc: 'Inventory management with CRUD.', stack: ['Python'] },
      { name: 'File Organizer', repo: 'python-file-organizer', vis: 'public', desc: 'Sorts folders by file type automatically.', stack: ['Python'] },
      { name: 'Python Calculator', repo: 'python-calculator', vis: 'public', desc: 'Calculator application.', stack: ['Python'] },
    ],
  },
  {
    id: 'Tier 07', title: 'Internship tasks & early work', note: 'Where it started', layout: 'mini',
    items: [
      { name: 'Titanic 1 · Dataset Understanding', repo: 'Task-1-KunasaniMandeep', vis: 'private', desc: 'Exploration, structure and summary statistics.', stack: ['Pandas'] },
      { name: 'Titanic 2 · Data Cleaning', repo: 'Task-2-KunasaniMandeep', vis: 'private', desc: 'Missing values, duplicates and preprocessing.', stack: ['Pandas'] },
      { name: 'Titanic 3 · EDA', repo: 'Task-3-KunasaniMandeep', vis: 'private', desc: 'Survival trends and class analysis.', stack: ['Pandas'] },
      { name: 'Titanic 4 · Visualization', repo: 'Task-4-KunasaniMandeep', vis: 'private', desc: 'Charts and visual insights.', stack: ['Matplotlib', 'Seaborn'] },
      { name: 'Titanic 5 · Survival Model', repo: 'Task-5-KunasaniMandeep', vis: 'private', desc: 'Logistic regression and evaluation.', stack: ['scikit-learn'] },
      { name: 'Production Release Plan', repo: 'Production-App-Release-Plan', vis: 'private', desc: 'Release and deployment strategy for Smart Notes and GeoVision Pro.', stack: ['Docs'] },
      { name: 'Data Science Participation', repo: 'Participation-data-science-', vis: 'private', desc: 'Data science program work.', stack: ['Python'] },
      { name: 'Java Calculator', repo: 'CALCULATOR', vis: 'private', desc: 'Early Java calculator.', stack: ['Java'] },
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
  if (p.vis === 'public') badges.push('<span class="badge">public</span>');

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
  document.getElementById('cPublic').textContent = count(p => p.vis === 'public');
  document.getElementById('cPrivate').textContent = count(p => p.vis === 'private');
  document.getElementById('statProjects').dataset.count = ALL.length;
}

let filter = 'all', query = '';
function applyFilter() {
  let shown = 0;
  document.querySelectorAll('[data-tier]').forEach(tier => {
    let any = 0;
    tier.querySelectorAll('.card').forEach(c => {
      const okF = filter === 'all' || (filter === 'live' ? c.dataset.live === '1' : c.dataset.vis === filter);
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
