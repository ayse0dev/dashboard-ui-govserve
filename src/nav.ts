import {
  Activity,
  BarChart3,
  Baby,
  Droplets,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export type SubPage = { to: string; label: string };

export type NavModule = {
  id: string;
  label: string;
  icon: LucideIcon;
  to?: string;
  pages?: SubPage[];
};

export type NavSection = { name: string; modules: NavModule[] };

export const NAV: NavSection[] = [
  {
    name: "",
    modules: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard, to: "/" }],
  },
  {
    name: "Health services",
    modules: [
      {
        id: "health-center",
        label: "Health center",
        icon: Stethoscope,
        pages: [
          { to: "/health-center", label: "Overview" },
          { to: "/health-center/appointments", label: "Appointments" },
          { to: "/health-center/patients", label: "Patients" },
          { to: "/health-center/doctors", label: "Doctors" },
          { to: "/health-center/records", label: "Medical records" },
        ],
      },
      {
        id: "immunization",
        label: "Immunization & nutrition",
        icon: Baby,
        pages: [
          { to: "/health/immunization-records", label: "Immunization records" },
          { to: "/health/children-tracker", label: "Children tracker" },
          { to: "/health/nutrition-programs", label: "Nutrition programs" },
        ],
      },
    ],
  },
  {
    name: "Environmental health",
    modules: [
      {
        id: "sanitation",
        label: "Sanitation permits",
        icon: ShieldCheck,
        pages: [
          { to: "/sanitation/permits", label: "Permits" },
          { to: "/sanitation/inspections", label: "Inspections" },
          { to: "/sanitation/violations", label: "Violations" },
        ],
      },
      {
        id: "wastewater",
        label: "Wastewater & septic",
        icon: Droplets,
        pages: [
          { to: "/wastewater/requests", label: "Service requests" },
          { to: "/wastewater/septic-tanks", label: "Septic tanks" },
          { to: "/wastewater/monitoring", label: "Water monitoring" },
        ],
      },
    ],
  },
  {
    name: "Disease watch",
    modules: [
      {
        id: "surveillance",
        label: "Surveillance",
        icon: Activity,
        pages: [
          { to: "/surveillance/alerts", label: "Alerts" },
          { to: "/surveillance/outbreaks", label: "Outbreaks" },
          { to: "/surveillance/diseases", label: "Disease cases" },
        ],
      },
      {
        id: "reports",
        label: "Reports",
        icon: BarChart3,
        pages: [
          { to: "/sanitation/reports", label: "Sanitation" },
          { to: "/health/maternal-reports", label: "Immunization & maternal" },
          { to: "/wastewater/reports", label: "Wastewater" },
          { to: "/surveillance/reports", label: "Surveillance" },
        ],
      },
    ],
  },
  {
    name: "Administration",
    modules: [
      {
        id: "admin",
        label: "System settings",
        icon: Settings,
        pages: [
          { to: "/administrator/usermanagement", label: "Users" },
          { to: "/administrator/general", label: "General settings" },
          { to: "/administrator/logs", label: "System logs" },
        ],
      },
    ],
  },
];

export const BOTTOM_BAR: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/health-center/appointments", label: "Clinic", icon: Stethoscope },
  { to: "/sanitation/permits", label: "Permits", icon: ShieldCheck },
  { to: "/surveillance/alerts", label: "Alerts", icon: Activity },
];

export function isActivePath(pathname: string, to: string): boolean {
  if (to === "/") return pathname === "/";
  return pathname === to;
}

export function moduleHome(m: NavModule): string {
  return m.to ?? m.pages![0].to;
}

export function moduleForPath(pathname: string): NavModule | undefined {
  for (const s of NAV) {
    for (const m of s.modules) {
      if (m.to && isActivePath(pathname, m.to)) return m;
      if (m.pages?.some((p) => isActivePath(pathname, p.to))) return m;
    }
  }
  return undefined;
}

export function titleForPath(pathname: string): string {
  return moduleForPath(pathname)?.label ?? "Health and Sanitation";
}
