/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   ===================================================================== */

export const profile = {
  name: "Sahithi Bommideni",
  first: "Sahithi",
  role: "B.Tech CSE Student",
  stack: ["Python", "C", "HTML & CSS", "Make.com", "MS Office"],
  location: "Peddapalli, Telangana, India",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "Detail-oriented and analytical CSE undergraduate with problem-solving skills, digital documentation and data handling experience, and workflow automation through academic projects.",
  links: {
    github: "",
    linkedin: "",
    email: "sahithibommideni@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "",
  title: "Sahithi Bommideni · B.Tech CSE Student",
  description:
    "Portfolio of Sahithi Bommideni, a B.Tech CSE student focused on workflow automation, digital documentation, and problem solving.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Sahithi",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to entry-level roles",
  headline: "Detail-oriented CSE student building clear workflows.",
  work: {
    heading: "One academic project built end to end.",
    intro: "Workflow automation for student grievances, designed and tested at JNTUH UCE Manthani.",
  },
  projects: {
    heading: "Academic project work.",
    moreTitle: "",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I work with.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé book, or copy my email card.",
  deskNote: "Open to entry-level Government / SSC positions",
  deskNoteSmall: "Peddapalli · Telangana",
  photoCaption: "Peddapalli, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "I am a B.Tech CSE undergraduate at JNTUH UCE Manthani (2024–2028) with a 7.10 CGPA and a foundation in computer fundamentals and MS Office.",
    "Through academic work and workshops, I focus on workflow automation, digital documentation, and data handling while preparing for entry-level Government and SSC roles.",
  ],
  values: [
    "Keep records structured, accurate, and easy to track.",
    "Automate repetitive steps to reduce manual delays.",
    "Communicate clearly in spoken and written English.",
    "Manage time carefully and collaborate well in a team.",
  ],
  /** Set to "" to hide */
  award: "",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "cgpa", value: "7.10 / 10" },
    { key: "workshops", value: "2 attended" },
    { key: "projects", value: "1 automated" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "9.8 / 10", label: "Class 10 (SSC) GPA" },
  { value: "81.3%", label: "Intermediate (MPC)" },
  { value: "7.10", label: "current B.Tech CGPA" },
  { value: "3", label: "languages spoken" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "complaint-workflow",
    tag: "Workflow Automation",
    title: "Student Complaint Management System",
    summary: "An automated Make.com workflow at JNTUH UCE Manthani (2026) to track and manage student grievances.",
    problem: "Student grievances were handled manually, causing delays and poor record-keeping.",
    approach: [
      "Designed and automated a digital workflow in Make.com to streamline, track, and manage grievances",
      "Implemented automatic notifications to eliminate manual administrative delays",
      "Tested and optimised the system for accuracy, data consistency, and responsiveness",
    ],
    result: [
      { value: "Auto", label: "notifications" },
      { value: "Structured", label: "record-keeping" },
      { value: "Consistent", label: "data & tracking" },
    ],
    stack: ["Make.com", "Digital Documentation", "Data Handling"],
    diagram: [
      { label: "Complaint submitted", kind: "in" },
      { label: "Make.com workflow", kind: "aws" },
      { label: "Tracking record", kind: "db" },
      { label: "Auto notification", kind: "ai" },
      { label: "Resolved", kind: "out" },
    ],
  },
];

/** First entry = your current/main focus. The rest = earlier education. */
export const experience = [
  {
    role: "B.Tech in Computer Science & Engineering",
    company: "JNTUH UCE Manthani",
    period: "2024 – Present (Exp. 2028)",
    place: "Manthani, Telangana",
    points: [
      "Current CGPA: 7.10 / 10.0",
      "Focus: Computer Fundamentals & Problem Solving",
      "Technical Communication & Analytical Thinking",
      "Generative AI & Data Science Workshop (2026)",
      "Robotics in Academics Workshop (2026)",
    ],
  },
  {
    role: "Class 12 / Intermediate (MPC)",
    company: "Intermediate Education",
    period: "2022 – 2024",
    place: "Telangana",
    points: ["Percentage: 81.3%"],
  },
  {
    role: "Class 10 (SSC)",
    company: "Secondary School",
    period: "2022",
    place: "Telangana",
    points: ["GPA: 9.8 / 10.0"],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "Student Complaint Management System",
    tag: "Academic · Workflow Automation",
    description:
      "Automated student grievance workflow built in Make.com at JNTUH UCE Manthani to track complaints, send automatic notifications, and keep structured records.",
    stack: ["Make.com", "Digital Documentation", "Data Handling"],
    repo: "",
    live: "",
    image: "/images/project-sample.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Sahithi Bommideni", sub: "B.Tech CSE Student", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Academic workflow project", color: "#8a6420" },
  projects: { title: "Projects", sub: "Academic automation", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Get in touch", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2022", title: "SSC completed", place: "Class 10 · 9.8 GPA", text: "Completed secondary schooling with a 9.8 / 10 GPA.", tag: "Education" },
  { year: "2022", title: "Started Intermediate (MPC)", place: "2022 – 2024 · 81.3%", text: "Completed Intermediate in Mathematics, Physics, and Chemistry.", tag: "Education" },
  { year: "2024", title: "Joined B.Tech CSE", place: "JNTUH UCE Manthani", text: "Undergraduate in Computer Science & Engineering (CGPA 7.10).", tag: "Undergraduate" },
  { year: "2026", title: "Generative AI & Data Science", place: "JNTUH UCE Manthani", text: "Attended the National-Level Workshop on Generative AI and Data Science.", tag: "Workshop" },
  { year: "2026", title: "Robotics in Academics", place: "Certificate of Participation", text: "Completed the Robotics in Academics Workshop.", tag: "Workshop" },
  { year: "2026", title: "Complaint Management System", place: "JNTUH UCE Manthani", text: "Designed and automated a Make.com grievance workflow.", tag: "Project" },
  { year: "Next", title: "Entry-level roles", place: "Government / SSC positions", text: "Seeking roles supporting administrative operations and public service.", tag: "Open to work" },
];

export const moreRepos: { name: string; note: string }[] = [];

export const skills = [
  { group: "Administrative & Computer", items: ["MS Office", "Computer Fundamentals", "Data Organization", "Digital Documentation"] },
  { group: "Programming", items: ["C", "Python", "HTML & CSS"] },
  { group: "Automation", items: ["Make.com workflows"] },
  { group: "Communication", items: ["Spoken & Written English", "Public Speaking", "Grammar & Composition"] },
  { group: "Aptitude & Soft Skills", items: ["Logical & Analytical Thinking", "Problem Solving", "Time Management", "Team Collaboration"] },
];
