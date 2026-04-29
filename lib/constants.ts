export const SITE_URL = "https://bridgewaylanguages.com";

export const WHATSAPP_NUMBER = "923191982233";
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_INQUIRY = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello!%20I'm%20interested%20in%20learning%20German%20at%20BridgeWay.%20Can%20you%20tell%20me%20more%3F`;

export const NAV_LINKS = [
  { label: "Courses", href: "#courses" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#how" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const STATS = [
  { number: "500", suffix: "+", label: "Students Taught" },
  { number: "6", suffix: "", label: "Course Levels (A1–B2)" },
  { number: "95", suffix: "%", label: "Exam Pass Rate" },
  { number: "3", suffix: "", label: "Learning Formats" },
];

export type Course = {
  level: string;
  name: string;
  description: string;
  tags: string[];
  featured?: boolean;
  accentClass?: string;
};

export const COURSES: Course[] = [
  {
    level: "Level A1",
    name: "Complete Beginner",
    description:
      "Zero German required. Learn greetings, numbers, basic grammar, and everyday vocabulary. Build a strong foundation from day one.",
    tags: ["Beginner Friendly", "Grammar Basics", "Speaking Focus"],
  },
  {
    level: "Level A2",
    name: "Elementary",
    description:
      "Expand vocabulary, hold simple conversations, and handle daily situations. Step two on your journey to fluency.",
    tags: ["Daily Conversations", "Listening Skills", "Writing Basics"],
  },
  {
    level: "Level B1",
    name: "Intermediate",
    description:
      "Communicate confidently in most everyday situations. Understand main points of clear standard input. Key milestone for most learners.",
    tags: ["Workplace German", "Complex Grammar", "Goethe B1 Prep"],
    featured: true,
  },
  {
    level: "Level B2",
    name: "Upper Intermediate",
    description:
      "Handle complex texts, express ideas fluently, and argue your point clearly. Opens doors to German universities and jobs abroad.",
    tags: ["Academic German", "Professional Use", "Goethe B2 Prep"],
  },
  {
    level: "Exam Prep",
    name: "Goethe / TELC / TestDaF",
    description:
      "Intensive preparation for official German language exams. Mock tests, timed practice, and exam-specific strategies to maximize your score.",
    tags: ["Mock Exams", "All 4 Skills", "Certification"],
    accentClass: "exam",
  },
  {
    level: "Online & Recorded",
    name: "Learn From Anywhere",
    description:
      "Live Zoom sessions or self-paced recorded lessons. Study from Lahore, Karachi, or anywhere in the world — same quality, your schedule.",
    tags: ["Live Online", "Recorded", "Flexible Hours"],
    accentClass: "online",
  },
];

export const WHY_FEATURES = [
  {
    icon: "🎯",
    title: "Goal-Oriented Learning",
    description:
      "Every lesson is mapped to a clear outcome — pass your Goethe exam, land a job, or move abroad. No wasted hours.",
  },
  {
    icon: "👩‍🏫",
    title: "Expert Instruction",
    description:
      "Taught by a certified German language specialist with deep experience in Pakistani learners' needs and challenges.",
  },
  {
    icon: "🖥️",
    title: "Flexible Formats",
    description:
      "Choose in-person in Attock, live online classes, or self-paced recorded courses — learning that fits your life.",
  },
  {
    icon: "📋",
    title: "Exam-Ready Curriculum",
    description:
      "Our syllabus is built around Goethe, TELC, and TestDaF requirements. You'll walk into the exam room confident.",
  },
];

export const HOW_STEPS = [
  {
    number: "01",
    icon: "💬",
    title: "Send Us a Message",
    description:
      "Message us on WhatsApp. Tell us your current German level, your goal, and when you want to start. We'll reply within hours.",
  },
  {
    number: "02",
    icon: "🎓",
    title: "Choose Your Course",
    description:
      "We'll recommend the right level and format for you — in-person in Attock, live online, or self-paced. You choose what works.",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Start Learning",
    description:
      "Join your first class and begin your German journey. Track progress level by level — from A1 all the way to B2 and beyond.",
  },
];

export const TESTIMONIALS = [
  {
    initials: "AK",
    name: "Ahmed Khan",
    level: "Goethe B1 Certified · Attock",
    quote:
      "I passed my Goethe B1 exam on the first attempt. The exam preparation here is genuinely different — structured, focused, and effective.",
    stars: 5,
  },
  {
    initials: "SF",
    name: "Sara Fatima",
    level: "B2 Student · Online Class",
    quote:
      "I was working full-time but the online classes fit perfectly around my schedule. The teacher explains everything clearly, even complex grammar.",
    stars: 5,
  },
  {
    initials: "UB",
    name: "Usman Baig",
    level: "A1 to B2 Journey · Attock",
    quote:
      "Started from zero at A1. Now I'm at B2 and preparing to apply for a visa. BridgeWay genuinely changed my future. Worth every rupee.",
    stars: 5,
  },
];

export const FAQ_ITEMS = [
  {
    question: "Do I need any prior German knowledge to join?",
    answer:
      "No. Our A1 course is designed for complete beginners — no German required. Just bring willingness to learn and we handle the rest.",
  },
  {
    question: "Are classes available online?",
    answer:
      "Yes. We offer live online classes via Zoom and self-paced recorded courses. You can learn from anywhere in Pakistan or abroad.",
  },
  {
    question: "How long does it take to complete one level?",
    answer:
      "Typically 2–3 months per level depending on class frequency and individual pace. Regular attendance and home practice significantly speed up progress.",
  },
  {
    question: "Do you prepare students for Goethe / TELC exams?",
    answer:
      "Yes. We have a dedicated exam preparation track covering all four skills — reading, writing, listening, and speaking — with mock tests and timed practice.",
  },
  {
    question: "How do I enroll and what are the fees?",
    answer:
      "Simply message us on WhatsApp. We'll discuss your goals, recommend the right course, and share all fee details personally. No hidden charges.",
  },
  {
    question: "Is BridgeWay only in Attock or available elsewhere?",
    answer:
      "Our physical institute is in Attock City, Punjab. However, all courses are also available online — so students from across Pakistan and abroad can join.",
  },
];

export const LEVEL_PILLS = [
  "A1 Beginner",
  "A2 Elementary",
  "B1 Intermediate",
  "B2 Upper-Int.",
  "Exam Prep",
  "Online",
];

export const FOOTER_LINKS = {
  courses: [
    { label: "A1 — Beginner", href: "#courses" },
    { label: "A2 — Elementary", href: "#courses" },
    { label: "B1 — Intermediate", href: "#courses" },
    { label: "B2 — Upper Int.", href: "#courses" },
    { label: "Exam Preparation", href: "#courses" },
    { label: "Online Classes", href: "#courses" },
  ],
  institute: [
    { label: "About BridgeWay", href: "#about" },
    { label: "How It Works", href: "#how" },
    { label: "Student Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],
  contact: [
    { label: "WhatsApp Us", href: WHATSAPP_BASE },
    { label: "Free Consultation", href: "#contact" },
    { label: "Attock City, Punjab", href: "#" },
  ],
};

export const FOOTER_COPYRIGHT =
  "© 2025 BridgeWay German Language Institute · Attock, Pakistan";
