export interface ProfileData {
  firstName: string;
  lastName: string;
  fullName: string;
  photo: string;
  role: string;
  tagline: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  resumeUrl: string;
  resumeUrlFa: string;
  summary: string;
  summary2: string;
  summary2Fa?: string;
  faSummary?: string;
  heroHook?: string;
  heroHookFa?: string;
  aboutStory?: string;
  aboutStoryFa?: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
  labelFa: string;
  testid: string;
}

export interface SkillCategory {
  title: string;
  titleFa: string;
  icon: string;
  items: string[];
  testid: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  pointsFa?: string[];
  tags: string[];
  testid: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  titleFa?: string;
  role: string;
  period: string;
  description: string;
  descriptionFa?: string;
  tags: string[];
  testid: string;
  url?: string;
  /** Set when the project is the author's own product, taken from zero to shipped. */
  ownershipFa?: string;
  ownership?: string;
}

export interface TerminalCommand {
  id: string;
  command: string;
  output: string[];
}

export const PROFILE: ProfileData = {
  firstName: "MOHAMMADREZA",
  lastName: "SALEHI",
  fullName: "Mohammad Reza Salehi",
  photo: "/profile.jpg",
  role: "Senior Backend Engineer — AI Agents & System Design",
  tagline: "PYTHON · DJANGO · FASTAPI · LANGCHAIN · LANGGRAPH",
  email: "dev.salehi8@gmail.com",
  phone: "+98 935 255 4850",
  phoneHref: "tel:+989352554850",
  location: "Tehran, Iran",
  resumeUrl: "/Mohammadreza_Salehi_CV_en.pdf",
  resumeUrlFa: "/Mohammadreza_Salehi_CV_fa.pdf",
  summary:
    "Backend engineer and system designer with 5+ years building production Python services, now specialising in AI agent systems. I architect agent orchestration, observability and evaluation with LangChain/LangGraph, and resilient backend platforms with Django, FastAPI, PostgreSQL and Docker.",
  summary2:
    "My engineering focus: making non-deterministic, long-running agent work debuggable, testable and safe to run in production — and knowing where deterministic code must replace the model.",
  summary2Fa:
    "تمرکز مهندسی من این است که کار غیرقطعی و طولانی‌مدت ایجنت‌ها را قابل دیباگ، قابل تست و امن برای اجرا در پروداکشن کنم — و بدانم کجا باید کد قطعی جای مدل را بگیرد.",
  faSummary:
    "مهندس بک‌اند و طراح سیستم با بیش از ۵ سال ساخت سرویس‌های پایتون در پروداکشن، اکنون متخصص سیستم‌های ایجنت هوش مصنوعی. ارکستراسیون، مشاهده‌پذیری و ارزیابی ایجنت را با LangChain/LangGraph طراحی می‌کنم و پلتفرم‌های بک‌اند مقاوم را با Django، FastAPI، PostgreSQL و Docker.",
  heroHook:
    "Backend engineer and system designer specialising in AI agent systems. I architect agent orchestration, observability and evaluation with LangChain/LangGraph, and production backends with Django, FastAPI, PostgreSQL and Docker.",
  heroHookFa:
    "مهندس بک‌اند و طراح سیستم، متخصص سیستم‌های ایجنت هوش مصنوعی. ارکستراسیون، مشاهده‌پذیری و ارزیابی ایجنت را با LangChain/LangGraph طراحی می‌کنم و بک‌اند پروداکشن را با Django، FastAPI، PostgreSQL و Docker.",
  aboutStory:
    "I'm Mohammad Reza Salehi, a backend engineer and system designer based in Tehran. With 5+ years building production Python services, I now specialise in AI agent systems: agent orchestration, observability and evaluation with LangChain/LangGraph, and resilient backend platforms with Django, FastAPI, PostgreSQL and Docker. B.S. in Computer Science, Islamic Azad University. English — working and technical proficiency; Persian — native.",
  aboutStoryFa:
    "من محمدرضا صالحی هستم، مهندس بک‌اند و طراح سیستم ساکن تهران. با بیش از ۵ سال ساخت سرویس‌های پایتون در پروداکشن، اکنون روی سیستم‌های ایجنت هوش مصنوعی کار می‌کنم: ارکستراسیون، مشاهده‌پذیری و ارزیابی ایجنت با LangChain/LangGraph، و پلتفرم‌های بک‌اند با Django، FastAPI، PostgreSQL و Docker. کارشناسی علوم کامپیوتر از دانشگاه آزاد اسلامی. انگلیسی در سطح کاری و فنی؛ فارسی زبان مادری.",
};

export const SOCIALS: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mohammad-reza-salehi7",
    icon: "linkedin",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/m-salehi8/",
    icon: "github",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/mohammadsalehi81",
    icon: "send",
  },
];

export const STATS: StatItem[] = [
  {
    value: "05+",
    label: "Years Experience",
    labelFa: "سال تجربه حرفه‌ای",
    testid: "stat-years",
  },
  {
    value: "500K+",
    label: "Football Matches",
    labelFa: "مسابقه فوتبال",
    testid: "stat-records",
  },
  {
    value: "03",
    label: "Companies",
    labelFa: "همکاری شرکتی",
    testid: "stat-companies",
  },
  {
    value: "10",
    label: "Listed Projects",
    labelFa: "پروژه فهرست‌شده",
    testid: "stat-projects",
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: "AI Agents",
    titleFa: "ایجنت‌های هوش مصنوعی",
    icon: "sparkles",
    items: [
      "LangChain",
      "LangGraph",
      "LLM orchestration",
      "RAG",
      "Prompt management",
      "Agent evaluation",
      "Execution tracing",
    ],
    testid: "skill-ai",
  },
  {
    title: "Backend",
    titleFa: "بک‌اند",
    icon: "code",
    items: ["Python", "Django/DRF", "FastAPI", "Celery", "REST APIs", "RBAC", "SSO"],
    testid: "skill-backend",
  },
  {
    title: "Architecture",
    titleFa: "معماری",
    icon: "layers",
    items: ["System design", "Microservices", "Async programming", "DAG workflows", "Clean architecture", "SOLID"],
    testid: "skill-architecture",
  },
  {
    title: "Data & Messaging",
    titleFa: "داده و پیام‌رسانی",
    icon: "database",
    items: [
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Elasticsearch",
      "Pandas",
      "Scrapy",
      "ETL",
    ],
    testid: "skill-databases",
  },
  {
    title: "Infrastructure & Quality",
    titleFa: "زیرساخت و کیفیت",
    icon: "server",
    items: ["Docker", "Linux", "Nginx", "CI/CD", "Git", "Automated testing", "Code review"],
    testid: "skill-devops",
  },
  {
    title: "Frontend (working)",
    titleFa: "فرانت‌اند (در حد کار)",
    icon: "layers",
    items: ["React", "React Flow", "Vue.js"],
    testid: "skill-frontend",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "National Cyberspace Center",
    role: "Backend Developer & System Designer",
    period: "Oct 2025 — Present",
    location: "Tehran, Iran",
    points: [
      "Engineered conversational AI agents (LangChain, LangGraph) automating employee administrative tasks through the internal portal chat, deployed in an organisation of about 500 staff, where roughly 150 people depend on the portal and the services we built for about 90% of their daily work.",
      "Architected a Persian-language visual agent studio, inspired by LangSmith Studio, where teams compose agents by wiring tools on an interactive node graph.",
      "Built the studio's observability and quality layer: prompt management, automated agent testing, step-by-step execution tracing, debugging and performance evaluation — so long-running agent runs stay debuggable in production.",
      "Developed Django ERP modules and a workflow engine integrating process-builder capabilities directly with conversational agents.",
      "Designed PostgreSQL schemas, tuned backend queries, and implemented authentication, RBAC and automated test suites.",
    ],
    pointsFa: [
      "ساخت ایجنت‌های گفت‌وگومحور هوش مصنوعی (LangChain، LangGraph) برای خودکارسازی کارهای اداری کارکنان از طریق چت پورتال داخلی؛ مستقر در سازمانی با حدود ۵۰۰ نفر نیرو، که حدود ۱۵۰ نفر برای حدود ۹۰٪ کار روزانه به پورتال و سرویس‌های ساخته‌شده وابسته‌اند.",
      "معماری استودیوی بصری ایجنت به زبان فارسی، الهام‌گرفته از LangSmith Studio، که تیم‌ها ایجنت را با اتصال ابزارها روی گراف نود تعاملی می‌سازند.",
      "ساخت لایه مشاهده‌پذیری و کیفیت استودیو: مدیریت پرامپت، تست خودکار ایجنت، ردیابی گام‌به‌گام اجرا، دیباگ و ارزیابی کارایی — تا اجرای طولانی ایجنت در پروداکشن قابل دیباگ بماند.",
      "توسعه ماژول‌های ERP جنگو و موتور گردش‌کار که قابلیت‌های فرآیندساز را مستقیم به ایجنت‌های گفت‌وگومحور وصل می‌کند.",
      "طراحی اسکیمای PostgreSQL، تنظیم کوئری‌های بک‌اند، و پیاده‌سازی احراز هویت، RBAC و مجموعه‌تست‌های خودکار.",
    ],
    tags: ["LangChain", "LangGraph", "Django", "PostgreSQL", "RBAC"],
    testid: "experience-card-0",
  },
  {
    company: "MoboNews",
    role: "Backend Developer",
    period: "Aug 2022 — Jun 2025",
    location: "Tehran, Iran",
    points: [
      "Decoupled high-traffic modules from a monolithic WordPress core into independent, scalable Python services for a platform with over 1.7 million registered users.",
      "Engineered video upload, transcoding and Google-powered subtitle-translation pipelines for Carpel, plus an Elasticsearch-backed price-tracking crawler.",
      "Built the backend for Natelo, a buyback and device-repair platform for a Swiss retail chain: dynamic pricing, REST APIs, admin dashboard, branch notifications and booking workflows.",
    ],
    pointsFa: [
      "جداسازی ماژول‌های پرترافیک از هسته یکپارچه وردپرس به سرویس‌های مستقل و مقیاس‌پذیر پایتون برای پلتفرمی با بیش از ۱٫۷ میلیون کاربر ثبت‌شده.",
      "ساخت پایپ‌لاین آپلود ویدیو، تبدیل فرمت و ترجمه زیرنویس با سرویس‌های گوگل برای Carpel، به‌همراه خزنده ردیابی قیمت مبتنی بر Elasticsearch.",
      "ساخت بک‌اند Natelo، پلتفرم بازخرید و تعمیر دستگاه برای یک زنجیره خرده‌فروشی سوئیسی: قیمت‌گذاری پویا، REST API، داشبورد مدیریت، اعلان شعب و گردش‌کار رزرو.",
    ],
    tags: ["Python", "Elasticsearch", "REST APIs", "mobo.news", "natelo.ch"],
    testid: "experience-card-1",
  },
  {
    company: "Keylid",
    role: "Backend Developer",
    period: "Nov 2021 — Aug 2022",
    location: "Tehran, Iran",
    points: [
      "Architected a distributed video-transcoding service with Docker and RabbitMQ to absorb peak-traffic media workloads.",
      "Designed REST APIs for the Vidamag video platform and contributed to migrating core services from monolith to microservices.",
      "Implemented token-based single sign-on (SSO) unifying authentication across the group's web platforms.",
    ],
    pointsFa: [
      "معماری سرویس توزیع‌شده تبدیل فرمت ویدیو با Docker و RabbitMQ برای جذب بار رسانه‌ای در زمان اوج ترافیک.",
      "طراحی REST API برای پلتفرم ویدیوی Vidamag و مشارکت در مهاجرت سرویس‌های اصلی از مونولیت به میکروسرویس.",
      "پیاده‌سازی ورود یکپارچه مبتنی بر توکن (SSO) برای یکسان‌سازی احراز هویت در پلتفرم‌های وب گروه.",
    ],
    tags: ["Docker", "RabbitMQ", "SSO", "REST APIs", "vidaneh.com"],
    testid: "experience-card-2",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    slug: "datacanvas",
    title: "DataCanvas — AI-Powered Business Intelligence",
    titleFa: "دیتاکانواس — هوش تجاری مبتنی بر هوش مصنوعی",
    role: "Independent product",
    period: "Aug 2026 — Present",
    description:
      "Turns natural-language questions over Excel, CSV and relational databases into interactive dashboards and reports. Deterministic statistical computation is isolated in Pandas/Django and the LLM only emits JSON chart specifications. Automatic table detection across multi-sheet workbooks, Jalali calendar time-series support, RBAC, containerised deployment.",
    descriptionFa:
      "پرسش‌های زبان طبیعی روی Excel، CSV و پایگاه‌های رابطه‌ای را به داشبورد و گزارش تعاملی تبدیل می‌کند. محاسبه آماری قطعی در Pandas/Django جدا شده و مدل زبانی فقط مشخصات نمودار به‌صورت JSON تولید می‌کند. تشخیص خودکار جدول در کارپوشه‌های چندبرگی، پشتیبانی سری زمانی تقویم جلالی، RBAC و استقرار کانتینری.",
    tags: ["Python", "Django REST Framework", "Pandas", "PostgreSQL", "Vue 3", "Docker"],
    testid: "project-card-0",
    url: "https://data-canvas.ir",
    ownership: "Independent product",
    ownershipFa: "محصول مستقل",
  },
  {
    index: "02",
    slug: "jaryan",
    title: "Jaryan — No-Code Workflow Automation",
    titleFa: "جریان — اتوماسیون گردش‌کار بدون کد",
    role: "Independent product",
    period: "May 2026 — Present",
    description:
      "Dual-mode workflow editor: author automations visually as a node graph or as a linear task list. Asynchronous FastAPI execution engine running independent tasks concurrently while enforcing DAG dependency constraints; optimised execution queries and schema migrations. Automatic graph layout and live task-status visualisation with React Flow.",
    descriptionFa:
      "ویرایشگر گردش‌کار دو حالته: ساخت اتوماسیون به‌صورت گراف نود یا فهرست خطی تسک. موتور اجرای ناهمگام FastAPI تسک‌های مستقل را هم‌زمان اجرا می‌کند و قید وابستگی DAG را رعایت می‌کند؛ کوئری‌های اجرا و مهاجرت اسکیما بهینه‌سازی شده‌اند. چیدمان خودکار گراف و نمایش زنده وضعیت تسک با React Flow.",
    tags: ["Python", "FastAPI", "PostgreSQL", "React Flow", "Docker"],
    testid: "project-card-1",
    url: "https://jaryan.salehi.my",
    ownership: "Independent product",
    ownershipFa: "محصول مستقل",
  },
  {
    index: "03",
    slug: "football-pipeline",
    title: "Football Match Data Pipeline",
    titleFa: "پایپ‌لاین داده مسابقات فوتبال",
    role: "Data Engineering",
    period: "Feb 2025 — Present",
    description:
      "Crawled and indexed around 500,000 football matches from two sources, Transfermarkt and FotMob, with distributed Scrapy crawlers, request queues and proxy rotation; ETL into structured datasets for analytics and ML training.",
    descriptionFa:
      "خزش و نمایه‌سازی حدود ۵۰۰ هزار مسابقه فوتبال از دو منبع Transfermarkt و FotMob با خزنده‌های توزیع‌شده Scrapy، صف درخواست و چرخش پروکسی؛ ETL به مجموعه‌داده‌های ساخت‌یافته برای تحلیل و آموزش مدل.",
    tags: ["Python", "Scrapy", "ETL"],
    testid: "project-card-2",
  },
  {
    index: "04",
    slug: "mrtrader-academy",
    title: "MrTrader Academy",
    titleFa: "آکادمی مستر تریدر",
    role: "Full-Stack & Infrastructure (remote)",
    period: "Mar 2025 — Jul 2025",
    description:
      "Delivered the academy platform end-to-end; configured production servers and automated deployments.",
    descriptionFa:
      "تحویل کامل پلتفرم آکادمی؛ پیکربندی سرورهای پروداکشن و خودکارسازی استقرار.",
    tags: ["Python", "Vue.js", "Docker", "Nginx", "CI/CD"],
    testid: "project-card-3",
    url: "https://mrtrader.net",
  },
  {
    index: "05",
    slug: "smart-shopping",
    title: "Smart Shopping Assistant",
    titleFa: "دستیار خرید هوشمند",
    role: "Backend & Data Engineering",
    period: "Resume project",
    description:
      "Designed backend architecture and inventory-monitoring crawlers for local online retailers, structuring product data for AI model ingestion.",
    descriptionFa:
      "طراحی معماری بک‌اند و خزنده‌های پایش موجودی برای خرده‌فروشان آنلاین محلی، و ساختاربندی داده محصول برای ورود به مدل هوش مصنوعی.",
    tags: ["Backend", "Data Engineering"],
    testid: "project-card-4",
  },
  {
    index: "06",
    slug: "kolbar",
    title: "kolbar",
    titleFa: "کولبر (kolbar)",
    role: "GitHub repository",
    period: "GitHub",
    description:
      "Offline transfer of Git changes. Primary language: Python.",
    descriptionFa:
      "انتقال آفلاین تغییرات Git. زبان اصلی: Python.",
    tags: ["Python", "TypeScript", "JavaScript"],
    testid: "project-card-5",
    url: "https://github.com/m-salehi8/kolbar",
  },
  {
    index: "07",
    slug: "nova",
    title: "Nova",
    titleFa: "استودیو نوا",
    role: "GitHub repository",
    period: "GitHub",
    description:
      "Nova Studio. The current version is UI only. Primary language: JavaScript.",
    descriptionFa:
      "استودیو نوا. نسخه فعلی فقط رابط کاربری است. زبان اصلی: JavaScript.",
    tags: ["JavaScript", "CSS", "HTML"],
    testid: "project-card-6",
    url: "https://github.com/m-salehi8/Nova",
  },
  {
    index: "08",
    slug: "cockpit",
    title: "CockPit",
    titleFa: "CockPit",
    role: "GitHub repository",
    period: "GitHub",
    description:
      "Ubuntu 8GB system assistant and developer control center. Primary language: Vue.",
    descriptionFa:
      "دستیار سیستم و مرکز کنترل توسعه‌دهنده برای اوبونتو با محدودیت ۸ گیگابایت رم. زبان اصلی: Vue.",
    tags: ["Vue", "Python"],
    testid: "project-card-7",
    url: "https://github.com/m-salehi8/CockPit",
  },
  {
    index: "09",
    slug: "surfsense",
    title: "SurfSense",
    titleFa: "SurfSense",
    role: "Persian localization",
    period: "GitHub",
    description:
      "Persian localization of SurfSense. Air-gapped, privacy-focused, open-source NotebookLM alternative. AI agent that researches, transforms, and edits your documents. Primary languages: Python, TypeScript.",
    descriptionFa:
      "بومی‌سازی فارسی SurfSense. جایگزین متن‌باز NotebookLM با تمرکز بر حریم خصوصی و اجرای جدا از شبکه. ایجنت هوش مصنوعی که اسناد را پژوهش، تبدیل و ویرایش می‌کند. زبان‌های اصلی: Python، TypeScript.",
    tags: ["Python", "TypeScript", "JavaScript"],
    testid: "project-card-8",
    url: "https://github.com/m-salehi8/SurfSense",
  },
  {
    index: "10",
    slug: "open-notebook",
    title: "open-notebook",
    titleFa: "open-notebook",
    role: "Persian localization",
    period: "GitHub",
    description:
      "Persian localization of Open Notebook. An Open Source implementation of Notebook LM with more flexibility and features. Primary languages: TypeScript, Python.",
    descriptionFa:
      "بومی‌سازی فارسی Open Notebook. پیاده‌سازی متن‌باز Notebook LM با انعطاف و قابلیت بیشتر. زبان‌های اصلی: TypeScript، Python.",
    tags: ["TypeScript", "Python"],
    testid: "project-card-9",
    url: "https://github.com/m-salehi8/open-notebook",
  },
];

export function projectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  {
    id: "info",
    command: "salehi --info",
    output: [
      "{",
      '  "name": "Mohammad Reza Salehi",',
      '  "role": "Senior Backend Engineer — AI Agents & System Design",',
      '  "location": "Tehran, Iran",',
      '  "experience": "5+ years",',
      '  "focus": "AI agents · system design",',
      '  "status": "open_to_opportunities"',
      "}",
    ],
  },
  {
    id: "stack",
    command: "salehi --stack",
    output: [
      "agents   LangChain · LangGraph · RAG · agent evaluation",
      "core     Python · Django/DRF · FastAPI · Celery",
      "data     PostgreSQL · Redis · Elasticsearch · Pandas · Scrapy",
      "queue    RabbitMQ · async programming · DAG workflows",
      "ops      Docker · Linux · Nginx · CI/CD · Git",
      "ui       React · React Flow · Vue.js",
    ],
  },
  {
    id: "experience",
    command: "salehi --experience",
    output: [
      "▸ National Cyberspace Center — Backend Dev & System Designer · 2025–now",
      "▸ MoboNews — Backend Dev · 2022–2025 (Carpel, Natelo)",
      "▸ Keylid — Backend Dev · 2021–2022 (Vidamag, transcoding, SSO)",
    ],
  },
  {
    id: "contact",
    command: "salehi --contact",
    output: [
      "email   dev.salehi8@gmail.com",
      "phone   +98 935 255 4850",
      "based   Tehran, Iran",
      "web     salehi.my · github.com/m-salehi8",
    ],
  },
];
