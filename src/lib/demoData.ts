export const KPIS = {
  appointmentsToday: 48,
  permitsPending: 17,
  septicOpen: 23,
  activeAlerts: 2,
};

export type Task = {
  id: string;
  title: string;
  meta: string;
  to: string;
  tone: "danger" | "warn" | "info";
  tag: string;
  module: "surveillance" | "sanitation" | "wastewater" | "health" | "immunization";
};

export const TASKS: Task[] = [
  { id: "t1", title: "Dengue cases rising in Barangay Uno", meta: "Outbreak monitoring · 9 cases in 7 days", to: "/surveillance/outbreaks", tone: "danger", tag: "Urgent", module: "surveillance" },
  { id: "t2", title: "17 sanitary permit applications to review", meta: "Sanitation permits · oldest waiting 4 days", to: "/sanitation/permits", tone: "warn", tag: "Waiting", module: "sanitation" },
  { id: "t3", title: "5 inspections have no inspector assigned", meta: "Inspections · scheduled this week", to: "/sanitation/inspections", tone: "warn", tag: "Assign", module: "sanitation" },
  { id: "t4", title: "Desludging requests due tomorrow", meta: "Wastewater & septic · 6 households", to: "/wastewater/requests", tone: "info", tag: "Tomorrow", module: "wastewater" },
  { id: "t5", title: "12 children missed their measles booster", meta: "Immunization records · follow up with parents", to: "/health/immunization-records", tone: "info", tag: "Follow up", module: "immunization" },
];

export const WEEKLY_CASES = [
  { day: "Mon", cases: 14 },
  { day: "Tue", cases: 18 },
  { day: "Wed", cases: 12 },
  { day: "Thu", cases: 21 },
  { day: "Fri", cases: 26 },
  { day: "Sat", cases: 19 },
  { day: "Sun", cases: 23 },
];

export const PROGRAMS = [
  { id: "health-center", title: "Health center", to: "/health-center", stats: [{ v: 48, l: "Appointments today" }, { v: 12, l: "Doctors on duty" }] },
  { id: "immunization", title: "Immunization & nutrition", to: "/health/immunization-records", stats: [{ v: 1284, l: "Children tracked" }, { v: 92, l: "Coverage %" }] },
  { id: "sanitation", title: "Sanitation permits", to: "/sanitation/permits", stats: [{ v: 17, l: "To review" }, { v: 31, l: "Inspections this week" }] },
  { id: "wastewater", title: "Wastewater & septic", to: "/wastewater/requests", stats: [{ v: 23, l: "Open requests" }, { v: 412, l: "Tanks registered" }] },
  { id: "surveillance", title: "Surveillance", to: "/surveillance/alerts", stats: [{ v: 2, l: "Active alerts" }, { v: 133, l: "Cases this week" }] },
] as const;

export const ACTIVITY = [
  { id: "a1", what: "Permit SP-2026-0418 approved", who: "Inspector R. Dizon", when: "10 min ago" },
  { id: "a2", what: "Dengue surge warning sent to 3 barangays", who: "Surveillance desk", when: "1 hr ago" },
  { id: "a3", what: "Septic tank desludging completed in Barangay Dos", who: "Field team 2", when: "2 hr ago" },
  { id: "a4", what: "New doctor added: Dr. A. Ramos (Pediatrics)", who: "Administrator", when: "Yesterday" },
];

export const NOTIFICATIONS = [
  { id: "n1", title: "Dengue surge warning in Barangay Uno", when: "Today, 9:12 AM", read: false },
  { id: "n2", title: "4 new sanitary permit applications", when: "Today, 8:40 AM", read: false },
  { id: "n3", title: "Water sample at Barangay Tres passed retest", when: "Yesterday", read: true },
];
