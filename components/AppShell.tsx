"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { NAV_ITEMS } from "@/lib/navigation";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname === "/login") return <>{children}</>;

  const current = NAV_ITEMS.find((item) => isActive(pathname, item.href));

  return (
    <div className="app-shell">
      <header className="mobile-bar">
        <Link href="/" aria-label="SGA Performance home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sga-horizontal-white.png" alt="SGA Performance" className="mobile-bar-logo" />
        </Link>
        <button type="button" className="mobile-bar-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {current?.label ?? "Menu"} <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </header>

      <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="SGA Analysis navigation">
        <Link href="/" className="brand" aria-label="SGA Performance — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sga-horizontal-white.png" alt="SGA Performance" className="brand-logo" />
        </Link>
        <p className="brand-tag">Analysis Environment</p>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <Icon name={item.icon} size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-status"><i /> Secure session</span>
          <a href="/api/logout" className="logout-link"><Icon name="logout" size={16} /> Sign out</a>
        </div>
      </aside>

      <main className="app-main">
        <div className="app-content">{children}</div>
        <footer className="app-footer">
          <span>SGA Performance · Soccer Growth Analytics</span>
          <span className="app-footer-slogan">Greatness can be achieved</span>
        </footer>
      </main>
    </div>
  );
}
