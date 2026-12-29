import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Hotel Housekeeping Software for Cleaning Tasks",
  description: "Organize recurring hotel housekeeping cleaning tasks and records by room or shared space. Track completion and missed checks with CleanScan.",
  alternates: { canonical: "/hotel-housekeeping-software/" },
};
const features = [["Organize hotel spaces","Set up monitored spaces such as guest rooms, corridors, public restrooms, reception and staff areas according to your operational needs."],["Recurring housekeeping tasks","Plan daily, weekly and periodic cleaning routines with frequencies that match each space."],["Responsibilities by team","Assign tasks to the staff responsible for the area and review what remains outstanding."],["Digital cleaning checklists","Give housekeeping staff a repeatable checklist for the work that needs to be recorded."],["Supervisor visibility","Review cleaning completion history and metrics across monitored spaces without collecting separate sheets."],["Public-area QR status","Display the latest recorded cleaning time for suitable shared spaces such as public restrooms."]];
const sections = [["A housekeeping workflow built around spaces",["Start by identifying the rooms and common areas where you want to track cleaning. Define the tasks, assign responsibilities and schedule recurring checks. Staff record completed tasks and managers review progress by space.","For example, lobby checks might repeat throughout the day, while back-of-house cleaning follows a weekly schedule. Each area can have its own routine without requiring a separate spreadsheet."]],["What CleanScan does and does not replace",["CleanScan focuses on cleaning schedules, task execution and records. It is not a hotel property management system (PMS), reservation platform or automatic room turnover system connected to guest bookings.","If you need to trigger cleaning directly from check-out events, manage room inventory or dispatch staff based on live occupancy, review those requirements separately. CleanScan is suited to the cleaning routines you configure and monitor."]],["From housekeeping checklist to digital routine",["Define the tasks your housekeeping team needs using a free printable checklist, then transfer repeatable work into digital schedules. This helps establish a common routine before adding more spaces.","The pricing model is based on monitored spaces. Review how you want to organize rooms and shared areas before choosing a plan."]]];
const faqs = [["Can I use CleanScan for hotel housekeeping?","Yes, for configurable cleaning tasks, schedules and records by monitored space. It does not replace reservation or hotel property management software."],["Can different hotel areas have different cleaning schedules?","Yes. Configure each space and its recurring cleaning tasks according to your routine."],["Can I track whether cleaning tasks have been recorded?","Yes. Review completed, pending and overdue work and cleaning history by space."],["Does CleanScan integrate with my hotel PMS?","A PMS integration is not part of the housekeeping workflow described here. Discuss any integration requirements before selecting the software."]];
const related = [["Free hotel housekeeping checklist","/templates/hotel-cleaning-checklist/"],["Cleaning schedule app","/cleaning-schedule-app/"],["Cleaning management software","/cleaning-management-software/"],["Pricing by monitored space","/pricing/"]];

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <article className="article-wrap">
        <p className="article-kicker">Hotel &amp; hospitality cleaning operations</p>
        <h1>Hotel housekeeping software focused on cleaning execution.</h1>
        <p className="article-lead">Guest rooms, public restrooms and shared areas need different cleaning routines. CleanScan helps housekeeping teams assign recurring tasks, record completed work and give supervisors visibility into each monitored space.</p>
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
