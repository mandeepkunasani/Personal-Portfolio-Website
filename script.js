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
      { name: 'Margadarsi One', feature: true, problem: 'A real school needed one place for parents, staff and admissions, and a way to see where every bus is.', built: "Built the school's public website and ERP: admissions and enquiries, fees, holidays and events, role-based portals for parents, staff and directors, and live GPS bus tracking with stop alerts.", shot: 'shots/margadarsi-one.webp', repo: 'margadarsi-one', vis: 'public', live: 'https://margadarsi-one.onrender.com',
        desc: 'Official website and school ERP for Margadarsi High School, Bantumilli: admissions, academics, fees and holidays, with parent, staff and director portals and live GPS bus tracking.',
        stack: ['Python', 'PostgreSQL', 'Neon', 'Render', 'GPS'] },
      { name: 'AquaSmart', feature: true, problem: 'Fish and shrimp farmers need to know their pond\'s water quality all day, not only when they walk out to check it.', built: 'Built an AI + IoT platform: ESP32 sensors over MQTT, live water quality, dissolved-oxygen forecasting, automatic aerator control with local fail-safes, camera monitoring, and links to technicians, labs and feed suppliers.', shot: 'shots/aquasmart.webp', repo: 'AquaSmart', vis: 'public', live: 'https://aquasmart-5j58.onrender.com',
        desc: 'AI + IoT aquaculture platform for fish and shrimp farmers: water-quality monitoring, early alerts, camera monitoring and automated aerator control, connecting farmers with technicians, labs and feed suppliers.',
        stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'ESP32', 'ML'] },
      { name: 'WorkSpace Pro', feature: true, problem: 'Small Indian teams need project boards and chat, billed in rupees the way they already pay.', built: 'Built a team SaaS with shared workspaces, Kanban boards, real-time chat, roles and an activity log, plus monthly and yearly plans through Razorpay with UPI, cards, netbanking and GST-ready invoices.', shot: 'shots/workspace-pro.webp', repo: 'workspace-pro', vis: 'public', live: 'https://workspace-pro-mandeep.netlify.app',
        desc: 'Team workspace SaaS: shared workspaces, Kanban boards and real-time chat, with rupee plans through Razorpay (UPI, cards, netbanking) and GST-ready invoices.',
        stack: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Razorpay'] },
      { name: 'FoodDE', shot: 'shots/foodde.webp', repo: 'FOOD-LABEL-ANALYSER', vis: 'public', live: 'https://foodde-mandeep.netlify.app',
        desc: 'Snap a food label and get a 0 to 100 health score with every point explained, allergen and diet warnings, and an AI nutritionist chat.',
        stack: ['React', 'FastAPI', 'Gemini'] },
      { name: 'LinkNova', shot: 'shots/linknova.webp', repo: 'linknova', vis: 'public', live: 'https://linknova-mandeep.netlify.app',
        desc: 'Link management SaaS: branded short links, QR codes, campaigns with UTM tagging, privacy-first analytics, custom domains and a developer API.',
        stack: ['React', 'Express', 'Prisma', 'PostgreSQL', 'Redis'] },
      { name: 'ConnectSphere', shot: 'shots/connectsphere.webp', repo: 'connectsphere', vis: 'public', live: 'https://connectsphere-mandeep.netlify.app',
        desc: 'Real-time messaging: chats, groups, voice notes, stories and WebRTC voice and video calls, with read receipts and privacy controls.',
        stack: ['React', 'Socket.IO', 'Express', 'PostgreSQL', 'Redis'] },
      { name: 'EduInsight AI', shot: 'shots/eduinsight.webp', repo: 'eduinsight-ai', vis: 'public', live: 'https://eduinsight-mandeep.netlify.app',
        desc: 'Student performance analytics with transparent ML: K-Means, GMM and Ward clustering, PCA, and a from-scratch Hidden Markov Model in NumPy.',
        stack: ['React', 'FastAPI', 'NumPy', 'scikit-learn'] },
      { name: 'SmartVision AI', shot: 'shots/smartvision.webp', repo: 'SmartVision-AI', vis: 'public', live: 'https://smartvision-ai-r8ys.onrender.com',
        desc: 'Face-recognition attendance system with a YOLO model and backend database, built like a real college system to stop proxy attendance.',
        stack: ['Python', 'YOLO', 'Java', 'Computer Vision'] },
      { name: 'CareerBridge', shot: 'shots/careerbridge.webp', repo: 'careerbridge', vis: 'public', live: 'https://careerbridge-mandeep.netlify.app',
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
  const shot = p.shot ? `<div class="shot"><div class="shot__bar"><i></i><i></i><i></i></div><img src="${esc(p.shot)}" alt="${esc(p.name)} live site" loading="lazy" width="800" height="500"></div>` : '';
  return `
    <article class="card glass ${layout === 'flag' ? 'card--flag' : ''}" data-vis="${p.vis}" data-live="${p.live ? 1 : 0}"
      data-q="${esc((p.name + ' ' + (p.repo || '') + ' ' + p.stack.join(' ') + ' ' + p.desc).toLowerCase())}">
      ${shot}
      <div class="card__top"><span class="card__rank">#${pad(p.rank)}</span><div class="badges">${badges.join('')}</div></div>
      <h4>${esc(p.name)}</h4>
      <p>${esc(p.desc)}</p>
      <div class="chips">${stack.map(s => `<i>${esc(s)}</i>`).join('')}</div>
      <div class="card__links">${links.join('')}</div>
    </article>`;
}

function renderFeatured() {
  const items = ALL.filter(p => p.feature);
  document.getElementById('featured').innerHTML = items.map((p, i) => `
    <article class="feat reveal ${i % 2 ? 'feat--flip' : ''}">
      <a class="feat__media" href="${esc(p.live)}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)} live">
        <div class="shot shot--big"><div class="shot__bar"><i></i><i></i><i></i><span>${esc(p.live.replace('https://', ''))}</span></div>
        <img src="${esc(p.shot)}" alt="${esc(p.name)} live site" loading="lazy" width="800" height="500"></div>
      </a>
      <div class="feat__body">
        <span class="feat__no mono">Featured · 0${i + 1}</span>
        <h3>${esc(p.name)}</h3>
        <dl>
          <dt class="mono">The problem</dt><dd>${esc(p.problem)}</dd>
          <dt class="mono">What I built</dt><dd>${esc(p.built)}</dd>
        </dl>
        <div class="chips">${p.stack.map(s => `<i>${esc(s)}</i>`).join('')}</div>
        <div class="feat__links mono">
          <a href="${esc(p.live)}" target="_blank" rel="noopener">Live site ↗</a>
          <a href="${GH}${esc(p.repo)}" target="_blank" rel="noopener">Code ↗</a>
        </div>
      </div>
    </article>`).join('');
}

function renderProjects() {
  renderFeatured();
  const root = document.getElementById('tiers');
  root.innerHTML = TIERS.map(t => `
    <div class="tier" data-tier>
      <div class="tier__head reveal">
        <span class="tier__id">// ${esc(t.id)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.note)} · ${t.items.filter(p => !p.feature).length}${t.items.some(p => p.feature) ? ' more' : ''}</p>
      </div>
      <div class="${t.layout === 'mini' ? 'mini' : t.layout === 'flag' ? 'grid grid--flag' : 'grid'}">
        ${t.items.filter(p => !p.feature).map(p => card(p, t.layout)).join('')}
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
  const steps = ['loading', 'projects', 'experience', 'research', 'welcome'];
  const total = 1400; let start = null, stopped = false;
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
  const words = ['intelligent', 'reliable', 'real-time', 'scalable'];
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

/* ---------- voice (shared) ---------- */
const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let voicePick = null;
function pickVoice() {
  if (!synth) return null;
  const vs = synth.getVoices();
  return vs.find(v => /en-IN/i.test(v.lang) && /male|ravi|prabhat|rishi/i.test(v.name))
    || vs.find(v => /en-IN/i.test(v.lang))
    || vs.find(v => /en-GB|en-US/i.test(v.lang) && /daniel|google uk english male|alex|david|male/i.test(v.name))
    || vs.find(v => /^en/i.test(v.lang)) || null;
}
if (synth) { voicePick = pickVoice(); synth.addEventListener && synth.addEventListener('voiceschanged', () => { voicePick = pickVoice(); }); }
function speak(text, onEnd) {
  if (!synth) { onEnd && onEnd(); return null; }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
  if (voicePick) u.voice = voicePick;
  u.lang = (voicePick && voicePick.lang) || 'en-IN'; u.rate = 1; u.pitch = 1;
  u.onend = u.onerror = () => onEnd && onEnd();
  synth.speak(u);
  return u;
}

/* ---------- voice intro ---------- */
const INTRO = "Hi, I'm Mandeep Kunasani, a computer science student at SRM Institute of Science and Technology in Chennai. " +
  "I build AI and full-stack products, from an AI and IoT platform for fish and shrimp farmers, to a live school website and ERP with GPS bus tracking. " +
  "Fourteen of my projects are live, I've completed five internships, and my research abstract on cooling for AI data centers was accepted at ITherm 2027. " +
  "I'm open to internships and software engineering roles. Thanks for visiting, and feel free to download my résumé or say hello.";
function initVoiceIntro() {
  const btn = document.getElementById('voiceIntro'), label = document.getElementById('voiceLabel');
  if (!btn) return;
  if (!synth) { btn.hidden = true; return; }
  const stop = () => { btn.classList.remove('is-playing'); btn.setAttribute('aria-pressed', 'false'); label.textContent = 'Hear my 30-second intro'; };
  btn.addEventListener('click', () => {
    if (btn.classList.contains('is-playing')) { synth.cancel(); stop(); return; }
    btn.classList.add('is-playing'); btn.setAttribute('aria-pressed', 'true'); label.textContent = 'Playing · tap to stop';
    speak(INTRO, stop);
  });
}

/* ---------- AI assistant (runs in the browser, no API key) ---------- */
const FACTS = {
  email: 'mandeepkunasani@gmail.com', phone: '+91 95734 62444', wa: 'https://wa.me/919573462444',
  li: 'https://www.linkedin.com/in/mandeep-kunasani-049171403', gh: 'https://github.com/mandeepkunasani',
};
const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ').replace(/\s+/g, ' ').trim();

const GENERIC = new Set(['system', 'portal', 'python', 'smart', 'management', 'analysis', 'store', 'notes', 'tracker', 'electronic', 'digital', 'resume', 'chatbot', 'calculator']);
function byStack(q) {
  const n = ' ' + norm(q) + ' ';
  if (!/(project|use|using|built|with|work)/.test(n)) return '';
  const terms = [...new Set(ALL.flatMap(p => p.stack))].filter(t => t.length > 1 && n.includes(' ' + norm(t) + ' '));
  if (!terms.length) return '';
  const hits = ALL.filter(p => p.stack.some(t => terms.includes(t)));
  return `Projects using <b>${terms.map(esc).join(', ')}</b>:<ul>${hits.slice(0, 8).map(p => `<li>${p.live ? link(p.live, esc(p.name)) : esc(p.name)}</li>`).join('')}</ul>${hits.length > 8 ? `…and ${hits.length - 8} more in Projects.` : ''}`;
}
function projectByName(q) {
  const n = norm(q);
  return ALL.find(p => n.includes(norm(p.name))) ||
    ALL.find(p => norm(p.name).split(' ').filter(w => w.length > 3 && !GENERIC.has(w)).some(w => n.split(' ').includes(w)) && (/project|tell|about|what is|explain|how|show|link|live/.test(n) || n.split(' ').length <= 3));
}
function projectAnswer(p) {
  const parts = [`<b>${esc(p.name)}</b>: ${esc(p.built || p.desc)}`];
  parts.push(`Stack: ${p.stack.map(esc).join(', ')}.`);
  const l = [];
  if (p.live) l.push(link(p.live, 'Open the live site'));
  if (p.vis === 'public') l.push(link(GH + p.repo, 'See the code'));
  if (l.length) parts.push(l.join(' · '));
  return parts.join('<br>');
}

const INTENTS = [
  { k: /\b(hi|hello|hey|namaste|good (morning|evening|afternoon))\b/, a: () => "Hi! I'm Mandeep's assistant. Ask me about his projects, skills, internships, research, or how to hire him." },
  { k: /(hire|hiring|available|availability|open to|job|role|intern(ship)? (for|role)|opportunit|recruit|notice)/, a: () => `Mandeep is <b>open to internships and SDE roles</b>. The fastest ways to reach him:<ul><li>Email: <a href="mailto:${FACTS.email}?subject=Opportunity%20for%20Mandeep">${FACTS.email}</a></li><li>Phone or WhatsApp: ${link(FACTS.wa, FACTS.phone)}</li><li><a href="Mandeep_Kunasani_Resume.pdf" download>Download his résumé (PDF)</a></li></ul>` },
  { k: /(resume|cv|bio ?data)/, a: () => `Here's his résumé: <a href="Mandeep_Kunasani_Resume.pdf" download>Mandeep_Kunasani_Resume.pdf</a>. It has his projects, internships, education and skills.` },
  { k: /(contact|email|mail|phone|number|call|whatsapp|reach|linkedin)/, a: () => `You can reach Mandeep at:<ul><li>Email: <a href="mailto:${FACTS.email}">${FACTS.email}</a></li><li>Phone / WhatsApp: ${link(FACTS.wa, FACTS.phone)}</li><li>${link(FACTS.li, 'LinkedIn')} · ${link(FACTS.gh, 'GitHub')}</li></ul>` },
  { k: /(github|repo|source code|code base)/, a: () => `His code is on ${link(FACTS.gh, 'GitHub @mandeepkunasani')}. ${ALL.filter(p => p.vis === 'public').length} of the projects here link straight to their repositories.` },
  { k: /(internship|intern|experience|worked|work history|company|companies)/, a: () => `Mandeep has completed <b>five internships</b>:<ul><li>Full Stack Development, CodeAlpha (virtual, Jun–Jul 2026)</li><li>Web Development, Yinolite Solution (Jun–Jul 2026)</li><li>Data Science &amp; Web Development, iStudio (Feb–May 2026)</li><li>Data Science, Skillumni</li><li>Data Science, OneStop AI, an IIT program (Mar–Apr 2025)</li></ul>` },
  { k: /(research|paper|itherm|publication|cooling|data cent)/, a: () => `His research, <b>Workload-Aware Predictive Control of Liquid Cooling Systems for AI Data Centers</b>, forecasts GPU workload with an LSTM and cools ahead of the heat. The <b>abstract was accepted at ITherm 2027</b>, and the full paper is in preparation.` },
  { k: /(education|college|university|degree|cgpa|gpa|marks|grade|srm|school|study|studying|graduat)/, a: () => `Mandeep studies <b>B.Tech Computer Science and Engineering at SRM Institute of Science and Technology, Chennai</b> (2024–2028) with a <b>CGPA of 8.7/10</b>. Class XII: 85%. Class X: 91.2%.` },
  { k: /(skill|stack|tech|language|framework|tools?|know|good at|expert)/, a: () => `His main skills:<ul><li><b>AI/ML</b>: Python, PyTorch, scikit-learn, YOLO, LSTM, NLP, LLMs and RAG</li><li><b>Backend</b>: FastAPI, Express, Go, PostgreSQL, MySQL, Redis, Kafka</li><li><b>Frontend</b>: React, TypeScript, JavaScript, Streamlit, Expo</li><li><b>Deploy</b>: Render, Vercel, Netlify, Neon, Docker, Git</li><li><b>Also</b>: Java, C, C++</li></ul>` },
  { k: /(best|top|favou?rite|proud|biggest|main|featured|highlight|show me)/, a: () => `The three I'd show first:<ul>${ALL.filter(p => p.feature).map(p => `<li><b>${esc(p.name)}</b>: ${esc(p.desc)} ${link(p.live, 'Live')}</li>`).join('')}</ul>` },
  { k: /(live|deployed|demo|link|website|site)/, a: () => `<b>${ALL.filter(p => p.live).length} projects are live.</b> The top five:<ul>${ALL.filter(p => p.live).slice(0, 5).map(p => `<li>${link(p.live, esc(p.name))}</li>`).join('')}</ul>Use the "Live demo" filter in Projects to see them all.` },
  { k: /(ai|ml|machine learning|deep learning|computer vision|nlp|model)/, a: () => `AI/ML work includes ${['AquaSmart', 'SmartVision AI', 'EduInsight AI', 'FoodDE', 'SentinelX', 'FinGuard', 'AgentOS'].join(', ')}, plus his ITherm 2027 research on LSTM-driven cooling. Ask me about any of them by name.` },
  { k: /(project|built|build|made|portfolio|work)/, a: () => `Mandeep has shipped <b>${ALL.length} projects</b> here, ${ALL.filter(p => p.live).length} of them live. Highlights: Margadarsi One (school website + ERP with GPS buses), AquaSmart (AI + IoT aquaculture) and WorkSpace Pro (team SaaS with Razorpay). Ask me about any project by name.` },
  { k: /(where|location|located|based|city|from)/, a: () => `He's based in <b>Chennai, India</b>.` },
  { k: /(who|about|yourself|introduce|tell me about (him|mandeep))/, a: () => `Mandeep Kunasani is an <b>AI and full-stack developer</b> and B.Tech CSE student at SRM IST, Chennai (CGPA 8.7). He has ${ALL.filter(p => p.live).length} live projects, five completed internships and an ITherm 2027 abstract accepted. Tap "Hear my intro" at the top for a quick voice introduction.` },
  { k: /(thank|thanks|great|awesome|cool|nice)/, a: () => "Glad that helped! Anything else you'd like to know about Mandeep?" },
];
function answer(q) {
  const n = norm(q);
  const p = projectByName(q);
  if (p) return projectAnswer(p);
  const st = byStack(q);
  if (st) return st;
  const hit = INTENTS.find(x => x.k.test(n));
  if (hit) return hit.a();
  return `I'm not sure about that one. I can tell you about Mandeep's projects, skills, internships, research and how to hire him. For anything else, email <a href="mailto:${FACTS.email}">${FACTS.email}</a>.`;
}
function initBot() {
  const fab = document.getElementById('botFab'), bot = document.getElementById('bot'), log = document.getElementById('botLog');
  const form = document.getElementById('botForm'), input = document.getElementById('botInput');
  const sugg = document.getElementById('botSugg'), speakBtn = document.getElementById('botSpeak'), mic = document.getElementById('botMic');
  let readAloud = false, greeted = false;
  const add = (html, who) => {
    const m = document.createElement('div'); m.className = 'msg msg--' + who;
    if (who === 'me') m.textContent = html; else m.innerHTML = html;
    log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
  };
  const reply = q => {
    const t = document.createElement('div'); t.className = 'msg msg--bot typing'; t.innerHTML = '<i></i><i></i><i></i>';
    log.appendChild(t); log.scrollTop = log.scrollHeight;
    setTimeout(() => { t.remove(); const a = answer(q); add(a, 'bot'); if (readAloud) speak(a); }, 420 + Math.random() * 380);
  };
  const ask = q => { q = q.trim(); if (!q) return; add(q, 'me'); reply(q); };
  const open = () => {
    bot.classList.add('is-open'); bot.setAttribute('aria-hidden', 'false'); fab.classList.add('is-hidden'); fab.setAttribute('aria-expanded', 'true');
    if (!greeted) { greeted = true; add("Hi! I'm Mandeep's AI assistant. Ask me about his projects, skills, internships or how to hire him. You can type, or tap the mic and ask out loud.", 'bot'); }
    setTimeout(() => input.focus(), 250);
  };
  const close = () => {
    bot.classList.remove('is-open'); bot.setAttribute('aria-hidden', 'true'); fab.classList.remove('is-hidden'); fab.setAttribute('aria-expanded', 'false');
    if (synth) synth.cancel();
  };
  fab.addEventListener('click', open);
  document.getElementById('botClose').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && bot.classList.contains('is-open')) close(); });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; });
  ['Is he open to work?', 'Show his best projects', 'What are his skills?', 'Internships', 'Research', 'Download résumé', 'How do I contact him?']
    .forEach(s => { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.addEventListener('click', () => ask(s)); sugg.appendChild(b); });

  if (!synth) speakBtn.hidden = true;
  speakBtn.addEventListener('click', () => {
    readAloud = !readAloud; speakBtn.classList.toggle('is-on', readAloud); speakBtn.setAttribute('aria-pressed', readAloud);
    if (!readAloud && synth) synth.cancel();
    showToast(readAloud ? 'Answers will be read aloud' : 'Read aloud is off');
  });

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { mic.hidden = true; return; }
  const rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = true; rec.maxAlternatives = 1;
  let listening = false;
  rec.onresult = e => {
    const r = e.results[e.results.length - 1]; input.value = r[0].transcript;
    if (r.isFinal) { if (!readAloud) { readAloud = true; speakBtn.classList.add('is-on'); speakBtn.setAttribute('aria-pressed', true); } ask(input.value); input.value = ''; }
  };
  rec.onend = () => { listening = false; mic.classList.remove('is-listening'); input.placeholder = 'Ask me anything about Mandeep…'; };
  rec.onerror = () => { rec.onend(); showToast('Voice input is not available here. Please type instead.'); };
  mic.addEventListener('click', () => {
    if (listening) { rec.stop(); return; }
    try { rec.start(); listening = true; mic.classList.add('is-listening'); input.placeholder = 'Listening…'; if (synth) synth.cancel(); }
    catch (e) { showToast('Voice input is not available here. Please type instead.'); }
  });
}

/* ---------- toast ---------- */
const toast = document.getElementById('toast');
function showToast(msg) { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(showToast.t); showToast.t = setTimeout(() => toast.classList.remove('is-on'), 2200); }

/* ---------- init ---------- */
renderProjects();
renderMarquee();
document.getElementById('statLive').dataset.count = ALL.filter(p => p.live).length;
initVoiceIntro();
initBot();

document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(x => x.classList.remove('is-on'));
  b.classList.add('is-on'); filter = b.dataset.filter; applyFilter();
}));
document.getElementById('search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); applyFilter(); });

boot(() => {
  requestAnimationFrame(() => document.body.classList.add('is-ready'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.grid, .mini, .nodes, .acts, .edu').forEach(g => {
    [...g.children].forEach((c, i) => { c.style.transitionDelay = (i % 3) * 90 + 'ms'; });
  });
  document.querySelectorAll('.reveal, .card').forEach(el => { if (el.classList.contains('card')) el.classList.add('reveal'); io.observe(el); });

  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { countUp(e.target); so.unobserve(e.target); }
  }));
  document.querySelectorAll('[data-count]').forEach(el => so.observe(el));
  typed();
});

/* nav: scrolled state, progress bar, active link, section rail, mobile menu */
const nav = document.getElementById('nav'), prog = document.getElementById('progress'), rail = document.getElementById('rail');
const links = [...document.querySelectorAll('.nav__links a')];
const railLinks = [...rail.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const hero = document.querySelector('.hero');
let lastY = scrollY;
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle('is-scrolled', y > 20);
  if (!nav.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > lastY && y > 500);
  lastY = y;
  prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  let cur = -1;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  links.forEach((a, i) => a.classList.toggle('is-active', i === cur));
  railLinks.forEach((a, i) => a.classList.toggle('is-active', i === cur));
  rail.classList.toggle('is-on', y > hero.offsetHeight * .7);
  rail.classList.toggle('on-light', cur >= 0 && /section--(light|paper)/.test(sections[cur].className));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});
links.forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }));

/* copy email */
document.getElementById('copyEmail').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('mandeepkunasani@gmail.com'); showToast('Email copied: mandeepkunasani@gmail.com'); }
  catch (e) { showToast('mandeepkunasani@gmail.com'); }
});

/* live clock, Chennai time */
const clock = document.getElementById('clock');
const fmt = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
const tickClock = () => { clock.textContent = `Chennai · ${fmt.format(new Date())} IST`; };
tickClock(); setInterval(tickClock, 15000);

console.log('%cMandeep Kunasani', 'font:italic 20px serif;color:#e9a24c', '\nDeveloped by Mandeep Kunasani · mandeepkunasani@gmail.com · 9573462444');
