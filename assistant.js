
/* INFLUXYN site assistant — left-side chat box. Answers common questions from the site's own content.
   Edit the INTENTS list below to change or add answers. */
(function () {
  'use strict';
  var WA = 'https://wa.me/94750348396';
  var NAME = 'INFLUXYN Assistant';

  /* ---------- knowledge base ---------- */
  /* ---------- knowledge base: grounded in the website pages ---------- */
  var INTENTS = [
    { k: ['hi', 'hello', 'hey', 'hola', 'good morning', 'good evening', 'ayubowan'], greet: true,
      a: 'Hi! 👋 Welcome to INFLUXYN. I can help you explore our services, website plans, add-ons, project timelines, payment process, live demos and free business tools. I use information from our website; custom requirements are confirmed by our team. What are you planning to build?' },
    { k: ['thanks', 'thank you', 'thx', 'great', 'ok thanks'], thanks: true,
      a: 'You’re welcome! 😊 If you have a project in mind, I can help you find the right service or plan.' },

    { k: ['business tools', 'tools', 'free tools', 'toolkit', 'website tools', 'business toolkit'],
      a: '<b>INFLUXYN Business Tools</b><br>Use our free tools to plan your next digital project:<br>• <a href="/tools/website-estimator.html">Website Budget Estimator</a> – get an indicative website project estimate in LKR.<br>• <a href="/tools/project-brief.html">Project Brief Builder</a> – prepare a clear project brief to share with our team.<br>• <a href="/tools/content-planner.html">Website Content Planner</a> – choose the pages your website needs and generate a content plan.<br><br><a href="/tools/">Open all Business Tools</a>.' },

    { k: ['website estimator', 'budget estimator', 'estimate website', 'website estimate', 'website budget', 'calculate website cost', 'website calculator'],
      a: 'Use the <a href="/tools/website-estimator.html">Website Budget Estimator</a> to select your website type, approximate number of pages, content preparation and additional features. It provides an indicative estimate in Sri Lankan rupees; the final quote is confirmed after consultation. You can send the estimate to INFLUXYN through WhatsApp from the result section.' },

    { k: ['project brief', 'brief builder', 'project requirements', 'write project brief', 'project scope'],
      a: 'The <a href="/tools/project-brief.html">Project Brief Builder</a> helps you organise your business name, project type, main goal, target audience, preferred launch date, budget and required features. Generate the brief, then copy it or share it with INFLUXYN through WhatsApp.' },

    { k: ['content planner', 'website content', 'website pages', 'plan website', 'pages needed', 'site structure'],
      a: 'Use the <a href="/tools/content-planner.html">Website Content Planner</a> to choose the pages your website needs, define its goal and audience, and note any special sections or integrations. Generate a content plan and share it with your team or INFLUXYN.' },

    { k: ['send on whatsapp', 'share whatsapp', 'whatsapp estimate', 'whatsapp brief', 'whatsapp plan'],
      a: 'You can share generated results directly with INFLUXYN using the green WhatsApp sharing button shown after generating an estimate, project brief or content plan. It opens WhatsApp with the generated details ready to send. You can also <a href="' + WA + '?text=Hi%20INFLUXYN%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener">message INFLUXYN directly</a>.' },

    { k: ['price', 'pricing', 'cost', 'how much', 'plan', 'plans', 'package', 'packages', 'rate', 'rates', 'charge', 'fee', 'budget', 'cheap', 'website cost', 'prices', 'price list', 'quotation price', 'lkr pricing', 'sri lankan rupees', 'how much for website', 'website pricing'],
      a: '<b>Website development plans</b><br>• <b>Basic – Rs. 15,000 / $45:</b> 1 page, responsive design, basic SEO, contact form and 1 month support.<br>• <b>Professional – Rs. 35,000 / $105:</b> 5–10 pages, custom design, advanced SEO, blog and social integrations, analytics and 3 months support.<br>• <b>Business – Rs. 80,000 / $240:</b> unlimited pages, e-commerce for up to 50 products, payment gateway integration, priority support and 6 months support.<br>• <b>Enterprise – Rs. 120,000 / $360:</b> large custom solutions, unlimited e-commerce / multi-vendor marketplace, custom development, dedicated manager and 12 months support.<br><br><b>All plans include free hosting and domain.</b> The listed price is for the full build, with no hidden setup fees. <a href="/pricing/">Compare plans</a>.' },

    { k: ['add-on', 'addon', 'add on', 'extras', 'extra service', 'security hardening', 'email marketing setup'],
      a: '<b>Available add-ons</b><br>• AI Chatbot – $15/month<br>• Video Production – $30/video<br>• Brand Identity Package – $20 one-time<br>• Advanced SEO Package – $25/month<br>• Email Marketing Setup – $20 one-time<br>• Security Hardening – $15/month<br><a href="/pricing/">View pricing and add-on details</a>.' },

    { k: ['service', 'services', 'what do you do', 'what you do', 'offer', 'offers', 'help with'],
      a: 'INFLUXYN offers seven main services:<br>• <a href="/services/web-development/">Web Development</a> – websites, e-commerce and web apps<br>• <a href="/services/ai-automation/">AI Automation</a> – chatbots and workflow automation<br>• <a href="/services/video-production/">Video Production &amp; Editing</a><br>• <a href="/services/branding/">Branding &amp; Identity</a><br>• <a href="/services/ui-ux-design/">UI/UX Design</a><br>• <a href="/services/digital-marketing/">Digital Marketing &amp; SEO</a><br>• <a href="/services/pos-applications/">POS Applications</a><br>Tell me what you need and I can point you to the most relevant service.' },

    { k: ['website', 'web development', 'web design', 'wordpress', 'woocommerce', 'react', 'firebase', 'elementor', 'build a site', 'build website', 'mobile friendly', 'responsive website'],
      a: 'We create responsive, mobile-first, SEO-ready websites, online stores and web applications. Our listed technologies include WordPress, WooCommerce, Elementor, custom themes, React and Firebase. Web deliverables can include on-page SEO, schema markup, payment or booking integrations, secure coding, backups and speed tuning. <a href="/services/web-development/">Web development details</a> · <a href="/projects/">View projects</a>.' },

    { k: ['shop', 'store', 'ecommerce', 'e-commerce', 'online store', 'sell online', 'payment gateway', 'product management', 'shipping setup'],
      a: 'Yes. We build online stores with product management, payment gateway and shipping setup. The <b>Business plan (Rs. 80,000)</b> includes e-commerce for up to 50 products. Enterprise supports unlimited e-commerce or a multi-vendor marketplace. <a href="/services/web-development/">E-commerce service</a>.' },

    { k: ['chatbot', 'ai chatbot', 'website bot', 'whatsapp bot', 'artificial intelligence'],
      a: 'Our AI Automation service includes website and WhatsApp chatbots, workflow automation for orders, leads and reports, AI-assisted content, analytics and process integrations. The website lists the AI Chatbot add-on from <b>$15/month</b>, and it can be added to any website plan. The assistant can be tuned to your content and customer language needs, including Sinhala or Tamil requirements discussed during consultation. <a href="/services/ai-automation/">AI Automation details</a>.' },

    { k: ['automation', 'automate', 'workflow', 'repetitive task', 'business process', 'reports automation', 'lead automation'],
      a: 'We can help automate repetitive business workflows such as handling orders, leads and reports. Our AI Automation service also covers chatbots, AI-assisted content, analytics dashboards and process optimisation. The exact workflow and integrations are scoped during consultation. <a href="/services/ai-automation/">Explore AI Automation</a>.' },

    { k: ['video', 'reel', 'reels', 'editing', 'motion graphics', 'promo video', 'film', 'colour grading', 'color grading', 'captions'],
      a: 'Our video service covers corporate and brand films, short-form social content, motion graphics, animated explainers, product demos and post-production. We can also edit footage you already have, including colour grading and captions. The listed promotional video add-on starts at <b>$30 per video</b>; complex shoots are quoted individually. <a href="/services/video-production/">Video Production details</a>.' },

    { k: ['logo', 'branding', 'brand identity', 'brand guidelines', 'colour palette', 'color palette', 'typography', 'business card', 'brochure'],
      a: 'Our Branding &amp; Identity service can include a unique logo, colour palette, typography, brand guidelines, brand strategy, positioning, messaging and printed collateral such as business cards and brochures. The listed Brand Identity add-on is <b>$20 one-time</b> for logo design, colour palette and brand guidelines. Final approved deliverables belong to you once payment is complete. <a href="/services/branding/">Branding details</a>.' },

    { k: ['ui', 'ux', 'ui ux', 'user experience', 'design', 'redesign', 'prototype', 'wireframe', 'figma', 'dashboard', 'admin panel', 'usability'],
      a: 'We design user-focused websites, dashboards, admin panels, login flows and landing pages. The process can include user research, wireframes, layout planning, interactive prototypes, visual design systems and usability testing. We can also audit and redesign an existing website. <a href="/services/ui-ux-design/">UI/UX Design details</a>.' },

    { k: ['seo', 'google ranking', 'rank', 'search engine', 'google search', 'organic traffic'],
      a: 'Website plans include SEO setup. Our web-development deliverables include titles, meta descriptions, clean URLs, sitemap, schema markup and speed optimisation. For ongoing work, the Advanced SEO add-on is listed from <b>$25/month</b> and includes ongoing on-page and technical SEO with monthly performance reports. The site notes that early movement often takes 6–12 weeks, while stronger results may take 3–6 months depending on competition; rankings are not guaranteed. <a href="/services/digital-marketing/">Digital Marketing &amp; SEO</a>.' },

    { k: ['social media', 'facebook marketing', 'instagram marketing', 'content strategy', 'email marketing', 'email campaign', 'sem', 'analytics report'],
      a: 'Our Digital Marketing service covers SEO and SEM, social media management, content strategy, email marketing automation, analytics and monthly reporting. <a href="/services/digital-marketing/">Digital Marketing details</a>. For email newsletter signup and automation setup, see the $20 one-time add-on on our <a href="/pricing/">pricing page</a>.' },

    { k: ['pos', 'point of sale', 'inventory', 'billing', 'cashier', 'retail', 'stock management'],
      a: 'We develop custom POS applications for shops, cafés, restaurants and service counters. Listed capabilities include Windows POS systems, real-time inventory management, sales analytics and reports, multi-location support and integrations with existing tools where APIs are available. <a href="/services/pos-applications/">POS details</a>.' },

    { k: ['restaurant', 'restaurant ordering', 'food ordering', 'table order', 'kitchen order', 'menu system'],
      a: 'Our Restaurant Ordering demo shows a mobile menu, table-based dine-in ordering and a kitchen-ready order flow for cafés, restaurants, hotels and food courts. We also build custom POS applications. <a href="/demos/">Try the live demos</a> · <a href="/services/pos-applications/">POS Applications</a>.' },

    { k: ['how long', 'timeline', 'time', 'duration', 'days', 'weeks', 'deadline', 'turnaround', 'deliver', 'when will', 'project take'],
      a: '<b>Typical website timelines</b><br>• Basic website: 3–5 days<br>• Professional website: 1–2 weeks<br>• Business / e-commerce project: 2–4 weeks<br>These depend on the agreed scope and how quickly content and feedback are provided. INFLUXYN typically starts within 3–5 business days after the initial consultation and agreement.' },

    { k: ['start project', 'when can you start', 'project start', 'start work', 'begin work'],
      a: 'INFLUXYN typically starts a project within <b>3–5 business days</b> after the initial consultation and agreement. First, the team discusses your goals, scope, plan and timeline. <a href="/contact/">Request a free consultation</a>.' },

    { k: ['payment', 'pay', 'paying', 'bank', 'transfer', 'cash', 'card', 'credit card', 'deposit', 'advance', 'invoice', 'installment'],
      a: 'The listed payment methods are <b>cash in hand for local clients in Colombo and nearby areas</b> and <b>online bank transfer</b>. Credit cards are not accepted at this time. A <b>50% deposit</b> is required to begin work; the balance is due before final delivery. Bank transfers typically clear in 1–2 business days, and invoices are payable within 7 days unless agreed otherwise.' },

    { k: ['hosting', 'domain', 'host', 'free domain', 'website hosting', '.lk', '.com'],
      a: 'The pricing page states that <b>free hosting and a domain are included in every website plan</b> (Basic, Professional, Business and Enterprise). Third-party services, plugins or integrations may have their own terms and fees. <a href="/pricing/">Compare plans</a>.' },

    { k: ['support', 'maintenance', 'update', 'updates', 'backup', 'backups', 'bug', 'fix', 'after launch', 'technical assistance'],
      a: '<b>Included support periods</b><br>• Basic: 1 month<br>• Professional: 3 months<br>• Business: 6 months<br>• Enterprise: 12 months<br>Support covers bug fixes, minor updates, technical assistance and guidance. Monthly maintenance can cover updates, backups and security monitoring. <a href="/blog/website-maintenance-what-it-covers/">What website maintenance covers</a>.' },

    { k: ['satisfaction guarantee', 'revision', 'revisions', 'not satisfied', 'design changes'],
      a: 'The pricing page lists a <b>100% Satisfaction Guarantee</b> for the initial design: if you are not completely satisfied with the initial design, INFLUXYN will revise it until you are, at no extra cost. Significant changes beyond the agreed project scope may be quoted separately under the Terms of Service.' },

    { k: ['upgrade', 'change plan', 'switch plan'],
      a: 'Yes. You can upgrade your plan later and pay only the difference between your current plan and the new plan. <a href="/pricing/">Compare plans</a>.' },

    { k: ['custom', 'quote', 'estimate', 'proposal', 'free quote', 'custom quote', 'custom quotes', 'free consultation', 'consultation', 'get started', 'hire'],
      a: 'INFLUXYN offers a free consultation and custom quote if your project does not fit a standard plan. You can request a consultation through the <a href="/contact/">contact form</a> or <a href="' + WA + '?text=Hi%20INFLUXYN" target="_blank" rel="noopener">WhatsApp</a>. The website says the team aims to respond within 24 hours.' },

    { k: ['contact', 'phone', 'call', 'number', 'email', 'mail', 'whatsapp', 'reach', 'talk to', 'speak', 'human', 'person'],
      a: '<b>Contact INFLUXYN</b><br>📞 <a href="tel:+94750348396">+94 75 034 8396</a><br>✉️ <a href="mailto:influxyn@gmail.com">influxyn@gmail.com</a><br>💬 <a href="' + WA + '?text=Hi%20INFLUXYN" target="_blank" rel="noopener">WhatsApp us</a><br>Or use the <a href="/contact/">contact form</a>. The team aims to respond within 24 hours.' },

    { k: ['hours', 'open', 'opening', 'closed', 'office hours', 'working hours', 'sunday', 'saturday'],
      a: '<b>Business hours (Sri Lanka Time, UTC+5:30)</b><br>Monday–Thursday: 9:00 AM–6:00 PM<br>Friday: 9:00 AM–5:00 PM<br>Saturday: 10:00 AM–2:00 PM<br>Sunday: Closed.' },

    { k: ['where', 'location', 'address', 'office', 'colombo', 'visit', 'map'],
      a: '📍 <b>92/38, St Mary’s Lane, Mattakkuliya, Colombo 15, Sri Lanka.</b><br>Office visits are by appointment only. INFLUXYN also works with clients across Sri Lanka and worldwide through email, video calls and messaging.' },

    { k: ['international', 'abroad', 'overseas', 'worldwide', 'foreign', 'usa', 'uk', 'australia', 'dubai'],
      a: 'Yes. INFLUXYN works with clients worldwide through email, video calls and messaging. The company is based in Colombo, Sri Lanka. <a href="/contact/">Contact the team</a> to discuss your location and project.' },

    { k: ['portfolio', 'projects', 'work', 'examples', 'previous', 'clients', 'case study', 'sample'],
      a: 'The Projects page lists work across education, travel and tourism, food and beverage, logistics, IT solutions, eco and sustainability, and professional services. Featured examples include Studio Amoor, K&amp;D Group of Companies, Fairy’s Educational, Deep Sri Lanka, Personal Portfolio, Supersun Vege Foods, SLR Cargo, YAGI Influx Solution, Eco Creation and United Professional. <a href="/projects/">Explore the portfolio</a>.' },

    { k: ['demo', 'demos', 'invitation', 'invitations', 'queue', 'queueflow', 'photo sharing', 'event photos'],
      a: 'You can try four live demos:<br>• Online Invitations – digital invitations with shareable links, countdowns, galleries and RSVP-ready flows<br>• QueueFlow – queue position and estimated wait-time display<br>• Restaurant Ordering – mobile menu, table orders and kitchen flow<br>• Event Photo Sharing – a shared event photo gallery<br><a href="/demos/">Open the live demos page</a>.' },

    { k: ['process', 'how do you work', 'how it works', 'steps', 'workflow', 'what happens after contact'],
      a: 'Our process is collaborative:<br><b>1. Discovery:</b> Understand your business, goals and audience.<br><b>2. Design &amp; Plan:</b> Agree the solution, designs, scope and roadmap.<br><b>3. Build &amp; Test:</b> Develop and test on real devices and browsers, sharing progress for review.<br><b>4. Launch &amp; Grow:</b> Go live with analytics, SEO and support.<br>A free 20–30 minute demo call can be arranged. <a href="/how-we-work/">Read how we work</a>.' },

    { k: ['about', 'who are you', 'company', 'founder', 'yagi', 'team', 'yagika'],
      a: 'INFLUXYN is the digital solutions brand of <b>YAGI Influx Solutions</b>, founded in 2024 and based in Colombo, Sri Lanka. The website identifies Asantha Yagika Silva as Founder &amp; Lead Developer. The company serves clients in Sri Lanka and worldwide. <a href="/about/">About INFLUXYN</a>.' },

    { k: ['blog', 'article', 'articles', 'guide', 'guides', 'tips'],
      a: 'The INFLUXYN blog shares practical guides about website costs, WordPress vs custom websites, digital invitations, SEO, Google Business Profile, website maintenance, choosing a web developer, online stores and AI automation. <a href="/blog/">Browse the blog</a>.' },

    { k: ['privacy', 'terms', 'policy', 'refund', 'ownership', 'own the', 'intellectual property', 'confidential'],
      a: 'The <a href="/terms/">Terms of Service</a> explain project scope, revisions, payments, ownership and other service terms. The <a href="/privacy/">Privacy Policy</a> explains how enquiry and website information is handled. Approved final deliverables transfer to the client once full payment is complete.' },

    { k: ['not listed', 'other service', 'something else', 'custom software', 'custom system', 'integrate', 'integration'],
      a: 'If your requirement is not listed, tell us what you want to achieve. INFLUXYN can assess custom development and integrations during a free consultation. <a href="/contact/">Share your project details</a> or <a href="' + WA + '?text=Hi%20INFLUXYN" target="_blank" rel="noopener">message the team on WhatsApp</a>.' },
    {"id": "basic", "k": ["basic plan", "basic package", "basic website", "basic pricing", "basic price", "basic cost", "basic features", "basic support", "basic timeline", "basic deposit", "basic payment", "basic"], "a": "<b>Basic plan — Rs. 15,000 / $45</b><br>1 page, responsive layout, basic SEO, contact form, hosting and domain, 1 month support. Custom design and e-commerce are not listed for this plan.<br><br><b>Typical timeline:</b> 3–5 days.<br><b>50% deposit:</b> Rs. 7,500 / $22.50; same balance before final delivery.<br><a href=\"/pricing/\">Compare plans</a> · <a href=\"/contact/\">Request a free consultation</a>", "chips": ["Compare plans", "Payment methods", "Free consultation"]},
    {"id": "professional", "k": ["professional plan", "professional package", "professional website", "professional pricing", "professional price", "professional cost", "professional features", "professional support", "professional timeline", "professional deposit", "professional payment", "professional"], "a": "<b>Professional plan — Rs. 35,000 / $105</b><br>5–10 pages, custom design, advanced SEO, blog, social integrations, analytics, hosting and domain, 3 months support. E-commerce is not included.<br><br><b>Typical timeline:</b> 1–2 weeks.<br><b>50% deposit:</b> Rs. 17,500 / $52.50; same balance before final delivery.<br><a href=\"/pricing/\">Compare plans</a> · <a href=\"/contact/\">Request a free consultation</a>", "chips": ["Compare plans", "Payment methods", "Free consultation"]},
    {"id": "business", "k": ["business plan", "business package", "business website", "business pricing", "business price", "business cost", "business features", "business support", "business timeline", "business deposit", "business payment", "business"], "a": "<b>Business plan — Rs. 80,000 / $240</b><br>Unlimited pages, custom design, advanced SEO, up to 50 products, payment gateway integration, priority support and 6 months support. Hosting and domain included.<br><br><b>Typical timeline:</b> 2–4 weeks.<br><b>50% deposit:</b> Rs. 40,000 / $120; same balance before final delivery.<br><a href=\"/pricing/\">Compare plans</a> · <a href=\"/contact/\">Request a free consultation</a>", "chips": ["Compare plans", "Payment methods", "Free consultation"]},
    {"id": "enterprise", "k": ["enterprise plan", "enterprise package", "enterprise website", "enterprise pricing", "enterprise price", "enterprise cost", "enterprise features", "enterprise support", "enterprise timeline", "enterprise deposit", "enterprise payment", "enterprise"], "a": "<b>Enterprise plan — Rs. 120,000 / $360</b><br>Unlimited pages, premium design, enterprise SEO, unlimited e-commerce or multi-vendor marketplace, custom development, dedicated manager, SLA guarantee and 12 months support. Hosting and domain included.<br><br><b>Typical timeline:</b> Confirmed in your proposal.<br><b>50% deposit:</b> Rs. 60,000 / $180; same balance before final delivery.<br><a href=\"/pricing/\">Compare plans</a> · <a href=\"/contact/\">Request a free consultation</a>", "chips": ["Compare plans", "Payment methods", "Free consultation"]},
    {"id": "usd", "k": ["usd", "dollar", "dollars", "us dollar", "international pricing", "foreign currency", "price in usd", "price in dollars", "usd pricing"], "a": "<b>International website prices (USD)</b><br>Basic: $45<br>Professional: $105<br>Business: $240<br>Enterprise: $360<br>Full website build, including hosting and domain. Optional add-ons are priced separately. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "compare", "k": ["compare plans", "plan comparison", "difference between plans", "which plan", "best package", "recommend a plan", "which package", "choose plan"], "a": "<b>Choose by requirement</b><br>• Basic: one-page site / Rs. 15,000 ($45).<br>• Professional: 5–10 pages, blog and analytics / Rs. 35,000 ($105).<br>• Business: up to 50 products or a larger business site / Rs. 80,000 ($240).<br>• Enterprise: marketplace or complex custom development / Rs. 120,000 ($360).<br><a href=\"/pricing/\">Compare plans</a>", "chips": ["Basic plan", "Professional plan", "Business plan", "Enterprise plan"]},
    {"id": "deposit", "k": ["50 percent", "50%", "half payment", "advance payment", "initial payment", "deposit amount", "down payment", "payment breakdown", "remaining balance", "balance payment", "how much deposit"], "a": "<b>50% deposit and 50% balance</b><br>Basic: Rs. 7,500 + 7,500 ($22.50 + $22.50)<br>Professional: Rs. 17,500 + 17,500 ($52.50 + $52.50)<br>Business: Rs. 40,000 + 40,000 ($120 + $120)<br>Enterprise: Rs. 60,000 + 60,000 ($180 + $180)<br>The balance is due before final delivery. Add-ons or custom scope may alter your invoice."},
    {"id": "renew", "k": ["renewal", "renew hosting", "domain renewal", "hosting renewal", "after one year", "yearly fee", "annual fee", "recurring cost", "monthly website fee", "renewal cost"], "a": "Hosting and a domain are included in every website build. The pricing page does not specify the included hosting period or renewal charges, so please confirm those terms in your written quotation. Monthly add-ons and third-party fees may be separate. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "existingdomain", "k": ["existing domain", "own domain", "already have a domain", "already have hosting", "domain transfer", "connect my domain", "migrate hosting"], "a": "Already own a domain or hosting? Share the provider and your requirements during consultation. The team can assess domain connection, migration and hosting compatibility. Do not send passwords in this chat. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "fees", "k": ["hidden fees", "hidden charges", "extra charges", "additional costs", "tax", "vat", "third party fees"], "a": "The listed prices cover the full website build, with free hosting and domain and no hidden setup fees. Optional add-ons, third-party plugins, payment services or work outside the agreed scope may carry separate costs. Confirm any taxes or other charges in your written quote. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "discount", "k": ["discount", "offer discount", "negotiable", "student discount", "promotion code", "coupon", "cheaper", "special offer"], "a": "There is no published discount schedule in the supplied pricing page. Tell us your budget and essential features; we can help identify an appropriate plan or discuss a custom quote. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "budget", "k": ["low budget", "small budget", "affordable website", "budget website", "under 20000", "under 30000", "cheap website"], "a": "For a simple one-page business presence, the Basic package is Rs. 15,000 ($45), including hosting, domain, contact form and basic SEO. For multiple pages or advanced features, compare the Professional plan. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "bank", "k": ["bank details", "account number", "bank account", "bank transfer details", "payment receipt", "proof of payment", "bank slip", "payment slip"], "a": "Bank details are provided on your invoice. Transfers typically clear within 1–2 business days. Cash payments for local clients include an immediate receipt. Please contact the team to verify payment or submit proof securely; do not post banking details here. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "card", "k": ["credit card", "credit cards", "debit card", "visa card", "mastercard", "paypal", "payoneer", "stripe payment", "pay online by card", "card payment"], "a": "For INFLUXYN service invoices, the website lists cash in hand and online bank transfer. Credit cards are not accepted at this time. Online-store payment gateway integrations are a separate development service. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "refund", "k": ["refund policy", "refund", "cancel project", "cancellation", "terminate project", "money back"], "a": "The Terms of Service state that either party may terminate a project in writing and work completed up to that point remains payable. No blanket refund promise is published. Contact the team about your individual agreement. <a href=\"/terms/\">Terms of Service</a>."},
    {"id": "ownership", "k": ["source code ownership", "own my website", "own my logo", "who owns", "ownership", "source code", "handover", "intellectual property", "website files"], "a": "Client-provided materials remain yours. Approved final deliverables transfer to you after full payment, and INFLUXYN may display completed work in its portfolio. Clarify source-code files, credentials, third-party licenses and handover items in your proposal. <a href=\"/terms/\">Terms</a>."},
    {"id": "content", "k": ["what do i need to provide", "what do you need from me", "website content", "content writing", "copywriting", "provide images", "provide logo", "requirements checklist", "what should i send"], "a": "<b>Suggested project checklist</b><br>1. Business name, contact details and goals.<br>2. Required pages and features.<br>3. Logo, brand colours, images and text you already have.<br>4. Example websites you like.<br>5. Budget and target launch date.<br>If you need help creating content, discuss it in the scope and quote. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "redesign", "k": ["website redesign", "redesign website", "redesign existing", "existing website", "revamp website", "old website", "website makeover"], "a": "We can audit your current design and deliver a new structure aligned with your brand and goals. Share your website link, current issues and the features you want to retain. Migration, SEO redirects and price are assessed during consultation. <a href=\"/services/ui-ux-design/\">UI/UX service</a>."},
    {"id": "wordpress", "k": ["wordpress vs custom", "wordpress or custom", "wordpress website", "cms", "content management", "edit website myself", "update website myself", "manage my website"], "a": "WordPress can suit content-driven sites and WooCommerce stores; custom development can suit unique workflows. INFLUXYN works with WordPress, Elementor, React and Firebase. Editing access and training should be agreed in the project scope. <a href=\"/blog/wordpress-vs-custom-website/\">Read the comparison</a>."},
    {"id": "mobile", "k": ["mobile friendly", "responsive", "mobile responsive", "works on phone", "tablet", "mobile website", "mobile first"], "a": "All website plans are responsive, designed to work across phones, tablets and desktops. The team tests on real devices and browsers during development. <a href=\"/services/web-development/\">Web development</a>."},
    {"id": "speed", "k": ["slow website", "website speed", "page speed", "loading speed", "performance optimisation", "speed optimization", "core web vitals"], "a": "Web development includes speed tuning and secure coding. For an existing slow site, the team can review factors such as image sizes, scripts and hosting during consultation. Performance targets depend on the agreed scope. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "security", "k": ["ssl", "https", "secure website", "website security", "malware", "security hardening", "hacked website", "security add on"], "a": "Web development includes secure coding and backups. The Security Hardening add-on is $15/month for advanced security measures and regular malware scanning. Confirm SSL and hosting security details in your quote. No website can be guaranteed risk-free. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "maintenance", "k": ["monthly maintenance", "ongoing maintenance", "maintenance cost", "maintenance price", "website maintenance", "update plugins", "monthly support"], "a": "Monthly maintenance covers updates, backups, security monitoring and support. Included post-launch support lasts 1, 3, 6 or 12 months depending on your plan. Separate ongoing maintenance pricing is not specified in the supplied pages. <a href=\"/blog/website-maintenance-what-it-covers/\">Maintenance guide</a>."},
    {"id": "shopfeatures", "k": ["product limit", "how many products", "50 products", "more than 50 products", "unlimited products", "product catalogue", "product catalog", "add products"], "a": "Business includes e-commerce for up to 50 products (Rs. 80,000 / $240). Enterprise supports unlimited e-commerce or multi-vendor marketplace requirements (Rs. 120,000 / $360). Product preparation, import and ongoing management should be agreed in the scope. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "gateway", "k": ["payhere", "webxpay", "payment gateway integration", "online payments on my website", "accept online payments", "checkout integration", "payment provider"], "a": "Business and Enterprise plans list payment gateway integration. The provider, merchant approval, transaction fees and supported payment methods depend on your chosen gateway. Share your preferred provider during consultation. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "shipping", "k": ["delivery charges", "shipping", "courier integration", "delivery integration", "cash on delivery", "cod", "shipping setup"], "a": "Online-store development can include shipping setup. Tell us your delivery areas, courier, delivery fee rules and whether you need cash on delivery. Exact functionality is scoped before work begins. <a href=\"/services/web-development/\">E-commerce service</a>."},
    {"id": "marketplace", "k": ["multi vendor", "multivendor", "marketplace", "multiple sellers", "vendor dashboard"], "a": "The Enterprise plan supports unlimited e-commerce or multi-vendor marketplaces. Tell us about seller registration, commissions, payouts, admin controls and expected scale so the team can prepare a suitable proposal. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "booking", "k": ["booking system", "appointment system", "online booking", "reservation system", "hotel booking", "appointment booking"], "a": "Booking integrations are listed under web development. Share your appointment or reservation rules, availability, payments and notifications to scope a solution. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "school", "k": ["school website", "education website", "tuition website", "nursery website", "educational website", "learning platform", "lms"], "a": "For schools and education businesses, a site can present courses, timetables, contact information and enquiries. Custom learning portals or student systems require separate scoping. See Fairy’s Educational in our <a href=\"/projects/\">portfolio</a>."},
    {"id": "travel", "k": ["travel website", "tourism website", "tour website", "travel agency website", "hotel website"], "a": "For travel and tourism businesses, consider tour listings, itinerary pages, enquiry forms and booking integrations. Deep Sri Lanka is a listed portfolio example. <a href=\"/projects/\">View projects</a> · <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "portfolioSite", "k": ["personal portfolio website", "photography website", "portfolio website", "cv website", "personal website"], "a": "A personal portfolio can showcase your biography, services, projects and contact information. Basic suits a one-page site; Professional suits a larger custom portfolio. <a href=\"/projects/\">Portfolio examples</a>."},
    {"id": "landing", "k": ["landing page", "one page website", "single page website", "one page site", "1 page", "basic landing page"], "a": "The Basic plan lists a one-page responsive site with contact form, basic SEO, hosting and domain and 1 month support for Rs. 15,000 / $45. For custom campaigns or advanced integrations, request a quote. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "chatlang", "k": ["sinhala chatbot", "tamil chatbot", "multilingual chatbot", "chatbot languages", "sinhala or tamil", "multilingual website", "sinhala website", "tamil website"], "a": "The AI service page says assistants can be tuned to your content and language needs, including Sinhala and Tamil. For multilingual websites or bots, confirm languages, translations and scope in your consultation. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "chatprice", "k": ["chatbot price", "chatbot cost", "ai price", "ai chatbot pricing", "ai chatbot cost", "chatbot monthly", "whatsapp chatbot price"], "a": "The AI Chatbot add-on starts at <b>$15/month</b> and can be added to any website plan. WhatsApp integrations, advanced workflows and third-party costs need to be confirmed separately. <a href=\"/services/ai-automation/\">AI Automation</a>."},
    {"id": "seoprice", "k": ["seo price", "seo cost", "seo package", "advanced seo", "seo monthly", "monthly seo", "seo add on"], "a": "Advanced SEO starts at <b>$25/month</b> for ongoing on-page and technical optimisation with monthly performance reports. Standard website packages already include SEO setup. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "seotime", "k": ["seo timeline", "how long does seo take", "how long to rank", "rank first", "guarantee ranking", "first page google", "seo results"], "a": "The website notes early SEO movement often takes 6–12 weeks and stronger results may take 3–6 months. Actual performance depends on competition, content and technical quality. First-page placement is not guaranteed. <a href=\"/services/digital-marketing/\">SEO service</a>."},
    {"id": "google", "k": ["google business profile", "google maps listing", "google my business", "local seo", "business on google maps"], "a": "A Google Business Profile can help local customers discover your business in Search and Maps. The INFLUXYN blog provides a guide to setting up and improving your listing. <a href=\"/blog/google-business-profile-sri-lanka/\">Read the guide</a>. Discuss setup assistance with the team."},
    {"id": "ads", "k": ["facebook ads", "google ads", "paid ads", "instagram ads", "ad campaign", "advertising budget", "sem"], "a": "Digital marketing includes SEO, SEM, social media, content strategy and reporting. Campaign scope, ad spend and management fees need to be agreed separately. <a href=\"/services/digital-marketing/\">Digital Marketing</a>."},
    {"id": "analytics", "k": ["google analytics", "analytics setup", "traffic report", "website analytics", "track visitors", "conversion tracking"], "a": "Professional includes analytics setup, and the marketing service includes analytics and monthly reporting. Tell us which enquiries, sales or campaign events you want measured to confirm tracking requirements. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "emailmarketing", "k": ["newsletter", "email marketing setup", "email automation setup", "email marketing price"], "a": "The Email Marketing Setup add-on is <b>$20 one-time</b> for newsletter signup integration and email automation setup. Any email platform subscription is subject to its own terms. <a href=\"/pricing/\">Compare plans</a>"},
    {"id": "videoPrice", "k": ["video price", "video editing price", "video cost", "reel price", "promo video price", "promotional video cost"], "a": "The promotional Video Production add-on starts at <b>$30 per video</b>. Complex shoots are quoted individually. Send your footage, desired duration, references and output platforms to get a suitable quote. <a href=\"/services/video-production/\">Video service</a>."},
    {"id": "videoFootage", "k": ["edit my footage", "existing footage", "edit footage", "raw footage", "video subtitles", "video captions", "video formats"], "a": "Yes. The video team can edit existing footage, colour grade it, add captions and deliver formats for web and social platforms. Share the footage length, target duration, format and deadline. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "brandprice", "k": ["logo price", "logo cost", "branding price", "brand identity package", "branding cost", "brand kit price"], "a": "The Brand Identity add-on is <b>$20 one-time</b> for logo design, colour palette and brand guidelines. Additional brand collateral or strategy work is scoped individually. <a href=\"/services/branding/\">Branding</a>."},
    {"id": "posprice", "k": ["pos price", "pos cost", "billing software price", "pos package", "inventory system price"], "a": "POS systems are custom solutions; no fixed POS price is published in the supplied pages. Share your shop type, branches, products, billing workflow and reporting requirements. <a href=\"/services/pos-applications/\">POS Applications</a> · <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "poshardware", "k": ["barcode scanner", "receipt printer", "cash drawer", "pos hardware", "offline pos", "pos offline", "accounting integration", "multiple branches", "multi location"], "a": "The POS service lists Windows systems, inventory, reports, multi-location support and integrations where APIs are available. Hardware compatibility and offline functionality need to be confirmed for your specific project. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "invitation", "k": ["online invitations", "digital invitation", "wedding invitation", "birthday invitation", "rsvp", "invitation demo", "invitation price"], "a": "<b>Online Invitations</b><br>Digital invitations for weddings, birthdays and events, with shareable links, countdowns, galleries and RSVP-ready flows.<br><a href=\"https://invitation.influxyn.online/\" target=\"_blank\" rel=\"noopener\">Open live project</a><br>Pricing for this demo is not published on the demos page. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "queue", "k": ["queueflow", "queue flow", "queue system", "queue management", "token system", "waiting time", "queue demo"], "a": "<b>QueueFlow</b><br>Shows who is next, each customer’s position and estimated wait time. Designed for clinics, salons and service centres.<br><a href=\"https://queueflow-docment.influxyn.online/\" target=\"_blank\" rel=\"noopener\">Open live project</a> · <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "restaurantdemo", "k": ["restaurant demo", "restaurant ordering", "qr menu", "digital menu", "table ordering", "kitchen display", "restaurant ordering demo"], "a": "<b>Restaurant Ordering</b><br>Mobile menu, table-based dine-in ordering and kitchen-ready order flow for cafés, restaurants and hotels.<br><a href=\"https://restaurant-docment.influxyn.online/\" target=\"_blank\" rel=\"noopener\">Open live project</a> · <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "photos", "k": ["event photo sharing", "event photos", "wedding photo sharing", "photo gallery demo", "guest photo upload", "photo sharing price", "event gallery"], "a": "<b>Event Photo Sharing</b><br>Guests upload and view photos in a shared event gallery.<br><a href=\"https://es.influxyn.online/\" target=\"_blank\" rel=\"noopener\">Open live project</a><br>Ask the team to confirm event-specific pricing, access controls and storage. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "democall", "k": ["demo call", "book demo", "request demo", "free demo", "video call", "schedule meeting", "book meeting"], "a": "Request a free 20–30 minute phone or video call to explore relevant examples. Share your business type, intended features and preferred meeting time through our contact page. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "supporttech", "k": ["website not working", "website down", "technical support", "report bug", "site broken", "login issue", "error message", "site not loading"], "a": "For technical assistance, send the website address, the affected page, a description of the issue and a screenshot if available. Avoid sending passwords or customer data. The team can assess the issue under your support agreement. <a href=\"/help/\">Help center</a> · <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "privacydata", "k": ["delete my data", "personal information", "privacy policy", "data protection", "cookies", "confidentiality", "data retention"], "a": "Our Privacy Policy explains data collection, cookies, third-party services and retention. You can request access, correction or deletion of your personal information by emailing <a href=\"mailto:influxyn@gmail.com\">the team</a>. <a href=\"/privacy/\">Privacy Policy</a>."},
    {"id": "reviews", "k": ["reviews", "testimonials", "customer feedback", "client reviews", "social proof", "ratings"], "a": "Read published customer testimonials from Deep Sri Lanka, KND Foods and Fairy’s Educational on our <a href=\"/community/\">Community page</a>. You can also explore completed work in our <a href=\"/projects/\">portfolio</a>."},
    {"id": "social", "k": ["social links", "follow us", "facebook page", "instagram page", "tiktok page", "linkedin page", "community"], "a": "Connect with INFLUXYN through Facebook, LinkedIn, Instagram, TikTok and WhatsApp. Our <a href=\"/community/\">Community page</a> contains social links and client testimonials."},
    {"id": "careers", "k": ["job vacancy", "job vacancies", "career", "careers", "internship", "hiring", "freelance job", "apply for job"], "a": "There is no confirmed current vacancy in the supplied website pages. For career or collaboration enquiries, share your CV or portfolio through the <a href=\"/contact/\">contact page</a>."},
    {"id": "businessEmail", "k": ["business email", "professional email", "email address with domain", "domain email", "mailbox"], "a": "If you need domain-based business email, tell us the number of mailboxes and preferred provider. Email hosting is not explicitly included in the published website plans; confirm setup and renewal costs with the team. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "app", "k": ["mobile app", "android app", "ios app", "native app", "software development", "custom application", "web application"], "a": "INFLUXYN lists React and Firebase web apps, custom POS applications and AI workflow solutions. Native Android or iOS development is not separately priced on the supplied pages. Share your requirements for a feasibility review and quote. <a href=\"/contact/\">Request a free consultation</a>"},
    {"id": "recommend", "k": ["new business", "startup website", "starting a business", "need help choosing", "not sure what i need"], "a": "Tell us your main goal: promote your business, sell products online, automate enquiries, manage stock, or build a custom system. For a simple website start with Basic; for multiple pages consider Professional; for online sales consider Business. <a href=\"/contact/\">Request a free consultation</a>", "chips": ["Compare plans", "Services", "Live demos"]},
    {"id": "help", "k": ["help", "what can i ask", "what can you do", "questions", "help center"], "a": "<b>How can I help?</b><br>Ask about prices in LKR or USD, individual packages, deposits, services, website features, live demos, SEO, POS, maintenance or contact details. <a href=\"/help/\">Help center</a>", "chips": ["Pricing", "Compare plans", "Services", "Live demos", "Contact"]},
    {"id": "studioAmoor", "k": ["studio amoor", "amoor studio", "ammor studio", "studio ammor", "studioamoor.com", "studioamoor"], "a": "<b>Studio Amoor</b> — a creative studio website featuring photography, productions, events and party products. <a href=\"https://studioamoor.com/\" target=\"_blank\" rel=\"noopener\">Visit Studio Amoor</a> · <a href=\"/projects/\">View portfolio</a>."},
    {"id": "kanddGroup", "k": ["k&d group", "k and d group", "k and d group of companies", "k&d group of companies", "knd group", "kandd group", "kanddgroup.lk", "kanddgroup", "kd group"], "a": "<b>K&amp;D Group of Companies</b> — a corporate website presenting the group and its business profile. <a href=\"https://kanddgroup.lk/\" target=\"_blank\" rel=\"noopener\">Visit K&amp;D Group of Companies</a> · <a href=\"/projects/\">View portfolio</a>."}
  ];

  var CHIPS = ['Pricing', 'Business tools', 'Website estimator', 'Project brief', 'Content planner', 'Services', 'Website timeline', 'Contact'];
  var FALLBACK = 'I\'m not certain based on the information published on our website. For an accurate answer, please message the team — <a href="' + WA + '?text=" target="_blank" rel="noopener" data-wa>ask on WhatsApp</a> or use the <a href="/contact/">contact form</a>. You can also ask about website plans, e-commerce, AI chatbots, SEO, branding, POS systems, timelines or live demos.';

  /* ---------- matching ---------- */
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFKC')
      .replace(/&/g, ' and ').replace(/%/g, ' percent ').replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  var aliases = {'prize':'price','pricelist':'price list','webiste':'website','websit':'website','webside':'website','pakage':'package','pakages':'packages','e commerce':'ecommerce','chat bot':'chatbot','whats app':'whatsapp','word press':'wordpress','maintainance':'maintenance','maintanance':'maintenance','enquiry':'inquiry','colour':'color','optimisation':'optimization','howmuch':'how much','howmany':'how many','50 percent':'50 percent','quotes':'quote','cards':'card','websites':'website','chatbots':'chatbot'};
  function clean(s) {
    var n = ' ' + norm(s) + ' ';
    Object.keys(aliases).forEach(function(k){ n = n.split(' ' + k + ' ').join(' ' + aliases[k] + ' '); });
    return n.trim();
  }
  function findIntent(q) {
    var n = clean(q), padded = ' ' + n + ' ', words = n.split(' '), best = null, bestScore = 0;
    if (!n) return null;
    // A pricing question about a particular service must not return generic website pricing.
    var priced = /\b(price|prices|pricing|cost|costs|charge|charges|fee|fees|how much|rate|rates)\b/.test(n);
    if (priced && !/\b(compare|all plans|all packages)\b/.test(n)) {
      var rules = [
        [/\b(renewal|renew|yearly|annual)\b/, 'renew'],
        [/\b(deposit|advance|down payment|balance)\b/, 'deposit'],
        [/\b(chatbot|chatbots)\b/, 'chatprice'],
        [/\b(seo|search engine optimization)\b/, 'seoprice'],
        [/\b(logo|logos|branding|brand kit|brand identity)\b/, 'brandprice'],
        [/\b(video|videos|reel|reels|footage)\b/, 'videoPrice'],
        [/\b(pos|billing software|inventory system)\b/, 'posprice'],
        [/\b(photo sharing|event photos|event gallery)\b/, 'photos'],
        [/\b(invitation|invitations|rsvp)\b/, 'invitation'],
        [/\b(maintenance)\b/, 'maintenance'],
        [/\b(security hardening)\b/, 'security'],
        [/\b(email marketing|newsletter)\b/, 'emailmarketing'],
        [/\b(shipping|courier|cash on delivery)\b/, 'shipping']
      ];
      for (var ri=0;ri<rules.length;ri++) if (rules[ri][0].test(n)) return INTENTS.find(function(x){return x.id === rules[ri][1];});
    }
    INTENTS.forEach(function(intent){
      var score = 0, hits = 0;
      if ((intent.greet || intent.thanks) && words.length > 4) return;
      intent.k.forEach(function(raw){
        var key = clean(raw), count = key.split(' ').length;
        if (!key || padded.indexOf(' ' + key + ' ') < 0) return;
        var value = n === key ? 100 : count === 1 ? 4 : 9 + count * 5;
        if (count === 1 && /^(price|pricing|cost|plan|plans|website|design|service|services|time|work|payment|help|custom|contact|support|business)$/.test(key) && n !== key) value = 2;
        if (value > score) score = value;
        hits++;
      });
      if (!score) return;
      score += Math.min(hits - 1, 3) * 0.25 + (intent.id ? 0.1 : 0);
      // Treat named packages as specific only when the customer actually asks about a package.
      if (/^(basic|professional|business|enterprise)$/.test(intent.id || '') && !/\b(plan|package|price|pricing|cost|support|deposit|payment|timeline|features|website)\b/.test(n) && n !== intent.id) score = 0;
      if (intent.id === 'business' && /\b(new business|small business|business email|business process|business profile)\b/.test(n) && !/\b(plan|package)\b/.test(n)) score = 0;
      if (score > bestScore) {bestScore = score; best = intent;}
    });
    return best;
  }
  function response(q, previous) {
    var n = clean(q), follow = /^(and )?(how much|what about price|price|cost|how long|timeline|support|deposit|payment|features|what is included|in usd|in dollars|in lkr|in rupees|and the price|how many pages)( please)?$/;
    if (previous && previous.id && /^(basic|professional|business|enterprise)$/.test(previous.id) && follow.test(n)) return {html:previous.a,intent:previous};
    var best = findIntent(q);
    // Explicit two-part questions can receive two distinct answers.
    var pieces = String(q).split(/\s+(?:and also|also|as well as)\s+|[?;]+/i).map(function(x){return x.trim();}).filter(Boolean);
    if (pieces.length > 1 && pieces.length <= 3) {
      var found = pieces.map(findIntent).filter(Boolean).filter(function(v,i,a){return a.indexOf(v) === i;});
      if (found.length > 1) return {html:found.map(function(x){return x.a;}).join('<hr style="border:0;border-top:1px solid #dfe6ef;margin:12px 0">'),intent:found[found.length-1]};
    }
    return {html:best ? best.a : FALLBACK.replace('?text=', '?text=' + encodeURIComponent('Hi INFLUXYN, ' + q)),intent:best};
  }
  function answer(q) { return response(q, null).html; }
  if (typeof window !== 'undefined') { window.__ixAnswer = answer; window.__ixResponse = response; window.__ixIntentCount = INTENTS.length; }

  /* ---------- UI ---------- */
  var CSS = '#ixAI,#ixAI *{box-sizing:border-box}' +
    '#ixAI{position:fixed;left:18px;bottom:18px;z-index:96;font-family:Inter,Arial,sans-serif;--ai-blue:#3d8fc4;--ai-navy:#1b2f4b}' +
    '#ixAI .ai-fab{display:flex;align-items:center;justify-content:center;width:54px;height:54px;padding:0;border:0;border-radius:50%;background:var(--ai-navy);color:#fff;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.28);transition:transform .2s ease}' +
    '#ixAI .ai-fab:hover{transform:translateY(-2px)}' +
    '#ixAI .ai-fab svg{color:var(--ai-blue);flex-shrink:0}' +
    '#ixAI .ai-fab .ai-dot{display:none}' +
    '#ixAI .ai-panel{position:absolute;left:0;bottom:70px;width:min(370px,calc(100vw - 28px));height:min(540px,calc(100vh - 110px));display:flex;flex-direction:column;background:var(--surface,#fff);color:var(--ink,#0b1424);border:1px solid var(--line,#dfe6ef);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.35);overflow:hidden;opacity:0;visibility:hidden;transform:translateY(14px) scale(.98);transform-origin:bottom left;transition:opacity .22s,transform .22s,visibility .22s}' +
    '#ixAI.open .ai-panel{opacity:1;visibility:visible;transform:none}' +
    '#ixAI .ai-head{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--ai-navy);color:#fff;flex-shrink:0}' +
    '#ixAI .ai-av{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center;color:var(--ai-blue)}' +
    '#ixAI .ai-title{flex:1;line-height:1.25}#ixAI .ai-title b{display:block;font-size:15px}#ixAI .ai-title small{font-size:12px;opacity:.75}' +
    '#ixAI .ai-x{width:32px;height:32px;flex-shrink:0;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:18px;cursor:pointer}' +
    '#ixAI .ai-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:var(--bg,#f6f8fb)}' +
    '#ixAI .ai-msg{max-width:86%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.5;word-wrap:break-word;animation:aiIn .2s ease both}' +
    '#ixAI .ai-msg a{color:var(--ai-blue);font-weight:600;text-decoration:underline}' +
    '#ixAI .ai-bot{align-self:flex-start;background:var(--surface,#fff);border:1px solid var(--line,#dfe6ef);border-bottom-left-radius:4px}' +
    '#ixAI .ai-me{align-self:flex-end;background:var(--ai-blue);color:#fff;border-bottom-right-radius:4px}' +
    '#ixAI .ai-typing{display:inline-flex;gap:4px;padding:13px 14px}#ixAI .ai-typing span{width:6px;height:6px;border-radius:50%;background:var(--muted,#8a98ab);animation:aiDot 1s infinite ease-in-out}' +
    '#ixAI .ai-typing span:nth-child(2){animation-delay:.15s}#ixAI .ai-typing span:nth-child(3){animation-delay:.3s}' +
    '#ixAI .ai-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 16px 12px;max-height:112px;overflow-y:auto;flex-shrink:0;background:var(--bg,#f6f8fb)}' +
    '#ixAI .ai-chips button{padding:7px 12px;border:1px solid var(--ai-blue);border-radius:999px;background:transparent;color:var(--ai-blue);font:600 12.5px Inter,Arial,sans-serif;cursor:pointer}' +
    '#ixAI .ai-chips button:hover{background:var(--ai-blue);color:#fff}' +
    '#ixAI .ai-form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line,#dfe6ef);background:var(--surface,#fff);flex-shrink:0}' +
    '#ixAI .ai-form input{flex:1;min-width:0;height:42px;padding:0 14px;border:1px solid var(--line,#dfe6ef);border-radius:999px;background:var(--bg,#f6f8fb);color:var(--ink,#0b1424);font:14px Inter,Arial,sans-serif;outline:0}' +
    '#ixAI .ai-form input:focus{border-color:var(--ai-blue)}' +
    '#ixAI .ai-form button{width:42px;height:42px;border:0;border-radius:50%;background:var(--ai-blue);color:#fff;font-size:15px;cursor:pointer;flex-shrink:0}' +
    '@keyframes aiIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +
    '@keyframes aiDot{0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}' +
    '#ixAI .ai-fab span.ai-lbl{display:none}#ixAI .ai-fab{width:54px;height:54px;padding:0;justify-content:center}#ixAI .ai-fab .ai-dot{display:none}@media (max-width:480px){#ixAI{left:12px;bottom:12px}#ixAI .ai-panel{bottom:64px}}';

  function init() {
    if (document.getElementById('ixAI')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement('div'); root.id = 'ixAI';
    root.innerHTML =
      '<div class="ai-panel" role="dialog" aria-label="' + NAME + '" aria-hidden="true">' +
        '<div class="ai-head"><div class="ai-av"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01"/></svg></div>' +
        '<div class="ai-title"><b>' + NAME + '</b><small>Website knowledge assistant</small></div>' +
        '<button type="button" class="ai-x ai-reset" aria-label="Reset chat" title="Reset chat">&#8635;</button><button type="button" class="ai-x" aria-label="Close chat">&times;</button></div>' +
        '<div class="ai-log" aria-live="polite"></div><div class="ai-chips"></div>' +
        '<form class="ai-form" autocomplete="off"><input type="text" maxlength="500" placeholder="Type your question…" aria-label="Your question"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg></button></form>' +
      '</div>' +
      '<button type="button" class="ai-fab" aria-label="Open chat assistant" aria-expanded="false"><span class="ai-dot"></span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M8 19v2M16 19v2"/></svg></button>';
    document.body.appendChild(root);

    var panel = root.querySelector('.ai-panel'), log = root.querySelector('.ai-log'), chips = root.querySelector('.ai-chips'),
        form = root.querySelector('form'), input = form.querySelector('input'), fab = root.querySelector('.ai-fab'), started = false, previous = null, generation = 0;

    function add(html, me) {
      var d = document.createElement('div'); d.className = 'ai-msg ' + (me ? 'ai-me' : 'ai-bot');
      if (me) d.textContent = html; else d.innerHTML = html;
      log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
    }
    function renderChips(items) {
      chips.textContent = '';
      (items || CHIPS).slice(0,8).forEach(function(c) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
        b.addEventListener('click', function(){ ask(c); }); chips.appendChild(b);
      });
    }
    function ask(q) {
      q = (q || '').trim(); if (!q) return;
      add(q, true);
      var result = response(q, previous); previous = result.intent; var current = generation;
      var t = add('<span class="ai-typing"><span></span><span></span><span></span></span>', false);
      setTimeout(function () { if (current !== generation) return; if (t.parentNode) t.parentNode.removeChild(t); add(result.html, false); renderChips(previous && previous.chips ? previous.chips : CHIPS); }, 450);
    }
    function open(o) {
      root.classList.toggle('open', o); panel.setAttribute('aria-hidden', o ? 'false' : 'true'); fab.setAttribute('aria-expanded', o ? 'true' : 'false');
      if (o) {
        if (!started) { started = true; add(INTENTS[0].a, false); }
        setTimeout(function () { input.focus(); }, 250);
      }
    }
    renderChips(CHIPS);
    root.querySelector('.ai-reset').addEventListener('click', function(){ generation++; previous = null; log.textContent = ''; add(INTENTS[0].a, false); renderChips(CHIPS); input.value = ''; input.focus(); });
    fab.addEventListener('click', function () { open(!root.classList.contains('open')); });
    root.querySelector('.ai-x:not(.ai-reset)').addEventListener('click', function () { open(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('open')) open(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true }); else init();
})();
