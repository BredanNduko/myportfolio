type Photo = { src: string; alt: string };

export const profile = {
  name: "Bredan Nduko",
  role: "Full-stack developer",
  location: "Nairobi, Kenya",
  email: "ndukobredan@gmail.com",
  github: "https://github.com/BredanNduko",
  linkedin: "https://www.linkedin.com/in/bredannduko/",
  cv: "/Bredan_Nduko_CV.pdf",
  /** This site is open source. */
  source: "https://github.com/BredanNduko/myportfolio",
  siteUrl: "https://bredan-nduko.vercel.app",
  /**
   * Portrait for the hero and the about page. Put the file in /public and set, for example:
   * { src: "/bredan.webp", alt: "Bredan Nduko" }
   * While this is null the hero shows recent project screens instead.
   */
  photo: null as Photo | null,
};

export const facts = [
  { title: "React and TypeScript", detail: "Strongest tools" },
  { title: "Zone01 Kisumu", detail: "In training since February 2026" },
  { title: "Business and IT degree", detail: "Kabarak University, 2024" },
  { title: "Open to work", detail: "Remote, or in Nairobi" },
];

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Go", "PHP", "SQL", "HTML5", "CSS3"],
  },
  { group: "Frontend", items: ["React", "Next.js", "Vue.js", "Tailwind CSS", "Vite"] },
  {
    group: "Backend",
    items: ["Node.js", "Express", "FastAPI", "Laravel", "REST APIs", "JWT authentication"],
  },
  { group: "Databases", items: ["PostgreSQL", "SQLite", "MySQL", "MongoDB", "Prisma"] },
  {
    group: "Tools",
    items: ["Git", "GitHub Actions", "Docker", "Linux", "Vercel", "Render", "Automated testing"],
  },
];

export type Stop = {
  when: string;
  where: string;
  what: string;
  place?: string;
  points: string[];
};

/** Oldest first: this is drawn as a route, ending where Bredan is now. */
export const journey: Stop[] = [
  {
    when: "2020 to 2024",
    where: "Kabarak University",
    what: "Bachelor of Business and Information Technology",
    points: [],
  },
  {
    when: "May to Aug 2024",
    where: "CIC Insurance",
    what: "Bancassurance intern",
    points: ["Supported policy administration, customer service and compliance processes."],
  },
  {
    when: "Jan to Apr 2025",
    where: "CIC SACCO",
    what: "Assurance officer",
    points: [
      "Supported digital insurance and financial systems, workflow improvements and operational reporting.",
      "Helped troubleshoot operational issues affecting digital processes.",
    ],
  },
  {
    when: "Apr 2025 to Jan 2026",
    where: "Cliffside Motari Academy",
    what: "ICT consultant and ICT teacher",
    place: "Kisii",
    points: [
      "Managed the school’s information systems and network, and resolved technical faults.",
      "Taught ICT and advised the school on digital learning tools.",
      "Worked with staff to identify what they needed and put practical solutions in place.",
    ],
  },
  {
    when: "Feb 2026 to now",
    where: "Zone01 Kisumu",
    what: "Software development trainee",
    place: "Kisumu",
    points: [
      "Build full-stack applications in JavaScript, Go and SQL through project-based training.",
      "Debug and test applications, and work with other developers using Git.",
    ],
  },
];
