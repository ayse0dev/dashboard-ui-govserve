import { forwardRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAV, moduleForPath, moduleHome } from "../nav";

const Sidebar = forwardRef<HTMLElement, { title: string }>(function Sidebar({ title }, ref) {
  const { pathname } = useLocation();
  const current = moduleForPath(pathname);

  return (
    <aside ref={ref} aria-label="Admin navigation">
      <div className="side-brand">
        <img src="/seal.webp" alt="" aria-hidden="true" />
        <span className="side-brand-copy">
          <strong>GOVSERVE</strong>
          <small>{title}</small>
        </span>
      </div>
      <nav aria-label="Portal">
        {NAV.map((section) => (
          <div key={section.name || "main"} className="side-section">
            {section.name && (
              <div className="side-group-label" aria-hidden="true">
                <span>{section.name}</span>
              </div>
            )}
            {section.modules.map((m) => {
              const Icon = m.icon;
              const active = current?.id === m.id;
              return (
                <NavLink
                  key={m.id}
                  to={moduleHome(m)}
                  title={m.label}
                  className={() => `portal-nav-link${active ? " active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={17} strokeWidth={1.9} />
                  <span className="side-label">{m.label}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
});

export default Sidebar;
