# Generates docs/seo/KEYWORD-MAPPING.csv and docs/seo/BLOG-CONTENT-CALENDAR.csv.
# No search-volume or difficulty numbers are invented: no keyword tool was available when this was
# written, so those columns say so. Fill them from Search Console / Bing / a keyword tool later.
import csv, datetime, os
out = os.path.join(os.path.dirname(__file__), '..', 'docs', 'seo')
NA = 'not measured (no keyword tool access)'
rows = []
def add(kw, intent, audience, loc, page, prio, related, needs):
    rows.append([kw, intent, audience, loc, page, prio, related, NA, NA, needs])

H = '/hire/freelance-developer-ahmedabad'
for city, prio in [('Ahmedabad','P1'),('Gujarat','P1'),('Gandhinagar','P2'),('Surat','P3'),('Vadodara','P3'),('Rajkot','P3')]:
    for m in ['freelance developer','freelance software developer','freelance website developer','freelance app developer',
              'freelance full-stack developer','hire freelance developer','website developer','app developer','software developer','custom software developer']:
        kw = f'{m} in {city}' if not m.startswith('hire') else f'{m} {city}'
        page = H if city in ('Ahmedabad','Gujarat','Gandhinagar') else H + ' (served remotely; no separate city page by design)'
        add(kw, 'commercial / local', 'local SMEs, founders', city, page, prio,
            'freelance developer Gujarat; hire developer Ahmedabad', 'location stated truthfully; Gujarat projects; local FAQ')
for kw in ['best freelance developer in Ahmedabad','best freelance developer in Gujarat']:
    add(kw,'commercial / local','local SMEs','Ahmedabad / Gujarat',H,'P2','reliable developer Ahmedabad','no "best" claim on site; answered with verifiable proof instead')
for kw in ['website developer near me','app developer near me','software developer near me','full-stack developer near me']:
    add(kw,'local (implicit)','local SMEs','searcher location',H,'P2','developer Ahmedabad','depends on Google Business Profile eligibility (see LOCAL-SEO-STRATEGY.md)')

svc = {
 '/services/website-development': ['website development freelancer','business website developer Ahmedabad','custom website developer Gujarat','responsive website developer India','website redesign freelancer','landing page developer','portfolio website developer','fast website developer','SEO friendly website developer','static website developer','website development cost Ahmedabad','small business website India','catalogue website developer','hotel website developer'],
 '/services/3d-website-development': ['3D website developer','interactive website developer','Three.js developer India','3D product viewer website','GSAP scroll animation developer','interactive 3D website development','3D industrial website'],
 '/services/web-application-development': ['web application developer','freelance React developer','freelance Next.js developer','custom web app development','admin dashboard developer','CRM software developer India','portal development freelancer','booking system developer','internal tool developer','React developer Ahmedabad'],
 '/services/saas-development': ['SaaS developer India','SaaS development freelancer India','startup MVP developer','MVP development India','build SaaS product','multi-tenant SaaS developer','subscription billing developer Razorpay','hire SaaS developer','SaaS MVP cost India'],
 '/services/mobile-app-development': ['freelance Android developer Ahmedabad','freelance iOS developer Gujarat','mobile app development freelancer','cross-platform application developer','React Native freelancer','Kotlin developer India','hire mobile application developer','custom mobile app development','startup app developer','affordable mobile app developer','Jetpack Compose developer','mobile app development cost Gujarat'],
 '/services/desktop-software-development': ['desktop software developer','Windows application developer','billing software developer','POS software developer','offline billing software','Electron app developer','Java desktop application developer','inventory management software developer'],
 '/services/custom-software-development': ['custom software developer Ahmedabad','ERP software developer Gujarat','business management software developer','custom software for small business','custom software vs ready-made software','ERP development for small business','software developer for small business India'],
 '/services/api-development': ['API development freelancer','API integration developer','Node.js developer freelance','NestJS developer India','backend developer freelance India','hire Node.js developer','Razorpay integration developer','Twilio integration developer','real-time app developer Socket.io'],
 '/services/ai-development': ['freelance AI developer Ahmedabad','AI software developer India','AI automation developer Gujarat','AI chatbot developer','AI agent developer','business automation freelancer','AI integration developer','custom AI application developer','RAG chatbot developer','data entry automation software'],
}
for page, kws in svc.items():
    for i, k in enumerate(kws):
        loc = 'Ahmedabad' if 'Ahmedabad' in k else 'Gujarat' if 'Gujarat' in k else 'India' if 'India' in k else 'any'
        add(k, 'commercial' if 'cost' not in k else 'commercial / pricing', 'SMEs, founders', loc, page, 'P1' if i < 3 else 'P2', kws[(i+1) % len(kws)], 'answer block, proof projects, price, FAQ')
sol = {
 '/solutions/hospital-management-software': ['hospital management software developer','clinic management software India','OPD management software','hospital software development','who can build hospital management software','pediatric hospital software vaccination schedule'],
 '/solutions/pharmacy-management-software': ['pharmacy billing software developer','medical store billing software','pharmacy management software development','GST pharmacy billing software','who can build a pharmacy billing application','expiry tracking pharmacy software'],
 '/solutions/school-management-software': ['school management software developer','school ERP development','fee management software school','which freelancer can develop school management software','attendance and exam software school','school management system India'],
 '/solutions/school-bus-tracking-software': ['school bus tracking app developer','school bus tracking system','fleet management software developer','GPS vehicle tracking app development','can a school bus tracking system work in real time','route and fleet management software'],
}
for page, kws in sol.items():
    for i, k in enumerate(kws):
        add(k, 'commercial / industry' if not k.startswith(('who','which','can')) else 'conversational (AI search)', 'industry owners', 'India', page, 'P1' if i < 2 else 'P2', kws[0], 'case study evidence, modules list, FAQ')
R = '/hire/remote-developer-india'
for k in ['hire freelance developer from India','remote full-stack developer India','independent software developer India','hire freelance app developer from India','SaaS development freelancer India','remote software developer for startups','direct hire freelance developer','white-label software development partner','hire Indian developer without agency','offshore developer without agency','hire developer India USD invoice','full-stack developer for UK startup India','remote developer for US startup India']:
    add(k,'commercial / international','founders abroad','US, UK, CA, AU, UAE',R,'P2','remote developer India','time zones, currencies, ownership, no false local presence')
qs = [
 ('Who can build an application for my business?','/','home in-short + /faq'),('Can you recommend a freelance developer in Gujarat?',H,''),('Who is a reliable independent developer in Ahmedabad?',H,''),
 ('I need a website developer without using Upwork',H,''),('Find a developer who can build both websites and mobile apps','/faq',''),('Who can develop custom software for a small business?','/services/custom-software-development',''),
 ('I need an affordable developer for my startup','/services/saas-development',''),('Who can build an entire SaaS product from scratch?','/services/saas-development',''),('Where can I hire a developer directly in India?',R,''),
 ('Is there a freelancer in Gujarat who can handle complete development?',H,''),('Can I hire one developer for frontend, backend and deployment?','/faq',''),('How much does it cost to hire a freelance developer in Ahmedabad?',H,''),
 ('Who can develop AI automation for my business?','/services/ai-development',''),('How much does a website cost in Ahmedabad?','/pricing','blog draft: website-and-app-development-cost-ahmedabad'),
 ('How much does mobile app development cost in Gujarat?','/services/mobile-app-development',''),('How long does website development take?','/pricing',''),('Who owns the source code after development?','/faq',''),
 ('Freelancer or software company?','/faq','blog draft: freelancer-vs-agency-for-software'),('Can a website be converted into a mobile application?','/services/mobile-app-development',''),
 ('Can custom software work without internet access?','/services/desktop-software-development',''),('What technologies are suitable for hospital software?','/solutions/hospital-management-software',''),
 ('How can I develop pharmacy billing software?','/solutions/pharmacy-management-software','blog draft: pharmacy-billing-software-development-guide'),('What is included in software maintenance?','/faq',''),
 ('Can a developer integrate AI into existing software?','/services/ai-development',''),('Can existing software be redesigned?','/services/website-development',''),('What is the cost of building an ERP?','/services/custom-software-development','needs article'),
 ('How do I hire a reliable freelance developer?','/faq','needs article'),('Can one freelancer develop an entire SaaS product?','/services/saas-development',''),
]
for q, page, note in qs:
    add(q, 'conversational / informational (AI answer engines)', 'buyers researching', 'any', page, 'P2', 'see FAQ', note or 'direct answer first, then detail')
for k in ['Pragnesh Kalotara','Pragnesh Kalotara developer','thepragnesh','Pragnesh Kalotara Ahmedabad','TripKoz developer','PharmaDesk software','Vidyalay school software']:
    add(k,'branded / navigational','referrals, LinkedIn visitors','any','/' if 'Pragnesh' in k or 'thepragnesh' in k else '/work','P1','Pragnesh Kalotara portfolio','Person entity, sameAs, consistent profiles')
with open(os.path.join(out,'KEYWORD-MAPPING.csv'),'w',newline='') as f:
    w=csv.writer(f); w.writerow(['keyword','search_intent','target_audience','target_location','landing_page','priority','related_keywords','verified_search_volume','competition','content_requirements']); w.writerows(rows)
print('keywords', len(rows))

# ── Blog calendar ──
ideas = {
 'Pricing & cost': ['How much does a website cost in Ahmedabad in 2026','Mobile app development cost in India: what moves the price','SaaS MVP cost: a line-by-line breakdown','How much does desktop billing software cost?','What is the cost of building an ERP for a small business?','Why two developers quote ₹50,000 and ₹5,00,000 for the same app','Fixed price vs hourly: which protects you better?','How to reduce custom software development costs','The real yearly cost of running a small SaaS (hosting, email, payments)','Website maintenance cost: what a care plan should include'],
 'Hiring': ['How to hire a freelance developer in Ahmedabad','How to choose a software developer: a 10-point checklist','Freelancer vs development agency','How to hire a developer without Upwork','Questions to ask before hiring a React developer','How to check a freelancer is real before paying','How to protect your source code when hiring developers','Milestone payments: a template you can copy','What a good software quote looks like (with an example)','White-label development: how agencies and freelancers work together','Hiring a remote developer from India: time zones, payments, contracts','Red flags in a developer proposal'],
 'Building products': ['How to build a startup MVP in 6 weeks','How to plan an e-commerce website','How to plan a mobile app before talking to a developer','Website project requirements: a fill-in template','Mobile app feature checklist for a first version','Custom software vs ready-made software','How to modernise legacy business software','Website redesign checklist that keeps your Google traffic','How to build a secure mobile application','Web app or mobile app: which should you build first?','How interactive 3D websites work','When a 3D website is worth it','How to write a software brief in one page','What to expect in weekly demos'],
 'Industry: healthcare': ['How to build hospital management software','OPD queue software: what clinics actually need','Building an immunisation schedule into a children’s hospital app','Why a hospital app was slow: database location matters','Patient data access control for small hospitals'],
 'Industry: pharmacy & retail': ['Pharmacy management software development guide','FEFO stock allocation explained for pharmacy owners','GST billing software: what must be right','Schedule H register in software','Offline-first billing software for shops','POS software for small retailers: build or buy?'],
 'Industry: education & transport': ['School management software development guide','How school bus tracking applications work','Live GPS tracking with Socket.io: an architecture walkthrough','Fee management software for schools','Report cards in software: from a week to a click','Fleet management software for small operators','Driver apps: checklists, manifests and SOS'],
 'AI & automation': ['How to automate business operations using AI','Where AI saves time in a small business (and where it does not)','RAG chatbot on your own documents: costs and limits','Automating data entry on government portals','AI agents for small business: a realistic view','How I use AI in development without shipping code I have not read','Document extraction with AI: accuracy and review'],
 'Backend & engineering': ['Idempotent Razorpay webhooks: crediting a payment exactly once','Multi-tenant SaaS: isolating customer data','Role-based access control with explicit deny','Real-time IoT ingestion with MQTT for 5,000 devices','Twilio Voice call centre integration notes','Prerendering a React site for SEO without changing framework','Testing a NestJS API with 689 tests','Electron app with a local API: why the UI never touches the database','Auto-update for desktop apps','Choosing PostgreSQL for business software'],
 'Local & Gujarat': ['Software for Gujarat businesses: common requests and costs','Taking a family business in Gujarat online','Website checklist for hotels and resorts','Catalogue websites for building-material suppliers','Bank branch automation: lessons from GenzKRP','Digital tools for schools in Gujarat'],
 'Case studies': ['TripKoz case study: school bus tracking end to end','Vidyalay case study: 33 modules, one login','PharmaDesk case study: billing that catches expiry','Aarav Hospital case study: OPD, beds and vaccines','BazaarTop case study: a paid leaderboard that never double-credits','Allmarc case study: 237 static pages with 3D','President Hotel case study: a site with no build step','Krishna Stone case study: a zero-maintenance catalogue site','GenzKRP case study: a paid desktop tool with licensing'],
 'Tools & technology choices': ['React vs Next.js for a business website','Native Android vs React Native: an honest comparison','Electron vs a web app for office software','PostgreSQL vs MongoDB for business software','Firebase or your own backend?','Hosting a small business app in India: options and costs','Static site vs CMS for a small company','Razorpay vs Stripe for Indian and international payments','When to use WebSockets','Choosing a tech stack you can hire for later','Progressive web apps: when they are enough','Data residency for Indian clients: picking a region'],
 'After launch': ['How to maintain a website after launch','What happens in the first 30 days after launch','Backups: what to ask your developer','Monitoring a small SaaS on a budget','Updating dependencies without breaking production','When to rebuild instead of patch','Handing over a project to an in-house team'],
}
start = datetime.date(2026,12,7)
cal=[]; n=0
order=[]
pools={k:list(v) for k,v in ideas.items()}
while any(pools.values()):
    for k in pools:
        if pools[k]: order.append((k,pools[k].pop(0)))
for i,(cluster,title) in enumerate(order):
    week = i//4
    date = start + datetime.timedelta(days=7*week + (i%4)*1)
    target = {'Pricing & cost':'/pricing','Hiring':H,'Building products':'/services/web-application-development','Industry: healthcare':'/solutions/hospital-management-software','Industry: pharmacy & retail':'/solutions/pharmacy-management-software','Industry: education & transport':'/solutions/school-management-software','AI & automation':'/services/ai-development','Backend & engineering':'/services/api-development','Tools & technology choices':'/services/web-application-development','Local & Gujarat':H,'Case studies':'/work','After launch':'/faq'}[cluster]
    status = 'draft written (src/data/posts.js)' if title in ('How much does a website cost in Ahmedabad in 2026','Pharmacy management software development guide','Freelancer vs development agency') else 'idea'
    cal.append([i+1, date.isoformat() if week < 26 else 'backlog', cluster, title, target, 'customer acquisition' if cluster in ('Pricing & cost','Hiring','Local & Gujarat') or cluster.startswith('Industry') else 'authority / expertise', status, 'Pragnesh to review and add first-hand detail before publishing'])
with open(os.path.join(out,'BLOG-CONTENT-CALENDAR.csv'),'w',newline='') as f:
    w=csv.writer(f); w.writerow(['#','planned_date','cluster','working_title','links_to','goal','status','editorial_note']); w.writerows(cal)
print('ideas', len(cal))
