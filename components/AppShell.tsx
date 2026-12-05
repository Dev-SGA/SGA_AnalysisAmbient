"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import { NAV_MENU, navKey } from "@/lib/navigation";
import { NavDropdown } from "@/components/NavDropdown";
import { LangSwitch } from "@/components/LangSwitch";
import { useLang } from "@/components/LangProvider";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const navRef = useRef<HTMLElement>(null);
  const { t } = useLang();

  useEffect(() => {
    navRef.current?.querySelector<HTMLElement>("a.active, button.active")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  if (pathname === "/login") return <>{children}</>;

  return (
    <div className="app-shell">
      <div className="topbar-wrap">
        <header className="topbar">
          <Link href="/" className="topbar-brand" aria-label="SGA Performance — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/sga-horizontal-white.png" alt="SGA Performance" />
          </Link>

          <nav className="topbar-links" aria-label="Sections" ref={navRef}>
            {NAV_MENU.map((entry) => {
              if (entry.type === "group") {
                return (
                  <NavDropdown
                    key={entry.key}
                    label={t(`group.${entry.key}`)}
                    items={entry.children}
                    pathname={pathname}
                    isActive={isActive}
                  />
                );
              }
              const item = entry.item;
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={t(navKey(item, "label"))}
                  className={active ? "active" : ""}
                  aria-current={active ? "page" : undefined}
                >
                  {t(navKey(item, "nav"))}
                </Link>
              );
            })}
          </nav>

          <LangSwitch />

          <a href="/api/logout" className="topbar-logout" title={t("shell.signout")} aria-label={t("shell.signout")}>
            <Icon name="logout" size={18} />
          </a>
        </header>
      </div>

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
