"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/navigation";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";

  if (pathname === "/login") return <>{children}</>;

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="SGA Analysis navigation">
        <Link href="/" className="brand" aria-label="SGA Analysis Environment home">
          <span className="brand-logo-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/sga-logo-horizontal-trim.png" alt="SGA" className="brand-logo" />
          </span>
          <span className="brand-copy">
            <strong>Analysis</strong>
            <small>Environment</small>
          </span>
        </Link>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${isActive(pathname, item.href) ? "active" : ""}`}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              <span className="sidebar-link-icon" aria-hidden="true">{item.short}</span>
              <span className="sidebar-link-copy">
                <span>{item.label}</span>
                <small>{item.description}</small>
              </span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-status"><i /> Authenticated environment</span>
          <a href="/api/logout" className="logout-link">Sign out</a>
        </div>
      </aside>

      <main className="app-main">{children}</main>
    </div>
  );
}
