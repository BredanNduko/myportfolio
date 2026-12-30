export type Shot = { file: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  /** One line: what it is and who it is for. */
  tagline: string;
  kind: "Product" | "Nonprofit site";
  year: string;
  status: string;
  role: string;
  stack: string[];
  intro: string[];
  features: string[];
  build: string[];
  shots: [Shot, ...Shot[]];
  /** The live site, or a demo in public/demo that runs in the visitor's browser. */
  live?: { url: string; label: string };
  code?: string;
  /** Shown on the home page. */
  featured?: boolean;
};

/** Demos are part of this site. Everything else is a real site at its own address. */
export const isDemo = (url: string) => url.startsWith("/demo/");

export const projects: Project[] = [
  {
    slug: "myclassroom",
    title: "MyClassroom",
    tagline: "One place for a lecturer and a class to share notes, set work and give grades.",
    kind: "Product",
    year: "2026",
    status: "Working. The demo has sample classes.",
    role: "Full-stack developer",
    featured: true,
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "SQLite"],
    intro: [
      "Class updates often end up spread across chat groups, email and paper. MyClassroom puts the notes, deadlines, submissions and feedback for each class in one app.",
      "Lecturers and students sign in to different dashboards. A lecturer sees the classes they teach, and a student sees the classes they joined.",
    ],
    features: [
      "Lecturers create classes, upload notes, post announcements and set assignments.",
      "Students enrol, submit work with or without a file, and see every grade and comment.",
      "Lecturers can see who has submitted, download the files and grade with feedback.",
      "Students rate each class anonymously, and lecturers see the results.",
      "Students keep a personal to-do list with priorities.",
    ],
    build: [
      "The React app talks to an Express API with token-based sign-in. Permissions are checked per class, so a lecturer can only change classes they own.",
      "API tests run against an in-memory database on every push, through GitHub Actions.",
    ],
    shots: [
      { file: "myclassroom-1", alt: "MyClassroom landing page: Your whole class, in one place" },
      {
        file: "myclassroom-2",
        alt: "Student dashboard listing three classes with times and rooms",
      },
      { file: "myclassroom-3", alt: "Lecturer dashboard with class management tools" },
      { file: "myclassroom-4", alt: "Pending assignments with due dates and submit buttons" },
    ],
    live: { url: "/demo/myclassroom/", label: "the demo" },
    code: "https://github.com/BredanNduko/Myclassroom",
  },
  {
    slug: "designforge",
    title: "DesignForge",
    tagline: "A design tool in the browser: pick a template, edit it on a canvas, export it.",
    kind: "Product",
    year: "2026",
    status: "Working. The demo saves designs in your browser.",
    role: "Full-stack developer",
    featured: true,
    stack: ["React", "TypeScript", "Konva", "Zustand", "Python", "FastAPI", "SQLite"],
    intro: [
      "DesignForge is for people who need a poster or a social post and don’t have a designer. You start from a template, change it on a canvas and download the result.",
      "Every design is stored as structured data, so the editor, the thumbnails and the exported file all draw from the same source.",
    ],
    features: [
      "Drag, resize, rotate and layer elements, with undo and redo, on a computer or a phone.",
      "Start from 12 templates, or from a blank canvas.",
      "Export to PNG, JPG or PDF.",
      "Save brand colours, fonts and logos in a brand kit.",
      "Generate designs, resize them and rewrite copy with AI, once a provider key is added.",
    ],
    build: [
      "The canvas uses Konva with React. A FastAPI backend handles accounts, saved designs and image uploads.",
      "AI requests go through the backend, so the provider key never reaches the browser.",
    ],
    shots: [
      {
        file: "designforge-1",
        alt: "DesignForge editor with a poster title selected on the canvas",
      },
      { file: "designforge-2", alt: "DesignForge template gallery" },
      { file: "designforge-3", alt: "Export dialog in the DesignForge editor" },
      { file: "designforge-4", alt: "Brand kit page with colours and fonts" },
    ],
    live: { url: "/demo/designforge/", label: "the demo" },
    code: "https://github.com/BredanNduko/artistic",
  },
  {
    slug: "wholessync",
    title: "WholesSync",
    tagline: "A wholesale electronics shop where the price drops as the order grows.",
    kind: "Product",
    year: "2026",
    status: "Working. Online payment is not connected.",
    role: "Full-stack developer",
    featured: true,
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker"],
    intro: [
      "WholesSync is a trade platform for shops that buy electronics in bulk. Buyers see stock and bulk prices in Kenyan shillings, and the business runs products and orders from an admin area.",
    ],
    features: [
      "Buyers browse stock, fill a cart and check out.",
      "Each product has a minimum quantity that unlocks its bulk price, and the saving is shown as you order.",
      "Admins manage products, stock and orders from their own dashboard.",
      "Low stock shows up on the admin dashboard.",
    ],
    build: [
      "An Express API with Prisma and PostgreSQL sits behind the React app. Sign-in is role-based, so buyers never reach the admin area.",
      "Stock is taken when an order is placed and returned if it is cancelled, in one database transaction, so two buyers can’t get the same last item.",
      "The whole stack starts with one Docker Compose command, and the repo includes Kubernetes manifests.",
    ],
    shots: [
      { file: "wholessync-1", alt: "WholesSync landing page: Bulk Electronics Trade Floor" },
      { file: "wholessync-2", alt: "Product cards showing unit price, bulk price and stock" },
      { file: "wholessync-3", alt: "WholesSync admin dashboard" },
    ],
    live: { url: "/demo/wholessync/", label: "the demo" },
    code: "https://github.com/BredanNduko/wholesync-electronics",
  },
  {
    slug: "pos",
    title: "POS",
    tagline: "A till for a small shop: sell, count stock, and see who still owes you.",
    kind: "Product",
    year: "2025 to 2026",
    status: "Working. The demo is a shop with sample stock.",
    role: "Full-stack developer",
    featured: true,
    stack: ["React", "Vite", "Python", "Django REST Framework", "SQLite"],
    intro: [
      "A till, a stock list and a credit book in one place, and every sale updates all three.",
      "Items look like the price labels on a shop shelf. Tap one to add it to the sale.",
    ],
    features: [
      "Sell for cash or on credit, with stock going down by itself.",
      "Record part payments and see how much of each debt is left.",
      "Get a warning when an item runs low.",
      "See today’s sales and profit, the last seven days, and download every sale as a CSV.",
    ],
    build: [
      "The Django API takes prices from the stock list, not from the browser, and refuses to sell more than there is.",
      "The layout is made for a phone on the counter as well as a computer.",
    ],
    shots: [
      { file: "pos-1", alt: "The till with shelf price labels and a sale being added up" },
      { file: "pos-2", alt: "Credit page showing two customers who still owe money" },
      { file: "pos-3", alt: "Reports with today’s sales and a chart of the last seven days" },
      { file: "pos-4", alt: "Stock list with prices, costs and low items marked" },
    ],
    live: { url: "/demo/pos/", label: "the demo" },
    code: "https://github.com/BredanNduko/POS",
  },
  {
    slug: "stalk-quil",
    title: "Stalk Quil",
    tagline: "A blog with its own writing desk, for people who like long reads.",
    kind: "Product",
    year: "2026",
    status: "Online with sample articles.",
    role: "Full-stack developer",
    stack: ["JavaScript", "Node.js", "Express", "PostgreSQL"],
    intro: [
      "Stalk Quil is a quiet place to read, with a separate admin panel for writing. The pages are plain JavaScript, with no framework.",
    ],
    features: [
      "Read by topic, search every article, and pick up related ones at the end.",
      "Write, preview, save drafts and publish from the admin panel.",
      "Give other writers their own accounts, and remove them again.",
    ],
    build: [
      "An Express server handles the pages, the API and picture uploads. Articles are cleaned before they are shown, so nobody can slip a script into a post.",
    ],
    shots: [
      { file: "stalk-quil-1", alt: "Stalk Quil front page with three featured articles" },
      { file: "stalk-quil-2", alt: "An article called On Writing Every Day" },
      { file: "stalk-quil-3", alt: "The admin panel listing published articles" },
    ],
    live: { url: "https://blog-bree.vercel.app/", label: "blog-bree.vercel.app" },
    code: "https://github.com/BredanNduko/blog--bree",
  },
  {
    slug: "detecto",
    title: "Detecto",
    tagline: "Finds and counts the people in a photo, and shows how sure it is.",
    kind: "Product",
    year: "2026",
    status: "Working. The demo runs the model on your device.",
    role: "Full-stack developer",
    stack: ["React", "Python", "FastAPI", "YOLOv8", "ONNX Runtime", "SQLite"],
    intro: [
      "Upload a photo and Detecto draws a box around each person, counts them and keeps a history of the results.",
      "In the demo, the same model runs inside your browser, so your photo never leaves your device.",
    ],
    features: [
      "See every box with its confidence, and choose how sure the model has to be.",
      "Compare results over time with charts and filters.",
      "Try it on 12 sample photos, from a bear to a full dinner table.",
    ],
    build: [
      "A FastAPI backend runs a pretrained YOLOv8 model. I checked it against 12 photos with 47 people in them: 79% of its boxes were right, and it found 57% of the people. Dense crowds are where it misses most.",
      "For the browser I converted the model to ONNX and halved its size.",
    ],
    shots: [
      { file: "detecto-1", alt: "Thirteen people counted around a dinner table" },
      { file: "detecto-2", alt: "History page with counts and confidence charts" },
    ],
    live: { url: "/demo/detecto/", label: "the demo" },
    code: "https://github.com/BredanNduko/detecto",
  },
  {
    slug: "social-network",
    title: "Social network",
    tagline: "Posts, groups, events and live chat, with control over who sees what.",
    kind: "Product",
    year: "2026",
    status: "Working. In the demo you can be any of four people.",
    role: "Developer in a team at Zone01 Kisumu",
    stack: ["Next.js", "React", "Go", "SQLite", "WebSockets", "Docker"],
    intro: [
      "A team project at Zone01 Kisumu. Each post can be public, for followers, or for a few people you choose, and private profiles decide who may follow them.",
    ],
    features: [
      "Follow people, or send a request when their profile is private.",
      "Start groups with their own posts, events and chat room.",
      "Chat one to one or in a group, with messages that arrive live.",
      "Answer follow and group requests from your notifications.",
    ],
    build: [
      "The API and the WebSocket server are written in Go with SQLite, and the pages in Next.js. Every rule about who can see a post is checked on the server.",
    ],
    shots: [
      { file: "social-network-1", alt: "A private chat between Alice and Bob" },
      { file: "social-network-2", alt: "Posts in the feed with comments open" },
      { file: "social-network-3", alt: "A group page showing an upcoming event" },
    ],
    live: { url: "/demo/social-network/", label: "the demo" },
    code: "https://github.com/BredanNduko/social-network-mockup",
  },
  {
    slug: "mathe",
    title: "Mathe",
    tagline: "Order a laundry pick-up, follow it, and get your clothes back clean.",
    kind: "Product",
    year: "2024 to 2026",
    status: "Working. The demo has sample orders.",
    role: "Developer. Started as a team project.",
    stack: ["React", "Vite", "Python", "Flask", "SQLAlchemy"],
    intro: [
      "Mathe connects households with the women who do laundry, ironing, alterations and other work at home. It began as a team project in 2024, and has since been rebuilt.",
    ],
    features: [
      "Customers order a pick-up and follow each step until delivery.",
      "People who want to work apply on the site, and the admin accepts them.",
      "The admin sets prices, assigns orders and sees the month’s income.",
      "Customers rate finished work, and good ratings show on the front page.",
    ],
    build: [
      "The React site talks to a Flask API with separate rights for customers and the admin.",
      "The clothes on the front page are drawn in code, and each one opens the service it stands for.",
    ],
    shots: [
      { file: "mathe-1", alt: "Mathe front page with clothes on a washing line" },
      { file: "mathe-2", alt: "Ordering a pick-up next to a list of current orders" },
      { file: "mathe-3", alt: "Admin page with income, ratings and new orders" },
    ],
    live: { url: "/demo/mathe/", label: "the demo" },
  },
  {
    slug: "gilead-springs",
    title: "Gilead Springs Foundation",
    tagline: "The website of a Kenyan foundation that supports recovery from addiction.",
    kind: "Nonprofit site",
    year: "2026",
    status: "Live",
    role: "Developer",
    featured: true,
    stack: ["React", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS", "Vercel"],
    intro: [
      "Gilead Springs Foundation helps people recover from addiction. Someone landing on this site may be looking for help right now, so WhatsApp and the rehabilitation centre are never more than a tap away.",
    ],
    features: [
      "A page explaining The Gilead Way, the foundation’s recovery model, step by step.",
      "The partner centre with photos, a map and directions.",
      "Event stories with a photo slideshow that works by keyboard.",
      "Team and impact pages, with online giving to follow.",
    ],
    build: [
      "Contact details and centre information live in configuration files, so a detail is changed in one place.",
      "Linting, type checks and a full build run on every pull request.",
    ],
    shots: [
      { file: "gilead-springs-1", alt: "Gilead Springs Foundation home page" },
      { file: "gilead-springs-2", alt: "The Gilead Way page" },
    ],
    live: { url: "https://www.gileadsprings.co.ke/", label: "gileadsprings.co.ke" },
  },
  {
    slug: "urban-hope-afrique",
    title: "Urban Hope Afrique",
    tagline:
      "A website and admin system for an initiative serving street-connected people in Nairobi.",
    kind: "Nonprofit site",
    year: "2026",
    status: "Preview online. Forms are not connected yet.",
    role: "Full-stack developer in a team of three",
    featured: true,
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Zod", "Supabase"],
    intro: [
      "Urban Hope Afrique offers rehabilitation, trade training and mentorship to street-connected people of every age. The site explains the work and gives volunteers and donors a way in.",
      "I do the full-stack work. One teammate designs the screens in Figma and another works on payments.",
    ],
    features: [
      "Public pages for programs, events, volunteering and donations.",
      "An admin area for applications, events, donations, messages and website content.",
      "Success stories are published only with the consent of the person in them.",
    ],
    build: [
      "Access rules are written in the database, so visitors can send a form but can never read submissions back.",
      "The app runs in a demo mode with sample data until the live database is connected.",
    ],
    shots: [
      {
        file: "urban-hope-1",
        alt: "Urban Hope Afrique home page with the Nairobi skyline at dusk",
      },
      { file: "urban-hope-2", alt: "Programs page: Skills people can live on" },
    ],
    live: { url: "https://urban-hope-afrique.vercel.app/", label: "urban-hope-afrique.vercel.app" },
  },
  {
    slug: "god-cra",
    title: "God’s Charity Relief Agency",
    tagline: "A website and staff dashboard for a Kenyan community relief agency.",
    kind: "Nonprofit site",
    year: "2026",
    status: "Landing page online. More pages to follow.",
    role: "Developer",
    stack: ["React", "TypeScript", "TanStack Router", "Tailwind CSS", "Supabase", "Vitest"],
    intro: [
      "God CRA works with communities in Kenya on water, learning and family support. The site introduces the agency, and a private dashboard helps staff handle requests.",
    ],
    features: [
      "A landing page covering the agency’s work and approach.",
      "Forms for requesting support, booking a visit and getting involved, built and ready to open.",
      "A staff dashboard to search, filter and export applications.",
    ],
    build: [
      "The site is static, and Supabase handles data and staff sign-in. Database rules decide who can read what.",
    ],
    shots: [{ file: "god-cra-1", alt: "God’s Charity Relief Agency home page" }],
    live: { url: "https://godcra.vercel.app/", label: "godcra.vercel.app" },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export type SmallProject = {
  title: string;
  detail: string;
  stack: string;
  code: string;
  live?: string;
};

const github = (repo: string) => `https://github.com/BredanNduko/${repo}`;

export const smallerProjects: SmallProject[] = [
  {
    title: "Guidely",
    detail: "Answers questions from a set of documents and shows the sources it used.",
    stack: "React, FastAPI, FAISS",
    code: github("guidely-ai-assitant"),
    live: "/demo/guidely/",
  },
  {
    title: "Tithe Easy",
    detail: "Works out a tithe, splits a budget and keeps the history.",
    stack: "Flutter",
    code: github("treebute"),
    live: "/demo/tithe-easy/",
  },
  {
    title: "Lem-in",
    detail: "Finds the fastest way to move ants through a maze, and shows them walking it.",
    stack: "Go",
    code: github("Lem-in"),
    live: "/demo/lem-in/",
  },
  {
    title: "net-cat",
    detail: "A group chat server for the terminal, built in a pair. The demo runs the real server.",
    stack: "Go",
    code: github("net-cat"),
    live: "/demo/net-cat/",
  },
  {
    title: "Go Reloaded",
    detail: "Corrects text that has editing commands written into it.",
    stack: "Go",
    code: github("text-editor"),
    live: "/demo/go-reloaded/",
  },
  {
    title: "Kura Safi",
    detail: "A ballot box where a changed vote is easy to spot. Vote, then try to cheat.",
    stack: "JavaScript, Web Crypto",
    code: github("kurasafi_test"),
    live: "/demo/kura-safi/",
  },
  {
    title: "Leave desk",
    detail: "Ask for time off, have a manager decide, and keep every balance right.",
    stack: "TypeScript",
    code: github("Leave-Management-system---test"),
    live: "/demo/leave/",
  },
  {
    title: "Forum",
    detail: "Posts, replies, likes and categories, built by a team of four at Zone01 Kisumu.",
    stack: "Go, SQLite",
    code: github("socialmedia-mockup"),
    live: "/demo/forum/",
  },
  {
    title: "This website",
    detail: "The site you’re reading. The code is open, so take a look at how it’s made.",
    stack: "React, TanStack Start",
    code: github("myportfolio"),
  },
];

/** Exercises, listed by name only. */
export const practice = [
  { title: "JavaScript exercises", url: github("JS-fundamentals") },
  { title: "Go exercises", url: github("Go-elementary-principles") },
  { title: "Python and data exercises", url: github("python-basics") },
  { title: "Java exercises", url: github("Java-fundamentalss") },
  { title: "Git exercises", url: github("git-commands") },
  { title: "Quad, shapes drawn in the terminal", url: github("Quad") },
  { title: "Quad checker", url: github("Quad-checker") },
  { title: "Road traffic simulation, a team exercise in Java", url: github("jrafic") },
  { title: "Findit, early web pages from 2023", url: github("Findit") },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length]!;
};
