"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { useLang } from "@/components/LangProvider";

export type MediaRef = { id: string; title: string; kind?: "video" | "document" };
export type MediaIndex = Record<string, MediaRef[]>;

/** All videos at a key or below it. */
export function collectMedia(index: MediaIndex, key: string) {
  return Object.entries(index)
    .filter(([k]) => k === key || k.startsWith(key + "/"))
    .flatMap(([, v]) => v);
}

export function MediaButton({ title, items, label }: { title: string; items: MediaRef[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  return (
    <>
      <button type="button" className={`media-btn ${items.length ? "has" : ""}`} onClick={(e) => { e.stopPropagation(); setOpen(true); }}>
        <Icon name="play" size={13} /> {label ?? t("ind.videos")} <em>{items.length}</em>
      </button>
      {open ? <MediaDialog title={title} items={items} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function MediaDialog({ title, items, onClose }: { title: string; items: MediaRef[]; onClose: () => void }) {
  const { t } = useLang();
  const [current, setCurrent] = useState<MediaRef | null>(items[0] ?? null);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (!current) return;
    let cancelled = false;
    setUrl(null);
    setError(null);
    fetch(`/api/media/${encodeURIComponent(current.id)}`)
      .then(async (res) => {
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) setError(data.error || t("media.error"));
        else if (data.external) { window.open(data.url, "_blank", "noopener"); setUrl(null); setError(null); }
        else setUrl(data.url);
      })
      .catch(() => !cancelled && setError(t("media.error")));
    return () => { cancelled = true; };
  }, [current, t]);

  return (
    <div className="media-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="media-dialog" onClick={(e) => e.stopPropagation()}>
        <header>
          <div>
            <p className="eyebrow">{t("media.title")}</p>
            <h3>{title}</h3>
          </div>
          <button type="button" className="ind-btn" onClick={onClose} aria-label={t("media.close")}><Icon name="close" size={16} /></button>
        </header>
        {items.length === 0 ? (
          <p className="lib-empty">{t("media.none")}</p>
        ) : (
          <div className="media-body">
            <div className="tiq-clip media-player">
              {error ? <span>{error}</span> : !url ? <span>{t("media.loading")}</span> : current?.kind === "document" ? (
                <iframe src={url} title={current.title} />
              ) : (
                <video src={url} controls autoPlay playsInline controlsList="nodownload" />
              )}
            </div>
            {items.length > 1 ? (
              <ul className="media-list">
                {items.map((m) => (
                  <li key={m.id}>
                    <button type="button" className={m.id === current?.id ? "active" : ""} onClick={() => setCurrent(m)}>
                      <Icon name="play" size={13} /> {m.title}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
