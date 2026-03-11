const PLATFORMS = [
  {
    category: "ATS / Job Boards",
    items: [
      { name: "Ashby HQ",        domain: "ashbyhq.com",              site: "site:ashbyhq.com/jobs" },
      { name: "Greenhouse",       domain: "greenhouse.io",            site: "site:greenhouse.io" },
      { name: "Lever",            domain: "lever.co",                 site: "site:lever.co" },
      { name: "Workable",         domain: "apply.workable.com",       site: "site:apply.workable.com" },
      { name: "SmartRecruiters",  domain: "jobs.smartrecruiters.com", site: "site:jobs.smartrecruiters.com" },
      { name: "BambooHR",         domain: "bamboohr.com",             site: "site:bamboohr.com/jobs" },
      { name: "Recruitee",        domain: "recruitee.com",            site: "site:recruitee.com" },
      { name: "Workday",          domain: "myworkdayjobs.com",        site: "site:myworkdayjobs.com" },
      { name: "iCIMS",            domain: "icims.com",                site: "site:careers.icims.com" },
      { name: "JazzHR",           domain: "hire.trakstar.com",        site: "site:hire.trakstar.com" },
      { name: "Pinpoint",         domain: "pinpointhq.com",           site: "site:pinpointhq.com" },
      { name: "Breezy HR",        domain: "breezy.hr",                site: "site:breezy.hr" },
      { name: "Teamtailor",       domain: "teamtailor.com",           site: "site:teamtailor.com" },
      { name: "Personio",         domain: "personio.de",              site: "site:personio.de" },
      { name: "Recruitly",        domain: "recruitly.io",             site: "site:recruitly.io" },
    ],
  },
  {
    category: "Remote-Specific Boards",
    items: [
      { name: "We Work Remotely", domain: "weworkremotely.com", site: "site:weworkremotely.com" },
      { name: "Remote.co",        domain: "remote.co",          site: "site:remote.co" },
      { name: "EuroRemote",       domain: "euroremote.eu",      site: "site:euroremote.eu" },
      { name: "Remote OK",        domain: "remoteok.com",       site: "site:remoteok.com" },
      { name: "Jobspresso",       domain: "jobspresso.co",      site: "site:jobspresso.co" },
      { name: "Himalayas",        domain: "himalayas.app",      site: "site:himalayas.app" },
      { name: "Working Nomads",   domain: "workingnomads.com",  site: "site:workingnomads.com" },
      { name: "Pangian",          domain: "pangian.com",        site: "site:pangian.com" },
    ],
  },
  {
    category: "General Job Boards",
    items: [
      { name: "LinkedIn",     domain: "linkedin.com",  site: "site:linkedin.com/jobs" },
      { name: "Indeed",       domain: "indeed.com",    site: "site:indeed.com" },
      { name: "Glassdoor",    domain: "glassdoor.com", site: "site:glassdoor.com" },
      { name: "Wellfound",    domain: "wellfound.com", site: "site:wellfound.com" },
      { name: "Otta",         domain: "otta.com",      site: "site:otta.com" },
      { name: "EuroJobs",     domain: "eurojobs.com",  site: "site:eurojobs.com" },
      { name: "Jobted",       domain: "jobted.com",    site: "site:jobted.com" },
      { name: "Moberries",    domain: "moberries.com", site: "site:moberries.com" },
      { name: "Jooble",       domain: "jooble.org",    site: "site:jooble.org" },
    ],
  },
  {
    category: "Freelance / Contract",
    items: [
      { name: "Contra",        domain: "contra.com",        site: "site:contra.com" },
      { name: "Toptal",        domain: "toptal.com",        site: "site:toptal.com" },
      { name: "Upwork",        domain: "upwork.com",        site: "site:upwork.com" },
      { name: "PeoplePerHour", domain: "peopleperhour.com", site: "site:peopleperhour.com" },
    ],
  },
  {
    category: "Tech & Startup Focused",
    items: [
      { name: "Y Combinator", domain: "workatastartup.com", site: "site:workatastartup.com" },
      { name: "Startup Jobs",  domain: "startup.jobs",      site: "site:startup.jobs" },
      { name: "Tech.eu Jobs",  domain: "tech.eu",           site: "site:tech.eu" },
      { name: "EU-Startups",   domain: "eu-startups.com",   site: "site:eu-startups.com" },
    ],
  },
];

const MEGA_SITES = [
  "ashbyhq.com","greenhouse.io","lever.co","apply.workable.com",
  "jobs.smartrecruiters.com","bamboohr.com","recruitee.com","myworkdayjobs.com",
  "teamtailor.com","breezy.hr","weworkremotely.com",
  "remoteok.com","himalayas.app","wellfound.com","otta.com",
  "contra.com","workatastartup.com"
];

let locType = "country";

function setLocType(t) {
  locType = t;
  document.querySelectorAll('#loc-toggle button').forEach((b, i) => {
    b.classList.toggle('active', ['country','continent'][i] === t);
  });
  document.getElementById('loc-country').classList.toggle('hidden', t !== 'country');
  document.getElementById('loc-continent').classList.toggle('hidden', t !== 'continent');
  rebuild();
}

// ── SECURITY: sanitize all user input before use ──────────────
// 1. Strip any HTML tags and dangerous characters from free-text fields
// 2. Date is validated against a strict YYYY-MM-DD regex
// 3. Country comes from a fixed <select> — values are whitelisted below
const ALLOWED_COUNTRIES = new Set([
  "Germany","Netherlands","UK","France","Spain","Italy","Belgium",
  "Switzerland","Austria","Ireland","Portugal","Sweden","Denmark",
  "Finland","Norway","Poland","Czech Republic","Romania","Hungary",
  "Croatia","EMEA","Europe"
]);

const ALLOWED_CONTINENTS = new Set([
  "Europe","USA","North America","Asia","Oceania"
]);

function sanitizeText(raw) {
  // Remove any character that is not alphanumeric, space, hyphen, slash or dot
  // This covers all legitimate job titles while blocking <script>, quotes, etc.
  return raw.replace(/[^a-zA-Z0-9 \-\/\.]/g, '').trim().slice(0, 80) || "writer";
}

function sanitizeDate(raw) {
  return /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : "2026-03-01";
}

function sanitizeCountry(raw) {
  return ALLOWED_COUNTRIES.has(raw) ? raw : "Europe";
}

function sanitizeContinent(raw) {
  return ALLOWED_CONTINENTS.has(raw) ? raw : "Europe";
}

function getRole()      { return sanitizeText(document.getElementById('inp-role').value); }
function getDate()      { return sanitizeDate(document.getElementById('inp-date').value); }
function getCountry()   { return sanitizeCountry(document.getElementById('loc-country').value); }
function getContinent() { return sanitizeContinent(document.getElementById('loc-continent').value); }

function locationClause() {
  if (locType === 'country')   return `("remote" OR "${getCountry()}")`;
  if (locType === 'continent') return `("remote" OR "${getContinent()}")`;
  return '"remote"';
}

function buildDork(site) {
  return `${site} "${getRole()}" ${locationClause()} after:${getDate()}`;
}

function buildMega() {
  const sites = MEGA_SITES.map(s => `site:${s}`).join(' OR ');
  return `"${getRole()}" ${locationClause()} after:${getDate()} (${sites})`;
}

function setRole(r) {
  document.getElementById('inp-role').value = r;
  rebuild();
}

function setDate(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  document.getElementById('inp-date').value = d.toISOString().slice(0,10);
  rebuild();
}

function rebuild() {
  document.getElementById('preview-text').textContent = buildMega();
  document.querySelectorAll('.row[data-site]').forEach(row => {
    const dork = buildDork(row.dataset.site);
    row.querySelector('.row-code').textContent = dork;
    row.dataset.dork = dork;
  });
}

function flashAll() {
  rebuild();
  document.querySelectorAll('.row-code').forEach(el => {
    el.style.color = '#4ade80';
    setTimeout(() => { el.style.color = ''; }, 500);
  });
}

function searchMega() {
  window.open('https://www.google.com/search?q=' + encodeURIComponent(buildMega()), '_blank');
}

function copyMega() {
  const btn = document.getElementById('copy-mega-btn');
  navigator.clipboard.writeText(buildMega()).then(() => {
    btn.textContent = '✓ Copied!';
    setTimeout(() => { btn.textContent = '⎘ Copy Mega Dork'; }, 2000);
  });
}

function openRowDork(row) {
  window.open('https://www.google.com/search?q=' + encodeURIComponent(row.dataset.dork || buildDork(row.dataset.site)), '_blank');
}

function copyRowDork(btn, row) {
  navigator.clipboard.writeText(row.dataset.dork || buildDork(row.dataset.site)).then(() => {
    btn.textContent = '✓';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = '⎘'; btn.classList.remove('copied'); }, 2000);
  });
}

// Build tabs
const tabsEl = document.getElementById('tabs');
["all", ...PLATFORMS.map(p => p.category)].forEach(cat => {
  const btn = document.createElement('button');
  btn.className = 'tab' + (cat === 'all' ? ' active' : '');
  btn.textContent = cat;
  btn.onclick = () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.textContent === cat));
    document.querySelectorAll('.section').forEach(s => {
      s.classList.toggle('hidden', cat !== 'all' && s.dataset.category !== cat);
    });
  };
  tabsEl.appendChild(btn);
});

// Build sections
const sectionsEl = document.getElementById('sections');
PLATFORMS.forEach(section => {
  const div = document.createElement('div');
  div.className = 'section';
  div.dataset.category = section.category;

  const title = document.createElement('div');
  title.className = 'section-title';
  title.textContent = `${section.category} — ${section.items.length} sources`;
  div.appendChild(title);

  const rows = document.createElement('div');
  rows.className = 'rows';

  section.items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'row';
    row.dataset.site = item.site;
    row.dataset.dork = buildDork(item.site);

    // Safe DOM construction — no innerHTML with dynamic data
    const infoDiv = document.createElement('div');
    const nameDiv = document.createElement('div');
    nameDiv.className = 'row-name';
    nameDiv.textContent = item.name;         // textContent = safe, never parsed as HTML
    const domainDiv = document.createElement('div');
    domainDiv.className = 'row-domain';
    domainDiv.textContent = item.domain;
    infoDiv.appendChild(nameDiv);
    infoDiv.appendChild(domainDiv);

    const codeEl = document.createElement('code');
    codeEl.className = 'row-code';
    codeEl.textContent = buildDork(item.site);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'row-actions';

    const searchBtn = document.createElement('button');
    searchBtn.className = 'icon-btn';
    searchBtn.title = 'Search Google';
    searchBtn.textContent = '↗';
    searchBtn.addEventListener('click', () => openRowDork(row));

    const copyBtn = document.createElement('button');
    copyBtn.className = 'icon-btn';
    copyBtn.title = 'Copy';
    copyBtn.textContent = '⎘';
    copyBtn.addEventListener('click', () => copyRowDork(copyBtn, row));

    actionsDiv.appendChild(searchBtn);
    actionsDiv.appendChild(copyBtn);
    row.appendChild(infoDiv);
    row.appendChild(codeEl);
    row.appendChild(actionsDiv);
    rows.appendChild(row);
  });

  div.appendChild(rows);
  sectionsEl.appendChild(div);
});

const total = PLATFORMS.reduce((a,b) => a + b.items.length, 0);
document.getElementById('count-label').textContent =
  `${total} platforms · ${PLATFORMS.length} categories · customize role & location above`;

rebuild();