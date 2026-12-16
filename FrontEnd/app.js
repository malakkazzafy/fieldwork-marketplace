const people = [
  {name:"Nadia Hassan",title:"Product designer & brand strategist",initials:"NH",rate:"$42/hr",rating:"4.9",reviews:38,skills:["Figma","UX research","Design systems"],bio:"I help early-stage teams turn complex ideas into clear, useful digital products."},
  {name:"Omar Khaled",title:"Full-stack developer",initials:"OK",rate:"$55/hr",rating:"5.0",reviews:24,skills:["React","Node.js","PostgreSQL"],bio:"Building reliable web products with thoughtful engineering and clean interfaces."},
  {name:"Salma Youssef",title:"Data scientist & AI engineer",initials:"SY",rate:"$48/hr",rating:"4.9",reviews:19,skills:["Python","Machine learning","SQL"],bio:"From messy data to useful models, dashboards and automation."}
];

const jobs = [
  {title:"Build a booking platform for a growing studio",client:"Northline Studio",budget:"$1,200 – $1,800",type:"Fixed price",level:"Intermediate",skills:["React","API integration","UX"]},
  {title:"Create a brand identity for a sustainable skincare line",client:"Morrow Goods",budget:"$450 – $700",type:"Fixed price",level:"Intermediate",skills:["Branding","Illustrator","Packaging"]},
  {title:"Automate weekly reporting from multiple data sources",client:"Atlas Operations",budget:"$35 – $50/hr",type:"Hourly",level:"Expert",skills:["Python","n8n","Data analysis"]}
];

const products = [
  {name:"Fieldnotes UI Kit",type:"Design system",price:"$39",desc:"A considered interface foundation for teams building editorial and productivity tools.",tag:"Figma"},
  {name:"Studio Finance Dashboard",type:"Web template",price:"$24",desc:"A clean dashboard template for tracking projects, invoices and cash flow.",tag:"HTML / CSS"},
  {name:"Motion Starter Pack",type:"Digital assets",price:"$18",desc:"A collection of subtle motion presets and transitions for product teams.",tag:"After Effects"}
];

const $ = s => document.querySelector(s);
const page = document.body.dataset.page || "home";

function header(){
return `<header class="topbar">
<div class="wrap nav">
<a class="brand" href="index.html">field<span>work</span>.</a>
<nav class="navlinks">
<a href="explore.html">Explore</a>
<a href="jobs.html">Find work</a>
<a href="explore.html#people">Freelancers</a>
<a href="explore.html#products">Digital goods</a>
</nav>
<div class="navright">
<a href="messages.html">Messages</a>
<a class="button small" href="login.html">Join Fieldwork</a>
<a class="avatar" href="dashboard.html">M</a>
</div>
<button class="mobile-menu light" id="menuBtn">Menu</button>
</div>
</header>`;
}

function footer(){
return `<footer class="footer">
<div class="wrap footer-inner">
<div>
<a class="brand" href="index.html" style="color:white">field<span>work</span>.</a>
<p>Good work starts with the right people.</p>
</div>
<div class="footer-links">
<a href="explore.html">Explore</a>
<a href="jobs.html">Find work</a>
<a href="my-products.html">Sell digital goods</a>
<a href="dashboard.html">Dashboard</a>
</div>
</div>
</footer>`;
}

function personCard(p){
return `<article class="person-card">
<div class="person-top">
<div class="person-pic">${p.initials}</div>
<div>
<h3>${p.name}</h3>
<p>${p.title}</p>
<div class="rating">★ ${p.rating} <span style="color:#818989;font-weight:400">(${p.reviews} reviews)</span></div>
</div>
</div>
<p style="margin-top:16px">${p.bio}</p>
<div class="skills">${p.skills.map(s=>`<span class="skill">${s}</span>`).join("")}</div>
<div class="card-bottom">
<span class="price">${p.rate}</span>
<a class="text-link" href="freelancer.html">View profile →</a>
</div>
</article>`;
}

function jobRow(j){
return `<article class="job-row">
<div>
<h3><a href="job.html">${j.title}</a></h3>
<p>${j.client} · ${j.type} · ${j.level}</p>
<div class="skills">${j.skills.map(s=>`<span class="skill">${s}</span>`).join("")}</div>
</div>
<div style="text-align:right">
<strong class="price">${j.budget}</strong>
<p><a class="text-link" href="job.html">View details →</a></p>
</div>
</article>`;
}

function productCard(p){
return `<article class="product-card">
<div class="product-visual">${p.tag}</div>
<span class="eyebrow">${p.type}</span>
<h3>${p.name}</h3>
<p>${p.desc}</p>
<div class="card-bottom">
<strong class="price">${p.price}</strong>
<a class="text-link" href="product.html">View product →</a>
</div>
</article>`;
}

function home(){
return `<main>
<section class="wrap hero">
<div>
<span class="eyebrow">A marketplace for independent work</span>
<h1>Find your people.<br><em>Make good work.</em></h1>
<p>Meet thoughtful freelancers, find meaningful projects and discover digital tools made by people who care about their craft.</p>
<form class="searchbar" id="homeSearch">
<input id="homeQuery" placeholder="What are you looking for?">
<button>Explore</button>
</form>
<p style="font-size:12px;margin-top:12px">Popular: Product design · Web development · AI automation</p>
</div>
<div class="hero-art">
<div class="art-tag">Independent by nature</div>
<div class="art-note">
<span class="eyebrow">The right collaboration</span>
<strong>Better work happens together.</strong>
<p>Find specialists, share ideas and build something worth putting your name on.</p>
</div>
</div>
</section>

<section class="section white">
<div class="wrap">
<div class="section-head">
<div>
<span class="eyebrow">People worth knowing</span>
<h2>Meet independent talent</h2>
<p>Specialists bringing care and clarity to every project.</p>
</div>
<a class="text-link" href="explore.html#people">Explore freelancers →</a>
</div>
<div class="grid">${people.map(personCard).join("")}</div>
</div>
</section>

<section class="section">
<div class="wrap">
<div class="section-head">
<div>
<span class="eyebrow">Fresh opportunities</span>
<h2>Work with purpose</h2>
<p>Projects from teams looking for their next great collaborator.</p>
</div>
<a class="text-link" href="jobs.html">Browse all jobs →</a>
</div>
<div>${jobs.map(jobRow).join("")}</div>
</div>
</section>

<section class="section white">
<div class="wrap">
<div class="section-head">
<div>
<span class="eyebrow">Made by the community</span>
<h2>Useful things, made well</h2>
<p>Digital products and resources from independent creators.</p>
</div>
<a class="text-link" href="explore.html#products">Discover digital goods →</a>
</div>
<div class="grid">${products.map(productCard).join("")}</div>
</div>
</section>

<section class="section">
<div class="wrap" style="display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center">
<div>
<span class="eyebrow">A better way to work</span>
<h2 style="font:800 34px Manrope">From first hello to final handoff.</h2>
<p class="subtle">Keep the important parts of working together in one place: proposals, agreements, project progress, payments and feedback.</p>
</div>
<div class="detail-list">
<div><strong>01 · Discover</strong><span>Find the right people or opportunity.</span></div>
<div><strong>02 · Agree</strong><span>Set expectations, scope and budget.</span></div>
<div><strong>03 · Collaborate</strong><span>Track work, tasks and deliverables.</span></div>
<div><strong>04 · Complete</strong><span>Review, pay and build trust.</span></div>
</div>
</div>
</section>
</main>`;
}

function explore(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">The marketplace</span>
<h1 class="page-title">Find the right fit.</h1>
<p class="subtle">Explore people, opportunities and digital products in one place.</p>
</div>
<a class="button" href="login.html">Start collaborating</a>
</div>

<div class="tabs">
<button class="active" data-tab="people">Freelancers</button>
<button data-tab="jobs">Jobs</button>
<button data-tab="products">Digital products</button>
</div>

<div class="two-col">
<aside class="sidebar">
<h3>Refine your search</h3>
<input class="input" id="filterSearch" placeholder="Search keywords">

<div class="filter">
<strong>Category</strong>
<label><input type="checkbox"> Design & creative</label>
<label><input type="checkbox"> Development</label>
<label><input type="checkbox"> Data & AI</label>
<label><input type="checkbox"> Marketing</label>
</div>

<div class="filter">
<strong>Budget / rate</strong>
<label><input type="checkbox"> Under $50</label>
<label><input type="checkbox"> $50–$100</label>
<label><input type="checkbox"> $100+</label>
</div>

<button class="outline small" id="clearFilters">Clear filters</button>
</aside>

<section id="exploreResults" class="grid" style="grid-template-columns:1fr 1fr">
${people.map(personCard).join("")}
</section>
</div>
</main>`;
}

function freelancer(){
return `<main class="wrap page">
<div class="profile-head">
<div class="person-pic">NH</div>
<div style="flex:1">
<span class="eyebrow">Independent professional · Available</span>
<h1>Nadia Hassan</h1>
<p class="subtle">Product designer & brand strategist · Alexandria, Egypt</p>
<div class="rating">★ 4.9 · 38 reviews · 6 years experience</div>
</div>
<div>
<button id="messageBtn">Message Nadia</button>
<button class="light" id="saveBtn">♡ Save</button>
</div>
</div>

<div class="profile-layout">
<div>
<section class="content-block">
<h2>About</h2>
<p>I help early-stage teams turn complex ideas into clear, useful digital products. My work combines product thinking, research and visual craft. I enjoy collaborating with founders and teams who value thoughtful decisions over decoration.</p>
</section>

<section class="content-block">
<h2>Selected work</h2>
<div class="grid" style="grid-template-columns:1fr 1fr">
<div class="product-visual">Northline</div>
<div class="product-visual">Morrow</div>
</div>
<p>Product strategy, UX direction and visual systems for growing teams.</p>
</section>

<section class="content-block">
<h2>Experience</h2>
<p><strong>Senior Product Designer</strong> · Independent · 2021 — Present</p>
<p><strong>Product Designer</strong> · Common Ground Studio · 2019 — 2021</p>
</section>

<section class="content-block">
<h2>Reviews</h2>
<p>“Nadia brought structure to a complicated brief and made the whole process feel collaborative.”</p>
<span class="rating">★ 5.0 · Product strategy project</span>
</section>
</div>

<aside>
<section class="content-block">
<h2>Rates & availability</h2>
<div class="detail-list">
<div><span>Hourly rate</span><strong>$42 / hr</strong></div>
<div><span>Availability</span><strong>20 hrs / week</strong></div>
<div><span>Response time</span><strong>Within a day</strong></div>
<div><span>Location</span><strong>Alexandria, EG</strong></div>
</div>
<hr style="border:0;border-top:1px solid var(--line);margin:20px 0">
<h2>Skills</h2>
<div class="skills">
<span class="skill">Figma</span>
<span class="skill">UX research</span>
<span class="skill">Design systems</span>
<span class="skill">Prototyping</span>
</div>
<h2>Languages</h2>
<p>Arabic · Native<br>English · Fluent</p>
</section>
</aside>
</div>
</main>`;
}

function job(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Job opportunity · Posted 2 days ago</span>
<h1 class="page-title">Build a booking platform for a growing studio</h1>
<p class="subtle">Posted by Northline Studio · Remote · Intermediate</p>
</div>
<button id="applyBtn">Submit a proposal</button>
</div>

<div class="profile-layout">
<div>
<section class="content-block">
<h2>About the project</h2>
<p>We are looking for a developer to help us build a clear, reliable booking experience for our growing creative studio. Clients should be able to browse available sessions, select a time, make a booking and receive confirmation.</p>

<h2 style="margin-top:25px">What you'll work on</h2>
<ul>
<li>Build responsive booking and availability pages.</li>
<li>Connect the booking flow to our existing API.</li>
<li>Create a simple management view for the studio team.</li>
<li>Test the full booking journey on desktop and mobile.</li>
</ul>

<h2 style="margin-top:25px">What we're looking for</h2>
<p>Experience with React, API integration and accessible responsive interfaces. Clear communication and thoughtful problem-solving matter to us.</p>
<div class="skills">
<span class="skill">React</span>
<span class="skill">API integration</span>
<span class="skill">UX</span>
<span class="skill">JavaScript</span>
</div>
</section>

<section class="content-block">
<h2>About the client</h2>
<strong>Northline Studio</strong>
<p>Verified client · Member since 2024 · 4.8 average rating</p>
</section>
</div>

<aside>
<section class="content-block">
<h2>Project details</h2>
<div class="detail-list">
<div><span>Budget</span><strong>$1,200 – $1,800</strong></div>
<div><span>Type</span><strong>Fixed price</strong></div>
<div><span>Duration</span><strong>4–6 weeks</strong></div>
<div><span>Experience</span><strong>Intermediate</strong></div>
<div><span>Proposals</span><strong>12 received</strong></div>
<div><span>Deadline</span><strong>Flexible</strong></div>
</div>
<button style="width:100%;margin-top:20px" id="applyBtn2">Submit a proposal</button>
<button class="light" style="width:100%;margin-top:9px" id="saveJob">♡ Save job</button>
</section>
</aside>
</div>
</main>`;
}

function product(){
return `<main class="wrap page">
<div class="profile-layout">
<div>
<div class="product-visual" style="height:360px;font-size:46px">FIELDNOTES / UI</div>

<div class="content-block">
<span class="eyebrow">Design system · Figma</span>
<h1 class="page-title">Fieldnotes UI Kit</h1>
<p>A considered interface foundation for teams building editorial and productivity tools. Thoughtful type, useful components and flexible layouts designed to help you start with clarity.</p>

<h2>What's included</h2>
<ul>
<li>120+ reusable interface components</li>
<li>Responsive layouts and design tokens</li>
<li>Light and dark themes</li>
<li>Documentation and usage examples</li>
</ul>

<h2>Requirements</h2>
<p>Figma account. Compatible with current desktop and browser versions.</p>

<h2>Questions & answers</h2>
<p><strong>Can I use this for client projects?</strong><br>Yes, under the included single-project commercial license.</p>

<div class="form-row">
<textarea class="input" rows="3" placeholder="Ask the creator a question"></textarea>
<button class="small" id="askBtn">Send question</button>
</div>
</div>
</div>

<aside>
<section class="content-block">
<span class="eyebrow">Created by Nadia Hassan</span>
<h2>Fieldnotes UI Kit</h2>
<div class="rating">★ 4.9 · 18 reviews</div>
<h1 style="font:800 34px Manrope;margin:15px 0">$39</h1>
<p>One-time purchase · Personal & commercial use</p>
<button style="width:100%" id="buyBtn">Buy product</button>
<button class="light" style="width:100%;margin-top:9px" id="wishlistBtn">♡ Add to wishlist</button>
<hr style="border:0;border-top:1px solid var(--line);margin:20px 0">

<div class="detail-list">
<div><span>Version</span><strong>2.4.1</strong></div>
<div><span>Last update</span><strong>Nov 2026</strong></div>
<div><span>File type</span><strong>Figma</strong></div>
<div><span>Delivery</span><strong>Instant</strong></div>
</div>
</section>
</aside>
</div>
</main>`;
}

function dashboard(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Tuesday, 16 December 2026</span>
<h1 class="page-title">Good afternoon, Malak.</h1>
<p class="subtle">Here's what's happening across your work.</p>
</div>
<a class="button" href="jobs.html">Find a project</a>
</div>

<div class="stats">
<div class="stat"><span>Active projects</span><strong>3</strong></div>
<div class="stat"><span>Proposals sent</span><strong>8</strong></div>
<div class="stat"><span>Profile views</span><strong>126</strong></div>
<div class="stat"><span>Wallet balance</span><strong>$840</strong></div>
</div>

<div class="profile-layout">
<div>
<section class="content-block">
<div class="section-head">
<div>
<h2>Active projects</h2>
<p class="subtle">Keep an eye on current work.</p>
</div>
<a class="text-link" href="workspace.html">View workspace →</a>
</div>

<table class="table">
<tr><th>Project</th><th>Client</th><th>Status</th></tr>
<tr><td>Website redesign</td><td>Northline</td><td><span class="skill">In progress</span></td></tr>
<tr><td>Data reporting flow</td><td>Atlas Ops</td><td><span class="skill">Review</span></td></tr>
<tr><td>Brand guidelines</td><td>Morrow</td><td><span class="skill">In progress</span></td></tr>
</table>
</section>

<section class="content-block">
<h2>Recent activity</h2>
<p>↗ Northline Studio sent a new message · 25 minutes ago</p>
<p>✓ Your proposal for “Data reporting flow” was viewed · Yesterday</p>
<p>↗ New invitation from Atlas Operations · 2 days ago</p>
</section>
</div>

<aside>
<section class="content-block">
<h2>Profile strength</h2>
<h1 style="font:800 32px Manrope;color:var(--green)">82%</h1>
<p>You're close to a complete profile. Add one more portfolio item to improve your visibility.</p>
<a class="text-link" href="profile.html">Edit profile →</a>
</section>

<section class="content-block">
<h2>Upcoming</h2>
<p><strong>Project check-in</strong><br><span class="subtle">Tomorrow · 11:00 AM</span></p>
<p><strong>Submit first draft</strong><br><span class="subtle">Friday · Northline</span></p>
</section>
</aside>
</div>
</main>`;
}

function workspace(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Project workspace · Active</span>
<h1 class="page-title">Website redesign</h1>
<p class="subtle">Northline Studio · Contract #CW-2048</p>
</div>
<button id="completeBtn">Request completion</button>
</div>

<div class="stats">
<div class="stat"><span>Project budget</span><strong>$1,600</strong></div>
<div class="stat"><span>Progress</span><strong>65%</strong></div>
<div class="stat"><span>Start date</span><strong>Nov 20</strong></div>
<div class="stat"><span>Due date</span><strong>Dec 22</strong></div>
</div>

<div class="profile-layout">
<div>
<section class="content-block">
<h2>Project progress</h2>
<div style="height:9px;background:#e8ebe6">
<div style="width:65%;height:9px;background:var(--green)"></div>
</div>
<p>65% complete · Design approved, development in progress.</p>
</section>

<section class="content-block">
<h2>Tasks & milestones</h2>
<p>✓ Discovery and requirements <span class="subtle">· Complete</span></p>
<p>✓ Wireframes and design system <span class="subtle">· Complete</span></p>
<p>◉ Homepage development <span class="subtle">· In progress</span></p>
<p>○ Responsive testing <span class="subtle">· Upcoming</span></p>
<p>○ Final handoff <span class="subtle">· Upcoming</span></p>
</section>

<section class="content-block">
<h2>Deliverables</h2>
<div class="notice">Homepage design — Approved</div>
<div class="notice">Responsive prototype — In review</div>
<button class="outline small" id="uploadBtn">＋ Add deliverable</button>
</section>
</div>

<aside>
<section class="content-block">
<h2>Project details</h2>
<p><strong>Client</strong><br>Northline Studio</p>
<p><strong>Freelancer</strong><br>Malak Kazzafy</p>
<p><strong>Contract terms</strong><br>Fixed price · 3 milestones</p>
<a class="text-link" href="messages.html">Open conversation →</a>
</section>
</aside>
</div>
</main>`;
}

function wallet(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Your finances</span>
<h1 class="page-title">Wallet & activity</h1>
<p class="subtle">A clear view of earnings, payments and withdrawals.</p>
</div>
<button id="withdrawBtn">Request withdrawal</button>
</div>

<div class="stats">
<div class="stat"><span>Available balance</span><strong>$840.00</strong></div>
<div class="stat"><span>Pending</span><strong>$320.00</strong></div>
<div class="stat"><span>Total earned</span><strong>$4,820</strong></div>
<div class="stat"><span>Total withdrawn</span><strong>$3,660</strong></div>
</div>

<section class="content-block">
<div class="section-head">
<div>
<h2>Transactions</h2>
<p class="subtle">Recent wallet activity.</p>
</div>
<select class="input" style="width:auto">
<option>All activity</option>
<option>Payments</option>
<option>Withdrawals</option>
</select>
</div>

<table class="table">
<tr><th>Description</th><th>Date</th><th>Status</th><th>Amount</th></tr>
<tr><td>Website redesign · Milestone 2</td><td>Dec 14, 2026</td><td>Completed</td><td class="price">+$520.00</td></tr>
<tr><td>Withdrawal to bank</td><td>Dec 10, 2026</td><td>Completed</td><td>−$400.00</td></tr>
<tr><td>Data reporting flow · Deposit</td><td>Dec 08, 2026</td><td>Pending</td><td class="price">+$320.00</td></tr>
<tr><td>Platform commission</td><td>Dec 04, 2026</td><td>Completed</td><td>−$32.00</td></tr>
</table>
</section>
</main>`;
}

function messages(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Stay in touch</span>
<h1 class="page-title">Messages</h1>
<p class="subtle">Conversations connected to your work.</p>
</div>
</div>

<div class="message-layout">
<aside class="conversation">
<input class="input" placeholder="Search conversations">

<div class="conversation-item">
<div class="person-pic">NL</div>
<div>
<strong>Northline Studio</strong>
<p class="subtle">Could you share the latest preview?</p>
</div>
</div>

<div class="conversation-item">
<div class="person-pic">AT</div>
<div>
<strong>Atlas Operations</strong>
<p class="subtle">Thanks for sending the proposal.</p>
</div>
</div>

<div class="conversation-item">
<div class="person-pic">MY</div>
<div>
<strong>Morrow Goods</strong>
<p class="subtle">The brand direction looks great.</p>
</div>
</div>
</aside>

<section class="chat">
<div>
<strong>Northline Studio</strong>
<p class="subtle">Project: Website redesign</p>
<hr style="border:0;border-top:1px solid var(--line)">
</div>

<div class="chat-messages">
<div class="bubble">Hi Malak, how is the homepage coming along?</div>
<div class="bubble mine">The main layout is ready. I'm polishing the responsive states now.</div>
<div class="bubble">Could you share the latest preview when you have a moment?</div>
</div>

<form class="chat-send" id="messageForm">
<input class="input" id="messageInput" placeholder="Write a message...">
<button>Send</button>
</form>
</section>
</div>
</main>`;
}

function profile(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Your professional presence</span>
<h1 class="page-title">My profile</h1>
<p class="subtle">Help clients understand what you do and how you work.</p>
</div>
<button id="saveProfile">Save changes</button>
</div>

<div class="profile-layout">
<div>
<section class="content-block">
<h2>Basic information</h2>
<div class="form-row">
<label>Professional title</label>
<input class="input" value="AI & Automation Developer">
</div>
<div class="form-row">
<label>About</label>
<textarea class="input" rows="5">I build practical automations and integrations that help teams reduce repetitive work and make better use of their data.</textarea>
</div>
<div class="detail-list">
<div class="form-row">
<label>Hourly rate</label>
<input class="input" value="$35">
</div>
<div class="form-row">
<label>Availability</label>
<select class="input">
<option>Available</option>
<option>Busy</option>
</select>
</div>
</div>
</section>

<section class="content-block">
<h2>Skills & languages</h2>
<div class="skills">
<span class="skill">Python</span>
<span class="skill">n8n</span>
<span class="skill">REST APIs</span>
<span class="skill">LLMs</span>
<span class="skill">Docker</span>
</div>
<input class="input" placeholder="Add a skill">
<p class="subtle">Languages: Arabic (Native), English (Professional)</p>
</section>

<section class="content-block">
<h2>Experience & portfolio</h2>
<p><strong>AI Automation Projects</strong> · Personal projects and demonstrations</p>
<p class="subtle">Add project links, certificates, achievements and portfolio examples.</p>
<button class="outline small" id="addPortfolio">＋ Add portfolio item</button>
</section>
</div>

<aside>
<section class="content-block">
<h2>Profile preview</h2>
<div class="person-pic">MK</div>
<h3 style="font:700 18px Manrope">Malak Kazzafy</h3>
<p class="subtle">AI & Automation Developer</p>
<div class="notice">Profile completion: 82%</div>
<a class="text-link" href="freelancer.html">View public profile →</a>
</section>
</aside>
</div>
</main>`;
}

function myProducts(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Creator studio</span>
<h1 class="page-title">My digital products</h1>
<p class="subtle">Manage products, versions, listings and customer questions.</p>
</div>
<button id="newProduct">＋ Add a product</button>
</div>

<div class="stats">
<div class="stat"><span>Published products</span><strong>4</strong></div>
<div class="stat"><span>Total sales</span><strong>86</strong></div>
<div class="stat"><span>Revenue</span><strong>$2,140</strong></div>
<div class="stat"><span>Average rating</span><strong>4.8 ★</strong></div>
</div>

<section class="content-block">
<table class="table">
<tr><th>Product</th><th>Listing</th><th>Version</th><th>Sales</th><th>Status</th></tr>
<tr><td>Fieldnotes UI Kit</td><td>$39</td><td>2.4.1</td><td>42</td><td>Published</td></tr>
<tr><td>Studio Finance Dashboard</td><td>$24</td><td>1.2.0</td><td>28</td><td>Published</td></tr>
<tr><td>Motion Starter Pack</td><td>$18</td><td>1.0.2</td><td>16</td><td>Published</td></tr>
</table>
</section>

<section class="content-block">
<h2>Customer questions</h2>
<p><strong>Can I use the kit for multiple client projects?</strong> <span class="subtle">· Asked 2 hours ago</span></p>
<button class="outline small" id="answerQuestion">Write an answer</button>
</section>
</main>`;
}

function jobsPage(){
return `<main class="wrap page">
<div class="page-head">
<div>
<span class="eyebrow">Opportunities</span>
<h1 class="page-title">Find work that fits.</h1>
<p class="subtle">Explore projects posted by clients and teams.</p>
</div>
<a class="button" href="login.html">Post a job</a>
</div>

<div class="two-col">
<aside class="sidebar">
<input class="input" id="jobSearch" placeholder="Search jobs">
<div class="filter">
<strong>Project type</strong>
<label><input type="checkbox"> Fixed price</label>
<label><input type="checkbox"> Hourly</label>
</div>
<div class="filter">
<strong>Experience</strong>
<label><input type="checkbox"> Entry</label>
<label><input type="checkbox"> Intermediate</label>
<label><input type="checkbox"> Expert</label>
</div>
</aside>

<section id="jobResults">
${jobs.map(jobRow).join("")}
</section>
</div>
</main>`;
}

function login(){
return `<main class="wrap page" style="max-width:520px">
<section class="content-block" style="padding:34px">
<span class="eyebrow">Welcome to Fieldwork</span>
<h1 class="page-title">Good work starts here.</h1>
<p class="subtle">Sign in or create an account to find projects, meet talent and manage your work.</p>

<div class="tabs">
<button class="active" data-auth="login">Sign in</button>
<button data-auth="signup">Create account</button>
</div>

<form id="authForm">
<div class="form-row">
<label>Email address</label>
<input class="input" type="email" required placeholder="you@example.com">
</div>
<div class="form-row">
<label>Password</label>
<input class="input" type="password" required placeholder="Your password">
</div>
<div class="form-row" id="accountType" hidden>
<label>I want to</label>
<select class="input">
<option>Work as a freelancer</option>
<option>Hire independent talent</option>
</select>
</div>
<button style="width:100%">Continue</button>
</form>

<p class="subtle" style="font-size:12px;text-align:center">By continuing, you agree to our terms and privacy policy.</p>
</section>
</main>`;
}

const views = {
home,
explore,
freelancer,
job,
product,
dashboard,
workspace,
wallet,
messages,
profile,
"my-products":myProducts,
jobs:jobsPage,
login
};

$("#app").innerHTML = header() + (views[page] || home)() + footer();

function notify(message){
let n = document.createElement("div");
n.className = "notice";
n.textContent = message;
n.style.position = "fixed";
n.style.bottom = "20px";
n.style.right = "20px";
n.style.zIndex = "30";
n.style.boxShadow = "0 8px 30px #202b3620";
document.body.appendChild(n);
setTimeout(()=>n.remove(),2800);
}

document.addEventListener("click",e=>{

const tab = e.target.closest(".tabs [data-tab]");

if(tab){
document.querySelectorAll(".tabs [data-tab]").forEach(x=>x.classList.remove("active"));
tab.classList.add("active");

const key = tab.dataset.tab;
const area = $("#exploreResults");

if(area){
area.innerHTML = key === "people"
? people.map(personCard).join("")
: key === "jobs"
? jobs.map(jobRow).join("")
: products.map(productCard).join("");

area.style.gridTemplateColumns = key === "people" || key === "products"
? "1fr 1fr"
: "1fr";
}
}

const auth = e.target.closest("[data-auth]");

if(auth){
document.querySelectorAll("[data-auth]").forEach(x=>x.classList.remove("active"));
auth.classList.add("active");
$("#accountType").hidden = auth.dataset.auth !== "signup";
$("#authForm button").textContent = auth.dataset.auth === "signup"
? "Create account"
: "Sign in";
}

const actions = {
messageBtn:"Opening a conversation with Nadia.",
saveBtn:"Freelancer saved to your bookmarks.",
applyBtn:"Your proposal form is ready.",
applyBtn2:"Your proposal form is ready.",
saveJob:"Job saved to your bookmarks.",
buyBtn:"Checkout is ready to be connected.",
wishlistBtn:"Product added to your wishlist.",
askBtn:"Your question has been submitted.",
completeBtn:"Completion request prepared.",
uploadBtn:"Choose a file to add as a deliverable.",
withdrawBtn:"Withdrawal request prepared.",
saveProfile:"Profile changes saved.",
addPortfolio:"Portfolio form opened.",
newProduct:"New product form opened.",
answerQuestion:"Answer editor opened.",
menuBtn:"Navigation: Explore · Find work · Dashboard."
};

for(const id in actions){
if(e.target.closest("#"+id)){
notify(actions[id]);

if(id === "saveBtn" || id === "saveJob" || id === "wishlistBtn"){
e.target.closest("button").textContent = "✓ Saved";
}
}
}
});

// Select the requested Explore tab when the page opens from a navigation link.
if(page === "explore"){
const requestedTab = location.hash.replace("#","");

if(["people","jobs","products"].includes(requestedTab)){
document.querySelector(`.tabs [data-tab="${requestedTab}"]`)?.click();
}
}

document.addEventListener("submit",e=>{
e.preventDefault();

if(e.target.id === "homeSearch"){
location.href = "explore.html?q=" + encodeURIComponent($("#homeQuery").value);
}

if(e.target.id === "messageForm"){
const input = $("#messageInput");

if(input.value.trim()){
const b = document.createElement("div");
b.className = "bubble mine";
b.textContent = input.value;
$(".chat-messages").appendChild(b);
input.value = "";
}
}

if(e.target.id === "authForm"){
notify("Demo only: connect this form to your authentication backend.");
}
});

document.addEventListener("input",e=>{

if(e.target.id === "filterSearch"){
const q = e.target.value.toLowerCase();

document.querySelectorAll("#exploreResults article").forEach(card=>{
card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none";
});
}

if(e.target.id === "jobSearch"){
const q = e.target.value.toLowerCase();

document.querySelectorAll("#jobResults .job-row").forEach(card=>{
card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none";
});
}
});

$("#clearFilters")?.addEventListener("click",()=>{
$("#filterSearch").value = "";

document.querySelectorAll("#exploreResults article").forEach(x=>{
x.style.display = "";
});

document.querySelectorAll(".sidebar input[type=checkbox]").forEach(x=>{
x.checked = false;
});
});