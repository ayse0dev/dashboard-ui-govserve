import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Baby,
  CalendarCheck,
  CalendarDays,
  ChevronRight,
  Droplets,
  FileCheck2,
  ShieldCheck,
  Siren,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { CountUp, useGrowBars, useStaggerReveal } from "../lib/motion";
import { ACTIVITY, KPIS, PROGRAMS, TASKS, WEEKLY_CASES, type Task } from "../lib/demoData";

const MODULE_ICON: Record<Task["module"] | (typeof PROGRAMS)[number]["id"], LucideIcon> = {
  surveillance: Activity,
  sanitation: ShieldCheck,
  wastewater: Droplets,
  health: Stethoscope,
  "health-center": Stethoscope,
  immunization: Baby,
};

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const root = useStaggerReveal<HTMLDivElement>();
  const today = new Date().toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="dash" ref={root}>
      <section className="dash-hero" data-reveal aria-labelledby="dash-title">
        <span className="dash-date">
          <CalendarDays size={14} aria-hidden="true" /> {today}
        </span>
        <h1 id="dash-title">{greeting()}, Administrator</h1>
        <p>Here is what needs your attention across health services, sanitation and disease watch today.</p>
        <div className="dash-actions">
          <Link className="dash-chip" to="/sanitation/permits">
            <FileCheck2 size={16} aria-hidden="true" /> Review permits <b>{KPIS.permitsPending}</b>
          </Link>
          <Link className="dash-chip" to="/health-center/appointments">
            <CalendarCheck size={16} aria-hidden="true" /> Today's appointments <b>{KPIS.appointmentsToday}</b>
          </Link>
          <Link className="dash-chip" to="/surveillance/alerts">
            <Siren size={16} aria-hidden="true" /> Health alerts <b>{KPIS.activeAlerts}</b>
          </Link>
        </div>
      </section>

      <section aria-labelledby="glance-title">
        <div className="dash-section-head" data-reveal>
          <div>
            <h2 id="glance-title">Today at a glance</h2>
          </div>
        </div>
        <div className="kpis">
          <Kpi to="/health-center/appointments" icon={CalendarCheck} value={KPIS.appointmentsToday} label="Appointments today" trend="8 more than last Monday" />
          <Kpi to="/sanitation/permits" icon={FileCheck2} tone="warn" value={KPIS.permitsPending} label="Permits waiting for review" trend="4 new since yesterday" />
          <Kpi to="/wastewater/requests" icon={Droplets} value={KPIS.septicOpen} label="Open septic requests" trend="6 scheduled tomorrow" />
          <Kpi to="/surveillance/alerts" icon={Siren} tone="danger" value={KPIS.activeAlerts} label="Active health alerts" trend="Dengue in 1 barangay" />
        </div>
      </section>

      <div className="dash-split">
        <section className="panel" data-reveal aria-labelledby="todo-title">
          <div className="dash-section-head">
            <div>
              <h2 id="todo-title">Needs your attention</h2>
              <p>Most urgent first. Open one to act on it.</p>
            </div>
          </div>
          <ul className="tasks">
            {TASKS.map((t) => {
              const Icon = MODULE_ICON[t.module];
              return (
                <li key={t.id}>
                  <Link className="task" to={t.to}>
                    <span className="task-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span className="task-body">
                      <span className="task-title">{t.title}</span>
                      <span className="task-meta">{t.meta}</span>
                    </span>
                    <span className={`pill pill-${t.tone}`}>
                      {t.tone === "danger" && <span className="pulse-dot" aria-hidden="true" />}
                      {t.tag}
                    </span>
                    <ChevronRight size={16} className="task-arrow" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <CasesChart />
      </div>

      <section aria-labelledby="programs-title">
        <div className="dash-section-head" data-reveal>
          <div>
            <h2 id="programs-title">Programs</h2>
            <p>Every part of the system in one place. Pick one to open it.</p>
          </div>
        </div>
        <div className="programs">
          {PROGRAMS.map((p) => {
            const Icon = MODULE_ICON[p.id];
            return (
              <Link key={p.id} to={p.to} className="program" data-reveal>
                <span className="program-head">
                  <span className="kpi-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{p.title}</h3>
                </span>
                <span className="program-stats">
                  {p.stats.map((s) => (
                    <div key={s.l}>
                      <b>
                        <CountUp value={s.v} delay={0.4} />
                      </b>
                      <span>{s.l}</span>
                    </div>
                  ))}
                </span>
                <span className="program-open">
                  Open <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="panel" data-reveal aria-labelledby="activity-title">
        <div className="dash-section-head">
          <div>
            <h2 id="activity-title">Recent activity</h2>
          </div>
          <Link to="/administrator/logs">See system logs</Link>
        </div>
        <ul className="timeline">
          {ACTIVITY.map((a) => (
            <li key={a.id}>
              <b>{a.what}</b>
              <span>
                {a.who} · {a.when}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Kpi({
  to,
  icon: Icon,
  value,
  label,
  trend,
  tone,
}: {
  to: string;
  icon: LucideIcon;
  value: number;
  label: string;
  trend: string;
  tone?: "warn" | "danger" | "ok";
}) {
  return (
    <Link to={to} className="kpi" data-reveal>
      <span className="kpi-top">
        <span className={`kpi-icon${tone ? ` is-${tone}` : ""}`} aria-hidden="true">
          <Icon size={18} />
        </span>
      </span>
      <span className="kpi-value">
        <CountUp value={value} delay={0.2} />
      </span>
      <span className="kpi-label">{label}</span>
      <span className="kpi-trend">{trend}</span>
    </Link>
  );
}

function CasesChart() {
  const ref = useGrowBars<HTMLElement>();
  const max = Math.max(...WEEKLY_CASES.map((d) => d.cases));
  const total = WEEKLY_CASES.reduce((n, d) => n + d.cases, 0);
  const peak = WEEKLY_CASES.find((d) => d.cases === max)!;
  const DAY_NAME: Record<string, string> = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  return (
    <section className="panel" data-reveal ref={ref} aria-labelledby="cases-title">
      <div className="dash-section-head">
        <div>
          <h2 id="cases-title">Reported disease cases, last 7 days</h2>
          <p>{total} cases this week across all barangays.</p>
        </div>
        <Link to="/surveillance/diseases">Details</Link>
      </div>
      <div className="bars" aria-hidden="true">
        {WEEKLY_CASES.map((d) => {
          const h = `${Math.round((d.cases / max) * 100)}%`;
          return (
            <div key={d.day} className="bar-col" style={{ ["--h" as string]: h }}>
              <span className="bar" style={{ height: h }} />
              <span className="bar-tip">
                {d.day}: {d.cases} cases
              </span>
            </div>
          );
        })}
      </div>
      <div className="bar-labels" aria-hidden="true">
        {WEEKLY_CASES.map((d) => (
          <span key={d.day}>{d.day}</span>
        ))}
      </div>
      <table className="sr-table">
        <caption>Reported disease cases per day, last 7 days</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Cases</th>
          </tr>
        </thead>
        <tbody>
          {WEEKLY_CASES.map((d) => (
            <tr key={d.day}>
              <td>{d.day}</td>
              <td>{d.cases}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="chart-note">{DAY_NAME[peak.day]} had the most reports this week ({peak.cases}).</p>
    </section>
  );
}
