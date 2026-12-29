import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Cleaning Tracking App for Teams & Facilities",
  description: "Track cleaning task completion, missed work and cleaning history by space. CleanScan helps managers see who is responsible and what remains pending.",
  alternates: { canonical: "/cleaning-tracking-app/" },
};
const features = [["Track task status","See recorded completion and outstanding tasks by monitored space."],["Keep a digital cleaning history","Review records over time to understand recurring gaps and investigate missed work."],["Assign ownership","Give each cleaning task a responsible person or team rather than leaving responsibility implicit."],["Track repeated routines","Connect task records to recurring cleaning schedules so new work is organized according to the routine."],["Review space-level metrics","Identify which areas need more attention by reviewing cleaning performance and completion data."],["Share latest cleaning time","Use printable QR signs to display the latest cleaning status in suitable public areas."]];
const sections = [["Cleaning task tracking vs scheduling",["Scheduling establishes when cleaning is due. Tracking shows whether staff have recorded completion and which tasks remain outstanding. Both are useful, but a schedule alone cannot tell managers whether the work was recorded.","CleanScan connects recurring work with digital completion history. For planning frequencies and timing, see the dedicated cleaning schedule app."]],["See cleaning records without collecting checklists",["A signed paper sheet can be hard to review when work is spread across multiple areas. Digital cleaning records allow managers to see status by space and revisit the history when a question arises.","For example, a manager can review the outstanding kitchen tasks before the next shift and check recurring restroom records separately. Tracking is about the cleaning work, not employee location or time-clock monitoring."]],["Where a cleaning tracker makes sense",["Use cleaning tracking for restaurant kitchens, public restrooms, office common areas and other facilities with recurring work. Define each monitored area according to how your team manages its routine.","If you only need a blank sheet for occasional cleaning, the free cleaning log template may be sufficient. Move to digital tracking when reviewing multiple spaces or shifts becomes difficult."]]];
const faqs = [["What does a cleaning tracking app track?","It tracks scheduled cleaning tasks, their recorded completion, pending or overdue work and cleaning history by monitored space."],["Does it track staff locations?","The workflow described here tracks cleaning tasks and records, not live employee location."],["Can I track cleaning in multiple areas?","Yes. Set up monitored spaces, configure their cleaning tasks and review their records separately."],["Can I replace my paper cleaning log?","Yes, if your needs are covered by recurring digital tasks and completion records. You can start with the free cleaning log template to define the routine."]];
const related = [["Cleaning checklist app","/cleaning-checklist-app/"],["Cleaning schedule app","/cleaning-schedule-app/"],["Free cleaning log template","/templates/cleaning-log-template/"],["Cleaning management software","/cleaning-management-software/"]];

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <article className="article-wrap">
        <p className="article-kicker">Cleaning task tracking</p>
        <h1>Cleaning tracking app to know what has actually been recorded.</h1>
        <p className="article-lead">A cleaning plan tells you what should happen. CleanScan lets your team record what did happen, so managers can review completed, pending and overdue cleaning tasks without chasing paper sign-offs.</p>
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
