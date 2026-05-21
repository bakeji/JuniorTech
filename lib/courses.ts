export type Course = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  level: "Basic" | "Advanced";
  ageRange: string;
  duration: string;
  price: string;
  topics: string[];
  color: string;
  bgColor: string;
  borderColor: string;
  icon: string;
  btnLabel: string;
  modules: { month: string; title: string; lessons: string[] }[];
  outcomes: string[];
  requirements: string[];
};

export const courses: Course[] = [
  {
    id: "basic-web-dev",
    slug: "basic-web-dev",
    title: "Basic Web Development",
    subtitle: "Start Strong",
    tagline: "Go from zero to building real websites — HTML, CSS & JavaScript made fun for beginners.",
    level: "Basic",
    ageRange: "10–16",
    duration: "3 Months",
    price: "₦150,000",
    topics: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "DOM", "Git Basics"],
    color: "#2B7FE8",
    bgColor: "rgba(43,127,232,0.12)",
    borderColor: "rgba(43,127,232,0.35)",
    icon: "</>",
    btnLabel: "Enroll — Basic",
    modules: [
      {
        month: "Month 1",
        title: "HTML & CSS Foundations",
        lessons: [
          "What is the web? How browsers work",
          "HTML5 tags, structure & semantic elements",
          "CSS selectors, colors, fonts & spacing",
          "Flexbox & Grid layout systems",
          "Build your first web page project",
        ],
      },
      {
        month: "Month 2",
        title: "JavaScript Basics",
        lessons: [
          "Variables, data types & operators",
          "Conditionals, loops & functions",
          "DOM manipulation — make things interactive",
          "Events: clicks, inputs, animations",
          "Mini-project: interactive quiz app",
        ],
      },
      {
        month: "Month 3",
        title: "Real Projects & Launch",
        lessons: [
          "Responsive design & mobile-first layouts",
          "Version control with Git & GitHub",
          "Build a personal portfolio website",
          "Debugging & browser developer tools",
          "Capstone: present your website live",
        ],
      },
    ],
    outcomes: [
      "Build responsive websites from scratch",
      "Write clean HTML, CSS & JavaScript",
      "Make interactive web pages",
      "Use Git to save and share your work",
      "Launch a real portfolio online",
      "Ready to move on to the Advanced course",
    ],
    requirements: [
      "No coding experience needed at all",
      "A laptop or desktop computer",
      "Reliable internet connection",
      "Ages 10–16 (parent consent required)",
    ],
  },
  {
    id: "advanced-web-dev",
    slug: "advanced-web-dev",
    title: "Advanced Web Development",
    subtitle: "Build Beyond",
    tagline: "Level up with advanced JS, Tailwind CSS, React & Next.js — build real-world apps.",
    level: "Advanced",
    ageRange: "13–16",
    duration: "3 Months",
    price: "₦250,000",
    topics: ["Advanced JS", "Tailwind CSS", "React", "Next.js", "TypeScript", "APIs"],
    color: "#F5A623",
    bgColor: "rgba(245,166,35,0.12)",
    borderColor: "rgba(245,166,35,0.35)",
    icon: "JS",
    btnLabel: "Enroll — Advanced",
    modules: [
      {
        month: "Month 1",
        title: "Advanced JS & Tailwind CSS",
        lessons: [
          "ES6+: arrow functions, destructuring, spread",
          "Async/await, Promises & APIs",
          "Tailwind CSS utility-first workflow",
          "Build polished UIs with Tailwind components",
          "Project: styled landing page",
        ],
      },
      {
        month: "Month 2",
        title: "React — The Big Leap",
        lessons: [
          "What is React? Components & JSX",
          "useState, useEffect & hooks",
          "Props, state management & data flow",
          "React Router & multi-page apps",
          "Project: full React web app",
        ],
      },
      {
        month: "Month 3",
        title: "Next.js & Go Live",
        lessons: [
          "Next.js App Router & file-based routing",
          "Server & client components explained",
          "Fetching data: SSR, SSG & APIs",
          "Deploy to Vercel — go live!",
          "Capstone: full-stack Next.js app",
        ],
      },
    ],
    outcomes: [
      "Write advanced, modern JavaScript",
      "Build stunning UIs with Tailwind CSS",
      "Develop full React applications",
      "Build & deploy Next.js web apps",
      "Understand server-side rendering & SEO",
      "Portfolio-ready for the tech industry",
    ],
    requirements: [
      "Completed Basic Web Development (or equivalent knowledge)",
      "Comfortable with HTML, CSS & basic JavaScript",
      "A laptop with Node.js installed",
      "Ages 13–16 recommended",
    ],
  },
];

export type CoachingPlan = {
  id: string;
  title: string;
  description: string;
  sessions: string;
  duration: string;
  price: string;
  perks: string[];
  highlight: boolean;
};

export const coachingPlans: CoachingPlan[] = [
  // {
  //   id: "starter",
  //   title: "Starter Coaching",
  //   description: "Perfect for getting unstuck and building confidence in a specific topic.",
  //   sessions: "4 Sessions",
  //   duration: "1 Month",
  //   price: "₦100,000",
  //   perks: [
  //     "4 × 1-hour 1-on-1 sessions",
  //     "Dedicated instructor",
  //     "Personalised learning plan",
  //     "Session recordings",
  //     "Homework & exercises",
  //   ],
  //   highlight: false,
  // },
  {
    id: "basic",
    title: " Basic Intensive Coaching",
    description: "Deep-dive mentorship with weekly sessions and project guidance for serious progress.",
    sessions: "24 Sessions",
    duration: "3 Months",
    price: "₦200,000",
    perks: [
      "12 × 2-hours 1-on-1 sessions",
      "Dedicated expert instructor",
      "Full personalised curriculum",
      "Code review every session",
      "Session recordings",
      "Priority email/chat support",
      "Capstone project mentorship",
    ],
    highlight: true,
  },
  {
    id: "sprint",
    title: "Advanced Coaching",
    description: "Targeted courses to master Advanced web development",
    sessions: "36 Sessions",
    duration: "3 months",
    price: "₦300,000",
    perks: [
      "2-hours 1-on-1 sessions",
      "Tailored exercises",
      "Session recording",
      "Code review every session",
      "Priority email/chat support",
      "Capstone project mentorship",
    ],
    highlight: false,
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}
