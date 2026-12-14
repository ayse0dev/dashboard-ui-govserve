import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { isActivePath, moduleForPath } from "../nav";

export default function ModuleTabs() {
  const { pathname } = useLocation();
  const module = moduleForPath(pathname);
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLAnchorElement>("a[aria-current='page']");
    if (!list || !active) {
      setIndicator(null);
      return;
    }
    setIndicator({ x: active.offsetLeft, w: active.offsetWidth });
    active.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname, module?.id]);

  if (!module?.pages) return null;

  return (
    <nav className="module-tabs" aria-label={`${module.label} pages`}>
      <div className="module-tabs-list" ref={listRef}>
        {indicator && <span className="module-tabs-indicator" style={{ transform: `translateX(${indicator.x}px)`, width: indicator.w }} aria-hidden="true" />}
        {module.pages.map((p) => {
          const active = isActivePath(pathname, p.to);
          return (
            <NavLink key={p.to} to={p.to} end className={() => (active ? "is-active" : "")} aria-current={active ? "page" : undefined}>
              {p.label}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
