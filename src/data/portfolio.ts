import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Braces,
  Code2,
  Wrench,
} from "lucide-react";

export const profile = {
  name: "Aruthra V.S.",
  title: "MCA Candidate | Data Analyst | Technology Enthusiast",
  tagline: ["Turning data into decisions.", "Turning ideas into digital experiences."],
  intro:
    "I'm Aruthra V.S., an MCA student passionate about data analytics, software development and emerging technologies. I enjoy transforming raw data, ideas and real-world problems into meaningful digital solutions.",
  github: "https://github.com/aruthra03v30",
  linkedin: "https://www.linkedin.com/in/v-s-aruthra-b262822a6",
  email: "aruthra03v30@gmail.com",
};

export const heroSkills = [
  { label: "Data Analytics", value: 90 },
  { label: "SQL", value: 85 },
  { label: "Power BI", value: 85 },
  { label: "Java", value: 80 },
  { label: "React", value: 70 },
];

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Achievements", id: "achievements" },
  { label: "Contact", id: "contact" },
];

export const highlights = [
  { title: "MCA", detail: "Shrimati Indira Gandhi College" },
  { title: "B.Sc. Computer Science", detail: "81% aggregate" },
  { title: "Data Analytics Internships", detail: "Hands-on industry experience" },
  { title: "AI & Technology Enthusiast", detail: "Always exploring what's next" },
];

export const stats = [
  { value: 81, suffix: "%", label: "Bachelor's Percentage" },
  { value: 3, suffix: "+", label: "Projects" },
  { value: 2, suffix: "+", label: "Data Analytics Internships" },
  { value: 10, suffix: "+", label: "Certifications & Achievements" },
];

export const skillGroups: {
  title: string;
  icon: LucideIcon;
  items: string[];
}[] = [
  {
    title: "Data Analytics",
    icon: BarChart3,
    items: ["Power BI", "SQL", "Microsoft Excel", "Data Visualization", "Data Analysis"],
  },
  { title: "Programming", icon: Braces, items: ["Java", "JavaScript", "Python"] },
  {
    title: "Development",
    icon: Code2,
    items: ["React", "HTML", "CSS", "Responsive Web Design"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    items: ["GitHub", "VS Code", "Generative AI", "Machine Learning Fundamentals"],
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  tech: string[];
  github?: string;
  problem: string;
  solution: string;
  features: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    id: "sales-performance",
    name: "Sales Performance Analysis",
    description:
      "An analytical project focused on identifying sales trends, performance patterns and actionable business insights through data visualization.",
    tech: ["Power BI", "Excel", "Data Analytics"],
    github: "https://github.com/aruthra03v30/Sales_Performance_Analysis.git",
    problem:
      "Raw sales records were scattered across spreadsheets, making it hard to see which regions, products and periods actually drove revenue.",
    solution:
      "Cleaned and modelled the sales data, then built an interactive Power BI report with drill-downs across region, product and time.",
    features: [
      "Cleaned and structured sales dataset",
      "Trend and seasonality views",
      "Region and product performance comparison",
      "Interactive filters and drill-downs",
    ],
    outcome:
      "A single report that surfaces sales trends and performance gaps at a glance instead of manual spreadsheet review.",
  },
  {
    id: "traffic-analysis",
    name: "Traffic Analysis Report",
    description:
      "A data analysis project designed to study traffic patterns and transform raw information into meaningful insights.",
    tech: ["Data Analytics", "Power BI", "Visualization"],
    github: "https://github.com/aruthra03v30/traffic-analysis-report.git",
    problem:
      "Traffic data on its own says very little about when and where congestion actually builds up.",
    solution:
      "Aggregated the raw records into time-based and location-based views, then visualised the patterns in a structured report.",
    features: [
      "Peak-hour and volume analysis",
      "Location-wise comparison",
      "Clear visual storytelling of findings",
      "Reusable report structure",
    ],
    outcome:
      "A readable report that turns raw traffic counts into patterns a non-technical reader can follow.",
  },
  {
    id: "customer-behavior",
    name: "Customer Behavior Analysis",
    description:
      "An analytical project focused on understanding customer behavior, trends and patterns to support data-driven decisions.",
    tech: ["Data Analytics", "SQL", "Visualization"],
    github: "https://github.com/aruthra03v30/Customer-Behavior-Analysis.git",
    problem:
      "Understanding who customers are and how they behave requires joining and querying data rather than reading it row by row.",
    solution:
      "Used SQL to segment and aggregate customer data, then visualised the behavioural patterns that stood out.",
    features: [
      "SQL-based segmentation queries",
      "Purchase and engagement pattern analysis",
      "Visual summaries of key segments",
      "Insight notes for decision support",
    ],
    outcome:
      "Clear behavioural segments that make customer trends actionable for decision making.",
  },
  {
    id: "spherehire-ai",
    name: "SphereHire AI",
    description:
      "An intelligent recruitment platform concept combining AI-powered resume analysis, ATS scoring, skill suggestions, mock interviews and recruitment analytics.",
    tech: ["AI", "React", "MongoDB", "Recruitment Technology"],
    problem:
      "Candidates rarely know why their resume is filtered out, and recruiters spend hours on manual screening.",
    solution:
      "A concept platform that scores resumes against a role, suggests missing skills, runs mock interviews and reports recruitment analytics.",
    features: [
      "AI resume analysis and ATS scoring",
      "Skill gap suggestions",
      "Mock interview practice",
      "Recruitment analytics dashboard",
    ],
    outcome:
      "In-progress concept: the product design and feature set are defined, implementation is ongoing.",
  },
  {
    id: "researchhub-ai",
    name: "ResearchHub AI",
    description:
      "An AI-powered research platform concept designed to help students and researchers discover, organize and work with academic information more efficiently.",
    tech: ["AI", "Research Technology", "Web Development"],
    problem:
      "Academic research time goes into finding, reading and organising sources rather than thinking about them.",
    solution:
      "A concept workspace where papers can be discovered, summarised and organised into research collections.",
    features: [
      "Assisted paper discovery",
      "AI summaries of long sources",
      "Organised research collections",
      "Notes tied to references",
    ],
    outcome:
      "In-progress concept: scope and workflows are defined, implementation is ongoing.",
  },
];

export const timeline = [
  {
    role: "Data Analytics Intern",
    company: "InternSpark",
    note: "AICTE Approved Internship",
    period: "2026",
  },
  { role: "Data Analytics Intern", company: "Thiranex", note: "", period: "2026" },
  {
    role: "Programming Intern",
    company: "Great Coders",
    note: "",
    period: "Nov 2023 – Dec 2023",
  },
];

export const achievements = [
  { icon: "🏆", title: "1st Prize — English Debate", detail: "BHEL Vigilance Department" },
  { icon: "🎓", title: "AI with ML in Java", detail: "Oracle Academy" },
  { icon: "🎓", title: "Power BI", detail: "Infosys Springboard" },
  { icon: "🎓", title: "Fundamentals of Cryptography", detail: "Infosys Springboard" },
  {
    icon: "🎓",
    title: "Microsoft Certifications",
    detail: "Generative AI, Cloud Computing & Cybersecurity",
  },
  { icon: "📜", title: "Paper Presentation", detail: "Deepfake Technologies" },
  { icon: "🚀", title: "Pitchfest Participant", detail: "St. Joseph College, Trichy" },
  { icon: "🎯", title: "Student Coordinator", detail: "TECHAURA 2K26" },
];

export const qualities = [
  { title: "Analytical", detail: "Turning data into meaningful insights." },
  { title: "Creative", detail: "Building practical solutions from ideas." },
  { title: "Communicative", detail: "Strong presentation and communication experience." },
  {
    title: "Curious",
    detail: "Continuously exploring AI, analytics and emerging technologies.",
  },
];
