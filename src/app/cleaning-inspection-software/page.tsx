import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Cleaning Inspection Software & Janitorial Inspection App",
  description: "Track scheduled cleaning checks, staff completion, issues and cleaning records by space with CleanScan. Request a demo of cleaning inspection software.",
  alternates: { canonical: "/cleaning-inspection-software/" },
};
const features = [["Scheduled quality checks","Define repeatable checks for restrooms, kitchens, shared spaces and other areas at the frequencies your operation requires."],["Clear responsibility","Assign each check to the relevant team or person, so staff know which work they own."],["Digital completion records","Review when tasks were recorded and identify checks that remain pending or overdue."],["Issues and follow-up","Include issue checks and corrective actions in your cleaning routine, so managers can review the records and plan follow-up."],["Cleaning performance by space","Use cleaning metrics and completion history to identify recurring gaps and prioritize the areas that need attention."],["QR cleaning status","Where appropriate, display when a space was last cleaned through a public QR page. The public status does not replace internal quality review."]];
const sections = [["How a digital cleaning inspection works",["Define what should be checked in each area, who is responsible and when it needs to happen. Staff record the results through assigned tasks. Managers review the history and outstanding checks rather than relying on a collection of paper sheets.","For example, a supervisor can schedule restroom condition checks throughout service, kitchen cleaning checks after closing and periodic checks of shared spaces. A missed check is visible as outstanding work, rather than a blank row that must be discovered later."]],["Janitorial inspection software for internal quality checks",["CleanScan helps facility and janitorial teams verify their recurring cleaning routines. The focus is task execution, digital records and visibility by space. It is not a dedicated regulatory audit platform, a certification service or a substitute for an independent inspection.","A cleaning audit may require additional evidence, scoring or documentation depending on your organization. Establish those requirements before deciding whether the workflow fits."]],["Replace paper inspection sheets when routines become difficult to review",["Paper is a reasonable starting point when only one person checks a small area. Digital records become more useful when multiple shifts share responsibilities or the same checks repeat across many spaces.","Review the records with your team and decide what to change in the cleaning plan. Completion alone does not establish that a space meets every quality or regulatory standard."]]];
const faqs = [["Can I create recurring janitorial checks?","Yes. Define cleaning tasks by space, assign responsibility and choose the recurrence appropriate for your operation."],["Can managers see missed inspections?","Managers can review pending and overdue scheduled checks alongside completion records."],["Does CleanScan certify inspection compliance?","No. It helps organize and document cleaning checks. You remain responsible for applicable standards and independent verification."],["Can I start with a paper checklist?","Yes. Use the free templates to define your checks before moving to digital tasks."]];
const related = [["Cleaning management software","/cleaning-management-software/"],["Restaurant health inspection readiness","/solutions/health-inspection-readiness/"],["Digital restroom cleaning logs","/solutions/restroom-quality-control/"],["Commercial cleaning checklist","/templates/commercial-cleaning-checklist/"]];

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <article className="article-wrap">
        <p className="article-kicker">Cleaning inspections &amp; quality control</p>
        <h1>Cleaning inspection software to see what was checked, and what was missed.</h1>
        <p className="article-lead">Stop collecting inspection sheets at the end of a shift. Give teams recurring cleaning checks and let managers review completed, pending and overdue work by space. CleanScan brings the routine and its records together.</p>
        <div className="hero-actions article-actions">
          <Link className="hero-cta" href="/contact/">Request a Demo</Link>
          <Link className="outline-cta" href="/pricing/">View Pricing</Link>
        </div>
        <section>
          <h2>What you can manage with CleanScan</h2>
          <div className="cards two">
            {features.map(([title, description]) => (
              <article className="card-v1" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        {sections.map(([title, paragraphs]) => (
          <section key={String(title)}>
            <h2>{String(title)}</h2>
            {(paragraphs as string[]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <section>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>
        <section className="article-cta-box">
          <h2>See how CleanScan fits your cleaning routine</h2>
          <p>Tell us which spaces you manage, how often tasks repeat and what records your team needs. Explore the workflow before choosing a plan.</p>
          <div className="hero-actions">
            <Link className="hero-cta" href="/contact/">Request a Demo</Link>
            <Link className="outline-cta" href="/pricing/">View Pricing</Link>
          </div>
        </section>
        <section>
          <h2>Related cleaning resources</h2>
          <ul>{related.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </section>
      </article>
    </main>
  );
}
