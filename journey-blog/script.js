const profile = {
  name: "Christian Kyle Paredes",
  image: "images/chano.webp",
  email: "aisat.paredes235602@gmail.com",
  facebook: "https://www.facebook.com/christiankylep",
  github: "https://github.com/Chano905",
};

const iconPaths = {
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  up: '<path d="M12 20V5m-6 6 6-6 6 6"/>',
  book: '<path d="M12 7a5 5 0 0 0-5-3H3v14h4a5 5 0 0 1 5 3 5 5 0 0 1 5-3h4V4h-4a5 5 0 0 0-5 3Z"/><path d="M12 7v14"/>',
  bag: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a20 20 0 0 0 18 0m-9 0v3"/>',
  note: '<path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M9 8h6m-6 4h6m-6 4h3"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  facebook: '<path d="M18 3h-3a5 5 0 0 0-5 5v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z"/>',
  spark: '<path d="M12 2c0 6.5 3.5 10 10 10-6.5 0-10 3.5-10 10 0-6.5-3.5-10-10-10 6.5 0 10-3.5 10-10Z"/>',
};
const icon = (name, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
const eyebrow = (text) => `<div class="eyebrow"><span aria-hidden="true"></span>${text}</div>`;
const entryLink = (entry) => `#/posts/${entry.slug}`;

const artShapes = [
  '<rect x="51" y="16" width="151" height="86" rx="9" class="art-paper" /> <path d="M51 36h151M87 59l-12 10 12 10m27-20 12 10-12 10m-10-24-7 28m43-6h23" /> <path class="art-soft" d="M180 26h10M157 92h22M196 106h16V83M40 42V23h7" /> <circle cx="63" cy="26" r="1.5" fill="currentColor" /> <circle cx="71" cy="26" r="1.5" fill="currentColor" opacity=".55" /> <circle cx="79" cy="26" r="1.5" fill="currentColor" opacity=".26" />',
  '<path class="art-paper" d="m76 68 50-23 50 23-50 24z" /> <path class="art-paper" d="m76 80 50 24 50-24V68l-50 24-50-24z" /> <path class="art-paper" d="m76 55 50-23 50 23-50 24z" /> <path class="art-paper" d="m76 67 50 24 50-24V55l-50 24-50-24z" /> <path class="art-paper" d="m76 41 50-23 50 23-50 24z" /> <path class="art-paper" d="m76 53 50 24 50-24V41l-50 24-50-24z" /> <path d="m105 41 21-10 21 10-21 10z" /> <path class="art-soft" d="M64 55H49v29m139-30h18v-20M55 91h11m123 2h11m-5.5-5.5v11" /> <circle cx="49" cy="85" r="3" class="art-paper" /> <circle cx="206" cy="31" r="3" class="art-paper" />',
  '<path class="art-soft" d="M129 42v15m-56 17V57h112v17m-56 0V57m-77-23h20m-10-10v20m129 50h16" /> <rect x="105" y="15" width="48" height="29" rx="5" class="art-paper" /> <rect x="53" y="73" width="40" height="29" rx="5" class="art-paper" /> <rect x="109" y="73" width="40" height="29" rx="5" class="art-paper" /> <rect x="165" y="73" width="40" height="29" rx="5" class="art-paper" /> <path d="M118 26h21m-16 7h12m-69 54h14m42 0h14m42 0h14" /> <circle cx="129" cy="57" r="3" class="art-paper" />',
  '<rect x="59" y="17" width="136" height="86" rx="9" class="art-paper" /> <path d="M59 35h136m-104 0v68m-23-77h15m-14 22h12m-12 10h9m-9 10h12" /> <rect x="103" y="46" width="76" height="43" rx="5" /> <path d="m114 77 14-13 13 7 23-15m-6 0h6v6" /> <path class="art-soft" d="M45 61V46m0 23v3m159-28V24h-6m-4 85h-26" />',
];
const illustration = (i) => `<div class="chapter-art art-${i}" aria-hidden="true"><span class="art-index">0${i + 1}</span>
  <svg viewBox="0 0 260 120" fill="none"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${artShapes[i]}</g></svg></div>`;

const portrait = () => `<figure class="portrait">
  <div class="portrait-rings" aria-hidden="true"></div><div class="portrait-dots" aria-hidden="true"></div><div class="portrait-outline" aria-hidden="true"></div>
  <span class="portrait-spark" aria-hidden="true">${icon("spark", 34)}</span><span class="portrait-plus" aria-hidden="true">+</span>
  <div class="portrait-frame"><img src="${profile.image}" alt="${profile.name} wearing a blue jacket and tinted glasses" width="1050" height="1400"></div>
  <figcaption class="portrait-label"><span class="portrait-icon">${icon("cap", 23)}</span><span><strong>${profile.name}</strong><small>CS student · Working student</small></span></figcaption>
  <span class="portrait-figure" aria-hidden="true">FIG. 01 / THE AUTHOR</span>
</figure>`;

const photo = (p, extra = "") => `<img src="${p.src}" alt="${p.alt}" style="object-position:${p.position}" ${extra}>`;

const card = (entry, i) => `<article class="entry-card"><a href="${entryLink(entry)}">
  ${entry.photo ? `<div class="entry-photo">${photo(entry.photo, 'loading="lazy"')}</div>` : illustration(i)}
  <div class="entry-card-body"><span class="entry-label">${entry.label}</span><h3>${entry.title}</h3><p>${entry.summary}</p>
  <span class="read-link">Read ${entry.photo ? "story" : "chapter"} ${icon("arrow", 17)}</span></div></a></article>`;

const entrySection = (id, cls, grid, label, title, desc, range, entries) => `<section id="${id}" class="journal-section ${cls}"><div class="shell">
  <div class="section-heading"><div>${eyebrow(label)}<h2>${title}</h2><p>${desc}</p></div><span class="section-aside" aria-hidden="true"><span></span> ${range}</span></div>
  <div class="entry-grid ${grid}">${entries.map(card).join("")}</div></div></section>`;

const jumpLink = ([href, name, label, desc]) => `<a class="jump-link" href="${href}"><span class="jump-icon">${icon(name, 22)}</span>
  <span><strong>${label}</strong><small>${desc}</small></span><span class="jump-arrow">${icon("diagonal", 16)}</span></a>`;

const homePage = () => `<section id="home" class="hero"><div class="shell hero-inner"><div class="hero-copy">
  <span class="hero-tag"><span></span>The working student journal</span>
  <h1>My Computer<br class="hero-break"> <em>Science Journey.</em></h1>
  <p>Four years of code, work shifts, and figuring things out. A personal journal about finding my footing in a course that never felt like my comfort zone.</p>
  <div class="hero-actions"><a class="button button-primary" href="#college-years">Explore my journey ${icon("down", 18)}</a><a class="button button-outline" href="#/about">About me ${icon("diagonal", 16)}</a></div>
</div>${portrait()}</div></section>
<section class="jump-section" aria-label="In this journal"><div class="shell jump-grid">${[
  ["#college-years", "book", "4 College Years", "A chapter for every year"],
  ["#ojt", "bag", "3 OJT Stories", "Beyond the classroom"],
  ["#reflection", "note", "1 Final Reflection", "What stayed with me"],
].map(jumpLink).join("")}</div></section>
${entrySection("college-years", "college-section", "college-grid", "01 / The chapters", "The College Years", "From my first line of code to my last capstone revision.", "YEAR 01 — 04", collegeYears)}
${entrySection("ojt", "ojt-section", "ojt-grid", "02 / Field notes", "Beyond the Classroom", "Three moments from on-the-job training that changed how I work.", "OJT 01 — 03", ojtEntries)}
<section id="reflection" class="reflection-section"><div class="shell reflection-card"><div class="reflection-pattern" aria-hidden="true"><span>“</span></div>
  <div class="reflection-copy">${eyebrow("03 / Final reflection")}<h2>${reflection.title}</h2><p>${reflection.summary}</p>
  <a class="button button-white" href="${entryLink(reflection)}">Read the reflection ${icon("arrow", 18)}</a></div></div></section>`;

const backLink = (href, text) => `<a class="back-link" href="${href}">${icon("left", 17)} ${text}</a>`;

const aboutPage = () => `<div class="detail-surface"><div class="shell">${backLink("#home", "Back to home")}<section class="about-layout"><div class="detail-copy">
  ${eyebrow("Behind the journal")}<h1>Hi, I’m <em>${profile.name}.</em></h1>
  <p class="detail-intro">I studied Computer Science while working from first year to fourth year. This journal is about doing both, even when I wasn’t sure CS was for me.</p>
  <div class="reading-body"><p>Some days I spent more time on shift than studying. On those days, my goal was just to get home, rest, and do one thing to move a project forward. Sometimes that meant running one test. Sometimes it meant sending one clear question to the group chat.</p>
  <p>I don't remember every assignment I submitted. What stuck with me were the times something didn't work and I learned a better way to fix it. Those are the stories I wanted to write down.</p></div>
  <div class="hero-actions"><a class="button button-primary" href="#college-years">Read my journey ${icon("arrow", 18)}</a><a class="button button-outline" href="#/contact">Contact ${icon("diagonal", 16)}</a></div>
</div>${portrait()}</section></div></div>`;

function gmailCompose(subject, body) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: profile.email });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params}`;
}

const contactItem = ([label, detail, href, name]) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer"><span class="jump-icon">${icon(name, 22)}</span>
  <span class="contact-link-text"><strong>${label}</strong><small>${detail}</small></span>${icon("diagonal", 18)}</a></li>`;

const contactPage = () => `<div class="detail-surface"><div class="shell">${backLink("#home", "Back to home")}<section class="contact-layout"><div class="detail-copy">
  ${eyebrow("Contact")}<h1>Let’s <em>talk.</em></h1>
  <p class="detail-intro">Have a question about studying CS while working, or want to share what helped you get through it? I’d like to hear your story.</p>
  <ul class="contact-links" aria-label="Ways to contact ${profile.name}">${[
    ["Email", profile.email, gmailCompose(), "mail"],
    ["Facebook", profile.name, profile.facebook, "facebook"],
    ["GitHub", "@Chano905", profile.github, "code"],
  ].map(contactItem).join("")}</ul></div>
  <form class="contact-form" id="contact-form"><h2>Write a note</h2>
    <label for="contact-name">Your name</label><input id="contact-name" name="name" autocomplete="name" placeholder="Name" required maxlength="100">
    <label for="contact-subject">Subject</label><input id="contact-subject" name="subject" placeholder="What’s on your mind?" required maxlength="150">
    <label for="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" placeholder="Write your message here" required maxlength="3000"></textarea>
    <button type="submit" class="button button-primary">Open in Gmail ${icon("diagonal", 18)}</button>
    <div class="form-status" role="status"></div>
  </form></section></div></div>`;

function postPage(entry) {
  const i = allEntries.indexOf(entry);
  const prev = allEntries[i - 1], next = allEntries[i + 1];
  const [back, backText] = entry.photo ? ["#ojt", "OJT stories"] : entry === reflection ? ["#reflection", "the journal"] : ["#college-years", "college years"];
  const art = entry.photo ? `<figure class="post-photo">${photo(entry.photo)}<figcaption>${entry.label} / From my on-the-job training</figcaption></figure>`
    : entry !== reflection ? illustration(i) : "";
  return `<article class="detail-surface post-surface"><div class="reading-shell">${backLink(back, "Back to " + backText)}
    <header class="post-heading detail-copy">${eyebrow(entry.label + " / The CS Journey")}<h1>${entry.title}</h1><p class="detail-intro">${entry.summary}</p>
    <div class="byline"><img src="${profile.image}" alt="" width="36" height="36"> <span>By <strong>${profile.name}</strong></span><span class="read-time">${Math.ceil(entry.story.join(" ").split(/\s+/).length / 200)} min read</span></div></header>
    ${art}<ul class="topic-list" aria-label="Topics">${entry.topics.map((t) => `<li>${t}</li>`).join("")}</ul>
    <div class="reading-body">${entry.story.map((p) => `<p>${p}</p>`).join("")}</div>
    <aside class="takeaway">${eyebrow("The lesson I kept")}<p>${entry.takeaway}</p></aside>
    <nav class="post-pagination" aria-label="More journal entries">
    ${prev ? `<a href="${entryLink(prev)}"><span>${icon("left", 16)} Previous entry</span>${prev.title}</a>` : ""}
    ${next ? `<a class="next-post" href="${entryLink(next)}"><span>Next entry ${icon("arrow", 16)}</span>${next.title}</a>` : ""}
    </nav></div></article>`;
}

const notFoundPage = () => `<section class="detail-surface"><div class="reading-shell detail-copy">${eyebrow("404 / Missing entry")}<h1>Page not found.</h1>
  <p class="detail-intro">That page isn’t part of the journal. You can find every chapter on the home page.</p>
  <a class="button button-primary" href="#home">Back to home ${icon("arrow", 18)}</a></div></section>`;

// Router, menu, at contact form
const main = document.getElementById("main-content");
const nav = document.getElementById("site-navigation");
const toggle = document.getElementById("menu-toggle");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  toggle.innerHTML = icon(open ? "close" : "menu", 24);
}

function render() {
  const hash = location.hash || "#home";
  const entry = allEntries.find((e) => entryLink(e) === hash);
  let title = "";
  let html = homePage();
  if (hash === "#/about") [title, html] = ["About", aboutPage()];
  else if (hash === "#/contact") [title, html] = ["Contact", contactPage()];
  else if (entry) [title, html] = [entry.title, postPage(entry)];
  else if (hash.startsWith("#/")) [title, html] = ["Page not found", notFoundPage()];

  main.innerHTML = html;
  document.title = title ? `${title} | CS Journey` : `My Computer Science Journey | ${profile.name}`;
  document.querySelectorAll(".site-header nav a, .header-contact").forEach((a) => {
    if (a.getAttribute("href") === hash) a.setAttribute("aria-current", hash.startsWith("#/") ? "page" : "location");
    else a.removeAttribute("aria-current");
  });
  setMenu(false);
  if (hash.startsWith("#/") || hash === "#home") window.scrollTo({ top: 0, behavior: "instant" });
  else document.getElementById(hash.slice(1))?.scrollIntoView();
}

document.querySelectorAll("[data-icon]").forEach((el) => {
  el.outerHTML = icon(el.dataset.icon, el.dataset.size);
});
document.getElementById("year").textContent = new Date().getFullYear();
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.querySelector(".site-header").addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
});
document.querySelector(".skip-link").addEventListener("click", (e) => { e.preventDefault(); main.focus(); });
main.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const [name, subject, message] = ["name", "subject", "message"].map((k) => data.get(k).trim());
  const status = e.target.querySelector(".form-status");
  if (!name || !subject || !message) { status.textContent = "Please fill in all three fields."; return; }
  const href = gmailCompose(subject, `${message}\n\n— ${name}`);
  status.innerHTML = 'Review and send your draft in Gmail. <a target="_blank" rel="noopener noreferrer">Reopen draft</a>';
  status.querySelector("a").href = href;
  window.open(href, "_blank", "noopener,noreferrer");
});
document.querySelector(".theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

// Progress bar at pag-highlight ng kasalukuyang section sa menu
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector(".progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  if (location.hash.startsWith("#/")) return;
  let current = "home";
  for (const id of ["college-years", "ojt", "reflection"]) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < innerHeight / 2) current = id;
  }
  nav.querySelectorAll("a").forEach((a) => {
    if (a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("hashchange", render);
render();
