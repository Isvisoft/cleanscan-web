import Link from "next/link";

const groups = [
  {
    title: "Cleaning logs",
    links: [
      ["Cleaning log template", "/templates/cleaning-log-template/"],
      ["Ice machine cleaning log", "/templates/ice-machine-cleaning-log/"],
      ["Restroom cleaning log", "/templates/restroom-cleaning-log/"],
    ],
  },
  {
    title: "Cleaning checklists",
    links: [
      ["Restaurant cleaning checklist", "/templates/restaurant-cleaning-checklist/"],
      ["Commercial kitchen cleaning checklist", "/templates/kitchen-cleaning-checklist/"],
      ["Kitchen closing checklist", "/templates/kitchen-closing-checklist/"],
      ["Bar cleaning checklist", "/templates/bar-cleaning-checklist/"],
    ],
  },
  {
    title: "Cleaning resources",
    links: [
      ["Restaurant cleaning schedule", "/templates/restaurant-cleaning-schedule-template/"],
      ["All cleaning templates", "/templates/"],
      ["Cleaning management software", "/cleaning-management-software/"],
      ["Cleaning Inspection Software", "/cleaning-inspection-software/"],
      ["Hotel Housekeeping Software", "/hotel-housekeeping-software/"],
      ["Cleaning Tracking App", "/cleaning-tracking-app/"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="resource-footer">
      <nav className="resource-footer-grid" aria-label="Cleaning resources">
        {groups.map((group) => (
          <div className="resource-footer-group" key={group.title}>
            <p className="resource-footer-heading">{group.title}</p>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </footer>
  );
}
