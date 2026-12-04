import { PageHeader } from "@/components/PageHeader";

export default function SessionsPage() {
  return (
    <div className="page-stack sessions-page">
      <PageHeader
        eyebrow="Analysis workspace"
        title="Sessions"
        description="This section is intentionally blank for now and reserved for future analysis sessions."
        meta="Reserved"
      />
      <section className="blank-workspace" aria-label="Blank sessions workspace" />
    </div>
  );
}
