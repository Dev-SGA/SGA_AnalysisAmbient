import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";

export default function SessionsPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Analysis workspace"
        title="Sessions"
        description="Coming soon: direct access to the session folders."
        meta="Coming soon"
      />
      <section className="session-empty">
        <span className="lib-folder-icon"><Icon name="folder" size={30} /></span>
        <h2>Session folders will live here</h2>
        <p>Each session will open its own folder with material, clips and notes. Nothing is connected yet.</p>
        <div className="session-ghosts" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <span key={i}><Icon name="folder" size={22} /></span>)}
        </div>
      </section>
    </div>
  );
}
