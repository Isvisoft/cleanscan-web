import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Free Ice Machine Cleaning Log Template PDF",
  description: "Download a free ice machine cleaning log template PDF for restaurants and commercial kitchens. Record equipment ID, cleaning and sanitizing, issues, initials and verification.",
  alternates: { canonical: "/templates/ice-machine-cleaning-log/" },
};
const headers = ["Date / time","Machine ID","Work performed","Staff initials","Issues / action","Verified by"];
const rows = [["Dec 3, 8 AM","ICE-01","Cleaned and sanitized per manual","JS","None","Manager"],["Dec 3, 10 AM","ICE-02","Scheduled cleaning recorded","AL","Service requested","Shift lead"]];
const faqs = [["How often should an ice machine be cleaned?","Follow the manufacturer's instructions, the conditions of use and applicable local food safety requirements. Review the machine regularly for issues that require additional attention."],["What should an ice machine cleaning record contain?","Include equipment identification, date, cleaning or sanitizing work completed, staff initials, issues or corrective action, and verification where required."],["Is this a health inspection compliance certificate?","No. It is a record template. Completing it does not by itself establish regulatory compliance."]];
const related = [["Commercial kitchen cleaning checklist","/templates/kitchen-cleaning-checklist/"],["Restaurant cleaning schedule","/templates/restaurant-cleaning-schedule-template/"],["Restaurant health inspection checklist","/templates/restaurant-health-inspection-checklist/"]];

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <article className="article-wrap">
        <p className="article-kicker">Free Printable Template</p>
        <h1>Ice Machine Cleaning Log (Free Printable PDF)</h1>
        <p className="article-lead">Use this printable ice machine cleaning log to document cleaning and sanitizing events for each ice machine in a restaurant, bar or commercial kitchen. Record the equipment, date, work performed and verification. Download the blank PDF without an account.</p>
        <div className="hero-actions article-actions">
          <a className="hero-cta" href="/downloads/ice-machine-cleaning-log.pdf" download>Download Free PDF</a>
          <a className="outline-cta" href="#example">View Example</a>
          <Link className="outline-cta" href="/cleaning-schedule-app/">Use a Digital Log</Link>
        </div>
        <section id="example">
          <h2>Ice Machine Cleaning Log: example entries</h2>
          <p>These sample entries show how the blank printable form can be completed. Use your actual dates, equipment or spaces, tasks and verification.</p>
          <div className="template-table-wrap">
            <table className="template-table">
              <thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
              <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <a className="hero-cta" href="/downloads/ice-machine-cleaning-log.pdf" download>Download the Blank PDF</a>
        </section>
        <section>
          <h2>How to use an ice machine cleaning log</h2>
          <p>Identify each machine and set its cleaning and sanitizing schedule using the manufacturer's instructions and applicable food safety requirements. Record the actual work performed, the person responsible and any issues that require follow-up.</p>
          <p>Use this log as a record, not as a replacement for the manufacturer's procedure. Follow approved product instructions, including any required contact time, rinsing, and safe return to service. Do not rely on a generic cleaning interval for every machine.</p>
        </section>
        <section className="article-cta-box">
          <h2>Schedule recurring kitchen cleaning digitally</h2>
          <p>When paper logs become difficult to review across shifts, CleanScan lets teams schedule recurring tasks and review completion records by space.</p>
          <div className="hero-actions">
            <Link className="hero-cta" href="/cleaning-schedule-app/">See How CleanScan Works</Link>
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
