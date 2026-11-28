/* ==========================================================================
   Murthu's Assistant (floating chat widget)
   · Runs fully in the browser: no API key, no server, nothing is sent anywhere.
   · Answers from window.PORTFOLIO (data.js) plus the FACTS block below.
   · Understands English, Telugu-English ("Tenglish") and Telugu script.
   · Tolerates typos. Anything it cannot answer goes to WhatsApp, never guessed.
   ========================================================================== */
(() => {
  'use strict';
  if (window.__botLoaded) return; window.__botLoaded = true;

  const BOT = "Murthu's Assistant";
  const D = window.PORTFOLIO || {};
  D.projects = D.projects || []; D.skills = D.skills || []; D.certs = D.certs || []; D.cases = D.cases || [];
  const C = D.contact || {};
  const FACTS = {
    name: 'Murthujavali Pinjari (Murthu)',
    email: 'luckymurthu@gmail.com',
    phone: '+91 91008 50087',
    wa: 'https://wa.me/' + (C.whatsapp || '919100850087'),
    resume: 'Murthujavali_Pinjari_ERPNext_Frappe.pdf',
    linkedin: C.linkedin || 'https://www.linkedin.com/in/murthujavali-pinjari18/',
    github: C.github || 'https://github.com/PinjariMurthujavali',
    youtube: C.youtube || 'https://www.youtube.com/@Syntaxsolver-u5m'
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pick = (a) => a[(Math.random() * a.length) | 0];
  const LVL = { 3: 'core expertise', 2: 'production experience', 1: 'working knowledge' };
  const fx = () => window.__fx || null;
  const safe = (fn) => { try { return fn(); } catch (e) { return null; } };

  /* tiny markdown: **bold**, [text](url), line breaks */
  const md = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+|tel:[^)\s]+|[A-Za-z0-9_./#-]+\.pdf)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\n/g, '<br>');

  /* ---------- language ---------- */
  const TE = new Set('gurinchi gurinchii cheppu chepu cheppandi enti ela evaru nuvvu meeru mee naku kavali undi unda ledu emi emaina ante broo bro ra chey chesav chesaru ekkada eppudu anni vachu telusu telsa cheyali cheyyi inka kuda cheppara adugu enduku ekkada em nenu mana vaadu atanu ayana'.split(' '));
  const isTe = (q) => /[\u0C00-\u0C7F]/.test(q) || q.split(/\s+/).some((w) => TE.has(w));
  const tok = (s) => s.toLowerCase().replace(/[^a-z0-9.+# ]/g, ' ').split(/\s+/).filter(Boolean);
  const STOP = new Set('the a an is are of to for in on and or with me my you your do does did can could tell about what whats how who please give show any some i it this that he his him'.split(' '));

  /* typo tolerance: edit distance <= 1 (words 5+), <= 2 (words 8+) */
  const lev = (a, b) => {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const m = []; for (let i = 0; i <= a.length; i++) m[i] = [i];
    for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  };
  const near = (w, k) => w.length >= 5 && lev(w, k) <= (w.length >= 8 ? 2 : 1);

  /* ---------- knowledge helpers ---------- */
  const names = (cat) => D.projects.filter((p) => p.cat === cat).map((p) => p.title);
  const skillSummary = () => D.skills.map((g) => '**' + g.title + ':** ' + g.items.slice(0, 5).map((i) => i[1]).join(', ')).join('\n');
  const core = () => D.skills.flatMap((g) => g.items.filter((i) => i[2] === 3).map((i) => i[1])).join(', ') || 'Python, Frappe Framework, ERPNext';
  const WA = '[WhatsApp](' + FACTS.wa + ')';
  const MAIL = '[' + FACTS.email + '](mailto:' + FACTS.email + ')';
  const PITCH = '**30-second pitch**\n✅ Hospital ERP live on Frappe Cloud, **45+ clinic staff** using it\n✅ **BCRM**: custom CRM from lead to renewal\n✅ HR attendance engine: **7 rule types**, **39,000+** biometric logs, **75** employees\n✅ Leads **4 engineers**, mentors 3 juniors, owns code review and release sign-off\n✅ 🥈 Smart India Hackathon 2023, national level';

  /* ---------- intents ---------- */
  const INTENTS = [
    { id: 'greet', k: 'hi hello hey namaste namaskaram namaskar hai hii yo sup hola', a: () => pick(["Hey! 👋 I'm " + BOT + '. Ask me about skills, projects, experience, or how to reach Murthu.', 'Namaste! 🙏 What would you like to know about Murthu?']), t: () => 'Namaste! 🙏 Nenu ' + BOT + '. Skills, projects, experience, contact, em adigina cheptha.' },
    { id: 'help', label: 'What can you do?', k: 'help menu options topics commands', p: [/what can you (do|answer)|how (do|to) (i )?use/], a: () => 'I can tell you about Murthu\'s **skills, projects, experience, education, certifications, awards, availability, resume and contact**, plus how he leads teams and what he has built. Try "Why hire Murthu?" or "Tell me about the Hospital ERP".' },
    { id: 'path_hire', k: '', p: [/i'?m hiring|we are hiring|we.?re hiring|recruiter|talent|hr team|looking to hire/], a: () => 'Great to have you here! 👋\n\n' + PITCH + '\n\nOpen to **on-site, remote and hybrid** roles. Fastest way to reach him: ' + WA + ' or ' + MAIL + '.', go: [['Resume', FACTS.resume], ['Case studies', '#work'], ['Contact', '#contact']], chips: ['Why hire Murthu?', 'Experience', 'Skills', 'Notice period & salary'], party: true },
    { id: 'path_client', k: '', p: [/need an? (erp|app|system|developer|crm|website)|erp built|build (me|us)|my business|i'?m a client|for my company|i have a project/], a: () => 'Happy to help! Murthu builds **custom ERP/CRM on Frappe & ERPNext**: DocTypes, workflows, dashboards, print formats, REST/webhook integrations (Razorpay, Tally, biometric, telephony) and **Frappe Cloud deployment**. He is open to freelance projects and ERP implementations.\n\nTell him what you need on ' + WA + ' and he will reply quickly.', go: [['Case studies', '#work'], ['Contact', '#contact']], chips: ['Hospital ERP', 'BCRM', 'Integrations', 'Contact'], party: true },
    { id: 'path_dev', k: '', p: [/i'?m a (developer|dev|student|engineer|programmer)|fellow dev|want to learn/], a: () => 'Nice, welcome fellow builder! 🧑‍💻 Murthu works in **Python, Frappe/ERPNext, Django, JavaScript** and shares what he learns on **Syntax Solver** (YouTube). Code and projects are on [GitHub](' + FACTS.github + ').', go: [['Projects', '#projects'], ['Videos', '#videos']], chips: ['Skills', 'Projects', 'YouTube', 'GitHub'] },
    { id: 'path_explore', k: '', p: [/just (exploring|looking|browsing)|exploring|looking around|browsing/], a: () => 'Perfect, here is the quick tour 🚀\n\n**Murthu** builds ERP systems that run hospitals. Start with **Case studies** for real problems and results, then **Projects** for the full list, or play with the **Automation lab** to watch a biometric punch become a payroll deduction.', go: [['Case studies', '#work'], ['Automation lab', '#automation'], ['Projects', '#projects']], chips: ['Who is Murthu?', 'Hospital ERP', 'Automation lab'] },
    { id: 'who', label: 'Who is Murthu?', k: 'who murthu murthujavali pinjari yourself introduce intro evaru gurinchi profile summary overview', p: [/what (does|do) (he|murthu) do\W*$|what (is|does) (his|murthu.?s) (job|work|profession)\W*$|^(please )?tell me about (him|murthu|yourself)\W*$/], a: () => '**' + FACTS.name + '** is a Senior Python & Frappe/ERPNext Developer and Team Lead at **Brilliant Technologies, Hyderabad**. He designs and ships enterprise ERP systems on the Frappe stack: a CRM, HR attendance automation with biometric integration, a Hospital Management System on Frappe Cloud, and payment/accounting integrations. He also runs the **Syntax Solver** YouTube channel.', t: () => '**' + FACTS.name + '** Brilliant Technologies (Hyderabad) lo Senior Python & Frappe/ERPNext Developer and Team Lead. Frappe stack lo enterprise ERP systems design chesi ship chestadu: BCRM, HR attendance automation, Hospital Management System, payment & Tally integrations. Syntax Solver YouTube channel kuda run chestadu.', go: [['About', '#about'], ['Experience', '#experience']], chips: ['Why hire Murthu?', 'Projects', 'Contact'] },
    { id: 'whyhire', label: 'Why hire Murthu?', k: 'strength strengths unique different special best valuable', p: [/why (should )?(i|we|you)? ?hire|why murthu|what makes him|what.?s special|his strengths?/], a: () => '**Why teams hire Murthu**\n• **Narrow and deep:** specialist in Frappe/ERPNext, not spread thin\n• **Owns features end to end:** business problem to production on Frappe Cloud\n• **Proof in production:** Hospital ERP with 45+ users, a CRM built solo, payroll rules running automatically\n• **Leads:** code reviews, releases, sprint planning, mentoring\n• **Recognised:** 🥈 Smart India Hackathon 2023', t: () => '**Murthu ni enduku hire cheyali**\n• Frappe/ERPNext lo deep specialist\n• Business problem nunchi production varaku own chestadu\n• Hospital ERP (45+ users), BCRM, payroll automation production lo unnayi\n• Team ni lead chestadu: code review, releases, mentoring\n• 🥈 SIH 2023', go: [['Case studies', '#work']], chips: ['Experience', 'Resume', 'Contact'], party: true },
    { id: 'role', label: 'Current role', k: 'role job company working current brilliant technologies designation position', a: () => 'Currently **Senior Python & Frappe/ERPNext Developer · Team Lead** at Brilliant Technologies (joined Sep 2025). He leads development, reviews code, signs off releases on Frappe Cloud, leads **4 engineers** and mentors **3 junior developers**.', t: () => 'Ippudu **Senior Python & Frappe/ERPNext Developer · Team Lead**, Brilliant Technologies lo (Sep 2025 nunchi). 4 mandi engineers ni lead chesi, 3 juniors ni mentor chestadu. Code reviews, Frappe Cloud releases kuda.', go: [['Experience', '#experience']] },
    { id: 'lead', label: 'Leadership', k: 'leadership leader mentor mentoring sprint review reviews release signoff manage managing lead team', p: [/can (he|murthu) (lead|manage|mentor)|(lead|leads|leading|manage|managing) (a |the )?(team|developers|engineers)|team lead(er)?\b|leadership/], a: () => 'Leadership: **sprint planning, code reviews, release sign-off, architecture decisions, client requirement analysis and mentoring**. He leads 4 engineers and mentors 3 junior developers at Brilliant Technologies.', go: [['Experience', '#experience']] },
    { id: 'exp', label: 'Experience', k: 'experience history career timeline worked before internship intern vsplash durga eduskills years', a: () => '**Experience**\n• 2025 to now: Senior Python & Frappe/ERPNext Developer · Team Lead, Brilliant Technologies\n• Feb to May 2025: WordPress Integrator, Vsplash Techlabs\n• 2024: Python Full Stack Intern, Durga Software Solutions\n• 2024: Full Stack Web Dev Intern, Eduskills Academy\n• 2022 to 2024: Intern Student Coordinator, Eduskills Academy\n• 2023: 🥈 Smart India Hackathon, 2nd Prize', t: () => '**Experience**\n• 2025 nunchi: Senior Python & Frappe/ERPNext Developer · Team Lead, Brilliant Technologies\n• Feb-May 2025: WordPress Integrator, Vsplash Techlabs\n• 2024: Python Full Stack Intern, Durga Software Solutions\n• 2024: Full Stack Web Dev Intern, Eduskills\n• 2022-2024: Intern Student Coordinator, Eduskills\n• 2023: SIH 2nd Prize', go: [['See timeline', '#experience']] },
    { id: 'years', label: 'Years of experience', k: 'years yrs', p: [/how (many|much|long).*(year|experience)|years? of (experience|exp)|how experienced|since when/], a: () => 'Murthu has been at **Brilliant Technologies since Sep 2025** as Senior Python & Frappe/ERPNext Developer · Team Lead. Before that: WordPress Integrator (Feb to May 2025), two internships in 2024 and a student coordinator role from 2022 to 2024. He completed his B.Tech in 2024.', t: () => 'Murthu **Sep 2025 nunchi Brilliant Technologies** lo Senior Python & Frappe/ERPNext Developer · Team Lead. Daaniki mundu: WordPress Integrator (Feb-May 2025), 2024 lo rendu internships, 2022-2024 student coordinator. B.Tech 2024 lo complete chesadu.', go: [['Experience', '#experience']] },
    { id: 'howru', k: '', p: [/how are you|how r u|how.?s it going|what.?s up\b|ela unnav|ela unnavu|ela vunnav/], a: () => pick(['Doing great, thanks for asking! 😊 What would you like to know about Murthu?', "All good! Ask me anything about Murthu's work."]), t: () => 'Bagunna bro! 😊 Murthu gurinchi em kavali?' },
    { id: 'edu', label: 'Education', k: 'education study college degree btech cgpa graduated qualification santhiram intermediate ssc school', a: () => '**Education**\n• B.Tech, Electronics & Communication Engineering, Santhiram Engineering College, 2024, CGPA 8.0/10\n• Intermediate (MPC), KNR Memorial Junior College, 2020, 74%\n• SSC, Sri Raja Rajeswari High School, 2018, 85%', go: [['About', '#about']] },
    { id: 'award', label: 'Awards', k: 'award achievement hackathon sih smart india prize won winner', a: () => '🥈 **Smart India Hackathon 2023: 2nd Prize** at the national level, a Government of India initiative.', go: [['Experience', '#experience']], party: true },
    { id: 'skills', label: 'Skills', k: 'skills skill tech stack technologies technology expertise languages tools strong', s: () => 'Core expertise: ' + core() + '. The full list, with honest levels, is in the Skills section.', a: () => 'Core expertise: **' + core() + '**.\n\n' + (skillSummary() || 'Python, Frappe, ERPNext, Django, REST APIs, MariaDB, Git.') + '\n\nLevels on the site are honest labels, not made-up percentages. Ask "do you know Flutter?" for a specific one.', t: () => 'Core expertise: **' + core() + '**.\n\n' + skillSummary() + '\n\nSite lo fake percentages levu, honest levels matrame. "Flutter telusa?" ani adugu.', go: [['Skills', '#skills']], chips: ['Frappe', 'Integrations', 'Projects'] },
    { id: 'projects', label: 'Projects', k: 'projects project built apps done list showcase', s: () => 'Murthu has built ' + D.projects.length + ' projects. The main ones are ' + (names('erp').slice(0, 3).join(', ') || 'Hospital ERP, BCRM and HR Attendance') + '. Ask me about any one by name.', a: () => 'Murthu\'s work:\n**ERPNext / Frappe:** ' + (names('erp').slice(0, 6).join('; ') || 'Hospital ERP; BCRM; HR Attendance; BT Smartflo') + '\n**AI:** ' + (names('ai').join('; ') || 'ERPNext AI chatbot (in progress)') + '\n**Mobile & IoT:** ' + (names('mobile').join('; ') || 'Flutter Field Tracker') + '\n\nAsk about one by name, like "tell me about BCRM".', t: () => 'Projects:\n**ERPNext / Frappe:** ' + names('erp').slice(0, 6).join('; ') + '\n**AI:** ' + names('ai').join('; ') + '\n**Mobile & IoT:** ' + names('mobile').join('; ') + '\n\nOka project peru cheppu, details istha.', go: [['Projects', '#projects'], ['Case studies', '#work']], chips: ['Hospital ERP', 'BCRM', 'Attendance automation'] },
    { id: 'hospital', label: 'Hospital ERP', k: 'hospital clinic hms patient pharmacy lab healthcare medical', a: () => '🏥 **Hospital Management System** (ERPNext on Frappe Cloud): patient registration, appointments, billing, pharmacy, lab and nutrition workflows, with role-based access for reception, doctors, lab and pharmacy. **In production with 45+ clinic staff.**', go: [['Case studies', '#work'], ['Projects', '#projects']], chips: ['BCRM', 'Integrations', 'Contact'], party: false },
    { id: 'bcrm', label: 'BCRM', k: 'bcrm crm lead opportunity quotation renewal amc customer360', a: () => '🤝 **BCRM**: a custom Frappe CRM covering Lead → Opportunity → Quotation → Order → Invoice → Payment, with service contracts, tickets, projects, **Customer 360**, GPS check-in/out and a "Nearby Clients" locator. Murthu designed and built it solo; it is now the team\'s single system of record.', go: [['Case study', '#work']], chips: ['Hospital ERP', 'Attendance automation', 'Integrations'] },
    { id: 'attend', label: 'Attendance automation', k: 'attendance biometric payroll zkteco essl punch sandwich grace salary slip', a: () => '⏱️ **HR attendance automation:** a rules engine (grace period, late entry, early exit, missing punch, weekly off, holiday, sandwich rule) on a 5-minute scheduler, plus a Python middleware (pyzk) syncing a ZKTeco device to Frappe Cloud with duplicate prevention. **39,000+ logs, 75 employees**, feeding Salary Slip deductions.', go: [['Automation lab', '#automation'], ['Case study', '#work']] },
    { id: 'smartflo', label: 'Telephony app', k: 'smartflo telephony tata call calls dialer webhook click-to-call', a: () => '📞 **BT Smartflo:** a Frappe telephony app with Tata Smartflo click-to-call, webhook call logging, a live call timer and an auto-refreshing activity timeline.', go: [['Projects', '#projects']] },
    { id: 'flutter', k: 'flutter dart mobile firebase fcm push tracker', a: () => '📱 **Flutter Field Tracker** (project work): Flutter + Firebase + Frappe API with push notifications (FCM) and GPS permissions. Flutter is listed as project exposure, not his core stack.', go: [['Projects', '#projects']] },
    { id: 'integr', label: 'Integrations', k: 'integration integrations api rest webhook razorpay tally payment gst whatsapp sms gps websocket', a: () => '🔌 **Integrations:** REST APIs, webhooks, **Razorpay** payments, **ERPNext ↔ Tally** sync, ZKTeco/eSSL biometrics (pyzk), Tata Smartflo telephony, WhatsApp/SMS, GPS & geolocation, WebSockets and Firebase Cloud Messaging. Business rules include item-wise **GST** (CGST/SGST vs IGST).', go: [['Case studies', '#work']] },
    { id: 'ai', label: 'AI work', k: 'ai chatbot chatgpt genai generative prompt llm artificial', a: () => '🤖 Murthu is **building an AI chatbot for ERPNext** (in progress). AI skills: ChatGPT, prompt engineering, generative AI and AI integration.', go: [['Projects', '#projects']] },
    { id: 'cases', k: 'case study studies deep dive architecture', a: () => 'There are deep-dive case studies' + (D.cases.length ? ': **' + D.cases.map((c) => c.title).join('**, **') + '**' : '') + '. Each walks through problem, architecture, approach, contribution and impact.', go: [['Case studies', '#work'], ['Full page', 'case-studies.html']] },
    { id: 'auto', k: 'automation lab demo pipeline simulate robot engine', a: () => 'The **Automation lab** simulates the attendance pipeline Murthu built: device punch → middleware → ERPNext → rules → salary slip. Press "Simulate a punch" and watch it travel.', go: [['Open lab', '#automation']] },
    { id: 'certs', label: 'Certifications', k: 'certificate certificates certification certifications certified course courses', s: () => 'Murthu has ' + (D.certs.length || 'several') + ' certifications' + (D.certs.length ? ', including ' + D.certs.slice(0, 3).map((c) => c[1]).join(', ') : '') + '. Each one can be verified on LinkedIn.', a: () => 'Certifications include ' + (D.certs.length ? D.certs.slice(0, 6).map((c) => '**' + c[1] + '** (' + c[2] + ', ' + c[3] + ')').join('; ') : 'Frappe & ERPNext Developer, Python Full Stack, Web Development, SQL Fundamentals') + ' and more. Each verifies on LinkedIn.', go: [['Certifications', '#certs']] },
    { id: 'frappe', k: 'frappe erpnext erp doctype doctypes hrms bench cloud customization', p: [/what('?s| is| are) (frappe|erpnext)|tell me about (frappe|erpnext)|(frappe|erpnext) (experience|expertise|specialty|specialization)/], a: () => 'Frappe/ERPNext is Murthu\'s specialty: custom apps, DocTypes, hooks, server/client scripts, workflows, role permissions, query reports, Jinja print formats and **Frappe Cloud** deployments across HRMS, CRM, Healthcare and Manufacturing (v15 / v16).', go: [['Projects', '#projects']] },
    { id: 'contact', label: 'Contact', k: 'contact reach connect talk call phone number email mail message linkedin github', a: () => 'Fastest: **WhatsApp** [' + FACTS.phone + '](' + FACTS.wa + ')\nEmail: ' + MAIL + '\n[LinkedIn](' + FACTS.linkedin + ') · [GitHub](' + FACTS.github + ') · [YouTube](' + FACTS.youtube + ')', go: [['Contact form', '#contact']], party: true },
    { id: 'avail', label: 'Is he open to hire?', k: 'available availability open remote onsite hybrid relocate opportunity opportunities joining freelance hire', a: () => 'Yes! Murthu is open to **full-time roles, freelance projects and ERP implementations**: on-site, remote or hybrid, in India and internationally. Message him on ' + WA + '.', t: () => 'Avunu! **Full-time, freelance, ERP implementations** anni ki open: on-site, remote, hybrid, India & international. ' + WA + ' lo message cheyyi.', go: [['Contact', '#contact']], party: true },
    { id: 'money', label: 'Notice period & salary', k: 'salary ctc package notice period expected rate charges cost price pricing fee budget negotiable', p: [/\b(salary|ctc|package|notice period|pricing|negotiable)\b(?! slips?)|how much (does|do|would|will) (he|murthu|you) (charge|cost|take)|(his|murthu.?s) (rate|fee|charges)/], a: () => 'Salary, notice period and project pricing are best discussed with Murthu directly, I would rather not guess. ' + WA + ' or ' + MAIL + '.', go: [['Contact', '#contact']] },
    { id: 'where', k: 'where location live based city hyderabad hometown nandyal andhra ekkada untaru untadu unnaru', a: () => 'Murthu works in **Hyderabad** (Brilliant Technologies). Hometown: Nandyal District, Andhra Pradesh 🇮🇳.' },
    { id: 'resume', label: 'Resume', k: 'resume cv download pdf', a: () => 'Here you go: [Download resume](' + FACTS.resume + ') 📄', go: [['Contact', '#contact']], party: true },
    { id: 'yt', label: 'YouTube', k: 'youtube channel syntax solver subscribe videos teach teaching tutorial', a: () => 'Murthu runs **Syntax Solver**, a YouTube channel simplifying Python, Django, ERPNext and DSA: [youtube.com/@Syntaxsolver-u5m](' + FACTS.youtube + '). Subscribe and tap the 🔔!', go: [['Videos', '#videos']] },
    { id: 'site', k: 'site website portfolio made how robot theme design', a: () => 'This portfolio is hand-built HTML, CSS and vanilla JavaScript on GitHub Pages, with a dark/light theme, a Ctrl+K command palette, a live automation lab and me, ' + BOT + '.' },
    { id: 'self', k: 'ai bot robot real human gpt claude', p: [/are you (an? )?(ai|bot|robot|human|real)|who are you|what are you|your name/], a: () => 'I\'m **' + BOT + '**, a small assistant built by Murthu. I run in your browser and answer from this site\'s own content, so nothing you type is sent anywhere. If you use the mic, your browser\'s own speech service transcribes the audio. For anything beyond that, the real Murthu is on ' + WA + '.' },
    { id: 'thanks', k: 'thanks thank thx super awesome great nice cool superb wow excellent', a: () => pick(['Happy to help! 💜', 'Anytime! Anything else?', 'You got it! 🚀']), t: () => pick(['Thanks bro! 💜', 'Super! Inka emaina adugu 🚀']), party: true },
    { id: 'joke', k: 'joke funny laugh', a: () => pick(["Why do Python devs wear glasses? Because they can't C#. 😄", 'A SQL query walks into a bar, sees two tables and asks: "Can I join you?" 🍻']) },
    { id: 'bye', k: 'bye goodbye later cya', a: () => 'Bye! Thanks for visiting Murthu\'s Portfolio 👋 If you liked it, say hi on ' + WA + '.' }
  ];

  /* ---------- matching ---------- */
  function findProject(words) {
    let best = null, score = 0;
    D.projects.forEach((p, i) => {
      const hay = tok(p.title + ' ' + (p.tech || []).join(' ') + ' ' + (p.badge || '')), hs = new Set(hay);
      let s = 0;
      words.forEach((w) => { if (STOP.has(w) || w.length < 3) return; if (hs.has(w)) s += 2; else if (w.length > 3 && hay.some((h) => h.startsWith(w))) s += 1; });
      if (s > score) { score = s; best = i; }
    });
    return score >= 2 ? best : null;
  }
  function findSkill(words) {
    const hits = [];
    D.skills.forEach((g) => g.items.forEach((it) => {
      const n = tok(it[1]);
      if (words.some((w) => w.length > 2 && !STOP.has(w) && (n.includes(w) || (w.length > 3 && n.some((x) => x.startsWith(w)))))) hits.push([it[1], it[2], g.title]);
    }));
    return hits;
  }
  const pSpeak = (p) => p.title + (p.desc ? '. ' + p.desc : '') + (p.problem ? ' The problem: ' + p.problem : '') + (p.contrib || p.role ? ' His role: ' + (p.contrib || p.role) : '') + ((p.tech || []).length ? '. Built with ' + p.tech.slice(0, 6).join(', ') + ((p.tech || []).length > 6 ? ' and more.' : '.') : '');
  const pAnswer = (p) => {
    const st = { completed: 'Completed', ongoing: 'In progress', experimental: 'Experimental', academic: 'Academic' }[p.status || (p.cat === 'python' || p.cat === 'java' ? 'academic' : 'completed')];
    return '**' + p.title + '** (' + st + ')\n' + (p.desc || '') + (p.problem ? '\n**Problem:** ' + p.problem : '') + (p.contrib || p.role ? '\n**My role:** ' + (p.contrib || p.role) : '') + '\n**Tech:** ' + (p.tech || []).join(', ');
  };
  function score(it, words, ql) {
    let s = 0;
    (it.p || []).forEach((re) => { if (re.test(ql)) s += 6; });
    const ks = it.k ? it.k.split(' ') : [];
    words.forEach((w) => {
      if (ks.includes(w)) s += w.length > 3 ? 2 : 1;
      else if (ks.some((k) => near(w, k))) s += 1.5;
    });
    return s;
  }
  /* Speech recognition often mishears names and tech words ("Martha" for Murthu, "ERP nest" for ERPNext).
     Fix the common ones before matching, so spoken questions work as well as typed ones. */
  const HEARD = [
    [/\b(martha|murthy|murti|mirthu|murthi|moorthy|moorthi|murtu)\b/gi, 'murthu'],
    [/\berp\s*(next|nest|nex|net|nexts)\b/gi, 'erpnext'],
    [/\b(frappy|frappay|frappé|frap pay|frap)\b/gi, 'frappe'],
    [/\bb\.?\s?c\.?\s?r\.?\s?m\b/gi, 'bcrm'], [/\b(bee|be)\s*crm\b/gi, 'bcrm'],
    [/\brazor\s*pay\b/gi, 'razorpay'], [/\bsmart\s*flo\b/gi, 'smartflo'],
    [/\bz\.?\s?k\.?\s?teco\b/gi, 'zkteco'], [/\bh\.?\s?r\.?\s?m\.?\s?s\b/gi, 'hrms'],
    [/\bdoc\s*types?\b/gi, 'doctype']
  ];
  /* Telugu script has no Latin letters for tok() to see, so map common words to the keywords the intents know */
  const TE_MAP = [
    ['గురించి', 'gurinchi about'], ['మూర్తి', 'murthu'], ['ముర్తు', 'murthu'], ['మూర్తు', 'murthu'],
    ['స్కిల్', 'skills'], ['నైపుణ్య', 'skills'], ['ప్రాజెక్ట్', 'projects'], ['ప్రాజెక్టు', 'projects'],
    ['అనుభవ', 'experience'], ['ఎక్స్పీరియన్స్', 'experience'], ['విద్య', 'education'], ['చదువు', 'education'], ['కాలేజ', 'education'],
    ['సంప్రదించ', 'contact'], ['కాంటాక్ట్', 'contact'], ['ఫోన్', 'contact phone'], ['నంబర్', 'contact phone number'], ['నెంబర్', 'contact phone number'], ['ఇమెయిల్', 'email contact'],
    ['రెజ్యూమ్', 'resume'], ['రెస్యూమ్', 'resume'], ['సీవీ', 'resume'], ['జీతం', 'salary'], ['శాలరీ', 'salary'],
    ['హాస్పిటల్', 'hospital'], ['ఆసుపత్రి', 'hospital'], ['సర్టిఫికేట్', 'certifications'], ['సర్టిఫికేషన్', 'certifications'],
    ['అవార్డ', 'award'], ['బహుమతి', 'award'], ['ఎవరు', 'who'], ['యూట్యూబ్', 'youtube'], ['ఎక్కడ', 'where'],
    ['నమస్కారం', 'hello'], ['నమస్తే', 'hello'], ['హలో', 'hello'], ['హాయ్', 'hello'],
    ['ధన్యవాదాలు', 'thanks'], ['థాంక్స్', 'thanks'], ['థాంక్యూ', 'thanks'], ['ఉద్యోగ', 'hire'],
    ['టీమ్', 'team lead'], ['ఇంటిగ్రేషన్', 'integrations'], ['అటెండెన్స్', 'attendance'], ['సీఆర్ఎం', 'crm'],
    ['ఈఆర్పీ', 'erp'], ['పైథాన్', 'python'], ['ఫ్రాప్పే', 'frappe']
  ];
  const norm = (raw) => {
    let q = String(raw).trim();
    HEARD.forEach((h) => { q = q.replace(h[0], h[1]); });
    if (/[ఀ-౿]/.test(q)) {
      const extra = TE_MAP.filter((m) => q.indexOf(m[0]) !== -1).map((m) => m[1]);
      q = q + ' ' + extra.join(' ');
    }
    return q;
  };
  /* how well a phrase matches something we can answer: used to pick the best of the recognizer's alternatives */
  function strength(raw) {
    const q = norm(raw), words = tok(q), ql = q.toLowerCase();
    let top = 0;
    INTENTS.forEach((it) => { const s = score(it, words, ql); if (s > top) top = s; });
    return top + (findProject(words) !== null ? 2 : 0) + (findSkill(words).length ? 2 : 0);
  }
  const bestAlt = (alts) => alts.map((t, i) => [t, strength(t) - i * 0.01]).sort((a, b) => b[1] - a[1])[0][0];

  const DEFAULT_CHIPS = ['Who is Murthu?', 'Why hire Murthu?', 'Skills', 'Projects', 'Experience', 'Resume', 'Contact'];
  const ctx = { proj: null };

  function answer(raw) {
    const te = isTe(String(raw).toLowerCase());
    const q = norm(raw), ql = q.toLowerCase(), words = tok(q);
    if (!words.length) return { a: te ? 'Telugu lo adigaru, kani naaku ardham kaledu bro. Inko sari cheppandi, leda type cheyandi 🙂' : "Type a question and I'll look it up 🙂" };
    if (/^(more|inka|continue|next|details?|inka cheppu|tell me more)$/.test(ql) && ctx.proj !== null) return { a: pAnswer(D.projects[ctx.proj]), speak: pSpeak(D.projects[ctx.proj]), detail: ctx.proj, go: [['All projects', '#projects']] };
    // intent with strong phrase match wins first (role paths, why hire, etc.)
    let best = null, top = 0;
    INTENTS.forEach((it) => { const s = score(it, words, ql); if (s > top) { top = s; best = it; } });
    if (best && top >= 6) return finish(best, te);
    const pi = findProject(words);
    const sk = findSkill(words);
    if (sk.length && /know|use|used|experience|telusa|telsa|vachaa|expert|worked|familiar|knows|can he|does he/.test(ql)) {
      const lines = sk.slice(0, 4).map((s) => '• **' + s[0] + '**: ' + LVL[s[1]] + ' (' + s[2] + ')').join('\n');
      ctx.proj = pi;
      return { a: (te ? 'Avunu, site lo unnayi:\n' : 'Yes, listed on the site:\n') + lines + (pi !== null ? '\n\nUsed in: **' + D.projects[pi].title + '**' : ''), detail: pi, go: [['Skills', '#skills']], chips: ['Projects', 'Experience', 'Contact'] };
    }
    if (pi !== null && top < 4) { ctx.proj = pi; return { a: pAnswer(D.projects[pi]), speak: pSpeak(D.projects[pi]), detail: pi, go: [['All projects', '#projects']], chips: ['More', 'Contact', 'Projects'] }; }
    if (best && top >= 1) return finish(best, te);
    if (sk.length) return { a: 'Listed on the site: ' + sk.slice(0, 4).map((s) => '**' + s[0] + '** (' + LVL[s[1]] + ')').join(', '), go: [['Skills', '#skills']] };
    // "did you mean"
    const sug = INTENTS.filter((it) => it.label).map((it) => [it, words.reduce((n, w) => n + (it.k.split(' ').some((k) => k.startsWith(w.slice(0, 3)) && w.length > 2) ? 1 : 0), 0)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0].label);
    return { a: (te ? 'Idi naaku teliyadu bro, kani Murthu ne direct ga adugu 👇' : "I don't have that one, and I'd rather not guess. Murthu can answer it directly:") + '\n' + WA + ' · ' + MAIL, chips: sug.length ? sug.concat(['Contact']) : DEFAULT_CHIPS };
  }
  function finish(it, te) {
    ctx.proj = null;
    const a = te && it.t ? it.t() : (te ? 'Idigo bro 👇\n' : '') + it.a();
    return { a, speak: it.s ? it.s() : undefined, go: it.go, party: it.party, chips: it.chips };
  }

  /* ---------- UI ---------- */
  const BOT_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="10" y="14" width="44" height="36" rx="16" fill="url(#fxBody)"/><rect x="16" y="21" width="32" height="20" rx="10" fill="#14183a"/><ellipse class="be" cx="26" cy="31" rx="4" ry="5" fill="#5eead4"/><ellipse class="be" cx="38" cy="31" rx="4" ry="5" fill="#5eead4"/><path d="M28 38q4 3 8 0" fill="none" stroke="#5eead4" stroke-width="2" stroke-linecap="round"/><line x1="32" y1="14" x2="32" y2="7" stroke="#a99dff" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="5" r="3.6" fill="#ffd27a"/><circle cx="8" cy="32" r="4" fill="#ff8fb0"/><circle cx="56" cy="32" r="4" fill="#ff8fb0"/></svg>';
  const css = document.createElement('style');
  css.textContent = '.bot .bot__go{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.bot .bot__go button{font:inherit;font-size:12px;padding:5px 11px;border-radius:99px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;opacity:.9}.bot .dots{display:inline-flex;gap:4px;padding:4px 2px}.bot .dots i{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.5;animation:botdot 1s infinite}.bot .dots i:nth-child(2){animation-delay:.15s}.bot .dots i:nth-child(3){animation-delay:.3s}@keyframes botdot{50%{transform:translateY(-4px);opacity:1}}.bot .msg a{text-decoration:underline}@media(prefers-reduced-motion:reduce){.bot .dots i{animation:none}}';
  document.head.appendChild(css);

  const el = document.createElement('div');
  el.className = 'bot';
  el.innerHTML =
    '<button class="bot__fab" type="button" aria-label="Open chat: ask ' + esc(BOT) + '" aria-expanded="false" aria-controls="botPanel">' +
      '<span class="bot__ring" aria-hidden="true"></span><span class="bot__ring bot__ring--2" aria-hidden="true"></span>' +
      '<span class="bot__face">' + BOT_SVG + '</span><span class="bot__dot" aria-hidden="true"></span></button>' +
    '<div class="bot__nudge" id="botNudge" role="status"></div>' +
    '<section class="bot__panel" id="botPanel" role="dialog" aria-label="Chat with ' + esc(BOT) + '" hidden>' +
      '<header class="bot__head"><span class="bot__av">' + BOT_SVG + '</span><div><strong>' + esc(BOT) + '</strong><small><i></i> <span id="botStatus">Online · ask away</span></small></div>' +
      '<button class="bot__hb bot__lang" id="botLang" type="button" hidden></button>' +
      '<button class="bot__hb bot__spk" id="botSpk" type="button" aria-pressed="false" hidden></button>' +
      '<button class="bot__x" type="button" aria-label="Close chat"><span aria-hidden="true">✕</span></button></header>' +
      '<div class="bot__log" id="botLog" role="log" aria-live="polite" aria-label="Conversation"></div>' +
      '<div class="bot__chips" id="botChips"></div>' +
      '<form class="bot__form" id="botForm" autocomplete="off"><label class="sr-only" for="botIn">Your question</label>' +
      '<input id="botIn" type="text" maxlength="200" placeholder="Ask anything…" enterkeyhint="send">' +
      '<button class="bot__mic" id="botMic" type="button" aria-pressed="false" hidden></button>' +
      '<button type="submit" aria-label="Send"><span aria-hidden="true">➤</span></button></form>' +
      '<p class="bot__foot" id="botFoot">Answers come from this site\'s own content and stay in your browser.</p>' +
    '</section>';
  document.body.appendChild(el);
  const $ = (s) => el.querySelector(s);
  const fab = $('.bot__fab'), panel = $('#botPanel'), log = $('#botLog'), form = $('#botForm'), input = $('#botIn'), chips = $('#botChips'), nudge = $('#botNudge'), dot = $('.bot__dot');
  const spkBtn = $('#botSpk'), micBtn = $('#botMic'), langBtn = $('#botLang'), statusEl = $('#botStatus'), foot = $('#botFoot');
  let opened = false, busy = false, nudgeTimer = null;

  /* ---------- voice (speech in + out), all optional: see voice.js ---------- */
  const V = window.BotVoice || { canSpeak: false, canListen: false, speak() {}, cancel() {}, unlock() {}, listen() { return false; }, stopListening() {} };
  const DEFAULT_VOICE = true; // spoken replies are ON until the visitor mutes them (their choice is remembered)
  const store = (k, v) => safe(() => (v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v)));
  const IDLE = 'Online · ask away';
  const PH = 'Ask anything…';
  const ICON = {
    on: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    off: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>'
  };
  let voiceOn = V.canSpeak && (store('botVoice') === null ? DEFAULT_VOICE : store('botVoice') === '1');
  let micLang = store('botLang') === 'te-IN' ? 'te-IN' : 'en-IN';
  const mic = { on: false, sess: 0, silent: 0, state: 'idle' };

  function setStatus(t) { statusEl.textContent = t || IDLE; }
  function paintSpk() {
    spkBtn.innerHTML = voiceOn ? ICON.on : ICON.off;
    spkBtn.setAttribute('aria-pressed', String(voiceOn));
    spkBtn.setAttribute('aria-label', voiceOn ? 'Voice replies are on. Tap to mute' : 'Voice replies are muted. Tap to turn on');
    spkBtn.title = voiceOn ? 'Voice replies on (tap to mute)' : 'Voice replies muted (tap to turn on)';
  }
  function paintLang() {
    langBtn.textContent = micLang === 'te-IN' ? 'TE' : 'EN';
    langBtn.setAttribute('aria-label', 'Microphone language: ' + (micLang === 'te-IN' ? 'Telugu' : 'English (India)') + '. Tap to switch');
    langBtn.title = 'Mic language: ' + (micLang === 'te-IN' ? 'Telugu' : 'English') + ' (tap to switch)';
  }
  function paintMic(state) {
    mic.state = state;
    const listening = state === 'listening';
    micBtn.classList.toggle('is-listening', listening);
    micBtn.classList.toggle('is-busy', state === 'busy');
    micBtn.setAttribute('aria-pressed', String(mic.on));
    micBtn.innerHTML = mic.on ? ICON.stop : ICON.mic;
    micBtn.setAttribute('aria-label', mic.on ? 'Stop voice conversation' : 'Speak your question');
    micBtn.title = mic.on ? 'Stop voice conversation' : 'Tap and speak your question';
    input.placeholder = listening ? 'Listening… speak now' : PH;
    if (listening) setStatus('Listening… speak now');
    else if (state === 'idle' && !(V.isSpeaking && V.isSpeaking())) setStatus();
  }
  if (V.canSpeak) { spkBtn.hidden = false; paintSpk(); }
  if (V.canListen) { micBtn.hidden = false; langBtn.hidden = false; paintMic('idle'); paintLang(); foot.textContent = 'Answers come from this site\'s own content. Typed questions stay in your browser; if you use the mic, your browser\'s speech service transcribes the audio.'; }
  V.onSpeaking = (on) => {
    el.classList.toggle('is-speaking', on);
    if (on) setStatus('Speaking…');
    else if (mic.state !== 'listening') setStatus();
  };

  function stopVoiceMode() {
    mic.on = false; mic.sess++; mic.silent = 0;
    V.stopListening(true); V.cancel();
    paintMic('idle');
  }
  function micError(code) {
    const msg = {
      'not-allowed': 'The microphone is blocked. Allow it in your browser\'s site settings (the lock icon next to the address), or just type your question 🙂',
      'service-not-allowed': 'The microphone is blocked. Allow it in your browser\'s site settings, or just type your question 🙂',
      'audio-capture': 'I could not find a microphone on this device. You can type your question instead 🙂',
      'network': 'Voice recognition needs an internet connection. Try again, or type your question 🙂',
      'language-not-supported': 'This browser does not support that mic language. Switch EN / TE at the top, or type your question 🙂',
      'unsupported': 'This browser does not support the microphone here. You can type your question 🙂'
    }[code];
    if (msg) addMsg(msg, 'bot');
    return !!msg;
  }
  function startListening() {
    if (!mic.on || !isOpen()) return;
    V.cancel();
    const sess = ++mic.sess;
    input.value = '';
    paintMic('listening');
    const started = V.listen({
      lang: micLang,
      onInterim: (t) => { if (sess === mic.sess) input.value = t; },
      onResult: (alts) => {
        if (sess !== mic.sess) return;
        mic.silent = 0; input.value = '';
        if (!voiceOn) mic.on = false;                    // muted: one question per tap, no talking loop
        paintMic('busy');
        const heard = bestAlt(alts); let tries = 0;
        const go = () => {                                // the chat may still be typing its last line: wait a moment, never drop the question
          if (sess !== mic.sess) return;
          if (ask(heard, { viaVoice: true })) return;
          if (++tries < 8) setTimeout(go, 300); else stopVoiceMode();
        };
        go();
      },
      onError: (code) => {
        if (sess !== mic.sess) return;
        if (code === 'no-speech' || code === 'aborted') return; // onEnd handles silence
        const shown = micError(code);
        if (code === 'language-not-supported' && micLang === 'te-IN') { micLang = 'en-IN'; store('botLang', micLang); paintLang(); }
        if (!shown) addMsg('The microphone stopped unexpectedly. Tap the mic to try again, or type your question 🙂', 'bot');
        stopVoiceMode();
      },
      onEnd: (info) => {
        if (sess !== mic.sess || info.got || info.errored) return;
        // silence: try once more, then stop so we never listen forever
        if (++mic.silent >= 2) { addMsg("I didn't hear anything, so I stopped listening. Tap the mic and try again 🙂", 'bot'); stopVoiceMode(); }
        else startListening();
      }
    });
    if (!started) { micError('unsupported'); stopVoiceMode(); }
  }

  const scrollLog = () => { log.scrollTop = log.scrollHeight; };
  function addMsg(html, who) {
    const m = document.createElement('div');
    m.className = 'msg msg--' + who;
    m.innerHTML = html;
    log.appendChild(m); scrollLog();
    return m;
  }
  function renderChips(list) {
    chips.innerHTML = '';
    (list || DEFAULT_CHIPS).forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = c;
      b.addEventListener('click', () => ask(c));
      chips.appendChild(b);
    });
  }
  function goTo(href) {
    if (!href) return;
    if (href.charAt(0) === '#') {
      const t = document.getElementById(href.slice(1));
      if (t) { close(); setTimeout(() => t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 120); }
      return;
    }
    if (/\.pdf$/i.test(href)) { window.open(href, '_blank', 'noopener'); return; }
    window.location.href = href;
  }
  function addGo(msg, go) {
    if (!go || !go.length) return;
    const row = document.createElement('div'); row.className = 'bot__go';
    go.forEach((g) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = g[0] + ' →'; b.addEventListener('click', () => goTo(g[1])); row.appendChild(b); });
    msg.appendChild(row); scrollLog();
  }
  function typing() { return addMsg('<span class="dots" aria-label="Typing"><i></i><i></i><i></i></span>', 'bot'); }
  function speakReply(res, sp) {
    const done = (ok) => { if (sp.onSpoken) sp.onSpoken(ok); };
    if (!voiceOn || sp.mute) { done(true); return; }
    V.speak(res.speak || res.a, { queue: !!sp.queue, onend: done });
  }
  /* sp: { mute: don't speak this one, queue: speak after the current line, onSpoken(ok): called when speech ends (ok=false if cut off) } */
  function botSay(res, after, sp) {
    sp = sp || {};
    const t = typing();
    const wait = reduce ? 0 : Math.min(900, 350 + (res.a.length * 3));
    setTimeout(() => {
      try {
        t.innerHTML = md(res.a);
        addGo(t, res.go);
        if (res.detail !== null && res.detail !== undefined) {
          safe(() => { const f = fx(); if (f && typeof f.openProject === 'function') f.openProject(res.detail); });
          safe(() => window.dispatchEvent(new CustomEvent('bot:project', { detail: res.detail })));
        }
        if (res.party) safe(() => { const f = fx(); if (f && typeof f.party === 'function') f.party(); });
        renderChips(res.chips);
        scrollLog();
      } catch (e) { /* a render problem must never leave the chat stuck */ }
      speakReply(res, sp);
      if (after) after();
    }, wait);
  }

  /* spoken commands: "stop", "mute", "voice on" */
  const CMD = {
    stop: /^(stop|stop talking|be quiet|quiet|silence|shut up|enough|ok stop)\W*$/i,
    mute: /^(mute|mute voice|voice off|turn off (the )?voice|no voice)\W*$/i,
    unmute: /^(unmute|voice on|turn on (the )?voice|enable voice)\W*$/i
  };
  function setVoice(on) {
    voiceOn = !!on && V.canSpeak;
    store('botVoice', voiceOn ? '1' : '0');
    paintSpk();
    if (!voiceOn) V.cancel();
  }
  function voiceCommand(q) {
    if (CMD.stop.test(q)) { stopVoiceMode(); return { a: 'Okay, stopped. 🤐', silent: true }; }
    if (CMD.mute.test(q)) { stopVoiceMode(); setVoice(false); return { a: 'Voice replies are muted. Say "voice on" or tap the speaker to turn them back on.', silent: true }; }
    if (CMD.unmute.test(q)) {
      if (!V.canSpeak) return { a: 'This browser cannot speak replies, sorry. I will keep answering in text.', silent: true };
      setVoice(true); return { a: 'Voice replies are on. 🔊' };
    }
    return null;
  }

  function ask(text, opt) {
    opt = opt || {};
    const q = String(text || '').trim();
    if (!q || busy) return false;
    if (!opt.viaVoice) stopVoiceMode();          // typing or tapping a chip interrupts any talking or listening
    V.unlock();
    busy = true;
    addMsg(esc(q), 'me');
    input.value = ''; chips.innerHTML = '';
    const cmd = voiceCommand(q);
    botSay(cmd || answer(q), () => { busy = false; }, {
      mute: !!(cmd && cmd.silent),
      onSpoken: (ok) => {
        if (mic.on && voiceOn) { if (ok && isOpen()) setTimeout(startListening, 350); else stopVoiceMode(); }   // keep the conversation going hands-free
        else if (mic.state === 'busy') paintMic('idle');
      }
    });
    return true;
  }

  /* welcome: time-aware, then ask what brings the visitor here. Not spoken: voice starts with the visitor's first question. */
  function voiceHint() {
    if (V.canSpeak && V.canListen) return voiceOn ? '\n\n🎤 Tap the mic to ask by voice and I will answer out loud. The speaker button mutes me.' : '\n\n🎤 Tap the mic to ask by voice. Voice replies are muted; tap the speaker to turn them on.';
    if (V.canSpeak) return voiceOn ? '\n\n🔊 I answer out loud. The speaker button mutes me.' : '';
    if (V.canListen) return '\n\n🎤 Tap the mic to ask by voice.';
    return '';
  }
  function welcome() {
    const h = new Date().getHours();
    const g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    busy = true;
    botSay({ a: g + '! 👋 **Welcome to Murthu\'s Portfolio.**' }, () => {
      botSay({ a: 'I\'m **' + BOT + '**. Murthu is a Senior Python & Frappe/ERPNext Developer and Team Lead who builds **ERP systems that run hospitals**.\n\nWhat brings you here today?' + voiceHint(), chips: ["I'm hiring", 'I need an ERP built', "I'm a developer", 'Just exploring'] }, () => { busy = false; }, { mute: true });
    }, { mute: true });
  }

  function open() {
    el.classList.add('is-open', 'bot--open');
    panel.hidden = false; fab.setAttribute('aria-expanded', 'true');
    if (dot) dot.style.display = 'none';
    nudge.classList.remove('show'); nudge.textContent = ''; clearTimeout(nudgeTimer);
    V.unlock();
    if (!opened) { opened = true; welcome(); }
    setTimeout(() => input.focus({ preventScroll: true }), 50);
  }
  function close() {
    stopVoiceMode();
    el.classList.remove('is-open', 'bot--open');
    panel.hidden = true; fab.setAttribute('aria-expanded', 'false');
  }
  const isOpen = () => !panel.hidden;
  fab.addEventListener('click', () => (isOpen() ? close() : open()));
  $('.bot__x').addEventListener('click', () => { close(); fab.focus(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
  spkBtn.addEventListener('click', () => {
    V.unlock();
    if (voiceOn) { stopVoiceMode(); setVoice(false); }
    else { setVoice(true); V.speak('Voice replies are on.'); }
  });
  micBtn.addEventListener('click', () => {
    V.unlock();
    if (mic.on) { stopVoiceMode(); return; }
    mic.on = true; mic.silent = 0;
    startListening();
  });
  langBtn.addEventListener('click', () => {
    micLang = micLang === 'te-IN' ? 'en-IN' : 'te-IN';
    store('botLang', micLang); paintLang();
    if (mic.on && mic.state === 'listening') startListening();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { close(); fab.focus(); } });
  document.addEventListener('click', (e) => { if (isOpen() && !el.contains(e.target) && window.innerWidth > 720) close(); });
  window.addEventListener('bot:open', open);

  /* friendly nudge after a few seconds, once per session */
  const seen = safe(() => sessionStorage.getItem('botNudged'));
  if (!seen) {
    nudgeTimer = setTimeout(() => {
      if (isOpen()) return;
      nudge.textContent = '👋 Hello! Welcome to Murthu\'s Portfolio. Need a quick tour?';
      nudge.classList.add('show');
      safe(() => sessionStorage.setItem('botNudged', '1'));
      nudge.addEventListener('click', open, { once: true });
      setTimeout(() => nudge.classList.remove('show'), 9000);
    }, 6000);
  }
})();
