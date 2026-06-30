/* ============================================================
   DATA
   ============================================================ */
const FOUNDERS = [
  {
    name: "Priya Gupta",
    company: "AILearn India",
    founded: "2021",
    mission: "Make AI education accessible to 1 million students across India by keeping learning free for those who can't afford it.",
    achievement: "Trained 50,000+ students in AI fundamentals, prompt engineering, and ML basics with a 78% job placement rate within 6 months.",
    users: "50,000+ active learners · 500+ corporate partners (TCS, Infosys, Flipkart)",
    funding: "Bootstrapped → $500K angel round (2023)",
    aiTool: "Claude — for curriculum generation and student feedback analysis",
    quote: "AI should democratize opportunity, not concentrate it. That's why we'll always keep learning free for students who can't afford it.",
    why: "Priya is closing India's AI skills gap by teaching practical AI to underserved communities, proving that affordability and quality aren't mutually exclusive.",
    tags: ["EdTech", "AI Education", "India"],
    photo: "/images/founders/1 copy.jpg",
    color: "linear-gradient(160deg, #1a2e44 0%, #0f1e30 100%)"
  },
  {
    name: "Sophia Chen",
    company: "WomenInML",
    founded: "2019",
    mission: "Build representation and equity in machine learning research and industry at a global scale.",
    achievement: "Created a global network of 8,000+ women ML researchers. Published 60+ peer-reviewed papers. Bias detection model adopted by Fortune 500 companies.",
    users: "8,000+ researchers across 40 countries · 150+ corporate sponsors",
    funding: "Series B — $12M led by Sequoia Capital (2024)",
    aiTool: "GitHub Copilot for prototyping · ChatGPT for explaining ML concepts to diverse audiences",
    quote: "Diversity in AI isn't a nice-to-have. It's essential. Because the biases you don't see in your team become the biases in your models.",
    why: "Sophia proved that woman-led, research-focused AI companies can scale and attract top-tier funding. She's actively shifting who gets to shape the future of ML.",
    tags: ["ML Research", "Equity", "Bias Detection"],
    photo: "/images/founders/2 copy.jpg",
    color: "linear-gradient(160deg, #1a3a44 0%, #0f2530 100%)"
  },
  {
    name: "Amara Okonkwo",
    company: "HealthAI Africa",
    founded: "2021",
    mission: "Deploy culturally adapted AI for early disease detection across Africa — built for all skin tones, all contexts.",
    achievement: "Screened 2.5M patients across 150+ African hospitals. Saved an estimated 50,000 lives. Cancer detection model works on all skin tones.",
    users: "150+ hospitals across 12 African countries · 2.5M patients screened",
    funding: "Series A — $3M from impact investors (2023)",
    aiTool: "Claude — for grant proposals, research hypothesis validation, and strategic communication",
    quote: "When you build AI for the people everyone forgot, you end up building for everyone. Africa's problems aren't niche — they're the world's future.",
    why: "Amara proved that AI trained in the West fails in Africa — and she's fixing it. She's building healthtech infrastructure that will serve 1.4B African people for the next decade.",
    tags: ["HealthTech", "Africa", "Medical AI"],
    photo: "/images/founders/3 copy.jpg",
    color: "linear-gradient(160deg, #1a4a2e 0%, #0f2518 100%)"
  },
  {
    name: "Natasha Volkov",
    company: "CreatorShield",
    founded: "2022",
    mission: "Protect creators' intellectual property from unauthorized AI training and ensure fair compensation.",
    achievement: "Helps 500K+ creators detect unauthorized use of their work. Generated $8M+ in settlements from platforms and AI companies.",
    users: "500,000+ creators · Partnerships with 50+ platforms (Discord, Reddit, DeviantArt)",
    funding: "Seed — $2.5M from Sequoia Capital & a16z (2024)",
    aiTool: "ChatGPT — for understanding technical architecture, writing product docs, and strategic positioning",
    quote: "You don't need to be technical to lead a tech company. You need vision, taste, and the humility to hire smarter people. I'm not ashamed of what I don't know.",
    why: "Natasha is non-technical but built a company that protects millions of creators globally. She proves that entrepreneurship isn't reserved for engineers — it's for bold visionaries.",
    tags: ["IP Protection", "Creator Economy", "AI Policy"],
    photo: "/images/founders/4.jpg",
    color: "linear-gradient(160deg, #2a1a3a 0%, #150d1e 100%)"
  },
  {
    name: "Keya Dutta",
    company: "MentorMatch",
    founded: "2023",
    mission: "Connect women founders with mentors, investors, and peer networks to direct capital where it's most needed.",
    achievement: "Facilitated introductions for 12,000+ women founders. Directed $80M+ in funding to female-led startups. 92% of mentored founders raised within 18 months.",
    users: "12,000+ women founders · 450+ mentors & advisors · 200+ angel investors",
    funding: "Series A — $7M (2024)",
    aiTool: "GitHub Copilot for rapid development · Claude for writing mentor advice that feels genuine and personalised",
    quote: "Your first failure isn't your ending — it's your curriculum. I didn't fail because I'm a woman. I failed because I didn't know. Now I do. That's worth everything.",
    why: "Keya is a second-time founder who learned from public failure and turned that into a platform reshaping women's access to capital. She's changing the funding narrative.",
    tags: ["Women Founders", "Mentorship", "Funding"],
    photo: "/images/founders/5.jpg",
    color: "linear-gradient(160deg, #3a2e0a 0%, #1e180d 100%)"
  },
  {
    name: "Dr. Fatima Al-Mansouri",
    company: "ClimateAI Middle East",
    founded: "2020",
    mission: "Use AI and climate science to help smallholder farmers across MENA adapt to and survive climate change.",
    achievement: "Developed AI crop-yield prediction models. Serves 200,000+ farmers across 8 countries. Increased yields by 35% while reducing water usage by 40%.",
    users: "200,000+ farmers across 8 Middle Eastern countries · World Bank & FAO partnerships",
    funding: "$1.5M seed — impact investors & climate funds",
    aiTool: "Claude — for translating complex climate science into farmer-friendly insights",
    quote: "Climate change isn't a future problem — it's happening now in farmers' fields. AI can't stop climate change, but it can help people survive it.",
    why: "Fatima is a climate scientist who became a founder. She's using AI to solve one of humanity's most urgent problems while improving livelihoods for the world's poorest farmers.",
    tags: ["Climate AI", "AgriTech", "MENA"],
    photo: "/images/founders/6.jpg",
    color: "linear-gradient(160deg, #1a4422 0%, #0f2512 100%)"
  },
  {
    name: "Avni Sharma",
    company: "SkillBridge AI",
    founded: "2022",
    mission: "Bridge the skills gap for women returning to tech careers after maternity leave, health issues, or other career breaks.",
    achievement: "Helped 15,000+ women re-enter tech careers. 85% job placement rate. Average salary of ₹18 LPA (≈$40K+ USD) post-completion.",
    users: "15,000+ women · 300+ tech companies hiring through the platform",
    funding: "Bootstrapped + $800K pre-seed (2023)",
    aiTool: "ChatGPT for personalised upskilling paths · Claude for mentor conversations",
    quote: "A woman's career isn't linear. We have families, health challenges, life happens. SkillBridge says: Your pause wasn't a failure. Come back stronger.",
    why: "Avni is solving a problem uniquely affecting women in tech — career re-entry. She's building infrastructure so women don't have to choose between careers and life.",
    tags: ["Career Re-entry", "Women in Tech", "EdTech"],
    photo: "/images/founders/7.jpg",
    color: "linear-gradient(160deg, #3a1a2e 0%, #1e0d17 100%)"
  },
  {
    name: "Zara Patel",
    company: "FinAssist AI",
    founded: "2023",
    mission: "Make personal finance AI accessible to India's 400M unbanked population in their own language.",
    achievement: "Built AI financial advisor in 12 Indian languages. 300,000+ rural users managing ₹500M+ in collective savings. Increased savings rates by 50%.",
    users: "300,000+ users · 50+ microfinance institution (MFI) partnerships",
    funding: "Seed — $1.2M from Accel Partners & Tiger Global (2024)",
    aiTool: "Claude for nuanced financial advice in Indian contexts · ChatGPT for content generation",
    quote: "Finance isn't complicated — it's just that nobody explained it in your language. AI can change that overnight.",
    why: "Zara is democratising financial literacy for India's poorest populations using AI. She's proving that impactful businesses can serve the underserved and still be venture-scalable.",
    tags: ["FinTech", "Financial Inclusion", "India"],
    photo: "/images/founders/8.jpg",
    color: "linear-gradient(160deg, #0f2a1a 0%, #081510 100%)"
  }
];

const TIMELINE = [
  {
    year: "1843",
    name: "Ada Lovelace",
    desc: "Wrote the world's first algorithm for Charles Babbage's Analytical Engine — widely regarded as the first computer programmer in history, 100 years before computers existed."
  },
  {
    year: "1952",
    name: "Grace Hopper",
    desc: "Invented the first compiler, making programming accessible beyond mathematicians. Pioneered COBOL, the language that still runs ~$3 trillion in daily commerce today."
  },
  {
    year: "1983",
    name: "Radia Perlman",
    desc: "Invented the Spanning Tree Protocol (STP), the fundamental algorithm that makes the modern internet function. Called the \"Mother of the Internet\" — a title she modestly rejects."
  },
  {
    year: "2009",
    name: "Fei-Fei Li",
    desc: "Launched ImageNet — 14 million labelled images that ignited the deep learning revolution. Without ImageNet, there is no AlexNet, no GPT, no modern AI as we know it."
  },
  {
    year: "2012",
    name: "Rana el Kaliouby",
    desc: "Co-founded Affectiva, the first emotion AI company, teaching machines to read human facial expressions. Pioneered \"affective computing\" as a commercial field."
  },
  {
    year: "2018",
    name: "Joy Buolamwini",
    desc: "Published the Gender Shades study, proving commercial facial recognition failed on dark-skinned women 35% more often than on light-skinned men. Sparked sweeping industry reform."
  },
  {
    year: "2021",
    name: "Timnit Gebru",
    desc: "Founded DAIR Institute after a high-profile exit from Google, establishing one of the world's first independent AI ethics research institutes led by and for marginalised communities."
  },
  {
    year: "2023",
    name: "Daniela Amodei",
    desc: "Co-founded Anthropic and led development of Claude — one of the world's most capable and safety-focused LLMs. Raised $7.3B; valued at over $18B within two years."
  }
];

const RESOURCE_CATEGORIES = [
  { id: 'all',          label: 'All',                  icon: '&#9734;' },
  { id: 'skills',       label: 'Skills & Courses',     icon: '&#128187;' },
  { id: 'leadership',   label: 'Leadership',           icon: '&#128081;' },
  { id: 'funding',      label: 'Funding & Startups',   icon: '&#128176;' },
  { id: 'community',    label: 'Community',            icon: '&#128101;' }
];

const RESOURCES = [
  {
    id: 1, category: 'skills',
    title: "FreeCodeCamp — Python for Everybody",
    platform: "YouTube / freecodecamp.org",
    type: "Free Video Course",
    level: "Beginner",
    time: "4–6 weeks",
    cost: "Free",
    icon: "&#128013;",
    why: "Complete Python foundation from scratch with zero prerequisites. No fluff, just practical coding. You'll build real projects by week 2.",
    bestFor: "Absolute beginners, career changers starting from zero",
    link: "https://www.freecodecamp.org/learn/"
  },
  {
    id: 2, category: 'skills',
    title: "Andrew Ng's ML Specialization",
    platform: "Coursera",
    type: "Paid Course (free audit)",
    level: "Intermediate",
    time: "3–4 months",
    cost: "Free audit / ~₹3–5K cert",
    icon: "&#129504;",
    why: "Industry standard ML course by AI pioneer. You'll understand algorithms deeply, not just use libraries. Includes math explained clearly.",
    bestFor: "Students or professionals wanting to master ML fundamentals",
    link: "https://www.coursera.org/specializations/machine-learning-introduction"
  },
  {
    id: 3, category: 'skills',
    title: "Unacademy — AI & Machine Learning",
    platform: "Unacademy",
    type: "Live Classes + Recorded",
    level: "Beginner–Intermediate",
    time: "8–12 weeks",
    cost: "Freemium / ₹500–2K/mo",
    icon: "&#127979;",
    why: "India's top platform with AI courses in Hindi and English. Taught by working professionals, affordable, includes doubt-clearing sessions.",
    bestFor: "Indian students, professionals preferring regional languages",
    link: "https://unacademy.com/"
  },
  {
    id: 4, category: 'skills',
    title: "Fast.ai — Practical Deep Learning",
    platform: "fast.ai",
    type: "Free Online Course",
    level: "Intermediate",
    time: "6–8 weeks",
    cost: "Free",
    icon: "&#9889;",
    why: "Learn deep learning by building first, theory second. You'll train AI models in week 1. Very hands-on, no math prerequisites.",
    bestFor: "People who learn by doing, devs wanting to jump into AI fast",
    link: "https://www.fast.ai/"
  },
  {
    id: 5, category: 'leadership',
    title: "\"Lean In\" by Sheryl Sandberg",
    platform: "Amazon / Audible",
    type: "Book",
    level: "All levels",
    time: "6–8 hrs (5 hrs audio)",
    cost: "~₹300–400 / $17 USD",
    icon: "&#128216;",
    why: "Honest look at women in the workplace. Covers imposter syndrome, negotiation, balancing ambition. Raw and relatable, not corporate-speak.",
    bestFor: "Women in tech navigating systemic barriers, anyone with imposter syndrome",
    link: "https://www.amazon.in/"
  },
  {
    id: 6, category: 'leadership',
    title: "Women Who Code — Mentorship",
    platform: "womenwhocode.com",
    type: "Community + Mentorship",
    level: "All levels",
    time: "Ongoing (2–3 hrs/month)",
    cost: "Free",
    icon: "&#128105;",
    why: "Global community of 500K+ women in tech. Free mentorship, study groups, job boards, networking events. You'll find your people here.",
    bestFor: "Women in tech wanting community, mentorship, job opportunities",
    link: "https://www.womenwhocode.com/"
  },
  {
    id: 7, category: 'leadership',
    title: "\"Option B\" Podcast Series",
    platform: "Spotify / Apple Podcasts",
    type: "Podcast",
    level: "All levels",
    time: "30–45 min/episode",
    cost: "Free",
    icon: "&#127911;",
    why: "Real conversations about resilience, failure, and bouncing back. Guests are founders and investors sharing honest stories. Therapy meets entrepreneurship.",
    bestFor: "Anyone dealing with setbacks or wanting inspiration from real women leaders",
    link: "https://www.optionbpodcast.com/"
  },
  {
    id: 8, category: 'funding',
    title: "Venture for America — Women Founders",
    platform: "ventureforamerica.org",
    type: "Funding + Accelerator",
    level: "Early-stage founders",
    time: "6-month program",
    cost: "Free (they fund you)",
    icon: "&#128640;",
    why: "Grants + mentorship specifically for women founders. $20K–100K in funding, plus investor connections. Competitive but worth applying.",
    bestFor: "Women founders with early-stage AI/tech startups needing capital and guidance",
    link: "https://ventureforamerica.org/"
  },
  {
    id: 9, category: 'funding',
    title: "Y Combinator Startup School",
    platform: "startupschool.org",
    type: "Free Online Course + Community",
    level: "Early-stage founders",
    time: "8 weeks (5 hrs/week)",
    cost: "Free",
    icon: "&#128161;",
    why: "Learn to start and scale startups from people who've funded $200B+ in companies. Real frameworks, not theory. Free version is high quality.",
    bestFor: "First-time founders, anyone wanting to validate their idea fast",
    link: "https://www.startupschool.org/"
  },
  {
    id: 10, category: 'funding',
    title: "Pitch Deck Academy (Twitter/Medium)",
    platform: "Twitter, LinkedIn, Medium",
    type: "Free Resources + Community",
    level: "Early-stage founders",
    time: "2–4 weeks to create a deck",
    cost: "Free",
    icon: "&#128202;",
    why: "Real pitch decks from funded startups. Step-by-step guides on what VCs want. Community feedback on your pitch before you present to investors.",
    bestFor: "Founders preparing for investor meetings, anyone building a winning pitch",
    link: "https://medium.com/search?q=startup+pitch+deck"
  },
  {
    id: 11, category: 'community',
    title: "Indian Women in Data Science (IWIDS)",
    platform: "iwids.org",
    type: "Community + Mentorship + Jobs",
    level: "All levels",
    time: "Ongoing (1–2 hrs/month)",
    cost: "Free",
    icon: "&#127758;",
    why: "India's largest community of women in data science and AI. Monthly webinars, mentorship matching, job opportunities, WhatsApp groups by city.",
    bestFor: "Indian women in data science/AI, job seekers, anyone wanting mentorship",
    link: "https://www.iwids.org/"
  },
  {
    id: 12, category: 'community',
    title: "Indie Hackers Community",
    platform: "indiehackers.com",
    type: "Online Community + Forums",
    level: "All levels",
    time: "Ongoing (2–3 hrs/week)",
    cost: "Free",
    icon: "&#128296;",
    why: "1M+ people building startups solo or small teams. Real conversations about revenue, PMF, and raising funding. Women founders very active here.",
    bestFor: "Solo founders building AI products, solopreneurs, anyone learning from peers",
    link: "https://www.indiehackers.com/"
  }
];

const CHATBOT_RESPONSES = {
  greet: {
    a: "Hi! I'm your AI Career Mentor. I'm here to help you navigate your journey into tech and AI.\n\nHere's what I can help you with:\n\n**Career Roadmaps** — step-by-step paths from zero to hired\n**Skill guidance** — exactly what to learn and in what order\n**Resources** — curated picks from our library above\n**Funding & Startups** — how to get your AI idea funded\n**Mindset** — dealing with imposter syndrome and setbacks\n\nWhat's your current situation? Are you a complete beginner, a working professional looking to pivot, or a founder building something?"
  },
  career: {
    a: "Here's a practical **AI Career Roadmap** for beginners:\n\n**Month 1–2: Foundations**\n- Python basics → start with FreeCodeCamp (free, our top pick)\n- Learn NumPy, Pandas, and Matplotlib for data wrangling\n- Complete Andrew Ng's \"AI For Everyone\" (non-technical, builds intuition)\n\n**Month 3–4: Core ML**\n- Andrew Ng's ML Specialization on Coursera (audit it free)\n- Fast.ai Practical Deep Learning (project-first approach)\n- Build your first project on Kaggle\n\n**Month 5–6: Specialise + Get Visible**\n- Pick a track: NLP / Computer Vision / MLOps\n- Build 2–3 portfolio projects with GitHub repos\n- Write about your learning on LinkedIn\n\n**Month 7–8: Community + Jobs**\n- Join Women Who Code and IWIDS (both in our resources)\n- Start networking 3 months before you want a job\n- Apply even when you only meet 60% of requirements\n\nWant me to go deeper on any of these stages?"
  },
  skills: {
    a: "Here's exactly **what skills to build and in what order:**\n\n**Stage 1 — Language (Weeks 1–4)**\n- Python: variables, functions, loops, OOP basics\n- Resource: FreeCodeCamp Python (free, in our library)\n\n**Stage 2 — Data (Weeks 5–8)**\n- NumPy, Pandas for data manipulation\n- Matplotlib, Seaborn for visualisation\n- SQL basics for querying databases\n\n**Stage 3 — ML Core (Months 3–5)**\n- Supervised learning: regression, classification, trees\n- Unsupervised: clustering, dimensionality reduction\n- Resource: Andrew Ng's ML Specialization\n\n**Stage 4 — Deep Learning (Months 5–7)**\n- Neural networks, CNNs, RNNs\n- PyTorch or TensorFlow (pick one)\n- Resource: Fast.ai Practical Deep Learning\n\n**Stage 5 — Specialise (Month 7+)**\n- NLP: transformers, Hugging Face\n- MLOps: deploying models to production\n- Ethics: DAIR Institute resources\n\nWhat stage are you currently at?"
  },
  python: {
    a: "**Best way to learn Python for AI — from our curated list:**\n\n**Start here (free):**\nFreeCodeCamp's Python for Everybody — YouTube + freecodecamp.org\nWhy: zero prerequisites, builds real projects by week 2, completely free\n\n**Then move to:**\nFast.ai Practical Deep Learning\nWhy: uses Python to build real AI models immediately — theory comes after\n\n**Practice platform:**\nKaggle.com — free datasets + notebooks, join competitions\n\n**Your Week 1 plan:**\n1. Install Python via Anaconda (includes everything)\n2. Open VS Code or Google Colab (browser-based, zero setup)\n3. Complete FreeCodeCamp Day 1–3 videos\n4. Write your first data analysis on a CSV file you care about\n\nPython takes ~3–4 weeks to feel comfortable. Don't skip the basics — they're your foundation for everything else."
  },
  imposter: {
    a: "Imposter syndrome affects ~70% of people — it's extremely common among women in tech.\n\n**Why it happens:** You're surrounded by people who only share their wins. You compare your insides to their outsides.\n\n**What actually works:**\n\n**Keep a wins document** — note every compliment, achievement, solved problem. Read it on hard days. Your brain is wired to forget positives.\n\n**Talk about it openly** — when you say \"I feel like a fraud sometimes,\" you'll hear \"me too\" from nearly everyone around you.\n\n**Separate feeling from fact** — \"I feel like I don't belong\" ≠ \"I don't belong.\" Challenge the thought with evidence.\n\n**Resource: \"Lean In\" by Sheryl Sandberg** (in our library) — raw, honest, not corporate speak. Covers this directly.\n\n**Community: Women Who Code** — 500K+ women who get it. Mentorship, events, genuine support.\n\n**The real secret:** Confidence comes after action, not before. Apply for the role. Pitch the idea. Act first, feel confident later.\n\nYou earned your seat at the table."
  },
  funding: {
    a: "**How to fund your AI startup as a woman founder:**\n\n**Phase 1: Validate Before You Raise**\n- Get 10 paying users (even at $1). This changes every conversation.\n- Build a one-pager: Problem → Solution → Why you → Why now\n- Know your numbers: TAM, unit economics, growth rate\n\n**Phase 2: Where to Apply**\n- **Y Combinator Startup School** (free, in our resources) — learn the playbook\n- **Venture for America Women Founders Fund** (in our resources) — $20K–100K grants\n- Pre-seed angels: look for women-led syndicates on AngelList\n- Female Founders Fund, Operator Collective, Portfolia\n\n**Phase 3: The Pitch**\n- Lead with the problem, not your technology\n- Practice your ask: \"We're raising $500K at $2M cap\"\n- Use Pitch Deck Academy resources (in our library) — real funded decks\n\n**Mindset:**\n- Most investors say no. That's data, not rejection.\n- Warm intros close 5x faster than cold outreach\n- Build investor relationships 6 months before you need money\n\nWant a specific breakdown of the pitch deck structure?"
  },
  project: {
    a: "**Build your first AI project in 3 weeks:**\n\n**Week 1: Setup + Data**\n- Install Python + Jupyter Notebook (via Anaconda)\n- Choose a dataset from Kaggle that you find interesting\n- Explore it: .head(), .describe(), .value_counts()\n\n**Week 2: Build the Model**\n- Start with scikit-learn (simplest, most beginner-friendly)\n- Try a classification or regression model first\n- Measure accuracy — don't chase perfection\n\n**Week 3: Polish + Share**\n- Add a simple UI with Streamlit (Python, 20 lines of code)\n- Deploy free on Streamlit Cloud or Hugging Face Spaces\n- Post on GitHub + write a short LinkedIn post about what you learned\n\n**Project ideas (ranked by impact):**\n1. Sentiment analysis on tweets about women in tech\n2. Resume screening tool using NLP\n3. Image classifier for something personal (plants, products)\n4. Chatbot using Hugging Face transformers\n\n**Most important rule:** A working 60%-accurate model you deployed beats a perfect one on your laptop.\n\nWhich idea resonates most with you?"
  },
  community: {
    a: "**Best communities for women in AI — from our curated list:**\n\n**Indian-focused:**\n- **IWIDS** (Indian Women in Data Science) — iwids.org\n  Monthly webinars, mentorship matching, WhatsApp groups by city, job board\n  Perfect if you're in India and want local connections\n\n**Global:**\n- **Women Who Code** — womenwhocode.com\n  500K+ members, free mentorship, study groups, job boards\n  Very active, very supportive\n\n**For founders:**\n- **Indie Hackers** — indiehackers.com\n  1M+ people building products. Real revenue discussions, women very active\n  Great for accountability and feedback on your startup idea\n\n**For researchers:**\n- WiML (Women in Machine Learning) — workshop at NeurIPS each year\n- Black in AI — expanding community, very welcoming\n\n**My recommendation:**\nStart with **Women Who Code** for general tech mentorship, add **IWIDS** if you're India-based, and join **Indie Hackers** once you're building something.\n\nAll three are free. Community is your biggest lever — don't skip it."
  },
  roadmap: {
    a: "**Your personalised AI roadmap depends on where you're starting from:**\n\n**If you're a complete beginner (0 coding experience):**\n1. FreeCodeCamp Python (free, 4–6 weeks)\n2. Andrew Ng's AI For Everyone (2 weeks, no code)\n3. Andrew Ng's ML Specialization (3–4 months)\n4. Fast.ai Practical Deep Learning (6–8 weeks)\n5. Build 2 projects → start applying\nTimeline: 9–12 months to first job\n\n**If you know Python already:**\n1. Andrew Ng's ML Specialization (skip Python basics)\n2. Fast.ai Practical Deep Learning\n3. Specialise: NLP (Hugging Face) or CV or MLOps\n4. Build 3 projects → start applying\nTimeline: 4–6 months\n\n**If you're a professional pivoting:**\n1. AI For Everyone (understand the landscape, 2 weeks)\n2. Fast.ai (fastest path to building)\n3. Apply your domain knowledge + AI to a specific problem\n4. Join IWIDS or Women Who Code for job connections\nTimeline: 3–5 months\n\n**If you want to start a company:**\n1. Fast.ai + build an MVP fast\n2. Y Combinator Startup School (free)\n3. Venture for America Women Founders Fund (apply)\n4. Indie Hackers community for accountability\n\nTell me more about your background and I'll make this more specific."
  },
  resources: {
    a: "Here's a quick guide to our **12 curated resources** — organised by what you need:\n\n**To learn Python & AI from scratch:**\n- FreeCodeCamp Python (free, beginner)\n- Andrew Ng's ML Specialization (Coursera, intermediate)\n- Fast.ai Practical Deep Learning (free, intermediate)\n- Unacademy AI/ML (India, Hindi + English options)\n\n**For leadership & mindset:**\n- \"Lean In\" by Sheryl Sandberg (book)\n- Option B Podcast (free, Spotify)\n- Women Who Code (community + mentorship, free)\n\n**To build and fund a startup:**\n- Y Combinator Startup School (free)\n- Venture for America Women Founders Fund (grants)\n- Pitch Deck Academy resources (free, Twitter/Medium)\n\n**For community & connection:**\n- IWIDS — Indian Women in Data Science (free)\n- Indie Hackers (free, 1M+ builders)\n\nScroll up and use the **category tabs** to filter by what you need most. Each card shows time commitment, cost, and exactly who it's best for."
  }
};

/* ============================================================
   FOUNDER CAROUSEL
   ============================================================ */
let carouselIndex = 0;
const totalCards = FOUNDERS.length;

function getCardsVisible() {
  if (window.innerWidth <= 500) return 1;
  if (window.innerWidth <= 800) return 2;
  return 3;
}

function renderFounders() {
  const track = document.getElementById('carouselTrack');
  if (!track) return;
  track.innerHTML = '';
  FOUNDERS.forEach((f, i) => {
    const card = document.createElement('article');
    card.className = 'founder-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View ${f.name} profile`);
    card.dataset.index = i;
    card.innerHTML = `
      <div class="fc-photo-wrap">
        <img class="fc-photo" src="${f.photo}" alt="${f.name}" loading="${i < 3 ? 'eager' : 'lazy'}"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div class="fc-initials" style="background:${f.color}">${f.name.split(' ').filter(Boolean).map(w => w[0]).join('').slice(0,2)}</div>
        <div class="fc-founded-badge">Est. ${f.founded}</div>
        <div class="fc-photo-overlay">
          <div class="fc-tag-row">${f.tags.map(t => `<span class="ftag">${t}</span>`).join('')}</div>
        </div>
      </div>
      <div class="fc-body">
        <div class="fc-number">${String(i + 1).padStart(2, '0')}</div>
        <div class="fc-name">${f.name}</div>
        <div class="fc-company">${f.company}</div>
        <p class="fc-mission">${f.mission}</p>
        <button class="founder-read-more" data-index="${i}">View Profile &#8594;</button>
      </div>
    `;
    track.appendChild(card);
  });
  buildDots();
}

function buildDots() {
  const dotsEl = document.getElementById('carouselDots');
  if (!dotsEl) return;
  dotsEl.innerHTML = '';
  const pages = Math.ceil(totalCards / getCardsVisible());
  for (let i = 0; i < pages; i++) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Page ${i + 1}`);
    dot.addEventListener('click', () => { carouselIndex = i; updateCarousel(); });
    dotsEl.appendChild(dot);
  }
}

function updateCarousel() {
  const cv = getCardsVisible();
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsEl = document.getElementById('carouselDots');
  if (!track) return;

  const cards = track.querySelectorAll('.founder-card');
  if (!cards.length) return;

  const cardWidth = cards[0].offsetWidth;
  const gap = 24;
  track.style.transform = `translateX(-${carouselIndex * cv * (cardWidth + gap)}px)`;

  const pages = Math.ceil(totalCards / cv);
  if (prevBtn) prevBtn.disabled = carouselIndex === 0;
  if (nextBtn) nextBtn.disabled = carouselIndex >= pages - 1;
  if (dotsEl) {
    dotsEl.querySelectorAll('.carousel-dot').forEach((dot, i) => dot.classList.toggle('active', i === carouselIndex));
  }
}

function initCarousel() {
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const viewport = document.getElementById('carouselViewport');

  prevBtn.addEventListener('click', () => { if (carouselIndex > 0) { carouselIndex--; updateCarousel(); } });
  nextBtn.addEventListener('click', () => {
    const pages = Math.ceil(totalCards / getCardsVisible());
    if (carouselIndex < pages - 1) { carouselIndex++; updateCarousel(); }
  });

  // Touch swipe
  let tx = 0, ty = 0;
  viewport.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  viewport.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
      if (dx < 0) nextBtn.click(); else prevBtn.click();
    }
  }, { passive: true });

  // Keyboard
  document.addEventListener('keydown', e => {
    const s = document.getElementById('founders');
    const r = s.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    }
  });

  // Resize
  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { carouselIndex = 0; buildDots(); updateCarousel(); }, 150);
  });

  updateCarousel();
}

/* ============================================================
   FOUNDER MODAL
   ============================================================ */
function initFounderModal() {
  const modal = document.getElementById('founderModal');
  const overlay = document.getElementById('founderOverlay');
  const closeBtn = document.getElementById('founderModalClose');
  const inner = document.getElementById('founderModalInner');

  const openModal = (idx) => {
    const f = FOUNDERS[idx];
    inner.innerHTML = `
      <div class="founder-modal-photo">
        <img src="${f.photo}" alt="${f.name}" />
        <div class="founder-modal-photo-badge">Est. ${f.founded}</div>
      </div>
      <div class="founder-modal-body">
        <div class="founder-modal-eyebrow">${String(idx + 1).padStart(2,'0')} &nbsp;/&nbsp; ${f.company}</div>
        <div class="founder-modal-name">${f.name}</div>
        <div class="founder-modal-company">${f.company}</div>
        <div class="founder-modal-tags">${f.tags.map(t => `<span class="ftag">${t}</span>`).join('')}</div>
        <div class="founder-modal-divider"></div>
        <p class="founder-modal-mission">${f.mission}</p>

        <div class="founder-modal-stats-row">
          <div class="fms-item">
            <span class="fms-icon">&#127941;</span>
            <div><div class="fms-label">Key Achievement</div><div class="fms-value">${f.achievement}</div></div>
          </div>
          <div class="fms-item">
            <span class="fms-icon">&#128101;</span>
            <div><div class="fms-label">Reach</div><div class="fms-value">${f.users}</div></div>
          </div>
          <div class="fms-item">
            <span class="fms-icon">&#128176;</span>
            <div><div class="fms-label">Funding</div><div class="fms-value">${f.funding}</div></div>
          </div>
          <div class="fms-item">
            <span class="fms-icon">&#129302;</span>
            <div><div class="fms-label">AI Tool She Uses</div><div class="fms-value">${f.aiTool}</div></div>
          </div>
        </div>

        <blockquote class="founder-modal-quote">
          &#8220;${f.quote}&#8221;
          <cite>&#8212; ${f.name}</cite>
        </blockquote>

        <div class="founder-modal-why">
          <span class="founder-modal-why-label">Why She Matters</span>
          <p>${f.why}</p>
        </div>
      </div>
    `;
    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  // Click on card body (not the button — handled below)
  document.getElementById('carouselTrack').addEventListener('click', e => {
    const card = e.target.closest('.founder-card');
    const btn = e.target.closest('.founder-read-more');
    if (card && !btn) openModal(parseInt(card.dataset.index));
    if (btn) openModal(parseInt(btn.dataset.index));
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ============================================================
   TIMELINE
   ============================================================ */
function renderTimeline() {
  const el = document.getElementById('timelineEl');
  if (!el) return;
  TIMELINE.forEach((t, i) => {
    const isOdd = i % 2 === 0;
    const item = document.createElement('div');
    item.className = 'timeline-item';
    const leftVisible = isOdd ? '' : 'visibility:hidden;pointer-events:none';
    const rightVisible = isOdd ? 'visibility:hidden;pointer-events:none' : '';
    item.innerHTML = `
      <div class="timeline-content timeline-content-left" style="${leftVisible}">
        <div class="timeline-year">${t.year}</div>
        <div class="timeline-name">${t.name}</div>
        <div class="timeline-desc">${t.desc}</div>
      </div>
      <div class="timeline-dot"></div>
      <div class="timeline-content timeline-content-right" style="${rightVisible}">
        <div class="timeline-year">${t.year}</div>
        <div class="timeline-name">${t.name}</div>
        <div class="timeline-desc">${t.desc}</div>
      </div>
    `;
    el.appendChild(item);
  });
}

/* ============================================================
   RESOURCES — category tabs + flip cards
   ============================================================ */
let activeCategory = 'all';

function levelClass(level) {
  const l = level.toLowerCase();
  if (l.includes('begin')) return 'badge-beginner';
  if (l.includes('inter') || l.includes('–')) return 'badge-intermediate';
  if (l.includes('adv') || l.includes('early')) return 'badge-advanced';
  return 'badge-intermediate';
}

function renderResourceTabs() {
  const tabsEl = document.getElementById('resourceTabs');
  if (!tabsEl) return;
  RESOURCE_CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'res-tab' + (cat.id === 'all' ? ' active' : '');
    btn.dataset.cat = cat.id;
    btn.innerHTML = `<span class="res-tab-icon">${cat.icon}</span><span>${cat.label}</span>`;
    btn.addEventListener('click', () => {
      activeCategory = cat.id;
      tabsEl.querySelectorAll('.res-tab').forEach(b => b.classList.toggle('active', b.dataset.cat === cat.id));
      renderResourceCards();
    });
    tabsEl.appendChild(btn);
  });
}

function renderResourceCards() {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;
  const filtered = activeCategory === 'all' ? RESOURCES : RESOURCES.filter(r => r.category === activeCategory);

  grid.innerHTML = '';
  filtered.forEach((r, i) => {
    const bc = levelClass(r.level);
    const card = document.createElement('div');
    card.className = 'resource-card fade-in-up';
    card.style.setProperty('--card-i', i);
    card.dataset.id = r.id;
    card.innerHTML = `
      <div class="rc-front">
        <div class="rc-top">
          <span class="rc-icon">${r.icon}</span>
          <div class="rc-meta">
            <span class="resource-badge ${bc}">${r.level}</span>
            <span class="rc-type">${r.type}</span>
          </div>
        </div>
        <div class="resource-title">${r.title}</div>
        <div class="resource-platform">${r.platform}</div>
        <p class="resource-desc">${r.why}</p>
        <div class="rc-details">
          <span class="rc-detail"><span class="rc-detail-icon">&#9200;</span>${r.time}</span>
          <span class="rc-detail"><span class="rc-detail-icon">&#128176;</span>${r.cost}</span>
        </div>
        <div class="rc-footer">
          <button class="rc-ask-btn" data-title="${r.title.replace(/"/g, '&quot;')}" data-cat="${r.category}">Ask Mentor</button>
          <a href="${r.link}" target="_blank" rel="noopener" class="resource-link">Open Resource</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Re-observe new cards for scroll animation
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  grid.querySelectorAll('.fade-in-up').forEach(el => obs.observe(el));

  // Ask Mentor buttons
  grid.querySelectorAll('.rc-ask-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.dataset.title;
      const cat = btn.dataset.cat;
      openChatWithResource(title, cat);
    });
  });
}

function renderResources() {
  renderResourceTabs();
  renderResourceCards();
}

/* ============================================================
   ANIMATED STAT COUNTERS
   ============================================================ */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  let started = false;
  const run = () => {
    if (started) return;
    const hero = document.getElementById('hero');
    const rect = hero.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      started = true;
      nums.forEach(el => {
        const target = parseInt(el.dataset.target);
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(ease * target);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
  };
  window.addEventListener('scroll', run, { passive: true });
  run();
}

/* ============================================================
   ACTIVE NAV ON SCROLL
   ============================================================ */
function initActiveNav() {
  const sections = ['hero', 'founders', 'mentor', 'timeline', 'resources'];
  const links = document.querySelectorAll('.nav-link[data-section]');
  const update = () => {
    let current = sections[0];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
    }
    links.forEach(l => l.classList.toggle('active', l.dataset.section === current));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ============================================================
   HEADER SCROLL
   ============================================================ */
function initHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
}

/* ============================================================
   PARALLAX HERO BG
   ============================================================ */
function initParallax() {
  const bg = document.getElementById('heroBg');
  if (!bg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.addEventListener('scroll', () => { bg.style.transform = `translateY(${window.scrollY * 0.3}px)`; }, { passive: true });
}

/* ============================================================
   MOBILE NAV
   ============================================================ */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    const spans = toggle.querySelectorAll('span');
    spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
    spans[1].style.opacity = open ? '0' : '';
    spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

/* ============================================================
   SCROLL ANIMATIONS
   ============================================================ */
function initScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in-up, .timeline-item').forEach(el => obs.observe(el));
}

/* ============================================================
   CHATBOT
   ============================================================ */
function initChatbot() {
  const openBtn = document.getElementById('openChatBtn');
  const closeBtn = document.getElementById('closeChatBtn');
  const modal = document.getElementById('chatbotModal');
  const overlay = document.getElementById('chatOverlay');
  const messages = document.getElementById('chatMessages');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
  const suggestions = document.getElementById('chatSuggestions');

  const openChat = () => {
    modal.classList.add('active');
    overlay.classList.add('active');
    setTimeout(() => input.focus(), 320);
  };
  const closeChat = () => {
    modal.classList.remove('active');
    overlay.classList.remove('active');
  };

  openBtn.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);
  overlay.addEventListener('click', e => { if (e.target === overlay && !document.getElementById('founderModal').classList.contains('active')) closeChat(); });

  const fmt = t => t.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');

  const appendMsg = (text, role) => {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    const span = document.createElement('span');
    span.innerHTML = fmt(text);
    div.appendChild(span);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const showTyping = () => {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = '<span class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></span>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  };

  const detectKey = t => {
    const lc = t.toLowerCase();
    if (lc.match(/python|code|coding|program/)) return 'python';
    if (lc.match(/skill|learn|need|study|what should/)) return 'skills';
    if (lc.match(/imposter|confidence|doubt|belong|fraud/)) return 'imposter';
    if (lc.match(/fund|invest|money|pitch|raise|startup|found/)) return 'funding';
    if (lc.match(/project|build|first|make something/)) return 'project';
    if (lc.match(/community|network|connect|people|group/)) return 'community';
    if (lc.match(/roadmap|plan|path|timeline|how long/)) return 'roadmap';
    if (lc.match(/resource|course|book|where|recommend/)) return 'resources';
    if (lc.match(/hi|hello|hey|start|begin/)) return 'greet';
    return 'career';
  };

  suggestions.querySelectorAll('.suggestion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appendMsg(btn.textContent, 'user');
      suggestions.style.display = 'none';
      const typing = showTyping();
      setTimeout(() => {
        typing.remove();
        const key = btn.dataset.key;
        appendMsg(CHATBOT_RESPONSES[key].a, 'bot');
      }, 1100);
    });
  });

  const handleSend = () => {
    const text = input.value.trim();
    if (!text) return;
    appendMsg(text, 'user');
    input.value = '';
    suggestions.style.display = 'none';
    const typing = showTyping();
    setTimeout(() => { typing.remove(); appendMsg(CHATBOT_RESPONSES[detectKey(text)].a, 'bot'); }, 1100);
  };

  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSend(); });
}

/* ============================================================
   OPEN CHAT FROM RESOURCE CARD
   ============================================================ */
function openChatWithResource(title, cat) {
  const modal = document.getElementById('chatbotModal');
  const overlay = document.getElementById('chatOverlay');
  const messages = document.getElementById('chatMessages');
  const suggestions = document.getElementById('chatSuggestions');
  const input = document.getElementById('chatInput');

  modal.classList.add('active');
  overlay.classList.add('active');

  const keyMap = { skills: 'skills', leadership: 'imposter', funding: 'funding', community: 'community' };
  const key = keyMap[cat] || 'resources';

  const userQ = `Tell me more about "${title}" and how it fits my learning path.`;
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user';
  userDiv.innerHTML = `<span>${userQ}</span>`;
  messages.appendChild(userDiv);
  suggestions.style.display = 'none';
  messages.scrollTop = messages.scrollHeight;

  const typing = document.createElement('div');
  typing.className = 'chat-msg bot';
  typing.innerHTML = '<span class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></span>';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  const fmt = t => t.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');

  setTimeout(() => {
    typing.remove();
    const reply = CHATBOT_RESPONSES[key].a + `\n\n**About "${title}":** This is one of our top-rated resources in this category. Click the \"Open Resource\" button on the card to get started directly.`;
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    const span = document.createElement('span');
    span.innerHTML = fmt(reply);
    botDiv.appendChild(span);
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
  }, 1200);

  setTimeout(() => input && input.focus(), 320);
}

/* ============================================================
   EXIT INTENT POPUP
   ============================================================ */
function initExitIntent() {
  if (sessionStorage.getItem('exitShown')) return;
  const popup = document.getElementById('exitPopup');
  const overlay = document.getElementById('exitOverlay');
  const closeBtn = document.getElementById('exitPopupClose');
  const form = document.getElementById('exitPopupForm');
  let shown = false;

  const show = () => {
    if (shown) return;
    shown = true;
    popup.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const hide = () => {
    popup.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    sessionStorage.setItem('exitShown', '1');
  };

  document.addEventListener('mouseleave', e => { if (e.clientY <= 8) show(); });
  closeBtn.addEventListener('click', hide);
  overlay.addEventListener('click', e => { if (e.target === overlay) hide(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.innerHTML = '<p class="success-msg">You\'re in! Insights incoming.</p>';
    setTimeout(hide, 1800);
  });
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
function initCursor() {
  if ('ontouchstart' in window || navigator.maxTouchPoints > 1) {
    document.body.classList.add('mobile-touch');
    return;
  }
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    cursor.classList.add('visible'); dot.classList.add('visible');
  });

  (function loop() {
    cx += (mx - cx) * 0.12; cy += (my - cy) * 0.12;
    cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px';
    requestAnimationFrame(loop);
  })();

  const SEL = 'a, button, .founder-card, .resource-card, .carousel-arrow, .carousel-dot, [role="button"]';
  document.addEventListener('mouseover', e => { if (e.target.closest(SEL)) cursor.classList.add('hover-state'); });
  document.addEventListener('mouseout', e => { if (e.target.closest(SEL)) cursor.classList.remove('hover-state'); });
  document.addEventListener('mouseleave', () => { cursor.classList.remove('visible'); dot.classList.remove('visible'); });
  document.addEventListener('mouseenter', () => { cursor.classList.add('visible'); dot.classList.add('visible'); });
}

/* ============================================================
   FOOTER FORM
   ============================================================ */
function initForms() {
  const form = document.getElementById('footerForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const orig = btn.textContent;
    btn.textContent = 'Subscribed!';
    btn.style.background = '#52c47a';
    btn.style.color = '#0c0c0c';
    setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.style.color = ''; form.reset(); }, 3000);
  });
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderFounders();
  renderTimeline();
  renderResources();
  initHeader();
  initParallax();
  initMobileNav();
  initScrollAnimations();
  initCarousel();
  initFounderModal();
  initChatbot();
  initExitIntent();
  initCursor();
  initForms();
  initCounters();
  initActiveNav();

  // Extra chat open buttons
  document.getElementById('openChatBtnRes')?.addEventListener('click', () => {
    const modal = document.getElementById('chatbotModal');
    const overlay = document.getElementById('chatOverlay');
    modal.classList.add('active');
    overlay.classList.add('active');
    setTimeout(() => document.getElementById('chatInput')?.focus(), 320);
  });

  // Floating FAB
  const fab = document.getElementById('chatFab');
  if (fab) {
    fab.addEventListener('click', () => {
      const modal = document.getElementById('chatbotModal');
      const overlay = document.getElementById('chatOverlay');
      const isOpen = modal.classList.contains('active');
      modal.classList.toggle('active', !isOpen);
      overlay.classList.toggle('active', !isOpen);
      if (!isOpen) setTimeout(() => document.getElementById('chatInput')?.focus(), 320);
    });
  }
});
