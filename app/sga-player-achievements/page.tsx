import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ACHIEVEMENT_PHOTOS, LEVELS } from "@/lib/achievements";
import { t } from "@/lib/i18n";
import { getLang } from "@/lib/lang-server";

export default async function SgaPlayerAchievementsPage() {
  const lang = await getLang();
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow={t("page.achievements.eyebrow", lang)}
        title={t("label.achievements", lang)}
        description={t("page.achievements.desc", lang)}
        meta={`${ACHIEVEMENT_PHOTOS.length} ${t("page.achievements.count", lang)}`}
      />
      {LEVELS.map((level) => {
        const photos = ACHIEVEMENT_PHOTOS.filter((p) => p.level === level.key);
        return (
          <section key={level.key} className="section-block ach-section">
            <div className="section-heading">
              <p className="eyebrow">{t("page.achievements.reached", lang)}</p>
              <h2>{t(level.key === "pro" ? "page.achievements.pro" : "page.achievements.national", lang)}</h2>
            </div>
            {photos.length ? (
              <div className="ach-grid">
                {photos.map((photo) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={photo.src} src={photo.src} alt={photo.alt} className="ach-photo" loading="lazy" />
                ))}
              </div>
            ) : (
              <div className="ach-empty">
                <Icon name="image" size={28} />
                <p>{t("page.achievements.empty", lang)}</p>
                <small>Add photos to <code>public/athletes</code> and list them in <code>lib/achievements.ts</code>.</small>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
