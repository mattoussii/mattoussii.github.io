const projects=[
{title:'EduGuide — RAG Educational Assistant',repo:'https://github.com/mattoussii/EduGuide',type:'genai',status:'Completed',tags:['React','FastAPI','SQLite','Ollama','Qwen3:8B','RAG'],desc:'A study workspace with an assistant, conversations organized by subject, and a document library.',detail:'EduGuide organizes conversations and course documents by subject. Its FastAPI backend extracts text from PDF, DOCX and PPTX files, ranks chunks using sentence-transformer embeddings, and sends retrieved context to Qwen3:8B through Ollama.',architecture:'assets/eduguide/architecture.webp',showcase:{theme:'eduguide',cover:'workspace.webp',logo:'brand.webp',heading:'Application screenshots',screens:[["Assistant workspace","workspace.webp"],["Chat and document library","chat.webp"],["Document upload","upload.webp"],["Document preview","document.webp"]],note:'The architecture diagram shows how the frontend, API and retrieval pipeline fit together.'}},
{title:'SmartBudgetAI',type:'ml',status:'In progress',tags:['Python','Django','Machine Learning'],desc:'Personal finance dashboards, transaction management and baseline time-series forecasting.',detail:'A Django personal finance application in development. Recent screenshots show financial analytics, transaction management and projected income and expenses using a moving-average baseline. The public source snapshot still lacks the forecasting and export modules. Expense classification, recommendations and anomaly detection remain project objectives.',steps:['Transactions','Moving average','Insights'],screens:[['Dashboard','dashboard.webp'],['AI Forecasts','forecast.webp'],['Transactions','transactions.webp'],['Budgets','budgets.webp'],['Categories','categories.webp'],['Login','login.webp'],['Sign-up','get-started.webp']],report:'https://github.com/mattoussii/SmartBudgetAI/blob/main/docs/SmartBudgetAI_Project_Report_Illustrated.pdf',repo:'https://github.com/mattoussii/SmartBudgetAI'},
{title:'Hive — Beekeeping Management',type:'mobile',status:'PFE / Capstone',tags:['Flutter','Dart','Flutter Map','Geolocator'],desc:'A Flutter app for recording hive locations, logging inspections, and organizing hive photos.',detail:'Hive brings hive records, a map with geolocation and markers, inspection history, and a photo gallery into a mobile workflow for beekeepers. The panels show how users move between screens.',repo:'https://github.com/mattoussii/hive_git',showcase:{theme:'hive',cover:'map.webp',logo:'brand.webp',heading:'App workflows',screens:[["Hive records","hive-records.webp"],["Hive and visit details","visits.webp"],["Home and geolocation","map.webp"],["History and scanner","history.webp"],["Registration","onboarding.webp"],["Sign-in, home and contact","home.webp"]],note:'Final-year capstone built with Flutter and Dart.'}},
{title:'InventoryManager — Stock and Sales',type:'desktop',status:'Desktop project',tags:['Java','JavaFX','SQLite','JDBC'],desc:'A desktop application for tracking products, stock levels, and sales, with searchable tables and visual reporting.',detail:'The application includes product records, stock adjustments, sales entry, sales search, and CSV exports. Its dashboard shows stock health, top-selling products, and sales trends. Screenshots show the desktop interface and its workflows.',repo:'https://github.com/mattoussii/InventoryManager',showcase:{theme:'inventory',cover:'products.webp',heading:'Desktop application screens',screens:[["Product inventory","products.webp"],["Stock and sales dashboard","dashboard.webp"],["Product details and stock adjustments","details.webp"],["Product search and stock indicators","search.webp"],["Record a sale","record-sale.webp"],["Search and export sales history","sales-history.webp"]],note:'The GitHub snapshot is missing two referenced Java types. The repository README lists the build prerequisites.'}},
{title:'Intelligent Document Processing & OCR',slug:'document-processing',type:'genai',status:'Developed',tags:['Python','Qwen-VL','FastAPI','PostgreSQL'],desc:'Extracting and verifying information from financial documents with an AI-powered backend.',detail:'Developed a solution that integrates AI document processing and information verification with a backend API. The project connects document understanding to structured data handling.',steps:['Document','Qwen-VL','API / Data']},
{title:'ML-Powered Library Management',slug:'library-management',type:'ml',status:'In progress',tags:['C#','.NET','ML.NET','KNN','SVM','Random Forest','Linear Regression'],desc:'Book management and recommendation functionality with supervised learning.',detail:'Currently developing book management and recommendation functionality. Objectives include comparing supervised learning algorithms, model training and testing, hyperparameter optimization, performance evaluation and an interactive prediction interface.',steps:['Book data','Models','Prediction']},
{title:'AI-Based Signature Verification',slug:'signature-verification',type:'ml',status:'Developed',tags:['Python','YOLO','Siamese CNN'],desc:'Computer vision and deep learning for handwritten signature detection and comparison.',detail:'Developed a computer vision and deep learning project for detecting and comparing handwritten signatures using YOLO and a Siamese CNN.',steps:['Signature','Detection','Compare']},
{title:'Business Intelligence & Data Warehouse',slug:'data-warehouse',type:'data',status:'Implemented',tags:['Python','SQL','pygrametl','Power BI'],desc:'ETL and data warehousing to support business analytics and reporting.',detail:'Implemented an ETL process and data warehouse to support business analytics and decision-making through reporting.',steps:['Source data','ETL / DW','Reporting']}
];
const skills=[['◈','Generative AI','LLMs|RAG|LangChain|Hugging Face Transformers|Ollama|Qwen-VL|FAISS|ChromaDB'],['⌘','AI & Machine Learning','ML.NET|KNN|SVM|Random Forest|Linear regression|Deep learning|NLP|Computer vision|OCR|YOLO|Siamese CNN'],['</>','Programming & Analytics','Python|C#|Java|SQL|TypeScript|Dart|Pandas|NumPy|Matplotlib|Seaborn|Jupyter Notebook'],['⬡','Software Engineering','Django|FastAPI|.NET|Spring Boot|REST APIs|Swagger/OpenAPI|Postman|Angular|Flutter|Ionic'],['▥','Data Engineering & BI','PostgreSQL|SQLite|NoSQL|ETL|Data warehousing|pygrametl|Power BI'],['↻','DevOps & Tools','Git|GitHub|Docker|Docker Compose|Jenkins|CI/CD|Linux|Nginx|Prometheus|Grafana']];
const tags=a=>a.map(t=>`<span>${t}</span>`).join('');
const diagram=p=>`<svg viewBox="0 0 320 150" role="img" aria-label="Illustrative project workflow"><g fill="none" stroke="#56e4c1" stroke-width="1.5"><path class="wire" d="M95 69H126M194 69H225"/><path d="m120 64 6 5-6 5m99-10 6 5-6 5"/>${[20,126,232].map((x,i)=>`<rect x="${x}" y="40" width="68" height="58" rx="10" fill="#13283a" stroke="${i===1?'#56e4c1':'#46677e'}"/><circle cx="${x+34}" cy="59" r="8"/><path d="M${x+22} 79h24 M${x+26} 85h16" stroke="#659ab7"/>`).join('')}</g>${p.steps.map((s,i)=>`<text x="${54+i*106}" y="113" text-anchor="middle" fill="#d0e4f3" font-size="10" font-family="system-ui">${s}</text>`).join('')}</svg>`;
const screenshotRoot='assets/smartbudget/';
const fallbackRoot='https://raw.githubusercontent.com/mattoussii/SmartBudgetAI/main/docs/screenshots/';
const preview=(file,alt,cls='')=>`<img class="${cls}" src="${screenshotRoot+file}" alt="${alt}" loading="lazy" onerror="this.onerror=null;${file==='transactions.webp'?"this.closest('a')?.setAttribute('hidden','');":"this.src='"+fallbackRoot+file+"';if(this.closest('a'))this.closest('a').href=this.src;"}">`;
const gallery=p=>p.screens?`<section class="project-gallery" aria-label="Application screenshots"><h3>Real application previews</h3><p>Select a screen to view the complete application interface at its original proportions.</p><div class="gallery-grid">${p.screens.map(([label,file])=>`<a href="${screenshotRoot+file}" target="_blank" rel="noopener">${preview(file,`SmartBudgetAI ${label} screenshot`)}<span>${label} ↗</span></a>`).join('')}</div><div class="actions"><a class="btn secondary" href="${p.repo}" target="_blank" rel="noopener">View GitHub repository ↗</a><a class="btn secondary" href="${p.report}" target="_blank" rel="noopener">View illustrated report ↗</a></div></section>`:'';


const showcaseAsset = (showcase, file) => `assets/${showcase.theme}/${file}`;

const projectClass = (p, kind) => {
  const theme = p.showcase?.theme || (p.screens ? 'smartbudget' : '');
  return theme ? `${theme}-${kind}` : '';
};

const projectArtwork = p => {
  if (p.screens) {
    return `<div class="sb-cover"><div class="sb-brand"><img src="${screenshotRoot}logo.webp" alt="" width="42" height="42" style="display:block;object-fit:contain;margin-bottom:5px">SmartBudget <b>AI</b><small>PERSONAL FINANCE</small></div>${preview('login.webp','SmartBudgetAI application login','project-cover')}</div>`;
  }
  if (p.showcase) {
    const {logo, cover} = p.showcase;
    const mark = logo ? `<img class="app-cover-brand" src="${showcaseAsset(p.showcase, logo)}" alt="" loading="lazy" decoding="async">` : '';
    return `<div class="app-cover${logo ? '' : ' app-cover-wide'}">
      ${mark}
      <img class="app-cover-screen" src="${showcaseAsset(p.showcase, cover)}" alt="${p.title} application preview" loading="lazy" decoding="async">
    </div>`;
  }
  return diagram(p);
};

const artworkLabel = p => p.screens || p.showcase ? 'APPLICATION PREVIEW' : 'CONCEPTUAL FLOW';

const appGallery = ({showcase}) => `<section class="project-gallery" aria-label="${showcase.heading}">
  <h3>${showcase.heading}</h3>
  <div class="gallery-grid app-gallery">${showcase.screens.map(([label, file]) => {
    const src = showcaseAsset(showcase, file);
    return `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${label}" loading="lazy" decoding="async"><span>${label} ↗</span></a>`;
  }).join('')}</div>
</section>`;

const projectEvidence = p => {
  if (!p.showcase) return gallery(p);
  const architecture = p.architecture ? `<section class="project-gallery" aria-label="EduGuide system architecture">
    <h3>System architecture</h3>
    <a class="architecture-link" href="${p.architecture}" target="_blank" rel="noopener"><img src="${p.architecture}" alt="EduGuide frontend, FastAPI backend, and PDF retrieval pipeline"><span>Open full-size diagram ↗</span></a>
  </section>` : '';
  const source = p.repo ? `<p><a class="btn secondary" href="${p.repo}" target="_blank" rel="noopener">View GitHub repository ↗</a></p>` : '';
  return appGallery(p) + architecture + source;
};

const featuredProjects = projects.filter(project => project.showcase || project.screens);
const additionalProjects = projects.filter(project => !featuredProjects.includes(project));
const grid=document.querySelector('#project-grid');
grid.innerHTML=additionalProjects.map(p=>{const i=projects.indexOf(p);return `<article id="project-${p.slug}" class="project-card reveal ${projectClass(p,"card")}" data-type="${p.type}"><div class="visual"><span class="project-number">PROJECT / 0${i+1}</span>${projectArtwork(p)}<span class="visual-note">${artworkLabel(p)}</span></div><div class="project-body"><span class="status ${p.status==='In progress'?'ongoing':''}">● ${p.status}</span><h3>${p.title}</h3><p>${p.desc}</p><div class="tags">${tags(p.tags)}</div><button class="details" data-index="${i}" aria-label="Explore ${p.title}">Explore project ↗</button></div></article>`;}).join('');
document.querySelector('#skill-grid').innerHTML=skills.map(s=>`<article class="skill-card"><span class="glyph">${s[0].replace('<','&lt;')}</span><h3>${s[1]}</h3><div class="tags">${tags(s[2].split('|'))}</div></article>`).join('');
setupProjectReel();
const dialog=document.querySelector('#project-dialog');document.querySelectorAll('.details, .reel-card').forEach(b=>b.addEventListener('click',()=>{const p=projects[+b.dataset.index];dialog.className=projectClass(p,'dialog');dialog.scrollTop=0;document.querySelector('#dialog-content').innerHTML=`<span class="status ${p.status==='In progress'?'ongoing':''}">${p.status}</span><h2>${p.title}</h2>${p.screens?`<div class="sb-case"><img src="${screenshotRoot}logo.webp" alt="SmartBudgetAI logo" width="68" height="68" style="object-fit:contain"><span>FINTECH / APPLIED AI</span><strong>Your finances, in focus.</strong><div class="sb-features"><span>Financial analytics</span><span>Budget tracking</span><span>Moving-average forecasts</span></div></div>`:p.showcase?"":`<div class="visual">${projectArtwork(p)}<span class="visual-note">${artworkLabel(p)}</span></div>`}<p style="margin-top:20px">${p.detail}</p>${projectEvidence(p)}<h3>Technology stack</h3><div class="tags">${tags(p.tags)}</div><p style="font-size:12px;margin-top:20px">${p.screens?'Development preview; additional features are being refined.':p.showcase?p.showcase.note:'Project summary based on the CV. Diagram is illustrative, not a product screenshot.'}</p>`;dialog.showModal()}));document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.project-card').forEach(c=>{c.hidden=b.dataset.filter!=='all'&&c.dataset.type!==b.dataset.filter;if(!c.hidden)c.classList.add('visible')})});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduced&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('ready');observer.observe(el)})}
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');menu.onclick=()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',on)};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});const theme=document.querySelector('#theme');try{if(localStorage.getItem('theme')==='light')document.body.classList.add('light')}catch{}theme.onclick=()=>{document.body.classList.toggle('light');try{localStorage.setItem('theme',document.body.classList.contains('light')?'light':'dark')}catch{}};
document.querySelector('#copy-email').onclick=async()=>{const email='aymen.mattoussii@gmail.com';try{await navigator.clipboard.writeText(email);document.querySelector('#copy-status').textContent='Email copied!'}catch{document.querySelector('#copy-status').textContent=email}};document.querySelector('#year').textContent=new Date().getFullYear();startScrollEffects();
if(!reduced){const words=['Applied AI','Generative AI','Machine Learning','Intelligent Software'];let wi=0,n=words[0].length,back=true;const typed=document.querySelector('#typed');function type(){const w=words[wi];n+=back?-1:1;typed.textContent=w.slice(0,n);if(n===0){back=false;wi=(wi+1)%words.length;setTimeout(type,300)}else if(!back&&n===w.length){back=true;setTimeout(type,1600)}else setTimeout(type,back?50:85)}setTimeout(type,1800);
const canvas=document.querySelector('#network'),ctx=canvas.getContext('2d');let points=[],w,h;function resize(){w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(devicePixelRatio,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);points=Array.from({length:Math.min(65,Math.floor(w/15))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}resize();addEventListener('resize',resize);function draw(){ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.fillStyle='#56e4c1';ctx.beginPath();ctx.arc(p.x,p.y,1.6,0,Math.PI*2);ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){ctx.strokeStyle=`rgba(86,228,193,${(1-d/120)*.35})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}}requestAnimationFrame(draw)}draw()}

/* Keep the project showcase in the same details dialog as the project grid. */
function setupProjectReel() {
  const reel = document.querySelector('.project-reel');
  const viewport = reel.querySelector('.reel-viewport');
  const track = reel.querySelector('.reel-track');
  const toggle = reel.querySelector('[data-reel-toggle]');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = repeated => featuredProjects.map(project => {
    const files = project.showcase
      ? [project.showcase.cover, project.showcase.screens.find(([, file]) => file !== project.showcase.cover)[1]]
          .map(file => showcaseAsset(project.showcase, file))
      : [`${screenshotRoot}dashboard.webp`, `${screenshotRoot}forecast.webp`];
    return `
    <button type="button" class="reel-card ${projectClass(project, 'card')}"
      data-index="${projects.indexOf(project)}" aria-haspopup="dialog"${repeated ? ' tabindex="-1" aria-hidden="true"' : ''}>
      <span class="reel-frame">
        <img src="${files[0]}" alt="" decoding="async" draggable="false">
        <img class="reel-alternate" src="${files[1]}" alt="" decoding="async" draggable="false">
      </span>
      <span class="reel-caption">
        <strong>${project.title}</strong><span aria-hidden="true">↗</span>
        <small>${project.desc}</small>
      </span>
    </button>`;
  }).join('');
  track.innerHTML = `<div class="reel-group">${cards(true)}</div><div class="reel-group">${cards(false)}</div><div class="reel-group">${cards(true)}</div>`;
  const [, originals, copies] = track.children;
  const tiles = [...track.querySelectorAll('.reel-card')];
  reel.hidden = false;

  let frame = 0;
  let lastTime = null;
  let fraction = 0;
  let pauseUntil = 0;
  let userPaused = preference.matches;
  let inView = !('IntersectionObserver' in window);
  let drag = null;
  let suppressClick = false;

  const cycle = () => copies.offsetLeft - originals.offsetLeft;
  const centeredOffset = tile => tile.offsetLeft + (tile.offsetWidth - viewport.clientWidth) / 2;
  const startOffset = () => centeredOffset(originals.firstElementChild);
  const wrapOffset = position => {
    const span = cycle();
    const start = startOffset();
    return span > 0 ? start + ((position - start) % span + span) % span : position;
  };
  viewport.scrollLeft = startOffset();
  const updateToggle = () => {
    toggle.textContent = userPaused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', userPaused ? 'Play project showcase' : 'Pause project showcase');
  };
  const pose = () => {
    if (preference.matches) return;
    const {width} = viewport.getBoundingClientRect();
    if (!width) return;
    const center = viewport.scrollLeft + width / 2;
    const distances = tiles.map(tile => (tile.offsetLeft + tile.offsetWidth / 2 - center) / (width / 2));
    tiles.forEach((tile, index) => {
      const distance = distances[index];
      const turn = Math.max(-1, Math.min(1, distance));
      const edge = Math.pow(Math.abs(turn), 1.45);
      tile.style.setProperty('--reel-angle', `${turn * 50}deg`);
      tile.style.setProperty('--reel-bank', `${-turn * 7}deg`);
      tile.style.setProperty('--reel-rise', `${-edge * Math.min(66, width * .045)}px`);
    });
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const tick = time => {
    frame = 0;
    const canMove = inView && !document.hidden && !userPaused &&
      !reel.matches(':hover') && !viewport.matches(':focus-within') && !drag &&
      !document.querySelector('#project-dialog').open && time >= pauseUntil;
    reel.classList.toggle('reel-playing', canMove && !preference.matches);
    if (canMove) {
      const speed = Math.min(132, Math.max(48, viewport.clientWidth * .087));
      fraction += Math.min(50, lastTime === null ? 0 : time - lastTime) * speed / 1000;
      const pixels = Math.floor(fraction);
      if (pixels) {
        viewport.scrollLeft = wrapOffset(viewport.scrollLeft + pixels);
        fraction -= pixels;
      }
    }
    lastTime = canMove ? time : null;
    pose();
    if (inView && !document.hidden && !userPaused) schedule();
  };

  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    updateToggle();
    schedule();
  });
  preference.addEventListener('change', event => {
    userPaused = event.matches;
    updateToggle();
    schedule();
  });
  updateToggle();
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    visibility.observe(viewport);
  }
  document.addEventListener('visibilitychange', schedule);
  viewport.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule, {passive: true});

  const move = direction => {
    pauseUntil = performance.now() + 1800;
    const left = viewport.scrollLeft;
    const stops = tiles.map(centeredOffset);
    const max = viewport.scrollWidth - viewport.clientWidth;
    const reachable = stops.filter(stop => stop >= 0 && stop <= max);
    const destination = direction > 0
      ? (reachable.find(stop => stop > left + 4) ?? startOffset())
      : (reachable.findLast(stop => stop < left - 4) ?? startOffset() + cycle());
    viewport.scrollTo({left: destination, behavior: preference.matches ? 'auto' : 'smooth'});
  };
  reel.querySelectorAll('[data-reel-step]').forEach(button => {
    button.addEventListener('click', () => move(Number(button.dataset.reelStep)));
  });
  viewport.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  viewport.addEventListener('wheel', event => {
    if (event.deltaX || event.shiftKey) pauseUntil = performance.now() + 1800;
  }, {passive: true});

  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') {
      pauseUntil = performance.now() + 2200;
      return;
    }
    if (event.button !== 0 || !event.target.closest('.reel-card')) return;
    suppressClick = false;
    drag = {id: event.pointerId, x: event.clientX, left: viewport.scrollLeft, moved: false};
  });
  viewport.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const distance = event.clientX - drag.x;
    if (!drag.moved && Math.abs(distance) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('dragging');
    }
    viewport.scrollLeft = drag.left - distance;
  });
  const release = event => {
    if (drag?.id !== event.pointerId) return;
    suppressClick = drag.moved;
    drag = null;
    viewport.classList.remove('dragging');
    pauseUntil = performance.now() + 1800;
  };
  viewport.addEventListener('pointerup', release);
  viewport.addEventListener('pointercancel', release);
  viewport.addEventListener('lostpointercapture', release);
  viewport.addEventListener('pointerleave', event => {
    if (drag && !drag.moved) release(event);
  });
  viewport.addEventListener('click', event => {
    if (!suppressClick) return;
    suppressClick = false;
    if (event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  schedule();
}

function startScrollEffects() {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.querySelector('.progress');
  const main = document.querySelector('main');
  const characters = [...document.querySelectorAll('.hero-art, .section-robot, .contact-companion')];
  const links = [...document.querySelectorAll('#navlinks a[href^="#"]')].map(link =>
    [link, document.querySelector(link.hash)]);
  let frame = 0;
  const render = () => {
    frame = 0;
    const position = scrollY;
    const height = innerHeight;
    const total = Math.max(1, document.documentElement.scrollHeight - height);
    progress.style.width = `${100 * Math.min(1, Math.max(0, position / total))}%`;
    const reduce = preference.matches;
    main.style.setProperty('--scroll-glow', reduce ? '0px' : `${position / total * 180}px`);
    for (const element of characters) {
      const bounds = element.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      const displacement = Math.max(-19, Math.min(19, (height / 2 - center) * .065));
      element.style.setProperty('--scroll-shift', reduce ? '0px' : `${displacement}px`);
    }
    let active;
    for (const [link, section] of links) {
      if (section.getBoundingClientRect().top <= height * .42) active = link;
    }
    if (position > 0 && position >= total - 2) active = links.at(-1)[0];
    for (const [link] of links) {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule, {passive: true});
  preference.addEventListener('change', schedule);
  render();
}

function scrollToLinkedProject() {
  const card = document.getElementById(location.hash.slice(1));
  if (!card?.matches('#project-grid .project-card')) return;
  if (card.hidden) document.querySelector('.filters button[data-filter="all"]').click();
  card.classList.add('visible');
  card.scrollIntoView({block: 'start'});
}

if (location.hash.startsWith('#project-')) requestAnimationFrame(scrollToLinkedProject);
window.addEventListener('hashchange', scrollToLinkedProject);
