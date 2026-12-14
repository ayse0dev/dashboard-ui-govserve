import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSidebarChrome } from "./useSidebarChrome";
import Sidebar from "./Sidebar";
import ModuleTabs from "./ModuleTabs";
import TopBar from "./TopBar";
import { MobileMoreSheet, MobileNavigation } from "./MobileNav";
import { titleForPath } from "../nav";
import { toast } from "../lib/toast";

export default function PortalShell() {
  const { pathname } = useLocation();
  const { moreOpen, setMoreOpen, collapsed, drawerOpen, setDrawerOpen, portalRef, asideRef, toggleSidebar } =
    useSidebarChrome();

  useEffect(() => setMoreOpen(false), [pathname, setMoreOpen]);

  useEffect(() => {
    if (!drawerOpen && !moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrawerOpen(false);
      setMoreOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen, moreOpen, setDrawerOpen, setMoreOpen]);

  const signOut = () => toast("Sign out is turned off in this demo.");

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div ref={portalRef} className={`portal${collapsed ? " collapsed" : ""}${drawerOpen ? " drawer-open" : ""}`}>
        {drawerOpen && <button type="button" className="portal-drawer-backdrop" aria-label="Close the menu" onClick={() => setDrawerOpen(false)} />}
        <Sidebar ref={asideRef} title="Health and Sanitation" />
        <div className="portal-body">
          <TopBar title={titleForPath(pathname)} collapsed={collapsed} drawerOpen={drawerOpen} onToggle={toggleSidebar} onSignOut={signOut} />
          <main id="main">
            <ModuleTabs />
            <div className="fade-in" key={pathname}>
              <Outlet />
            </div>
          </main>
        </div>
      </div>
      <MobileNavigation moreOpen={moreOpen} onToggleMore={() => setMoreOpen((o) => !o)} onCloseMore={() => setMoreOpen(false)} />
      {moreOpen && <MobileMoreSheet onClose={() => setMoreOpen(false)} onSignOut={signOut} />}
    </>
  );
}
