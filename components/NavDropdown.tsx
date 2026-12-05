"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";
import type { NavItem } from "@/lib/navigation";
import type { TKey } from "@/lib/i18n";

type Child = { item: NavItem; menuLabel: TKey };

export function NavDropdown({ label, items, pathname, isActive }: {
  label: string;
  items: Child[];
  pathname: string;
  isActive: (pathname: string, href: string) => boolean;
}) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const active = items.some((c) => isActive(pathname, c.item.href));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const place = () => {
      const r = btnRef.current?.getBoundingClientRect();
      if (r) setPos({ top: r.bottom + 8, left: Math.min(r.left, window.innerWidth - 280) });
    };
    place();
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!btnRef.current?.contains(target) && !panelRef.current?.contains(target)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`topbar-group ${active ? "active" : ""} ${open ? "open" : ""}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <Icon name="chevron" size={14} />
      </button>
      {open ? (
        <div ref={panelRef} className="topbar-menu" role="menu" style={{ top: pos.top, left: pos.left }}>
          {items.map((c) => {
            const on = isActive(pathname, c.item.href);
            return (
              <Link key={c.item.href} href={c.item.href} role="menuitem" className={on ? "active" : ""} aria-current={on ? "page" : undefined}>
                <span className="topbar-menu-icon"><Icon name={c.item.icon} size={17} /></span>
                <span>
                  <strong>{t(c.menuLabel)}</strong>
                  <small>{t(`desc.${c.item.key}` as TKey)}</small>
                </span>
              </Link>
            );
          })}
        </div>
      ) : null}
    </>
  );
}
