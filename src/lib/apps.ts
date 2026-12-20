export interface AppEntry {
  slug: string;
  name: string;
  shortName: string;
  exam: string;
  description: string;
  features: string[];
  /** Optional: only set when the source is publicly available. */
  repo?: string;
}

/** Browser-only practice apps vendored into /public/apps/<slug>/app.html */
export const apps: AppEntry[] = [
  {
    slug: "comptia-a-core",
    name: "CompTIA A+ Core 1 exam simulator",
    shortName: "A+ Core 1 simulator",
    exam: "220-1101",
    description:
      "Timed practice exam with explanations after each answer, progress across the domains, and a score at the end.",
    features: ["Timed", "Explanations", "Domain scoring"],
    repo: "https://github.com/ojamadickson-creator/Comptia-a-b",
  },
  {
    slug: "cysa-practice",
    name: "CompTIA CySA+ exam simulator",
    shortName: "CySA+ simulator",
    exam: "CS0-004",
    description:
      "Full-length practice exam with scenario and performance-based questions, saved progress, and a breakdown by domain.",
    features: ["Timed", "Performance-based", "Saves progress"],
    repo: "https://github.com/ojamadickson-creator/cysa-test",
  },
  {
    slug: "cysa-tracker",
    name: "CySA+ study hub",
    shortName: "CySA+ study hub",
    exam: "CS0-004",
    description:
      "Study tracker over the exam objectives: mark topics as done, keep flashcard notes, and see which domains still need work.",
    features: ["Flashcards", "Progress", "Objectives"],
    repo: "https://github.com/ojamadickson-creator/cysa-studytracker",
  },
  {
    slug: "aws-practitioner",
    name: "AWS Cloud Practitioner practice test",
    shortName: "AWS practitioner test",
    exam: "CLF-C02",
    description:
      "160 practice questions with explanations, an exam-style timer, and instant feedback as you answer.",
    features: ["160 questions", "Timed", "Explanations"],
    repo: "https://github.com/ojamadickson-creator/aws-practitioner-cert",
  },
  {
    slug: "comptia-a-simulator",
    name: "CompTIA A+ simulator (2025 build)",
    shortName: "A+ simulator 2025",
    exam: "220-1101 / 220-1102",
    description:
      "A newer build of the A+ simulator with randomised questions and a review pass before you submit.",
    features: ["Rewritten", "Randomised"],
    repo: "https://github.com/ojamadickson-creator/comptia-a-plus-exam-simulator",
  },
  {
    slug: "amigopt",
    name: "AmigoPT — European Portuguese fluency studio",
    shortName: "AmigoPT",
    exam: "pt-PT · A1–C1",
    description:
      "Speak European Portuguese out loud and get every sentence corrected, practise writing against CEFR-tagged prompts, then read six months of your own progress. Runs on your device; the account and all data stay in your browser.",
    features: ["Voice conversation", "Corrections", "6-month progress"],
  },
  {
    slug: "smart-persona",
    name: "Smart Persona — assessment practice studio",
    shortName: "Smart Persona",
    exam: "Assessment practice · 12 areas",
    description:
      "Practise the reasoning, perception, chat, typing, spoken and interview skills used in customer-service assessments. Each section is timed, scored and reviewed after every run, with fresh questions on each retake. A free account keeps your progress across devices. Optional AI interview and mock-call practice uses your own provider key.",
    features: ["12 areas", "Timed and scored", "Answer-by-answer review", "Free account sync", "Bring your own AI key"],
  },
  {
    slug: "sc-200-lab-tracker",
    name: "SC-200 Lab Tracker — Microsoft Sentinel labs",
    shortName: "SC-200 Lab Tracker",
    exam: "SC-200",
    description:
      "16 hands-on Microsoft Sentinel labs over 8 weeks at 5 hours per week, beyond Security+ and starting from Splunk detection experience. Interactive scenario checks in every lab and an optional bring-your-own-key AI coach for guidance and corrections. Simulated data throughout; progress, notes, evidence checklists and portfolio writeup drafts save on your device, with an optional free account to sync across devices.",
    features: ["16 labs", "8-week plan", "Interactive checks", "AI coach", "Writeup drafts", "Optional account sync"],
  },
  {
    slug: "md-102-lab-tracker",
    name: "MD-102 Lab Tracker — Microsoft Intune endpoint labs",
    shortName: "MD-102 Lab Tracker",
    exam: "MD-102",
    description:
      "12 hands-on Microsoft Intune endpoint labs over 6 weeks at 5 hours per week, from Entra join and Autopilot to endpoint security, app protection and Graph automation. Interactive scenario checks in every lab and an optional bring-your-own-key AI coach for guidance and corrections. Simulated or free-tenant data throughout; progress, notes, evidence checklists and portfolio writeup drafts save on your device, with an optional free account to sync across devices.",
    features: ["12 labs", "6-week plan", "Interactive checks", "AI coach", "Writeup drafts", "Optional account sync"],
  },
  {
    slug: "hybrid-devops-teacher",
    name: "Hybrid DevOps Teacher",
    shortName: "DevOps Teacher",
    exam: "6-month hybrid bridge",
    description:
      "Sequential teacher for Dickson's hybrid route: MD-102 gate, then dual-use SQL, Linux, scripting, APIs, Azure, GitHub Actions, monitoring, Docker, Terraform and security, ending in a flagship project and job positioning.",
    features: [
      "14 modules in sequence",
      "Study notes + YouTube",
      "Labs & scenario checks",
      "Voice tutor",
      "Supabase sync",
      "AI coach (own key)",
    ],
  },
];
