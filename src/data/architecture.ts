export interface ArchCopy {
  en: string;
  fa: string;
}

export interface ArchNode {
  id: string;
  label: ArchCopy;
  short: ArchCopy;
  detail: ArchCopy;
  /** Grid column on the isometric plate (0-based). */
  col: number;
  /** Grid row on the isometric plate (0-based). */
  row: number;
  /** Desktop label placement so names stay clear of nearby volumes. */
  labelSide?: "below" | "left" | "right" | "above";
  labelDx?: number;
  labelDy?: number;
}

export interface ArchEdge {
  from: string;
  to: string;
}

export interface ProjectArchitecture {
  slug: string;
  caption: ArchCopy;
  nodes: ArchNode[];
  edges: ArchEdge[];
}

/**
 * Architecture views use only components and flows already named in the
 * project descriptions and tags on this site.
 */
export const ARCHITECTURES: ProjectArchitecture[] = [
  {
    slug: "datacanvas",
    caption: {
      en: "Natural-language questions over Excel, CSV and relational databases become dashboards. Pandas/Django keep the statistics deterministic; the LLM only emits JSON chart specifications.",
      fa: "پرسش‌های زبان طبیعی روی Excel، CSV و پایگاه‌های رابطه‌ای به داشبورد تبدیل می‌شوند. آمار در Pandas/Django قطعی می‌ماند و مدل زبانی فقط مشخصات نمودار JSON تولید می‌کند.",
    },
    nodes: [
      {
        id: "sources",
        col: 0,
        row: 1,
        labelSide: "left",
        label: { en: "Excel · CSV · DB", fa: "Excel · CSV · پایگاه" },
        short: { en: "Sources", fa: "منابع" },
        detail: {
          en: "Natural-language questions over Excel, CSV and relational databases.",
          fa: "پرسش‌های زبان طبیعی روی Excel، CSV و پایگاه‌های رابطه‌ای.",
        },
      },
      {
        id: "tables",
        col: 1,
        row: 1,
        labelSide: "above",
        labelDx: 58,
        labelDy: -10,
        label: { en: "Table detection", fa: "تشخیص جدول" },
        short: { en: "Tables", fa: "جدول" },
        detail: {
          en: "Automatic table detection across multi-sheet workbooks.",
          fa: "تشخیص خودکار جدول در کارپوشه‌های چندبرگی.",
        },
      },
      {
        id: "stats",
        col: 2,
        row: 1,
        labelSide: "right",
        label: { en: "Pandas / Django", fa: "Pandas / Django" },
        short: { en: "Pandas", fa: "Pandas" },
        detail: {
          en: "Deterministic statistical computation is isolated in Pandas/Django, with Jalali calendar time-series support.",
          fa: "محاسبه آماری قطعی در Pandas/Django جدا شده و سری زمانی تقویم جلالی پشتیبانی می‌شود.",
        },
      },
      {
        id: "llm",
        col: 2,
        row: 0,
        labelSide: "right",
        label: { en: "LLM · JSON specs", fa: "مدل زبانی · JSON" },
        short: { en: "LLM", fa: "JSON" },
        detail: {
          en: "The LLM only emits JSON chart specifications.",
          fa: "مدل زبانی فقط مشخصات نمودار به‌صورت JSON تولید می‌کند.",
        },
      },
      {
        id: "ui",
        col: 3,
        row: 1,
        labelSide: "right",
        label: { en: "Vue 3 dashboards", fa: "داشبورد Vue 3" },
        short: { en: "Vue 3", fa: "Vue 3" },
        detail: {
          en: "Interactive dashboards and reports.",
          fa: "داشبورد و گزارش تعاملی.",
        },
      },
      {
        id: "store",
        col: 2,
        row: 2,
        labelSide: "left",
        label: { en: "PostgreSQL · RBAC", fa: "PostgreSQL · RBAC" },
        short: { en: "PG · RBAC", fa: "PG · RBAC" },
        detail: {
          en: "PostgreSQL storage with RBAC.",
          fa: "ذخیره PostgreSQL همراه با RBAC.",
        },
      },
      {
        id: "deploy",
        col: 3,
        row: 2,
        labelSide: "below",
        label: { en: "Docker", fa: "Docker" },
        short: { en: "Docker", fa: "Docker" },
        detail: {
          en: "Containerised deployment.",
          fa: "استقرار کانتینری.",
        },
      },
    ],
    edges: [
      { from: "sources", to: "tables" },
      { from: "tables", to: "stats" },
      { from: "stats", to: "llm" },
      { from: "llm", to: "ui" },
      { from: "stats", to: "ui" },
      { from: "stats", to: "store" },
      { from: "ui", to: "deploy" },
    ],
  },
  {
    slug: "jaryan",
    caption: {
      en: "Automations are authored as a node graph or a linear task list. The FastAPI engine runs independent tasks concurrently and enforces DAG constraints.",
      fa: "اتوماسیون به‌صورت گراف نود یا فهرست خطی تسک ساخته می‌شود. موتور FastAPI تسک‌های مستقل را هم‌زمان اجرا می‌کند و قید DAG را رعایت می‌کند.",
    },
    nodes: [
      {
        id: "editor",
        col: 0,
        row: 1,
        labelSide: "below",
        label: { en: "Dual-mode editor", fa: "ویرایشگر دو حالته" },
        short: { en: "Editor", fa: "ویرایشگر" },
        detail: {
          en: "Author automations visually as a node graph or as a linear task list.",
          fa: "ساخت اتوماسیون به‌صورت گراف نود یا فهرست خطی تسک.",
        },
      },
      {
        id: "flow",
        col: 1,
        row: 0,
        labelSide: "right",
        label: { en: "React Flow", fa: "React Flow" },
        short: { en: "Flow", fa: "گراف" },
        detail: {
          en: "Automatic graph layout and live task-status visualisation.",
          fa: "چیدمان خودکار گراف و نمایش زنده وضعیت تسک.",
        },
      },
      {
        id: "engine",
        col: 2,
        row: 1,
        labelSide: "left",
        label: { en: "FastAPI engine", fa: "موتور FastAPI" },
        short: { en: "FastAPI", fa: "FastAPI" },
        detail: {
          en: "Asynchronous execution: independent tasks run concurrently while DAG dependency constraints are enforced.",
          fa: "اجرای ناهمگام: تسک‌های مستقل هم‌زمان اجرا می‌شوند و قید وابستگی DAG رعایت می‌شود.",
        },
      },
      {
        id: "store",
        col: 2,
        row: 2,
        labelSide: "left",
        label: { en: "PostgreSQL", fa: "PostgreSQL" },
        short: { en: "PG", fa: "PG" },
        detail: {
          en: "Optimised execution queries and schema migrations.",
          fa: "کوئری‌های اجرا و مهاجرت اسکیما بهینه‌سازی شده‌اند.",
        },
      },
      {
        id: "deploy",
        col: 3,
        row: 1,
        labelSide: "below",
        label: { en: "Docker", fa: "Docker" },
        short: { en: "Docker", fa: "Docker" },
        detail: {
          en: "Containerised with Docker.",
          fa: "استقرار با Docker.",
        },
      },
    ],
    edges: [
      { from: "editor", to: "flow" },
      { from: "editor", to: "engine" },
      { from: "flow", to: "engine" },
      { from: "engine", to: "store" },
      { from: "engine", to: "deploy" },
    ],
  },
  {
    slug: "football-pipeline",
    caption: {
      en: "Distributed Scrapy crawlers collect matches from Transfermarkt and FotMob, then ETL writes structured datasets for analytics and ML training.",
      fa: "خزنده‌های توزیع‌شده Scrapy مسابقات را از Transfermarkt و FotMob می‌گیرند و ETL مجموعه‌داده‌های ساخت‌یافته را برای تحلیل و آموزش مدل می‌نویسد.",
    },
    nodes: [
      {
        id: "tm",
        col: 0,
        row: 0,
        labelSide: "left",
        label: { en: "Transfermarkt", fa: "Transfermarkt" },
        short: { en: "TM", fa: "TM" },
        detail: {
          en: "One of the two match sources.",
          fa: "یکی از دو منبع مسابقه.",
        },
      },
      {
        id: "fm",
        col: 0,
        row: 2,
        labelSide: "left",
        label: { en: "FotMob", fa: "FotMob" },
        short: { en: "FotMob", fa: "FotMob" },
        detail: {
          en: "The second match source.",
          fa: "منبع دوم مسابقه.",
        },
      },
      {
        id: "crawl",
        col: 2,
        row: 1,
        labelSide: "above",
        label: { en: "Scrapy crawlers", fa: "خزنده Scrapy" },
        short: { en: "Scrapy", fa: "Scrapy" },
        detail: {
          en: "Distributed Scrapy crawlers with request queues and proxy rotation.",
          fa: "خزنده‌های توزیع‌شده Scrapy با صف درخواست و چرخش پروکسی.",
        },
      },
      {
        id: "index",
        col: 3,
        row: 1,
        labelSide: "above",
        label: { en: "~500K matches", fa: "حدود ۵۰۰ هزار مسابقه" },
        short: { en: "~500K", fa: "۵۰۰هزار" },
        detail: {
          en: "Crawled and indexed around 500,000 football matches.",
          fa: "خزش و نمایه‌سازی حدود ۵۰۰ هزار مسابقه فوتبال.",
        },
      },
      {
        id: "etl",
        col: 4,
        row: 1,
        labelSide: "above",
        label: { en: "ETL", fa: "ETL" },
        short: { en: "ETL", fa: "ETL" },
        detail: {
          en: "ETL into structured datasets.",
          fa: "ETL به مجموعه‌داده‌های ساخت‌یافته.",
        },
      },
      {
        id: "use",
        col: 5,
        row: 1,
        labelSide: "right",
        label: { en: "Analytics · ML", fa: "تحلیل · آموزش مدل" },
        short: { en: "ML", fa: "مدل" },
        detail: {
          en: "Structured datasets for analytics and ML training.",
          fa: "مجموعه‌داده‌های ساخت‌یافته برای تحلیل و آموزش مدل.",
        },
      },
    ],
    edges: [
      { from: "tm", to: "crawl" },
      { from: "fm", to: "crawl" },
      { from: "crawl", to: "index" },
      { from: "index", to: "etl" },
      { from: "etl", to: "use" },
    ],
  },
  {
    slug: "smart-shopping",
    caption: {
      en: "Inventory-monitoring crawlers collect product data from local online retailers. The backend structures that data for AI model ingestion.",
      fa: "خزنده‌های پایش موجودی داده محصول را از خرده‌فروشان آنلاین محلی می‌گیرند. بک‌اند آن داده را برای ورود به مدل هوش مصنوعی ساختاربندی می‌کند.",
    },
    nodes: [
      {
        id: "shops",
        col: 0,
        row: 1,
        labelSide: "left",
        label: { en: "Local retailers", fa: "خرده‌فروشان محلی" },
        short: { en: "Shops", fa: "فروشگاه" },
        detail: {
          en: "Local online retailers.",
          fa: "خرده‌فروشان آنلاین محلی.",
        },
      },
      {
        id: "crawl",
        col: 1,
        row: 1,
        labelSide: "above",
        label: { en: "Inventory crawlers", fa: "خزنده پایش موجودی" },
        short: { en: "Crawl", fa: "خزنده" },
        detail: {
          en: "Inventory-monitoring crawlers.",
          fa: "خزنده‌های پایش موجودی.",
        },
      },
      {
        id: "backend",
        col: 2,
        row: 1,
        labelSide: "above",
        label: { en: "Backend", fa: "بک‌اند" },
        short: { en: "Backend", fa: "بک‌اند" },
        detail: {
          en: "Backend architecture for the assistant.",
          fa: "معماری بک‌اند دستیار.",
        },
      },
      {
        id: "data",
        col: 3,
        row: 1,
        labelSide: "above",
        label: { en: "Product data", fa: "داده محصول" },
        short: { en: "Data", fa: "داده" },
        detail: {
          en: "Structured product data.",
          fa: "داده ساخت‌یافته محصول.",
        },
      },
      {
        id: "model",
        col: 4,
        row: 1,
        labelSide: "right",
        label: { en: "AI model ingest", fa: "ورود به مدل" },
        short: { en: "Model", fa: "مدل" },
        detail: {
          en: "Product data prepared for AI model ingestion.",
          fa: "داده محصول آماده‌شده برای ورود به مدل هوش مصنوعی.",
        },
      },
    ],
    edges: [
      { from: "shops", to: "crawl" },
      { from: "crawl", to: "backend" },
      { from: "backend", to: "data" },
      { from: "data", to: "model" },
    ],
  },
];

export function architectureFor(slug: string): ProjectArchitecture | undefined {
  return ARCHITECTURES.find((item) => item.slug === slug);
}
