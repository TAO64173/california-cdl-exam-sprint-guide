import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Cargo Tie-Downs: How Many Do You Need? (1 per 10 Feet, Minimum 2)",
  description:
    "California DL-650 rule: at least one tie-down for each 10 feet of cargo, and never fewer than two. Here is the length-by-length table — and why the federal roadside count differs by one.",
  alternates: { canonical: "/resources/cdl-general-knowledge/cargo-tie-downs" },
};

const lengthRows = [
  { length: "4 feet, light (1,100 lb or less)", dl650: "2 (the minimum-two rule)", federal: "1" },
  { length: "8 feet", dl650: "2", federal: "2" },
  { length: "15 feet", dl650: "2", federal: "3" },
  { length: "20 feet", dl650: "2", federal: "3" },
  { length: "25 feet", dl650: "3", federal: "4" },
  { length: "30 feet", dl650: "3", federal: "4" },
  { length: "40 feet", dl650: "4", federal: "5" },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to calculate CDL cargo tie-downs (DL-650 rule)",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Divide cargo length by 10 feet",
      text: "Cargo should have at least one tie-down for each 10 feet of cargo.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Round up",
      text: "Any part of a 10-foot section counts as a section: a 25-foot load needs 3 tie-downs.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Apply the minimum of two",
      text: "No matter how small the cargo is, at least two tie-downs must hold it.",
    },
  ],
};

export default function CargoTieDownsPage() {
  return (
    <ResourcePage
      title="How Many Tie-Downs Does CDL Cargo Need?"
      description="Cargo tie-down count for the California CDL General Knowledge test: at least one tie-down per 10 feet of cargo and never fewer than two (DL-650 3.3.2), with a length table and the federal 49 CFR 393.110 count side by side."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Cargo Tie-Downs" },
      ]}
      path="/resources/cdl-general-knowledge/cargo-tie-downs"
      dateModified="2026-12-23"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How many tie-downs does cargo need on the CDL test?"
        source="California Commercial Driver Handbook (DL-650), Section 3.3.2"
      >
        <p>
          For the California CDL General Knowledge test, the answer comes from DL-650 Section
          3.3.2: cargo should have <strong>at least one tie-down for each 10 feet of cargo</strong>,
          and <strong>no matter how small the cargo is, at least two tie-downs</strong> holding it.
          So a 25-foot load needs 3 tie-downs on the test (25 ÷ 10, rounded up), and even a 4-foot
          crate needs 2. One warning: the federal roadside rule (49 CFR 393.110) counts slightly
          differently — the table below shows both, so you answer the test question with the
          handbook number and still know what an inspector counts.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The length table: DL-650 test answer vs federal count
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Cargo length</th>
                <th className="px-4 py-3 font-display font-semibold">DL-650 (test answer)</th>
                <th className="px-4 py-3 font-display font-semibold">
                  Federal 393.110, not blocked from moving forward
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {lengthRows.map((row) => (
                <tr key={row.length}>
                  <td className="px-4 py-3 font-medium text-ink">{row.length}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.dl650}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.federal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          How to read it: the DL-650 column is simply length ÷ 10, rounded up, with a floor of 2.
          The federal column starts the first 10 feet at 2 tie-downs (for anything over 5 feet, or
          short but over 1,100 pounds) and adds one for each additional 10 feet or part of 10 feet
          — which is why it runs exactly one higher once cargo passes 10 feet. If the cargo is
          blocked from moving forward by a header board, bulkhead or other cargo, the federal count
          drops back to one per 10 feet or part of 10 feet, matching the handbook.
        </p>
        <p className="mt-3 text-ink-muted">
          One line to carry into the test:{" "}
          <strong className="text-navy">divide by ten, round up, never below two.</strong>
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Why the two counts differ</h2>
        <p className="mt-3 text-ink-muted">
          DL-650 gives a rule of thumb written for the knowledge test; 49 CFR 393.110 gives the
          enforceable minimum an inspector applies, and it also weighs the article and whether
          anything blocks it from sliding forward. Neither is &ldquo;wrong&rdquo; — they answer
          different questions. On the permit test, a question that says &ldquo;how many
          tie-downs&rdquo; with no mention of blocking or weight is fishing for the handbook rule.
          On the road, secure to the federal count or stricter; using the test answer on a 25-foot
          unblocked load would leave you one tie-down short.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Count is not enough: the strength rule
        </h2>
        <p className="mt-3 text-ink-muted">
          Tie-downs must also be strong enough, of the proper type, and attached correctly. Under
          the federal rule (49 CFR 393.106(d)), the aggregate working load limit of the tie-downs
          securing an article must be at least half the weight of that article — a 12,000-pound
          load needs tie-downs whose working load limits add up to at least 6,000 pounds. Blocking
          and bracing keep cargo from shifting; covering protects the load and other road users.
          Special cargo (logs, metal coils, paper rolls, concrete pipe and similar) has its own
          securement rules in 49 CFR Part 393 — beyond what the General Knowledge test asks, but the
          reason a single count never covers every load.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Check it after you start: 50 miles, then 150 or 3 hours
        </h2>
        <p className="mt-3 text-ink-muted">
          Securement is re-checked on the road, and those numbers are test material too. Inspect
          the cargo and its securement devices within the first 50 miles after beginning a trip,
          then re-examine whenever your duty status changes, after 3 hours of driving, or after 150
          miles — whichever comes first (49 CFR 392.9; DL-650 Section 3 teaches the same rhythm).
          Sealed loads you are ordered not to open are the exception: you cannot inspect the cargo,
          but you still check that you do not exceed gross and axle weight limits.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You answer 1 for a short load:</strong> that is the
            federal count for a light article 5 feet or under. The test answer is 2 —
            &ldquo;no matter how small the cargo, at least two tie-downs.&rdquo;
          </li>
          <li>
            <strong className="text-navy">You round down on length:</strong> 25 feet is not 2
            tie-downs. Any part of a 10-foot section counts as a section: 25 ÷ 10 rounds up to 3.
          </li>
          <li>
            <strong className="text-navy">Numbers generally are your weak spot:</strong> tie-downs
            are one row of a short list — following distance, warning triangles, tread depth and
            the 0.04 BAC limit are the others, in{" "}
            <a href="/resources/cdl-general-knowledge/how-to-pass" className="text-navy underline underline-offset-2">
              how to pass the CDL General Knowledge test
            </a>
            . The triangle distances have their own trap version in{" "}
            <a href="/resources/cdl-general-knowledge/warning-triangles" className="text-navy underline underline-offset-2">
              where do you place warning triangles
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Studying all three permit tests:</strong> the study order
            for General Knowledge, Air Brakes and Combination together is in{" "}
            <a href="/resources/cdl-written-test/how-to-pass" className="text-navy underline underline-offset-2">
              how to pass the California CDL permit test: 7-day study order for all 3 tests
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Keep the numbers in order</h2>
        <p className="mt-3 text-ink-muted">
          One number rarely fails anyone — the right number in the wrong rulebook does. If you want
          the General Knowledge numbers, Air Brakes pressures, Combination order and Pre-Trip
          structure in one short, ordered pass, see the{" "}
          <a href="/resources/cdl-study-guide" className="text-navy underline underline-offset-2">
            California CDL Exam Sprint Guide — what to study and how to prepare
          </a>{" "}
          ($9.99 one-time PDF, no subscription). It is a study aid built around DL-650, not a
          replacement for the handbook.
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-written-test/how-to-pass", label: "How to Pass the California CDL Permit Test (All 3 Tests)" },
          { href: "/resources/cdl-general-knowledge/how-to-pass", label: "How to Pass the CDL General Knowledge Test" },
          { href: "/resources/cdl-general-knowledge/warning-triangles", label: "Warning Triangles: 10, 100, 200 Feet — and When That Answer Is Wrong" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How many tie-downs does cargo need on the CDL test?",
            answer:
              "At least one tie-down for each 10 feet of cargo, and at least two tie-downs no matter how small the cargo is (California DL-650, Section 3.3.2).",
          },
          {
            question: "How many tie-downs for a 25-foot load?",
            answer:
              "Three by the DL-650 rule: 25 ÷ 10 = 2.5, rounded up to 3. The federal minimum for a 25-foot article not blocked from moving forward is 4 (49 CFR 393.110).",
          },
          {
            question: "Can one tie-down ever be enough?",
            answer:
              "Not on the test — the handbook minimum is two. On the road, federal rules allow one only for an article 5 feet or shorter and 1,100 pounds or lighter that is not blocked forward; anything heavier or longer needs at least two.",
          },
          {
            question: "How often must cargo securement be checked?",
            answer:
              "Within the first 50 miles of the trip, then at every change of duty status, after 3 hours, or after 150 miles, whichever comes first.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
