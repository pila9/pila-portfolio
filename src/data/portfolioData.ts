import type { Component } from 'vue'
import {
  Code,
  Server,
  Package,
  Mail,
  MapPin,
  Phone,
  Network,
  Wifi,
  Send,
  FolderGit2,
  Repeat,
  Languages,
  RefreshCw,
  Lightbulb,
  MessageSquare,
  Handshake,
  ScanEye,
  Clock,
  Target,
  GraduationCap,
} from '@lucide/vue'
 
import {
  GitHub,
  LinkedIn,
  Telegram,
  Twitter,
  ReactIcon,
  VueIcon,
  NuxtIcon,
  JavaScriptIcon,
  TypeScriptIcon,
  TailwindIcon,
  VuetifyIcon,
  ElementIcon,
  MuiIcon,
  BootstrapIcon,
  PhpIcon,
  LaravelIcon,
  NodeIcon,
  JiraIcon,
  GitLabIcon,
  DockerIcon,
  NginxIcon,
  PostmanIcon,
  MySqlIcon,
  SqlServerIcon,
  PusherIcon,
  ChatGptIcon,
  CopilotIcon,
  ClaudeIcon,
  GeminiIcon,
  KiloCodeIcon,
  CodexIcon,
  PerplexityIcon,
  StitchIcon,
  PythonIcon,
  SwaggerIcon
} from '@/icons/brandIcons'

export interface SocialLink {
  label: string
  href: string
  icon: Component
}

export interface Role {
  id: string
  title: string
  description: string
  icon: Component
}

export type ProjectCategory = 'company' | 'personal'

export interface Project {
  id: string
  category: ProjectCategory
  company?: string
  title: string
  subtitle: string
  description: string
  image?: string
  techStack: string[]
  privacy?: boolean
  privacyLabel?: string
  buttonText?: string
  status?: string
  comingSoonLabel?: string
  links: {
    live?: string
    github?: string
  }
  highlights?: string[]
  extraLinks?: { label: string; url: string }[]
  certificate?: string
}

export interface Skill {
  name: string
  icon: Component
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export interface ContactInfo {
  label: string
  value: string
  href?: string
  icon: Component
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  image: string
  pdf?: string
}

export interface ProductSkill {
  id: string
  name: string
  /** Icon name from @lucide/vue, mapped in About.vue */
  icon: 'compass' | 'messages' | 'file' | 'chart' | 'users' | 'code'
  description: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  description?: string
  achievements?: string[]
  type: 'degree' | 'training' | 'course' | 'high-school'
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/sanpila', icon: GitHub },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/sanpila', icon: LinkedIn },
  { label: 'Twitter', href: 'https://x.com/sanpila', icon: Twitter },
  { label: 'Email', href: 'mailto:pilasan19@gmail.com', icon: Mail },
]

export const roles: Role[] = [
  {
    id: 'product-owner',
    title: 'Product Owner',
    description:
      'Developed and maintained dynamic, responsive web applications using Vue.js, Nuxt.js, and React.js, with a focus on performance, scalability, and user experience. Translated business and user needs into clear product requirements, user stories, and acceptance criteria. Drove product vision and strategy, including roadmap planning, backlog management, and feature prioritization based on stakeholder and user needs. Managed and prioritized the Product Backlog and coordinated end-to-end product delivery through Agile/Scrum sprints. Collaborated with stakeholders, UI/UX designers, developers, QA, and technical teams to deliver high-quality product features. Conducted testing, debugging, maintenance, and performance optimization to improve application quality, stability, and usability. Integrated web applications with REST APIs and coordinated server integration and product deployments. Used Jira and GitLab for Agile task management, collaboration, version control, and development workflows. Collected user feedback, monitored product performance and KPIs, and continuously improved features based on data and user needs. Applied SEO best practices to improve website visibility, usability, and traffic. Participated in stakeholder meetings, providing both product and technical insights to support decision-making and product direction.',
    icon: Package,
  },
  {
    id: 'frontend-developer',
    title: 'Front-end Developer',
    description:
      'Develop and maintain responsive, user-friendly web applications using React.js, JavaScript, HTML, and CSS. Build reusable and scalable UI components based on UI/UX designs and business requirements. Integrate REST APIs and work with backend teams to deliver functional web applications. Optimize application performance, usability, responsiveness, and cross-browser compatibility. Troubleshoot, debug, and fix frontend issues to ensure application quality and stability. Collaborate with Product, UI/UX, Backend, and QA teams throughout the development lifecycle.',
    icon: Code,
  },
  {
    id: 'web-developer',
    title: 'Web Developer',
    description:
      'Develop, maintain, and enhance responsive and user-friendly websites and web applications. Build web interfaces using HTML, CSS, JavaScript, React.js, and other web technologies. Integrate REST APIs and work with backend services to deliver functional web solutions. Translate business and UI/UX requirements into practical web solutions. Troubleshoot, debug, and resolve technical issues to ensure website performance and stability. Optimize websites for performance, responsiveness, usability, and cross-browser compatibility. Collaborate with UI/UX, Product, Backend, QA, and other teams throughout the development lifecycle.',
    icon: Server,
  },
]

export const techTags = [
  'Vue.js',
  'React.js',
  'Nuxt.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Node.js',
  'Laravel',
  'MySQL',
  'Git',
]

export const resumeUrl = '/San-Pila-CV.pdf'

export const projects: Project[] = [
  {
    id: 'umpay-admin',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'UMPay Admin Web',
    subtitle: 'Digital Wallet Operations Portal',
    description: 'A secure back-office portal where teams run the UMPay digital wallet and payment system.',
    highlights: [
      'Dashboard for member growth, transaction volume, balances, online activity and top currencies',
      'Detailed user and merchant management',
      'KYC identity checks',
      'Manage deposits, withdrawals and payment methods',
      'Track payment gateway orders and their callbacks',
      'Set exchange rates',
      'Fee reports with Excel and PDF export',
      'Promotions, vouchers and banners',
      'Manage agents',
      'Card settings',
      'Handle operational appeals',
      'Role-based permissions and activity controls',
      'Secure sign-in with Google 2FA, reCAPTCHA and JWT',
      'Available in English, Thai, Chinese, Japanese and Malay',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=UMPay+Admin',
    techStack: ['Vue.js 2', 'Vue Router', 'Vuex', 'Element UI', 'Axios', 'ApexCharts', 'Vue I18n', 'Laravel 8 REST APIs'],
    privacy: true,
    links: {},
    certificate: '/certificates/umpay-project.pdf',
  },
  {
    id: 'umpay-gateway',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'UMPay Payment Gateway Web',
    subtitle: 'Digital Wallet Checkout Portal',
    description: 'The checkout page customers use to pay merchants with the UMPay wallet.',
    highlights: [
      'Securely loads the merchant\'s order details',
      'Pay by scanning a QR code or opening the UMPay app with one tap',
      'Shows the amount, currency, merchant, product and order number',
      'Countdown until the payment expires',
      'Payment status updates live, without refreshing',
      'Clear screens for success, failure, expired payments and service outages',
      'Detailed digital receipt with invoice and reference numbers',
      'Download or share the receipt as an image',
      'Sends the customer back to the merchant after paying',
      'Works on desktop and mobile',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=UMPay+Gateway',
    techStack: ['React 18', 'TypeScript', 'React Router', 'Tailwind CSS', 'QRCode React', 'Pusher', 'Webpack', 'Internal API/i18n'],
    privacy: true,
    links: {
      live: 'https://gateway.umpay.io',
      github: 'https://github.com/sanpila/umpay-gateway',
    },
    certificate: '/certificates/umpay-project.pdf',
  },
  {
    id: 'umpay-web',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'UMPay Web',
    subtitle: 'Digital Wallet Customer App',
    description: 'The UMPay digital wallet in your browser: manage money, pay and transfer.',
    highlights: [
      'Secure sign-up, password recovery and PIN setup',
      'Two-factor authentication',
      'See balances, bills and transaction history',
      'Real-time notifications',
      'Deposits and withdrawals with fees, status tracking and receipts',
      'Send money to other wallets or bank accounts',
      'Transfers through UnionPay and Alipay',
      'Create and scan QR codes to pay',
      'Currency exchange and wallets in several currencies',
      'KYC identity checks and membership access',
      'Manage your UMPay card',
      'Vouchers and payment-account settings',
      'Customer service access',
      'Available in several languages',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=UMPay+Web',
    techStack: ['React 18', 'TypeScript', 'React Router', 'Tailwind CSS', 'Pusher', 'QR-code Libraries', 'Recharts', 'Webpack', 'Internal REST API/i18n/UI'],
    privacy: true,
    links: {
      live: 'https://web.umpay.me/login',
      github: 'https://github.com/sanpila/umpay-web',
    },
    certificate: '/certificates/umpay-project.pdf',
  },
  {
    id: 'umpay-landing',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'UMPay Landing Web',
    subtitle: 'Digital Wallet Marketing Website',
    description: 'The public website that introduces UMPay and helps visitors sign up or get the app.',
    highlights: [
      'Introduces UMPay and its main financial services',
      'Guides visitors to sign up or download the mobile app',
      'Product pages covering the wallet, payments, security and transaction management',
      'Step-by-step visual walkthroughs and video tutorials',
      'Frequently asked questions',
      'Separate pages for deposits, withdrawals, transfers and buying and selling',
      'Social media links and customer support contact',
      'Shows which countries and currencies are supported',
      'Available in English, Thai and Chinese',
      'Terms and conditions, privacy policy and AML policy in each language',
      'Works on desktop and mobile',
    ],
    image: '/projects/umpay-landing.png',
    techStack: ['React 18', 'TypeScript', 'React Router', 'Tailwind CSS', 'Webpack', 'Internal UI/API/i18n'],
    links: {
      live: 'https://www.umpay.me/',
      github: 'https://github.com/sanpila/umpay-landing',
    },
    certificate: '/certificates/umpay-project.pdf',
  },
  {
    id: 'orkun-admin',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'Orkun Admin Web',
    subtitle: 'Marketplace Operations Dashboard',
    description: 'The back-office platform for running the Orkun home-service marketplace.',
    highlights: [
      'Order and payment analytics you can filter by date',
      'Manage vendors, review their KYC and assign them to services',
      'View client profiles, addresses, cancellations and support cases',
      'Follow every order from start to finish',
      'Review payments, handle refunds and print order records',
      'Manage the service catalogue, categories, service options and recommendations',
      'Banners, announcements, discounts and promo codes',
      'Set tax/VAT, currencies and payment percentages',
      'Manage mobile app versions',
      'Role-based access for admin staff',
      'Audit logs of admin actions',
      'Real-time notifications for admins',
      'Content in more than one language',
      'Works on desktop and mobile',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=Orkun+Admin',
    techStack: ['Next.js', 'React', 'Material UI', 'Redux Toolkit', 'Axios', 'Charting Tools', 'Laravel Admin API'],
    privacy: true,
    links: {},
    certificate: '/certificates/orkun-project.pdf',
  },
  {
    id: 'orkun-mini-app',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'Orkun Mini App Web',
    subtitle: 'Customer Booking Application',
    description: 'A mobile-first app for booking and tracking home services inside a host app.',
    highlights: [
      'Browse promotion banners, service categories and top services',
      'Detailed page for every service',
      'Search for services and save favourites',
      'Book a service with your choice of options and quantity',
      'Add your details and choose where the service should take place',
      'Save addresses, pick them on a map or use your current location',
      'Track your order\'s progress live',
      'Contact the vendor from inside an order',
      'Booking history and payment history',
      'Notifications about your bookings',
      'Runs inside a host mobile app, linked to the phone for location, navigation and closing',
    ],
    image: '/projects/orkun-mini-app.png',
    techStack: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'Pusher', 'Webpack', 'REST API'],
    buttonText: 'Available on ABA App',
    links: {
      live: 'https://orkun-app.com',
      github: 'https://github.com/sanpila/orkun-mini-app',
    },
    certificate: '/certificates/orkun-project.pdf',
  },
  {
    id: 'orkun-landing',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'Orkun Landing Web',
    subtitle: 'Home-Service Marketplace Website',
    description: 'The public website for Orkun, a Cambodian marketplace for trusted local home services.',
    highlights: [
      'Explains how to find, compare and book home services',
      'Shows services such as cleaning, repairs, moving, air-conditioner servicing and photography',
      'Highlights scheduled bookings and certified vendors',
      'Highlights direct contact with vendors, secure deposits and live updates',
      'Customer support information',
      'App screenshots with buttons to download the app',
      'Company mission and vision',
      'Contact details',
      'Privacy policy and terms and conditions',
      'Set up for search engines and social media sharing, with a sitemap',
      'Works on desktop and mobile',
    ],
    image: '/projects/orkun-landing.png',
    techStack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'jQuery', 'Swiper', 'Font Awesome'],
    links: {
      live: 'https://orkun.app/',
    },
    certificate: '/certificates/orkun-project.pdf',
  },
  {
    id: 'gorden-web',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'Gorden Web',
    subtitle: 'Music & Audiobook Discovery',
    description: 'A music and audiobook platform connected to the Gorden/E-Play mobile apps.',
    highlights: [
      'Discover music, artists, albums, top charts and new releases',
      'Listen to audiobooks as well as music',
      'Browse a large catalogue by country, genre and content type',
      'Search for songs, artists, albums and audiobooks',
      'Detailed pages for every song, artist, album and audiobook',
      'Play audio right in the browser',
      'Create your own collections',
      'Share content, or continue on your phone, with QR codes and app links',
      'Connected with the Gorden/E-Play mobile apps',
      'Works on desktop and mobile',
      'Available in more than 30 languages',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=Gorden+Web',
    techStack: ['Nuxt.js', 'Vue.js', 'Vuetify', 'Vuex', 'REST API', 'Docker', 'Nginx'],
    privacy: true,
    links: {
      live: 'https://gorden.com',
      github: 'https://github.com/sanpila/gorden-web',
    },
  },
  {
    id: 'ofl-admin',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'OFL Admin Web',
    subtitle: 'Payments & Card Services Operations Platform',
    description: 'A back-office platform for BusinessFlow digital payments and card services.',
    highlights: [
      'Manage users and review their KYC applications',
      'Handle card applications and card requests',
      'Track card stock',
      'Manage transactions and view transaction-history reports',
      'Set spending limits and fees',
      'Manage currencies',
      'Announcements and banners',
      'Content and platform settings, in several languages',
      'Turn maintenance mode on and off',
      'Role-based access for admin staff',
      'Secure administrator account controls',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=OFL+Admin',
    techStack: ['React', 'TypeScript', 'React Router', 'Material UI', 'Tailwind CSS', 'Recharts', 'Webpack'],
    privacy: true,
    links: {},
  },
  {
    id: 'chatwoot',
    category: 'company',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    title: 'Chatwoot Customer Engagement',
    subtitle: 'Open-Source Support Platform',
    description: 'An open-source customer support platform that brings every message into one shared inbox.',
    highlights: [
      'I contributed to the Vue.js frontend',
      'One shared inbox for web chat, email, WhatsApp, social media and API messages',
      'Messages appear in real time, with Action Cable',
      'Private notes and @mentions for team discussions',
      'Labels, custom views and filters to organise conversations',
      'Canned responses for quick replies',
      'Auto-assignment of conversations to available agents',
      'Teams and automation rules',
      'Business hours and automatic replies',
      'Contact profiles with conversation history',
      'Campaigns and pre-chat forms',
      'Conversation, agent, team and customer satisfaction (CSAT) reports',
      'Supports many languages',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=Chatwoot',
    techStack: ['Vue.js', 'Ruby on Rails', 'Action Cable', 'Docker', 'TypeScript'],
    privacy: true,
    links: {},
  },
  {
    id: 'inventra-erp',
    category: 'personal',
    title: 'Inventra ERP & Online Shop',
    subtitle: 'Personal Project: Full-Stack ERP with Customer Shop',
    description: 'A full-stack ERP with a connected customer shop, built as a personal project.',
    highlights: [
      'Admin dashboard: stock value, low and out-of-stock items, 14-day sales, orders to fulfil, planned production and open tickets',
      'Inventory with SKU, category, price, stock and low-stock alert level for every product',
      'Colours and sizes, with a photo for each colour',
      'Record walk-in sales and receive stock deliveries',
      'Import products from Excel, with a preview and a list of any rows that failed',
      'Export products and orders as CSV',
      'Orders from the shop or typed in by staff for phone and walk-in sales',
      'Order steps: open, processing, fulfilled or cancelled; stock goes down only when an order is fulfilled',
      'Payment status kept apart from the order: unpaid, customer says paid, payment problem, paid or refunded',
      'Printable invoices and saved customer records',
      'Refund records, with the option to put goods back into stock',
      'Production orders that use up raw materials and add finished goods in one step',
      'Sales reports: revenue, orders, units sold, average order, daily revenue, top products and analysis tables',
      'Support tickets with category, priority, status and reply history; shop contact messages arrive here',
      'Settings for business details, chat links, low-stock default, KHQR code and bank accounts',
      'Admin, Manager and Staff roles, with access set screen by screen',
      'Activity log of every sign-in and change, for administrators only',
      'Online shop with a promotion slider, sections, search, colour and size choices and a shopping bag',
      'Customer sign-up by phone, email, Google or Facebook',
      'Pay by cash on delivery, KHQR, bank transfer or ABA PayWay; PayWay marks orders paid automatically',
      'Customers report payments with a transaction number, track orders and ask for refunds',
      'Chat buttons for Telegram, WhatsApp and Facebook',
      'Works on phone, tablet and desktop',
    ],
    image: '/projects/inventra-shop.png',
    techStack: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Express REST API', 'Prisma', 'PostgreSQL', 'Vercel'],
    privacy: false,
    status: 'Still Improving',
    comingSoonLabel: 'App Coming Soon',
    buttonText: 'Open ERP Demo',
    extraLinks: [{ label: 'Visit Online Shop', url: 'https://inventra-erp-starter.vercel.app/shop#home' }],
    links: {
      live: 'https://inventra-erp-starter.vercel.app/admin',
      github: 'https://github.com/pila9/inventra-erp-starter',
    },
  },
  {
    id: 'resume-styler',
    category: 'personal',
    title: 'Resume Styler',
    subtitle: 'Personal Project: Free Online Resume Builder',
    description: 'A free online resume builder that anyone can use, with no sign-up.',
    highlights: [
      'Upload a PDF or Word resume and the form fills in automatically',
      'Four styles (Sidebar, Classic, Banner, Minimal) and five colours',
      'Download as a Word document or PDF',
      'Files are read on your device and the draft stays in your browser',
      'Optional online save, protected by a private key',
    ],
    image: '/projects/resume-styler.png',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express REST API', 'Prisma', 'PostgreSQL', 'Vercel'],
    privacy: false,
    status: 'Free to Use',
    buttonText: 'Try It Free',
    links: {
      live: 'https://resume-app-rust-seven.vercel.app/',
    },
  },
  {
    id: 'ecommerce-sales-analytics',
    category: 'personal',
    title: 'E-commerce Sales Analytics',
    subtitle: 'Sales and Customer Analysis Dashboard',
    image: '/projects/ecommerce-sales-analytics.png',
    description: 'An interactive dashboard that analyses two years of orders from a fictional Cambodian online shop.',
    highlights: [
      'Key numbers: revenue, orders, average order value, customers and repeat customers',
      'Filter by year, category and province',
      'Monthly revenue with 2024 and 2025 side by side',
      'Revenue by category, sales channel and province',
      'Plain-language findings that update with the filters, plus a suggested next step',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Streamlit', 'Plotly', 'SQL', 'Unit Testing'],
    privacy: false,
    buttonText: 'Open Live Dashboard',
    links: {
      live: 'https://pila9-ecommerce-sales-analytics-app-xhqki4.streamlit.app/',
      github: 'https://github.com/pila9/ecommerce-sales-analytics',
    },
  },
  {
    id: 'ionecards',
    category: 'company',
    company: 'iOne Co., Ltd',
    title: 'iOneCards E-Commerce Platform',
    subtitle: 'E-Commerce Platform (2020–2022)',
    description: 'An online marketplace in Cambodia for products, deals, vouchers and rewards.',
    highlights: [
      'Browse products and stores from many merchants',
      'Flash deals and popular products',
      'Promotions, vouchers and coupons',
      'Save products and follow your favourite merchants',
      'Shopping cart, with orders from one or several merchants at once',
      'Pay with ABA Pay, cards, Wing or Pi Pay',
      'Pay in full or with a down payment',
      'Sign in, including with Apple',
      'Order history and reward points',
      'Messages and product reviews',
      'Edit your profile and get help from the help centre',
      'English and Khmer',
      'Works on phones and can be installed as a web app (PWA)',
      'Fast-loading images and built-in analytics',
    ],
    image: 'https://placehold.co/800x600/1e293b/ffffff?text=iOneCards',
    techStack: ['Nuxt.js 2', 'Vue.js', 'Vuex', 'Axios', 'Bootstrap', 'Vue I18n', 'PWA', 'JWT Authentication', 'iOneCards API'],
    privacy: false,
    links: {
      live: 'https://www.ionecards.com/',
    },
  }
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', icon: ReactIcon },
      { name: 'Vue.js', icon: VueIcon },
      { name: 'Nuxt.js', icon: NuxtIcon },
      { name: 'JavaScript', icon: JavaScriptIcon },
      { name: 'TypeScript', icon: TypeScriptIcon },
    ],
  },
  {
    title: 'UI Framework',
    skills: [
      { name: 'TailwindCSS', icon: TailwindIcon },
      { name: 'Vuetify', icon: VuetifyIcon },
      { name: 'Element UI', icon: ElementIcon },
      { name: 'MUI', icon: MuiIcon },
      { name: 'Bootstrap', icon: BootstrapIcon },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'PHP', icon: PhpIcon },
      { name: 'Laravel', icon: LaravelIcon },
      { name: 'Node.js', icon: NodeIcon },
      { name: 'REST APIs', icon: Network },
      { name: 'Python', icon: PythonIcon },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'Jira', icon: JiraIcon },
      { name: 'GitLab', icon: GitLabIcon },
      { name: 'GitHub', icon: GitHub },
      { name: 'Jump Server', icon: Network },
      { name: 'Docker', icon: DockerIcon },
      { name: 'Nginx', icon: NginxIcon },
      { name: 'CI/CD', icon: RefreshCw },
      {name: 'Postman', icon: PostmanIcon },
      { name: 'Swagger', icon: SwaggerIcon },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', icon: MySqlIcon },
      { name: 'SQL Server', icon: SqlServerIcon },
      { name: 'PostgreSQL', icon: Server },
      { name: 'MongoDB', icon: Server },
    ],
  },
  {
    title: 'Messaging & Distributed Systems',
    skills: [
      { name: 'WebSocket', icon: Wifi },
      { name: 'XMPP', icon: Send },
      { name: 'Pusher', icon: PusherIcon },
      { name: 'Microservices', icon: Network },
      { name: 'Monorepo', icon: FolderGit2 },
    ],
  },
  {
    title: 'Methodologies',
    skills: [
      { name: 'Agile', icon: Repeat },
      { name: 'Scrum', icon: Repeat },
    ],
  },
  {
    title: 'AI Tools',
    skills: [
      { name: 'ChatGPT', icon: ChatGptIcon },
      { name: 'GitHub Copilot', icon: CopilotIcon },
      { name: 'Claude', icon: ClaudeIcon },
      { name: 'Gemini', icon: GeminiIcon },
      { name: 'Kilo Code', icon: KiloCodeIcon },
      { name: 'Codex', icon: CodexIcon },
      { name: 'perplexity.ai', icon: PerplexityIcon },
      { name: 'stitch.ai', icon: StitchIcon },
    ],
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Problem-Solving', icon: Lightbulb },
      { name: 'Communication', icon: MessageSquare },
      { name: 'Cross-Functional Teamwork', icon: Handshake },
      { name: 'Attention to Detail', icon: ScanEye },
      { name: 'Adaptability', icon: RefreshCw },
      { name: 'Time Management', icon: Clock },
      { name: 'Ownership', icon: Target },
      { name: 'Continuous Learning', icon: GraduationCap },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Khmer', icon: Languages },
      { name: 'English', icon: Languages },
    ],
  },
]

// Updated Interface supporting nested achievements
export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description?: string;
  achievements: (string | { title: string; items: string[] })[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'nimo-ai',
    role: 'AI Solutions Specialist',
    company: 'NiMo Solutions',
    location: 'Phnom Penh, Cambodia',
    period: 'Sep 2026 — Present',
    description: 'NiMo builds AI, education and government software for clients in Cambodia. Projects: a national tourism reporting system for a government tourism authority, NiMo Edu (online learning platform) and an AI Smart Glasses mobile app.',
    achievements: [
      {
        title: 'Team Leader',
        items: [
          'Plan and assign development work, review results and guide team members across NiMo projects.',
        ],
      },
      {
        title: 'Cambodia Tourism Business Reporting System – Business Analyst & Developer',
        items: [
          'Business analyst and sole developer for a national system where accommodation businesses send monthly reports (arrivals, nationalities, guest nights, USD and KHR revenue) and government administrators review, approve and export them.',
          'Managed the project from requirements to delivery: wrote the project plan and timeline, ran client meetings and tracked open decisions.',
          "Analysed the client's requirements (SRS v1.0), prepared the first meeting pack in Khmer, and wrote letters in English and Khmer asking for missing information.",
          'Wrote the Client Decision and Approval Document, turning open questions into agreed rules, such as counting arrivals and guest nights, separate USD and KHR revenue, and a reporting deadline.',
          'Led the client through three approval steps: rules confirmation, approval of 17 screens using a clickable demo I built, and system design.',
          'Built the full system alone with NestJS, Next.js and PostgreSQL, in English and Khmer: draft, submit, review, approve and correction workflow, 4 administrator levels, and Excel and PDF exports.',
          'Load-tested with 8,700 businesses and 1 million reports, and wrote 51 automated tests covering the SRS test scenarios and acceptance list.',
          'Prepared it for production (Docker, HTTPS, signed backups) and wrote user and administrator manuals in English and Khmer.',
        ],
      },
      {
        title: 'AI Smart Glasses App – Khmer ↔ English Voice Translation',
        items: [
          'Built two-way Khmer ↔ English voice translation in the iPhone app (Swift, SwiftUI); both directions work in the test build.',
          'Built a Khmer language model for speech recognition from 325 team-reviewed sentences, and added Cambodian place names to the iPhone speech recogniser.',
          'Cut Khmer spelling errors in recognised speech from 27% to 13% on trained sentences and from 25% to 19% on new ones.',
          'Load-tested Khmer → English translation: 537 sentences in an hour, with a median response time of 0.4 seconds.',
          'Added spoken Khmer numbers, fixed sentences being cut in half, and stopped Thai and other non-Khmer letters from appearing in translations.',
          'Added a Gemini text-to-speech voice with automatic fallback to a free voice; testers understood its speech word for word.',
          'Reported test results, limits and the decisions needed (voice and speech-recognition providers, API costs) to management.',
          'Improve UI/UX, fix bugs, support Khmer and other languages, and manage releases through TestFlight, App Store Connect and Google Play Console.',
        ],
      },
      {
        title: 'NiMo Edu – Online Learning Platform',
        items: [
          'Develop and improve the platform end to end: Next.js, React, TypeScript and Tailwind CSS front end, Express APIs, PostgreSQL/Prisma database and deployment on Railway.',
          "Built the customer delivery flow for Cambodia Biz Agent, NiMo's AI business-automation kit: accounts are created automatically on purchase, and buyers get their setup videos and guides in their library.",
          'Built an admin page to upload and manage setup videos, with an API that shows each video only to customers who bought the product.',
          'Redesigned UI/UX layouts and user flows using Google Stitch for designs and prototypes.',
        ],
      },
      {
        title: 'Tools',
        items: [
          'Next.js, React, TypeScript, Tailwind CSS, Node.js, Express, NestJS, PostgreSQL, Prisma, Docker, Swift, SwiftUI, Gemini API, Claude AI, Google Stitch, TestFlight, App Store Connect, Google Play Console, Git, Railway.',
        ],
      },
    ],
  },
  {
    id: 'pm-fedev',
    role: 'Product Owner and Front-end Developer',
    company: 'Everlast Information & Apps Dev Co., Ltd',
    location: 'Phnom Penh, Cambodia',
    period: 'Jun 2022 — Aug 2026',
    description: 'Products: UMPay (digital wallet and payment gateway), Orkun (home-service marketplace) and OFL (card and payment services).',
    achievements: [
      {
        title: 'Product Owner',
        items: [
          'Product owner for UMPay, Orkun and OFL, from first requirements to release.',
          'Turned business needs into clear user stories and acceptance criteria for the development team.',
          'Owned and prioritised the product backlog based on business value and user needs.',
          'Planned roadmaps, features and sprints, and kept releases on schedule.',
          'Kept developers, designers, QA and stakeholders aligned, and handled changes and blockers during development.',
          'Led and mentored the front-end developers through code reviews and technical guidance.',
          'Ran user acceptance testing and used feedback to decide what to improve next.',
          'Tracked progress, risks and releases, and monitored how products performed after launch.',
          'Managed backlogs and sprints in Jira, with GitLab for team collaboration.',
        ],
      },
      {
        title: 'Frontend Developer',
        items: [
          'Built and maintained responsive web apps with Vue.js, Nuxt.js, React and TypeScript.',
          'Built the admin systems for UMPay, Orkun and OFL, designed around how operations teams really work.',
          'Built customer-facing sites and apps, including the UMPay wallet and checkout pages and the Orkun booking mini app.',
          'Designed screens and layouts myself on projects without a UI/UX designer.',
          'Created reusable components that work on desktop, tablet and mobile.',
          'Connected apps to REST APIs and live data with WebSockets and Pusher.',
          'Improved speed, stability, SEO and cross-browser support.',
          'Added payment gateways, analytics (Google Analytics, Hotjar), Firebase and multi-language support.',
        ],
      },
    ],
  },
  {
    id: 'web-dev-ione',
    role: 'Web Developer',
    company: 'iOne Co., Ltd',
    location: 'Phnom Penh, Cambodia',
    period: 'Jan 2020 — May 2022',
    description: 'The live iOneCards site has been redesigned since I left. I am happy to walk through my work on it in an interview.',
    achievements: [
      {
        title: 'Web Developer',
        items: [
          'Developed iOneCards, a multi-merchant e-commerce platform in Nuxt.js, with ABA Pay, Wing and Pi Pay checkout, rewards and vouchers, in English and Khmer.',
          'Built responsive web apps with Laravel, PHP, MySQL, JavaScript, jQuery, Bootstrap and Nuxt.js.',
          'Designed screens and templates myself, with no UI/UX designer on the team.',
          'Designed databases to fit each app\'s needs.',
          'Tested my own work and fixed bugs, with no dedicated QA team.',
          'Improved features using user feedback, testing and KPIs, and made sites faster and easier to find (SEO).',
          'Added payment gateways, Firebase, analytics (Google Analytics, Hotjar) and multi-language support.',
          'Managed tasks in Jira and code in GitLab.',
        ],
      },
      {
        title: 'Internal Staff System (team of 2)',
        items: [
          'Co-developed an internal staff system for iOne with Laravel, PHP, MySQL, Vue.js and Bootstrap, in English and Khmer.',
          'Online leave requests with three-step approval, leave balances and reports.',
          'Staff training with courses, quizzes and results.',
          'Repair tracking with serial numbers, warranty status, parts, labour costs and reports.',
          'Membership card register with customer details and reports.',
          'Staff management with departments, positions, per-module permissions and notifications.',
        ],
      },
      {
        title: 'Android Developer',
        items: [
          'Developed and maintained the iOneCards Android app in Java and Kotlin.',
          'Added new features and updates based on project needs.',
          'Tested the app myself, then found and fixed bugs to make it more stable.',
        ],
      },
    ],
  },
  {
    id: 'web-dev-secondchance',
    role: 'Team Leader & Web Developer',
    company: 'Second Chance Co., Ltd',
    location: 'Phnom Penh, Cambodia',
    period: 'May 2018 — Dec 2019',
    description: 'A startup, so beyond web development I led the development team as Team Leader and Assistant CTO.',
    achievements: [
      {
        title: 'Leadership & Teamwork',
        items: [
          'Team Leadership: Led the development team as Team Leader and Assistant CTO, coordinating tasks and guiding developers.',
          'Recruitment Support: Took part in interviewing job candidates.',
          'Professional Development: Attended an Intel IoT workshop in Malaysia.',
        ],
      },
      {
        title: 'Web Developer',
        items: [
          'Web Application Development: Built and maintained web apps with ASP.NET MVC, ASP.NET Core, C#, SQL, JavaScript, jQuery, AJAX and Bootstrap.',
          'Custom UI Development: Designed and built custom templates and screens on my own, with no UI/UX designer on the team.',
          'Application Quality: Tested applications and fixed bugs to make them more reliable.',
          'Deployment: Deployed projects to the server and managed code in GitLab.',
        ],
      },
      {
        title: 'Blockchain & Web3',
        items: [
          'Blockchain Integration: Built payment transactions with MetaMask and MyEtherWallet for the company\'s blockchain projects.',
        ],
      },
    ],
  },
  {
    id: 'vr-developer',
    role: 'VR Product Developer',
    company: 'Lastmile Co., Ltd',
    location: 'Phnom Penh, Cambodia',
    period: 'Apr 2017 — Apr 2018',
    description: '',
    achievements: [
      {
        title: 'VR Product Developer',
        items: [
          'Immersive Apps: Built 2D/3D apps and virtual reality (VR) experiences in Unreal Engine for mobile and Windows, from start to finish.',
          '3D UI/UX: Designed interactive 3D interfaces and animations that are easy to use.',
          'Performance: Improved frame rate and app size through asset compression, profiling and testing.',
          'Real Estate Visualisation: Researched new technologies to show real estate projects better in 3D and VR.',
          'Stakeholder Collaboration: Turned business needs into practical features and VR experiences.',
        ],
      },
    ],
  },
  {
    id: 'ecommerce-freelance',
    role: 'Freelance Web Developer',
    company: 'Norton University',
    location: 'Phnom Penh, Cambodia',
    period: 'Sep 2016 — Sep 2016',
    description: ' ',
    achievements: [
      {
        title: 'E-Commerce Website Development',
        items: [
          'Developed an e-commerce website project for exhibition and school demonstration, based on a construction company concept.',
          'Built product pages and shopping features to demonstrate the online store concept.',
        ],
      },
      {
        title: 'Technologies',
        items: [
          'ASP.NET MVC, C#, SQL, JavaScript, jQuery, Ajax, and Bootstrap',
        ],
      },
    ],
  },
  {
    id: 'game-freelance',
    role: 'Freelance Game Developer',
    company: 'Norton University',
    location: 'Phnom Penh, Cambodia',
    period: 'Oct 2015 — Oct 2015',
    description: ' ',
    achievements: [
      {
        title: 'Game Development',
        items: [
          'Developed an Image Puzzle Game Android app for a school exhibition and project demonstration.',
          'Designed the game interface and implemented interactive puzzle features.',
        ],
      },
      {
        title: 'Technologies',
        items: [
          'Java, Android SDK',
        ],
      },
    ],
  },
];
export const contactInfo: ContactInfo[] = [
  { label: 'Email', value: 'pilasan19@gmail.com', href: 'mailto:pilasan19@gmail.com', icon: Mail },
  { label: 'Phone', value: '0856 421 82', href: 'tel:+85585642182', icon: Phone },
  { label: 'Telegram', value: 'Pila Sann', href: 'https://t.me/pilasan19', icon: Telegram },
  { label: 'LinkedIn', value: 'pila San', href: 'https://linkedin.com/in/sanpila', icon: LinkedIn },
  { label: 'Location', value: 'Chrang ChamresII,Russey Keo, Phnom Penh', icon: MapPin },
]

export const certificates: Certificate[] = [
  {
    id: 'scrum-master',
    title: 'Agile Scrum Master',
    issuer: 'Online Course',
    date: 'Feb 2024',
    image: '/certificates/scrum-master.jpg',
  },
  {
    id: 'product-management',
    title: 'Project Management',
    issuer: 'Sunrise Institute of Technology',
    date: 'Aug 2023',
    image: '/certificates/pm.jpg',
  },
  {
    id: 'practical-leadership',
    title: 'Practical Leadership Skills',
    issuer: 'Online Course',
    date: 'Dec 2024',
    image: '/certificates/leadership.jpg',
  },
  {
    id: 'class-monitor',
    title: 'Outstanding Class Monitor',
    issuer: 'Norton University',
    date: '2015-2016',
    image: '/certificates/class-monitor.jpg',
  },
  {
    id: 'outstanding-student',
    title: 'Outstanding Student Award',
    issuer: 'Norton University',
    date: '2015-2016',
    image: '/certificates/outstanding.jpg',
  },
]

export const personalInfo = {
  name: 'Pila San',
  title: 'Technology Professional | Product Owner | Business Analysis | Software Development',
  tagline: 'Bridging business needs and technology to build meaningful digital products and solutions.',
  bio: '',
  // About section: one string per paragraph.
  bioLong: [
    "I'm Pila, a technology professional from Cambodia with 8+ years of experience in <strong>software development, digital product development, and business-focused technology solutions</strong>.",
    'Since starting my career as a Software Developer in 2017, I have gained hands-on experience in frontend and backend development, database management, API integration, UI/UX design, software testing, and deployment.',
    'Over the years, I have expanded into Product Ownership and Business Analysis, working with business stakeholders, management, designers, and development teams to analyze requirements, define product features, manage backlogs, and deliver technology solutions aligned with business needs.',
    'I bring a combination of <strong>software development expertise, product thinking, and business understanding</strong>, allowing me to connect business needs with practical technology solutions.',
    'My career goal is to continue growing in <strong>Software Development, Business Analysis, Product Management, and Digital Transformation</strong>, contributing to product development, business strategy, process improvement, and technology-driven innovation.',
    "As a woman in technology in Cambodia, I'm passionate about continuous learning, collaboration, and building digital solutions that create meaningful impact.",
  ],
  profileImage: '/personalInfo/profileImage.png',
}

// "Core Strengths" cards in the About section.
export const productSkills: ProductSkill[] = [
  {
    id: 'strategic-thinking',
    name: 'Strategic Thinking',
    icon: 'compass',
    description: 'Setting priorities and roadmaps that match business goals.',
  },
  {
    id: 'communication',
    name: 'Communication & Collaboration',
    icon: 'messages',
    description: 'Keeping developers, designers, QA and stakeholders aligned.',
  },
  {
    id: 'documentation',
    name: 'Clear Documentation',
    icon: 'file',
    description: 'Requirements, user stories and acceptance criteria teams can build from.',
  },
  {
    id: 'research',
    name: 'Research & Analysis',
    icon: 'chart',
    description: 'Using user feedback, KPIs and data to decide what to improve next.',
  },
  {
    id: 'leadership',
    name: 'Team Leadership',
    icon: 'users',
    description: 'Coordinating development teams and helping hire new members.',
  },
  {
    id: 'technical',
    name: 'Technical Know-how',
    icon: 'code',
    description: 'Hands-on software experience, so I speak the language of engineers.',
  },
]

export const education: EducationItem[] = [
  {
    id: 'pannasastra',
    degree: 'English short courses',
    institution: 'Pannasastra University of Cambodia (PUC)',
    period: '2015 — 2017',
    type: 'degree',
  },
  {
    id: 'norton',
    degree: 'Computer Science Bachelor Degree',
    institution: 'Norton University',
    period: '2012 — 2016',
    description: 'Also Outstanding student, class monitor',
    type: 'degree',
  },
  {
    id: 'kampong-trabek',
    degree: 'Science | Highschool',
    institution: 'Kampong Trabek High School',
    period: '2009 — 2012',
    type: 'degree',
  },
  {
    id: 'ms-sql',
    degree: 'Microsoft Visual C# Crystal Report & SQL Server',
    institution: 'Vocation Training Center',
    period: 'Jan 2016 — Apr 2016',
    type: 'training',
  },
  {
    id: 'project-management',
    degree: 'Project Management',
    institution: 'Sunrise Institute of Technology',
    period: 'Aug 2023',
    type: 'course',
  },
  {
    id: 'methodology',
    degree: 'Methodology And Application',
    institution: 'Online Course',
    period: 'Apr 2024',
    type: 'course',
  },
  {
    id: 'practical-leadership',
    degree: 'Practical Leadership Skills',
    institution: 'Online Course',
    period: 'Dec 2024',
    type: 'course',
  },
  {
    id: 'agile-scrum-master',
    degree: 'Agile Scrum Master',
    institution: 'Online Course',
    period: 'Feb 2024',
    type: 'course',
  },
]
