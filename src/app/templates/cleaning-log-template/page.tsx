import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Free Cleaning Log Template PDF for Workplaces",
  description: "Download a free printable cleaning log template PDF for businesses. Record dates, areas, completed tasks, staff initials, issues and supervisor sign-off.",
  alternates: { canonical: "/templates/cleaning-log-template/" },
};
const headers = ["Date / time","Area","Task completed","Staff initials","Issue / action","Verified by"];
const rows = [["Dec 3, 9 AM","Reception","Clean counters and handles","JS","None","Shift lead"],["Dec 3, 11 AM","Staff kitchen","Clean sink and counters","AL","Refilled soap","Supervisor"],["Dec 3, 2 PM","Shared restroom","Check fixtures and floor","JS","Removed spill","Shift lead"]];
const faqs = [["Is the cleaning log template free?","Yes. The blank printable PDF is free and does not require an account."],["Can I use the log as a cleaning sign-off sheet?","Yes. Staff can record completion and initials, and a supervisor can record verification."],["How long should I keep cleaning records?","Follow the retention policy and applicable requirements for your workplace. This template does not establish a legal retention period."]];
const related = [["Restroom cleaning log","/templates/restroom-cleaning-log/"],["Commercial cleaning checklist","/templates/commercial-cleaning-checklist/"],["Restaurant cleaning schedule","/templates/restaurant-cleaning-schedule-template/"]];

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <article className="article-wrap">
        <p className="article-kicker">Free Printable Template</p>
        <h1>Cleaning Log Template (Free Printable PDF)</h1>
        <p className="article-lead">Use this free cleaning log template to record completed cleaning tasks across offices, restaurants, shared facilities and other workplaces. Download the blank PDF without an account and adapt it to your daily or weekly routine.</p>
        <div className="hero-actions article-actions">
          <a className="hero-cta" href="/downloads/workplace-cleaning-log.pdf" download>Download Free PDF</a>
          <a className="outline-cta" href="#example">View Example</a>
          <Link className="outline-cta" href="/cleaning-management-software/">Use a Digital Log</Link>
        </div>
        <section id="example">
          <h2>Cleaning Log Template: example entries</h2>
          <p>These sample entries show how the blank printable form can be completed. Use your actual dates, equipment or spaces, tasks and verification.</p>
          <div className="template-table-wrap">
            <table className="template-table">
              <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
              <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <a className="hero-cta" href="/downloads/workplace-cleaning-log.pdf" download>Download the Blank PDF</a>
        </section>
        <section>
          <h2>What should a cleaning record sheet include?</h2>
          <p>Record the date and time, the area cleaned, the work performed, the person responsible, any issue or corrective action, and a supervisor check where required. Keep completed records separate from planned tasks.</p>
          <p>Use a cleaning checklist to define what needs to be done, a schedule to decide when, and this log to record what actually happened. For hourly restroom checks, use the dedicated restroom cleaning log.</p>
        </section>
        <section className="article-cta-box">
          <h2>Track cleaning records digitally</h2>
          <p>When paper logs become difficult to review across shifts, CleanScan lets teams schedule recurring tasks and review completion records by space.</p>
          <div className="hero-actions">
            <Link className="hero-cta" href="/cleaning-management-software/">See How CleanScan Works</Link>
            <Link className="outline-cta" href="/contact/">Request a Demo</Link>
          </div>
        </section>
        <section>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>
        <section>
          <h2>Related cleaning templates</h2>
          <ul>{related.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          <p><Link href="/templates/">Browse all free cleaning templates</Link></p>
        </section>
      </article>
    </main>
  );
}
