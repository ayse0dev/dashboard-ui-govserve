import { useEffect, useRef, useState } from "react";
import { Bell, LogOut, Menu, Moon, PanelLeftClose, PanelLeftOpen, Sun } from "lucide-react";
import { useTheme } from "../lib/theme";
import { NOTIFICATIONS } from "../lib/demoData";

export default function TopBar({
  title,
  collapsed,
  drawerOpen,
  onToggle,
  onSignOut,
}: {
  title: string;
  collapsed: boolean;
  drawerOpen: boolean;
  onToggle: () => void;
  onSignOut: () => void;
}) {
  const { theme, toggle } = useTheme();
  return (
    <header className="portal-topbar">
      <button
        type="button"
        className="topbar-menu"
        onClick={onToggle}
        aria-label={collapsed ? "Expand the menu" : "Collapse the menu"}
        aria-expanded={!collapsed || drawerOpen}
        title={collapsed ? "Expand the menu" : "Collapse the menu"}
      >
        {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        <Menu size={18} className="topbar-menu-mobile" aria-hidden="true" />
      </button>
      <strong className="topbar-title">{title}</strong>
      <div className="topbar-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggle}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <NotificationBell />
        <span className="topbar-user">
          <span className="topbar-user-id">
            <b>Administrator</b>
            <small>Health and Sanitation</small>
          </span>
          <span className="avatar avatar-brand" aria-hidden="true">A</span>
        </span>
      </div>
      <button type="button" className="topbar-signout" aria-label="Sign out" title="Sign out of your account" onClick={onSignOut}>
        <LogOut size={16} />
        <span className="signout-text">Sign out</span>
      </button>
    </header>
  );
}

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(NOTIFICATIONS);
  const ref = useRef<HTMLDivElement>(null);
  const unread = items.filter((n) => !n.read).length;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="topbar-anchor" ref={ref}>
      <button
        type="button"
        className="topbar-icon-btn"
        aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Bell size={17} />
        {unread > 0 && <span className="topbar-count">{unread}</span>}
      </button>
      {open && (
        <div className="gs-pop" role="dialog" aria-label="Notifications">
          <div className="gs-pop-head">
            <strong>Notifications</strong>
            {unread > 0 && (
              <button type="button" className="gs-text-btn" onClick={() => setItems(items.map((n) => ({ ...n, read: true })))}>
                Mark all read
              </button>
            )}
          </div>
          <ul className="gs-notif-list">
            {items.map((n) => (
              <li key={n.id} className={`gs-notif${n.read ? "" : " is-unread"}`}>
                <span className="gs-notif-meta">{n.when}</span>
                <span className="gs-notif-title">{n.title}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
