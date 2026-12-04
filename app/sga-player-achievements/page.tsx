import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ACHIEVEMENT_PHOTOS, LEVELS } from "@/lib/achievements";

export default function SgaPlayerAchievementsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Player recognition"
        title="SGA Player Achievements"
        description="Athletes who reached a professional or national team."
        meta={`${ACHIEVEMENT_PHOTOS.length} athletes`}
      />
      {LEVELS.map((level) => {
        const photos = ACHIEVEMENT_PHOTOS.filter((p) => p.level === level.key);
        return (
          <section key={level.key} className="section-block ach-section">
            <div className="section-heading">
              <p className="eyebrow">Reached</p>
              <h2>{level.label}</h2>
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
                <p>Athlete photos will appear here.</p>
                <small>Add photos to <code>public/athletes</code> and list them in <code>lib/achievements.ts</code>.</small>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
