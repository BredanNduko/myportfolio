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
  live?: { url: string; label: string };
  code?: string;
};

export const projects: Project[] = [
  {
    slug: "myclassroom",
    title: "MyClassroom",
    tagline: "One place for a lecturer and a class to share notes, set work and give grades.",
    kind: "Product",
    year: "2026",
    status: "Working. Code is public.",
    role: "Full-stack developer",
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
    code: "https://github.com/BredanNduko/Myclassroom",
  },
  {
    slug: "designforge",
    title: "DesignForge",
    tagline: "A design tool in the browser: pick a template, edit it on a canvas, export it.",
    kind: "Product",
    year: "2026",
    status: "Working. Code is public.",
    role: "Full-stack developer",
    stack: ["React", "TypeScript", "Konva", "Zustand", "Python", "FastAPI", "SQLite"],
    intro: [
      "DesignForge is for people who need a poster or a social post and don’t have a designer. You start from a template, change it on a canvas and download the result.",
      "Every design is stored as structured data, so the editor, the thumbnails and the exported file all draw from the same source.",
    ],
    features: [
      "Drag, resize, rotate and layer elements, with undo and redo.",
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
    code: "https://github.com/BredanNduko/artistic",
  },
  {
    slug: "wholessync",
    title: "WholesSync",
    tagline: "A wholesale electronics shop where the price drops as the order grows.",
    kind: "Product",
    year: "2026",
    status: "Prototype. Payments are not connected yet.",
    role: "Full-stack developer",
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
      "The whole stack starts with one Docker Compose command, and the repo includes Kubernetes manifests.",
    ],
    shots: [
      { file: "wholessync-1", alt: "WholesSync landing page: Bulk Electronics Trade Floor" },
      { file: "wholessync-2", alt: "Product cards showing unit price, bulk price and stock" },
      { file: "wholessync-3", alt: "WholesSync admin dashboard" },
    ],
    code: "https://github.com/BredanNduko/wholesync-electronics",
  },
  {
    slug: "gilead-springs",
    title: "Gilead Springs Foundation",
    tagline: "The website of a Kenyan foundation that supports recovery from addiction.",
    kind: "Nonprofit site",
    year: "2026",
    status: "Live",
    role: "Developer",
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

export type SmallProject = {
  title: string;
  detail: string;
  stack: string;
  code: string;
  live?: string;
};

export const smallerProjects: SmallProject[] = [
  {
    title: "This website",
    detail: "The site you’re reading. The code is open, so take a look at how it’s made.",
    stack: "React, TanStack Start",
    code: "https://github.com/BredanNduko/myportfolio",
    live: "https://bredan-nduko.vercel.app",
  },
  {
    title: "Guidely",
    detail: "Answers questions from a set of documents and shows the sources it used.",
    stack: "React, FastAPI, FAISS",
    code: "https://github.com/BredanNduko/guidely-ai-assitant",
  },
  {
    title: "Detecto",
    detail: "Finds the people in a photo, draws a box around each one and keeps a history.",
    stack: "React, FastAPI, YOLO",
    code: "https://github.com/BredanNduko/detecto",
  },
  {
    title: "Social network",
    detail: "Profiles, posts, groups and real-time chat over WebSockets.",
    stack: "Next.js, Go, SQLite",
    code: "https://github.com/BredanNduko/social-network-mockup",
  },
  {
    title: "Tithe Easy",
    detail: "Works out a tithe, splits a budget and keeps the history.",
    stack: "Flutter",
    code: "https://github.com/BredanNduko/treebute",
  },
  {
    title: "net-cat",
    detail: "A group chat server for the terminal that handles up to ten people at once.",
    stack: "Go",
    code: "https://github.com/BredanNduko/net-cat",
  },
  {
    title: "Lem-in",
    detail: "Finds the fastest way to move ants through a maze of rooms and tunnels.",
    stack: "Go",
    code: "https://github.com/BredanNduko/Lem-in",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length]!;
};
