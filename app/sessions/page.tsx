import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

export default async function SessionsPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.sessions.eyebrow", lang)}
        title={t("label.sessions", lang)}
        description={t("page.sessions.desc", lang)}
        meta={t("page.sessions.meta", lang)}
      />
      <section className="session-empty">
        <span className="lib-folder-icon"><Icon name="folder" size={30} /></span>
        <h2>{t("page.sessions.emptyTitle", lang)}</h2>
        <p>{t("page.sessions.emptyText", lang)}</p>
        <div className="session-ghosts" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <span key={i}><Icon name="folder" size={22} /></span>)}
        </div>
      </section>
    </div>
  );
}
