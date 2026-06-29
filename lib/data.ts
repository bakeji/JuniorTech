// ─── Types ───────────────────────────────────────────────────────────────────

export type CourseLevel = "Basic" | "Advanced";

export type Student = {
  id: string;
  name: string;
  email: string;
  age: number;
  parentName: string;
  parentEmail: string;
  phone: string;
  avatar: string; // initials
  course: CourseLevel;
  enrolledDate: string;
  status: "Active" | "Completed" | "Suspended";
  progress: number; // 0-100
};

export type PaymentReceipt = {
  id: string;
  studentId: string;
  course: string;
  amount: number;
  currency: string;
  method: "Bank Transfer" | "Mobile Money";
  reference: string;
  date: string;
  status: "Confirmed" | "Pending" | "Failed";
};

export type ClassSession = {
  id: string;
  title: string;
  course: CourseLevel | "All";
  instructor: string;
  date: string; // ISO date
  time: string; // e.g. "4:00 PM"
  duration: string; // e.g. "1 hour"
  meetLink: string;
  status: "Upcoming" | "Live" | "Completed";
  recordingUrl?: string;
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  course: CourseLevel | "All";
  type: "PDF" | "Video" | "Slides" | "Link" | "Code";
  url: string;
  uploadedDate: string;
  month: 1 | 2 | 3;
};

// ─── Mock student (logged-in) ────────────────────────────────────────────────

export const currentStudent: Student = {
  id: "stu-001",
  name: "Chidi Okafor",
  email: "chidi@example.com",
  age: 14,
  parentName: "Mr. Emeka Okafor",
  parentEmail: "emeka@example.com",
  phone: "+234 801 234 5678",
  avatar: "CO",
  course: "Basic",
  enrolledDate: "2025-04-01",
  status: "Active",
  progress: 42,
};

// ─── Mock receipts ───────────────────────────────────────────────────────────

export const receipts: PaymentReceipt[] = [
  {
    id: "REC-2025-001",
    studentId: "stu-001",
    course: "Basic Web Development",
    amount: 149,
    currency: "USD",
    method: "Bank Transfer",
    reference: "TRF/2025/04/00823",
    date: "2025-04-01",
    status: "Confirmed",
  },
];

// ─── Mock class schedule ─────────────────────────────────────────────────────

export const classes: ClassSession[] = [
  {
    id: "cls-001",
    title: "HTML Structure & Semantic Tags",
    course: "Basic",
    instructor: "Kofi Asante",
    date: "2025-07-02",
    time: "4:00 PM",
    duration: "1.5 hours",
    meetLink: "https://meet.google.com/abc-defg-hij",
    status: "Upcoming",
  },
  {
    id: "cls-002",
    title: "CSS Selectors & Box Model",
    course: "Basic",
    instructor: "Kofi Asante",
    date: "2025-07-05",
    time: "4:00 PM",
    duration: "1.5 hours",
    meetLink: "https://meet.google.com/abc-defg-hij",
    status: "Upcoming",
  },
  {
    id: "cls-003",
    title: "Flexbox Deep Dive",
    course: "Basic",
    instructor: "Kofi Asante",
    date: "2025-06-28",
    time: "4:00 PM",
    duration: "1.5 hours",
    meetLink: "https://meet.google.com/abc-defg-hij",
    status: "Completed",
    recordingUrl: "https://example.com/recordings/cls-003",
  },
  {
    id: "cls-004",
    title: "Introduction to CSS Grid",
    course: "Basic",
    instructor: "Kofi Asante",
    date: "2025-06-25",
    time: "4:00 PM",
    duration: "1.5 hours",
    meetLink: "https://meet.google.com/abc-defg-hij",
    status: "Completed",
    recordingUrl: "https://example.com/recordings/cls-004",
  },
  {
    id: "cls-005",
    title: "Advanced React Patterns",
    course: "Advanced",
    instructor: "Ngozi Williams",
    date: "2025-07-02",
    time: "5:00 PM",
    duration: "1.5 hours",
    meetLink: "https://meet.google.com/xyz-uvwx-yz",
    status: "Upcoming",
  },
];

// ─── Mock resources ──────────────────────────────────────────────────────────

export const resources: Resource[] = [
  {
    id: "res-001",
    title: "HTML5 Cheat Sheet",
    description: "Quick reference for all HTML5 semantic tags and attributes.",
    course: "Basic",
    type: "PDF",
    url: "#",
    uploadedDate: "2025-04-05",
    month: 1,
  },
  {
    id: "res-002",
    title: "CSS Flexbox Guide",
    description: "Complete visual guide to understanding Flexbox layout.",
    course: "Basic",
    type: "PDF",
    url: "#",
    uploadedDate: "2025-04-12",
    month: 1,
  },
  {
    id: "res-003",
    title: "Month 1 Slides — HTML & CSS",
    description: "Presentation slides from all Month 1 sessions.",
    course: "Basic",
    type: "Slides",
    url: "#",
    uploadedDate: "2025-04-20",
    month: 1,
  },
  {
    id: "res-004",
    title: "JavaScript Starter Exercises",
    description: "15 beginner JS exercises to practise variables, loops and functions.",
    course: "Basic",
    type: "Code",
    url: "#",
    uploadedDate: "2025-05-03",
    month: 2,
  },
  {
    id: "res-005",
    title: "DOM Manipulation Video",
    description: "Recorded tutorial walking through DOM events and selectors.",
    course: "Basic",
    type: "Video",
    url: "#",
    uploadedDate: "2025-05-10",
    month: 2,
  },
  {
    id: "res-006",
    title: "MDN Web Docs",
    description: "The go-to reference for HTML, CSS and JavaScript documentation.",
    course: "All",
    type: "Link",
    url: "https://developer.mozilla.org",
    uploadedDate: "2025-04-01",
    month: 1,
  },
];

// ─── All students (admin) ────────────────────────────────────────────────────

export const allStudents: Student[] = [
  currentStudent,
  {
    id: "stu-002",
    name: "Temi Fashola",
    email: "temi@example.com",
    age: 16,
    parentName: "Mrs. Bola Fashola",
    parentEmail: "bola@example.com",
    phone: "+234 802 345 6789",
    avatar: "TF",
    course: "Advanced",
    enrolledDate: "2025-04-01",
    status: "Active",
    progress: 68,
  },
  {
    id: "stu-003",
    name: "Amara Diallo",
    email: "amara@example.com",
    age: 13,
    parentName: "Mr. Seun Diallo",
    parentEmail: "seun@example.com",
    phone: "+234 803 456 7890",
    avatar: "AD",
    course: "Basic",
    enrolledDate: "2025-04-01",
    status: "Active",
    progress: 35,
  },
  {
    id: "stu-004",
    name: "Kemi Adeyemi",
    email: "kemi@example.com",
    age: 15,
    parentName: "Dr. Femi Adeyemi",
    parentEmail: "femi@example.com",
    phone: "+234 804 567 8901",
    avatar: "KA",
    course: "Basic",
    enrolledDate: "2025-03-01",
    status: "Completed",
    progress: 100,
  },
  {
    id: "stu-005",
    name: "Dami Okonkwo",
    email: "dami@example.com",
    age: 14,
    parentName: "Mrs. Ngozi Okonkwo",
    parentEmail: "ngozi.o@example.com",
    phone: "+234 805 678 9012",
    avatar: "DO",
    course: "Advanced",
    enrolledDate: "2025-05-01",
    status: "Active",
    progress: 20,
  },
];

export const allPayments: PaymentReceipt[] = [
  ...receipts,
  {
    id: "REC-2025-002",
    studentId: "stu-002",
    course: "Advanced Web Development",
    amount: 249,
    currency: "USD",
    method: "Bank Transfer",
    reference: "TRF/2025/04/00831",
    date: "2025-04-01",
    status: "Confirmed",
  },
  {
    id: "REC-2025-003",
    studentId: "stu-003",
    course: "Basic Web Development",
    amount: 149,
    currency: "USD",
    method: "Mobile Money",
    reference: "MM/2025/04/00412",
    date: "2025-04-01",
    status: "Confirmed",
  },
  {
    id: "REC-2025-004",
    studentId: "stu-004",
    course: "Basic Web Development",
    amount: 149,
    currency: "USD",
    method: "Bank Transfer",
    reference: "TRF/2025/03/00209",
    date: "2025-03-01",
    status: "Confirmed",
  },
  {
    id: "REC-2025-005",
    studentId: "stu-005",
    course: "Advanced Web Development",
    amount: 249,
    currency: "USD",
    method: "Mobile Money",
    reference: "MM/2025/05/00178",
    date: "2025-05-01",
    status: "Pending",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getStudentById(id: string) {
  return allStudents.find((s) => s.id === id);
}

export function getStudentPayments(studentId: string) {
  return allPayments.filter((p) => p.studentId === studentId);
}

export function getClassesForCourse(course: CourseLevel) {
  return classes.filter((c) => c.course === course || c.course === "All");
}

export function getResourcesForCourse(course: CourseLevel) {
  return resources.filter((r) => r.course === course || r.course === "All");
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatCurrency(amount: number, currency: string) {
  return `${currency} $${amount.toLocaleString()}`;
}
