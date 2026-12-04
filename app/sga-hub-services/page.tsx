import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const services = [
  {
    title: "Athlete dashboard hosting",
    description: "Deployment registry and access rules for individual player applications.",
    href: "/dashboards",
    state: "Connected",
  },
  {
    title: "Reference library",
    description: "Methodology documents, indicator maps and analysis frameworks.",
    href: "/player-indicators-references",
    state: "Active",
  },
  {
    title: "Session workspace",
    description: "Future service for live or asynchronous analysis sessions.",
    href: "/sessions",
    state: "Reserved",
  },
  {
    title: "Assessment engine",
    description: "Future service powering tactical tests, scoring and benchmarking.",
    href: "/tactical-iq-test",
    state: "Prototype",
  },
];

export default function SgaHubServicesPage() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Operations layer"
        title="SGA Hub Services"
        description="Service catalog for the connected SGA analysis ecosystem."
        meta={`${services.length} services`}
      />
      <section className="service-list">
        {services.map((service) => (
          <Link href={service.href} className="service-row" key={service.title}>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <span>{service.state}</span>
          </Link>
        ))}
      </section>
    </div>
  );
}
