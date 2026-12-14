import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";
import { moduleForPath } from "../nav";

export default function ModulePage() {
  const { pathname } = useLocation();
  const module = moduleForPath(pathname);
  const page = module?.pages?.find((p) => p.to === pathname);
  const Icon = module?.icon ?? LayoutDashboard;
  return (
    <div className="page-card panel empty-hero">
      <span className="kpi-icon" aria-hidden="true">
        <Icon size={26} />
      </span>
      <h1>{page?.label ?? module?.label ?? "Page not found"}</h1>
      <p className="muted">This page already exists in the Health and Sanitation system. Only the dashboard is part of this UI kit.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem" }}>
        Back to the dashboard
      </Link>
    </div>
  );
}
