import { NavLink, useLocation } from "react-router-dom";
import { LogOut, Menu } from "lucide-react";
import { BOTTOM_BAR, NAV, moduleForPath, moduleHome } from "../nav";

export function MobileNavigation({ moreOpen, onToggleMore, onCloseMore }: { moreOpen: boolean; onToggleMore: () => void; onCloseMore: () => void }) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {BOTTOM_BAR.map((i) => {
        const Icon = i.icon;
        return (
          <NavLink key={i.to} to={i.to} end onClick={onCloseMore}>
            <span className="bottom-nav-icon">
              <Icon size={20} strokeWidth={1.9} />
            </span>
            <span>{i.label}</span>
          </NavLink>
        );
      })}
      <button type="button" className={moreOpen ? "active" : ""} aria-expanded={moreOpen} onClick={onToggleMore}>
        <span className="bottom-nav-icon">
          <Menu size={20} />
        </span>
        <span>More</span>
      </button>
    </nav>
  );
}

export function MobileMoreSheet({ onClose, onSignOut }: { onClose: () => void; onSignOut: () => void }) {
  const { pathname } = useLocation();
  const current = moduleForPath(pathname);
  return (
    <div className="bottom-sheet-backdrop" onClick={onClose}>
      <div className="bottom-sheet" role="dialog" aria-modal="true" aria-label="All modules" onClick={(e) => e.stopPropagation()}>
        {NAV.filter((s) => s.name).map((s) => (
          <section key={s.name} className="sheet-section">
            <span className="bottom-sheet-title">{s.name}</span>
            {s.modules.map((m) => {
              const Icon = m.icon;
              const active = current?.id === m.id;
              return (
                <NavLink key={m.id} to={moduleHome(m)} onClick={onClose} className={() => (active ? "active" : "")}>
                  <Icon size={18} strokeWidth={1.9} />
                  <span>{m.label}</span>
                </NavLink>
              );
            })}
          </section>
        ))}
        <button
          type="button"
          className="bottom-sheet-signout"
          onClick={() => {
            onClose();
            onSignOut();
          }}
        >
          <LogOut size={18} />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );
}
