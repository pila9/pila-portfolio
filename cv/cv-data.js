// =====================================================================
//  San Pila - CV content (edit this file, then run:  node cv/build.mjs)
// =====================================================================
//
//  HOW TAGS WORK
//  Every bullet, skill line and project has `tags`. Each role below lists
//  the tags it wants. A line appears on a role's CV when it shares at least
//  one tag with that role. Use 'all' to show a line on every CV.
//
//  Tags:  product  = product owner / product manager work
//         ba       = business analysis (requirements, stakeholders, UAT)
//         data     = data, reports, KPIs, analytics
//         fe       = front-end development
//         be       = back-end / databases / servers
//         ai       = AI and automation
//         web      = general web development
//         mobile   = mobile / Android / VR apps
//         lead     = leading people and teams
//
//  To hide a line without deleting it, add  hidden: true
//  To hide a line on certain CVs only, add  skipRoles: ['ai-engineer', ...]
// =====================================================================

window.CV_DATA = {
  profile: {
    name: 'SAN PILA',
    email: 'pilasan19@gmail.com',
    phone: '(+855) 085 642 182',
    location: 'Russey Keo, Phnom Penh',
    website: 'pila-portfolio.vercel.app',
    websiteUrl: 'https://pila-portfolio.vercel.app/',
  },

  // ------------------------------------------------------------------
  //  ROLES - one CV per role. `tags` are listed most important first:
  //  sections and skill lines with the first tag are shown first.
  // ------------------------------------------------------------------
  roles: {
    'product-manager': {
      file: 'Product-Manager',
      title: 'Product Manager',
      tags: ['product', 'ba', 'data'],
      summary:
        'Product professional with experience since 2017, including four years leading digital wallet, payment and marketplace products as a Product Owner, and now working on AI business products. I turn business goals and user needs into roadmaps, clear requirements and on-time releases, and I understand the technical side because I also build the front end. Recent products: UMPay (digital wallet and payment gateway), Orkun (home-service marketplace) and OFL (card and payment services).',
    },
    'product-owner': {
      file: 'Product-Owner',
      title: 'Product Owner',
      tags: ['product', 'ba', 'fe'],
      summary:
        'Product Owner with experience since 2017 across web, mobile and product roles. I turn business and user needs into clear user stories, acceptance criteria and prioritised backlogs, and work closely with developers because I am one. Product owner for UMPay (digital wallet and payment gateway), Orkun (home-service marketplace) and OFL (card and payment services) from 2022 to 2026; now working on AI business products.',
    },
    'business-analyst': {
      file: 'Business-Analyst',
      title: 'Business Analyst',
      tags: ['ba', 'product', 'data'],
      summary:
        'Business analyst background built through product ownership and development since 2017. I gather requirements from stakeholders, map them into user stories, acceptance criteria and workflows, and check the result through user acceptance testing. Experienced with payment, wallet, marketplace and ERP systems, with the technical knowledge to talk clearly with engineering teams.',
    },
    'data-analyst': {
      file: 'Data-Analyst',
      title: 'Data Analyst',
      tags: ['data', 'ba', 'product'],
      summary:
        'Analytical product and technology professional with experience since 2017. I build dashboards and reports with Python, Pandas, SQL and Plotly, track product KPIs, and turn findings into clear recommendations for business teams. Background in payment, e-commerce and ERP systems gives me a strong understanding of the data behind them.',
    },
    fullstack: {
      file: 'Full-Stack-Developer',
      title: 'Full-Stack Developer',
      tags: ['fe', 'be', 'web', 'ai'],
      summary:
        'Full-stack developer with experience since 2017. I build responsive front ends with Vue.js, Nuxt.js, React and TypeScript, and back ends with Node.js, Laravel, REST APIs, Prisma and SQL databases. Currently building the delivery platform for an AI business-automation product with Next.js, Express and PostgreSQL; earlier work includes payment, wallet and marketplace systems, plus my own full-stack ERP and online shop deployed on Vercel.',
    },
    'ai-engineer': {
      file: 'Full-Stack-AI-Engineer',
      title: 'Full-stack AI Engineer',
      tags: ['ai', 'be', 'fe', 'data'],
      summary:
        'Full-stack AI Engineer with experience since 2017 building web, mobile and product systems. I build front ends with React, Next.js and Vue.js, back ends with Node.js, NestJS and PostgreSQL, and connect AI services such as speech recognition, translation and chat assistants to real business processes. Recent work: Khmer–English voice translation for AI smart glasses, a national tourism reporting system, and my own ERP and online shop with an AI Telegram helper.',
      achievements: [
        'Built a national tourism reporting system alone, as business analyst and developer, from requirements to deployment.',
        'Load-tested that system with 8,700 businesses and 1 million reports, and wrote 51 automated tests.',
        'Built voice translation between Khmer and English for AI smart glasses, used through an iPhone app.',
        'Made the app understand spoken Khmer better, with about half as many spelling mistakes on trained sentences.',
      ],
    },
    frontend: {
      file: 'Frontend-Developer',
      title: 'Front-end Developer',
      tags: ['fe', 'web'],
      summary:
        'Front-end developer with experience since 2017. I build responsive web apps and admin systems with Vue.js, Nuxt.js, React and TypeScript, connect them to REST APIs and real-time data, and design screens myself when there is no UI/UX designer. Recent work: UMPay, Orkun and OFL payment and marketplace products.',
    },
    'assistant-manager': {
      file: 'Assistant-Manager',
      title: 'Assistant Manager',
      tags: ['lead', 'product', 'ba', 'data'],
      summary:
        'Team-focused professional with experience since 2017 in product and technology. As a Product Owner from 2022 to 2026 I planned work, set priorities and kept developers, designers, QA and stakeholders aligned through to release. Earlier, at a startup, I acted as Team Leader and Assistant CEO, coordinating the development team and interviewing candidates. Trained in leadership, project management and Agile Scrum.',
    },
    'web-developer': {
      file: 'Web-Developer',
      title: 'Web Developer',
      tags: ['web', 'fe', 'be'],
      summary:
        'Web developer with experience since 2017, from company websites to e-commerce, payment and ERP systems. I work across Vue.js, Nuxt.js, React, Laravel, ASP.NET and Node.js, connect to REST APIs and databases, and handle design, testing and deployment.',
    },
  },

  // ------------------------------------------------------------------
  //  SKILLS
  // ------------------------------------------------------------------
  skills: [
    { label: 'Leadership', tags: ['lead'], items: 'Team leading, task planning, code reviews, mentoring, stakeholder communication, progress reporting, recruitment interviews' },
    { label: 'Project management', tags: ['lead', 'product'], items: 'Project planning, timelines, sprint planning, progress and risk tracking, release management, client meetings' },
    { label: 'Product', tags: ['product', 'ba'], items: 'Agile, Scrum, roadmaps, backlog management, sprint planning, Jira' },
    { label: 'Business analysis', tags: ['ba', 'product'], items: 'Requirements gathering, user stories, acceptance criteria, workflows, stakeholder management, UAT' },
    { label: 'Data', tags: ['data'], items: 'Python, Pandas, NumPy, SQL, Plotly, Streamlit, KPI tracking, Google Analytics, Hotjar' },
    { label: 'AI', tags: ['ai'], items: 'Claude, ChatGPT, Gemini API, GitHub Copilot, Codex, Google Stitch, speech recognition and text-to-speech, AI-assisted workflows and automation' },
    { label: 'Mobile', tags: ['mobile', 'fe', 'ai'], skipRoles: ['product-owner'], items: 'Swift, SwiftUI, TestFlight, App Store Connect, Google Play Console' },
    { label: 'Frontend', tags: ['fe', 'web'], items: 'Vue.js, Nuxt.js, React.js, Next.js, JavaScript (ES6+), TypeScript' },
    { label: 'UI frameworks', tags: ['fe', 'web'], skipRoles: ['ai-engineer', 'product-owner'], items: 'Tailwind CSS, Bootstrap, Vuetify, Element UI, MUI' },
    { label: 'Backend', tags: ['be', 'web', 'ai'], items: 'Node.js, Express, NestJS, PHP, Laravel, ASP.NET, Python, REST APIs, Prisma' },
    { label: 'Databases', tags: ['be', 'data', 'web'], items: 'MySQL, PostgreSQL, SQL Server, MongoDB' },
    { label: 'Real-time', tags: ['fe', 'be'], skipRoles: ['ai-engineer', 'product-owner'], items: 'WebSockets, Pusher, XMPP' },
    { label: 'Tools', tags: ['fe', 'be', 'web', 'ai'], items: 'Git, GitLab, GitHub, Docker, Nginx, CI/CD, Vercel, Railway, Postman, Swagger' },
    { label: 'Tools', tags: ['product', 'ba', 'data'], items: 'Jira, GitLab, Postman, Swagger, Google Analytics, Hotjar' },
    { label: 'AI tools', tags: ['product', 'ba', 'fe', 'be', 'web', 'data'], skipRoles: ['ai-engineer'], items: 'ChatGPT, Claude, GitHub Copilot, Gemini' },
    { label: 'Soft skills', tags: ['all'], items: 'Problem-solving, communication, cross-functional teamwork, attention to detail, adaptability, ownership' },
    { label: 'Languages', tags: ['all'], items: 'Khmer (native), English (good)' },
  ],

  // ------------------------------------------------------------------
  //  EXPERIENCE
  // ------------------------------------------------------------------
  experience: [
    {
      role: 'AI Solutions Engineer',
      company: 'NiMo Solutions Co., Ltd',
      dates: 'Sep 2026 – Present',
      note: 'NiMo builds AI, education and government software for clients in Cambodia.',
      groups: [
        {
          title: '',
          tags: ['all'],
          bullets: [
            { tags: ['all'], label: 'Team Leader', text: 'Plan and assign development work, review results and guide team members across NiMo projects.' },
          ],
        },
        {
          title: 'Cambodia Tourism Business Reporting System – Business Analyst & Developer',
          tags: ['all'],
          bullets: [
            { tags: ['all'], text: 'Business analyst and sole developer for a national system where accommodation businesses send monthly arrivals, nationality and USD/KHR revenue reports, and government administrators review, approve and export them.' },
            { tags: ['product', 'lead'], text: 'Managed the project from requirements to delivery: wrote the project plan and timeline, ran client meetings and tracked open decisions.' },
            { tags: ['ba', 'product', 'lead', 'data'], text: 'Analysed the client SRS and led the client through rules confirmation, approval of 17 screens (with a clickable demo) and system design, recording every decision in a client approval document.' },
            { tags: ['fe', 'be', 'web', 'ai'], text: 'Built the full system alone (NestJS, Next.js, PostgreSQL) in English and Khmer: review and approval workflow, 4 admin levels, Excel and PDF exports.' },
            { tags: ['data', 'be', 'ai', 'fe', 'web', 'ba'], skipRoles: ['ai-engineer', 'product-owner'], text: 'Load-tested with 8,700 businesses and 1 million reports; wrote 51 automated tests covering the SRS test scenarios and acceptance list.' },
            { tags: ['be', 'web', 'ba', 'product'], text: 'Delivered Docker deployment with HTTPS and signed backups, plus user and admin manuals in English and Khmer.' },
          ],
        },
        {
          title: 'AI Smart Glasses App – Khmer ↔ English Voice Translation',
          tags: ['all'],
          bullets: [
            { tags: ['all'], text: 'Built two-way Khmer ↔ English voice translation in the iPhone app (Swift, SwiftUI); both directions work in the test build.' },
            { tags: ['ai', 'data', 'be'], skipRoles: ['fullstack', 'web-developer'], text: 'Built a Khmer speech-recognition language model from 325 team-reviewed sentences, and added Cambodian place names to the iPhone recogniser.' },
            { skipRoles: ['ai-engineer'], tags: ['all'], text: 'Cut Khmer spelling errors in recognised speech from 27% to 13% on trained sentences and from 25% to 19% on new ones.' },
            { tags: ['ai', 'data', 'be'], skipRoles: ['ai-engineer', 'fullstack', 'web-developer', 'frontend'], text: 'Load-tested Khmer → English translation: 537 sentences in an hour, median response time 0.4 seconds.' },
            { tags: ['ai', 'fe', 'be'], skipRoles: ['product-owner'], text: 'Added a Gemini text-to-speech voice with automatic fallback to a free voice, spoken Khmer numbers, and a guard against non-Khmer letters in translations.' },
            { skipRoles: ['ai-engineer'], tags: ['product', 'ba', 'lead', 'data'], text: 'Reported test results, limits and the decisions needed (voice and speech-recognition providers, API costs) to management.' },
            { tags: ['fe', 'web', 'mobile', 'product'], skipRoles: ['product-owner'], text: 'Manage builds, testing and releases through TestFlight, App Store Connect and Google Play Console.' },
          ],
        },
        {
          title: 'NiMo Edu – Online Learning Platform',
          tags: ['all'],
          bullets: [
            { tags: ['fe', 'be', 'web', 'ai'], skipRoles: ['product-owner'], text: 'Develop and improve the platform end to end: Next.js, React, TypeScript and Tailwind CSS front end, Express APIs, PostgreSQL/Prisma database, deployment on Railway.' },
            { tags: ['all'], text: "Built the customer delivery flow for Cambodia Biz Agent, NiMo's AI business-automation kit: accounts are created automatically on purchase, and buyers get their setup videos and guides in their library." },
            { tags: ['ai', 'be', 'fe', 'web'], skipRoles: ['product-owner'], text: 'Built an admin page to upload and manage setup videos, with an API that shows each video only to customers who bought the product.' },
            { tags: ['fe', 'web', 'product', 'ba'], skipRoles: ['ai-engineer'], text: 'Redesigned UI/UX layouts and user flows using Google Stitch for designs and prototypes.' },
          ],
        },
        {
          title: '',
          tags: ['all'], // keeps this line last; the bullet's own tags decide which CVs show it
          bullets: [
            { tags: ['ai', 'fe', 'be', 'web'], skipRoles: ['product-owner'], label: 'AI-assisted development', text: 'Use Claude AI every day for coding, debugging and problem-solving.' },
          ],
        },
      ],
    },
    {
      role: 'Product Owner & Front-end Developer',
      company: 'Everlast Information & Apps Dev Co., Ltd',
      dates: 'Jun 2022 – Aug 2026',
      note: 'Products: UMPay (digital wallet and payment gateway), Orkun (home-service marketplace) and OFL (card and payment services).',
      groups: [
        {
          title: 'Product Owner',
          tags: ['product', 'ba', 'data'],
          skipRoles: ['ai-engineer'],
          bullets: [
            { tags: ['product', 'ba', 'all'], text: 'Product owner for UMPay, Orkun and OFL, from first requirements to release.' },
            { tags: ['product', 'ba'], text: 'Turned business needs into clear user stories and acceptance criteria for the development team.' },
            { tags: ['product'], text: 'Owned and prioritised the product backlog based on business value and user needs.' },
            { tags: ['product'], text: 'Planned roadmaps, features and sprints, and kept releases on schedule.' },
            { tags: ['product', 'ba'], text: 'Kept developers, designers, QA and stakeholders aligned, and handled changes and blockers during development.' },
            { tags: ['lead', 'product', 'ba', 'data'], skipRoles: ['ai-engineer'], text: 'Led and mentored the front-end developers through code reviews and technical guidance.' },
            { tags: ['product', 'ba'], text: 'Ran user acceptance testing and used feedback to decide what to improve next.' },
            { tags: ['product', 'data'], skipRoles: ['ai-engineer'], text: 'Tracked progress, risks and releases, and monitored how products performed after launch.' },
          ],
        },
        {
          title: 'Front-end Developer',
          tags: ['fe', 'web', 'be', 'ai'],
          bullets: [
            { tags: ['fe', 'web', 'be', 'ai'], text: 'Built the admin systems for UMPay, Orkun and OFL, designed around how operations teams really work.' },
            { tags: ['fe', 'web'], text: 'Built customer-facing sites and apps, including the UMPay wallet and checkout pages and the Orkun booking mini app.' },
            { tags: ['fe', 'web'], text: 'Built and maintained responsive web apps with Vue.js, Nuxt.js, React and TypeScript.' },
            { tags: ['fe', 'web', 'be', 'ai'], skipRoles: ['product-owner'], text: 'Led and mentored the front-end developers through code reviews and technical guidance.' },
            { tags: ['fe'], skipRoles: ['product-owner'], text: 'Designed screens and layouts myself on projects without a UI/UX designer.' },
            { tags: ['fe', 'be', 'ai'], skipRoles: ['product-owner'], text: 'Connected apps to REST APIs and live data with WebSockets and Pusher.' },
            { tags: ['fe', 'web', 'data'], skipRoles: ['ai-engineer', 'fullstack', 'web-developer', 'frontend', 'product-owner'], text: 'Added payment gateways, analytics (Google Analytics, Hotjar), Firebase and multi-language support.' },
            { tags: ['fe', 'web'], skipRoles: ['product-owner', 'fullstack'], text: 'Improved speed, stability, SEO and cross-browser support; managed work in Jira and GitLab.' },
          ],
        },
      ],
    },
    {
      role: 'Web Developer',
      company: 'iOne Co., Ltd',
      dates: 'Jan 2020 – May 2022',
      groups: [
        {
          title: 'Web Developer',
          tags: ['web', 'fe', 'be', 'product', 'ba', 'data', 'ai'],
          bullets: [
            { tags: ['all'], text: 'Developed iOneCards, a multi-merchant e-commerce platform in Nuxt.js, with ABA Pay, Wing and Pi Pay checkout, rewards and vouchers, in English and Khmer.' },
            { tags: ['web', 'fe', 'be', 'ai'], text: 'Built responsive web apps with Laravel, PHP, MySQL, JavaScript, jQuery, Bootstrap and Nuxt.js.' },
            { tags: ['ba', 'product'], skipRoles: ['product-owner'], text: 'Translated business and client requirements into practical layouts and working features.' },
            { tags: ['fe', 'be', 'web', 'data'], skipRoles: ['ai-engineer'], text: 'Designed screens, templates and databases myself, with no UI/UX designer on the team.' },
            { tags: ['fe', 'be', 'web'], skipRoles: ['product-owner', 'ai-engineer', 'fullstack', 'web-developer', 'frontend'], text: 'Tested my own work and fixed bugs, with no dedicated QA team.' },
            { tags: ['data', 'product', 'fe', 'web'], skipRoles: ['ai-engineer', 'product-owner'], text: 'Collected user feedback, monitored KPIs and used the data to improve features.' },
            { tags: ['fe', 'web', 'data'], skipRoles: ['ai-engineer', 'fullstack', 'web-developer', 'frontend', 'product-owner'], text: 'Added payment gateways, Firebase, analytics (Google Analytics, Hotjar) and multi-language support.' },
          ],
        },
        {
          title: 'Internal Staff System (team of 2)',
          tags: ['be', 'fe', 'web', 'ba', 'product'],
          skipRoles: ['product-owner'],
          bullets: [
            { tags: ['be', 'fe', 'web', 'ba', 'product', 'ai'], text: 'Co-developed an internal staff system with Laravel, Vue.js and MySQL, in English and Khmer: leave requests with three-step approval, staff training and quizzes, repair tracking with warranty and parts, a membership card register, and staff permissions.' },
          ],
        },
        {
          title: 'Android Developer',
          tags: ['mobile', 'fe', 'web'],
          skipRoles: ['product-owner', 'ai-engineer', 'fullstack', 'web-developer'],
          bullets: [
            { tags: ['mobile', 'fe', 'web'], text: 'Developed and maintained the iOneCards Android app in Java and Kotlin, adding features and fixing bugs to improve stability.' },
          ],
        },
      ],
    },
    {
      role: 'Team Leader & Web Developer',
      company: 'Second Chance Co., Ltd',
      dates: 'May 2018 – Dec 2019',
      note: 'A startup, so beyond web development I led the development team as Team Leader and Assistant CEO.',
      groups: [
        {
          title: '',
          tags: ['all'],
          bullets: [
            { tags: ['all'], label: 'Team Leadership', text: 'Led the development team as Team Leader and Assistant CEO, coordinating tasks and guiding developers.' },
            { tags: ['web', 'fe', 'be', 'ai'], label: 'Web Application Development', text: 'Built and maintained web apps with ASP.NET MVC, ASP.NET Core, C#, SQL, JavaScript, jQuery, AJAX and Bootstrap.' },
            { tags: ['fe', 'web'], skipRoles: ['ai-engineer', 'fullstack', 'web-developer'], label: 'Custom UI Development', text: 'Designed and built custom templates and screens on my own, with no UI/UX designer on the team.' },
            { tags: ['web', 'be', 'fe', 'ai'], label: 'Blockchain Integration', text: 'Built payment transactions with MetaMask and MyEtherWallet for the company\'s blockchain projects.' },
            { tags: ['web', 'be', 'fe'], label: 'Application Quality & Deployment', text: 'Tested applications, fixed bugs, deployed projects to the server and managed code in GitLab.' },
            { skipRoles: ['ai-engineer'], tags: ['all'], label: 'Recruitment & Learning', text: 'Took part in interviewing job candidates; attended an Intel IoT workshop in Malaysia.' },
          ],
        },
      ],
    },
    {
      role: 'VR Product Developer',
      company: 'Lastmile Co., Ltd',
      dates: 'Apr 2017 – Apr 2018',
      groups: [
        {
          title: '',
          tags: ['all'],
          bullets: [
            { tags: ['all'], label: 'Immersive Apps', text: 'Built 2D/3D apps and virtual reality (VR) experiences in Unreal Engine for mobile and Windows, from start to finish.' },
            { tags: ['fe', 'mobile', 'product'], skipRoles: ['ai-engineer', 'fullstack', 'web-developer'], label: '3D UI/UX', text: 'Designed interactive 3D interfaces and animations that are easy to use.' },
            { tags: ['fe', 'mobile', 'be'], skipRoles: ['product-owner', 'ai-engineer', 'fullstack', 'web-developer'], label: 'Performance', text: 'Improved frame rate and app size through asset compression, profiling and testing.' },
            { tags: ['product', 'ba', 'data', 'ai'], skipRoles: ['ai-engineer', 'product-owner'], label: 'Research', text: 'Researched new technologies to show real estate projects better in 3D and VR.' },
            { tags: ['ba', 'product'], skipRoles: ['product-owner'], label: 'Stakeholder Collaboration', text: 'Turned business needs into practical features and VR experiences.' },
          ],
        },
      ],
    },
    {
      role: 'Freelance Application Developer',
      company: 'Norton University projects',
      dates: '2015 – 2016',
      tags: ['web', 'fe', 'be', 'mobile'],
      skipRoles: ['ai-engineer', 'fullstack', 'frontend'], // student projects: dropped where space is tight
      groups: [
        {
          title: '',
          tags: ['all'],
          bullets: [
            { tags: ['all'], label: 'E-commerce Website', text: 'Built a construction company e-commerce website for exhibition, with ASP.NET MVC, C#, SQL and Bootstrap.' },
            { tags: ['mobile', 'fe'], label: 'Android Game', text: 'Designed and built an image puzzle game in Java for a school exhibition.' },
          ],
        },
      ],
    },
  ],

  // ------------------------------------------------------------------
  //  PROJECTS (shown in this order)
  // ------------------------------------------------------------------
  projects: [
    {
      name: 'E-commerce Sales Analytics',
      skipRoles: ['fullstack'],
      link: 'Streamlit dashboard',
      tags: ['data', 'ba', 'product', 'ai'],
      text: 'Interactive dashboard analysing two years of orders for a fictional Cambodian online shop: revenue, repeat customers, category, channel and province insights, with plain-language findings. Python, Pandas, Streamlit, Plotly.',
    },
    {
      name: 'Cambodia Biz Agent',
      link: '',
      tags: ['ai'],
      hidden: true, // not your own project: keep hidden
      text: 'AI business automation kit with five AI agents and a 24/7 Telegram bot for shops: sales chatbot, content and auto-posting, payment QR, order notifications and reports. Python, Claude API, SQLite.',
    },
    {
      name: 'Telegram AI Automation Kit',
      link: 'github.com/pila9/Telegram_AI_Automation',
      tags: ['ai', 'fe'],
      text: 'Starter kit that turns Telegram messages into structured business requests, with AI-assisted summaries, priorities and suggested replies, and a dashboard for follow-up. React, TypeScript, Tailwind CSS.',
    },
    {
      name: 'Inventra ERP & Online Shop',
      link: 'inventra-erp-starter.vercel.app',
      tags: ['fe', 'be', 'web', 'product', 'ba', 'data', 'ai'],
      text: 'Full-stack ERP with a connected online shop: inventory, production, orders, payments (KHQR, bank transfer, ABA PayWay), sales reports, an activity log and a Telegram helper bot with AI answers. React, Next.js, Flutter, Node.js, Express, Prisma, PostgreSQL, Gemini AI.',
    },
    {
      name: 'Resume Styler',
      link: 'resume-app-rust-seven.vercel.app',
      tags: ['fe', 'be', 'web', 'product', 'ai'],
      text: 'Free online resume builder: upload a PDF or Word resume, the form fills in automatically, choose a style and download as Word or PDF. React, TypeScript, Node.js, PostgreSQL.',
    },
  ],

  education: [
    { title: 'Bachelor of Computer Science', place: 'Norton University — Outstanding student, class monitor', dates: '2012 – 2016' },
    { title: 'English Short Courses', place: 'Pannasastra University of Cambodia (PUC)', dates: '2015 – 2017' },
    { title: 'High School (Science)', place: 'Kampong Trabek High School', dates: '2009 – 2012' },
  ],

  certifications: [
    { title: 'Practical Leadership Skills', place: 'Online course', dates: 'Dec 2024', tags: ['product', 'ba', 'all'] },
    { title: 'Methodology and Application', place: 'Online course', dates: 'Apr 2024', skipRoles: ['ai-engineer'], tags: ['all'] },
    { title: 'Agile Scrum Master', place: 'Online course', dates: 'Feb 2024', tags: ['all'] },
    { title: 'Project Management', place: 'Sunrise Institute of Technology', dates: 'Aug 2023', tags: ['all'] },
    { title: 'C#, Crystal Reports & SQL Server', place: 'Vocational training', dates: '2016', tags: ['all'], skipRoles: ['ai-engineer', 'frontend', 'product-owner'] },
  ],

  reference: {
    name: 'Sokneang Ty',
    role: 'Production Manager / UX/UI Lead, Everlast Information & Apps Dev Co., Ltd',
    contact: '+855 12 789 710 · sokneang0110@gmail.com',
  },
};
