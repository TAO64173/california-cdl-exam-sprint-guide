import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title:
    "How to Pass the California CDL Permit Test: 7-Day Study Order for All 3 Tests",
  description:
    "Passing the California CDL permit test is a sequencing problem: General Knowledge (50 questions), Air Brakes (25) and Combination (20), each 80% to pass. Here is the 7-day study order, each test's failure mode, and the California numbers table.",
  alternates: { canonical: "/resources/cdl-written-test/how-to-pass" },
};

const testsTable = [
  {
    test: "General Knowledge",
    questions: "50",
    pass: "40 correct (80%)",
    fails: "Breadth — two handbook sections, no single topic dominates",
  },
  {
    test: "Air Brakes",
    questions: "25",
    pass: "20 correct (80%)",
    fails: "Exact numbers — PSI values you either know cold or miss",
  },
  {
    test: "Combination Vehicles",
    questions: "20",
    pass: "16 correct (80%)",
    fails: "Sequence — coupling/uncoupling order and glad hands",
  },
];

const studyOrder = [
  {
    day: "1",
    focus: "General Knowledge: driving safely (DL-650 Section 2)",
    done: "You can calculate following distance for any vehicle length and speed",
  },
  {
    day: "2",
    focus: "General Knowledge: cargo (Section 3) + numbers table",
    done: "Triangles, tread depth, BAC and tie-down numbers from memory",
  },
  {
    day: "3",
    focus: "Air Brakes: how the system works (Section 5)",
    done: "You can explain cut-in, cut-out, spring brakes and the leak test in plain words",
  },
  {
    day: "4",
    focus: "Air Brakes: the PSI numbers, drilled",
    done: "Every value in the table below, cold, including California's 55 PSI",
  },
  {
    day: "5",
    focus: "Combination: coupling and uncoupling order (Section 6)",
    done: "The 16 coupling steps as one story; red vs blue glad hands by function",
  },
  {
    day: "6",
    focus: "Mixed review, weakest test first",
    done: "Every missed practice question sorted by test and topic, re-read only those blocks",
  },
  {
    day: "7",
    focus: "Light review + test-day checklist",
    done: "Numbers table once in the morning; no new material",
  },
];

const numbersTable = [
  {
    number: "Low-air warning",
    value: "55 PSI in California (many generic apps teach 60 PSI)",
    tested: "Air Brakes",
  },
  { number: "Spring brakes apply", value: "20–45 PSI", tested: "Air Brakes" },
  { number: "Governor cut-in", value: "About 100 PSI", tested: "Air Brakes" },
  { number: "Governor cut-out", value: "120–140 PSI", tested: "Air Brakes" },
  {
    number: "Air leak rate limit",
    value:
      "2 / 3 / 3 / 4 PSI per minute (single vehicle static / combination static / single applied / combination applied)",
    tested: "Air Brakes",
  },
  {
    number: "Air build-up rate",
    value: "85 → 100 PSI within 45 seconds",
    tested: "Air Brakes",
  },
  {
    number: "Following distance",
    value: "1 second per 10 feet of vehicle length, +1 second over 40 mph",
    tested: "General Knowledge",
  },
  {
    number: "Warning triangles",
    value: "10 ft, 100 ft, 200 ft behind the vehicle (divided / one-way); two-way roads warn both directions",
    tested: "General Knowledge",
  },
  {
    number: "Tire tread",
    value: "4/32″ steer tires, 2/32″ other tires",
    tested: "General Knowledge",
  },
  { number: "Alcohol limit", value: "0.04% BAC", tested: "General Knowledge" },
  {
    number: "Cargo tie-downs",
    value: "1 per 10 feet of cargo, never fewer than 2",
    tested: "General Knowledge",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "7-day study order for the California CDL permit test",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Days 1-2: General Knowledge",
      text: "Study driving safely (DL-650 Section 2), then cargo (Section 3) and the numbers table: following distance, warning triangles, tread depth, BAC and tie-downs.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Days 3-4: Air Brakes",
      text: "Learn how the air brake system works, then drill the PSI numbers cold, including California's 55 PSI low-air warning.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Day 5: Combination Vehicles",
      text: "Learn the 16 coupling steps as one sequence and the red/blue glad-hand functions.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Days 6-7: Mixed review",
      text: "Sort every missed practice question by test and topic, re-read only those blocks, then a light numbers review the day before.",
    },
  ],
};

const linkClass = "text-navy underline underline-offset-2";
const h2Class = "font-display text-xl font-bold text-navy";
const tableWrapClass = "mt-4 overflow-x-auto rounded-sm border border-line";
const thClass = "px-4 py-3 font-display font-semibold";
const tdClass = "px-4 py-3 text-ink-muted";

export default function HowToPassPermitTestPage() {
  return (
    <ResourcePage
      title="How to Pass the California CDL Permit Test"
      description="The California CDL permit test is three separate knowledge tests — General Knowledge (50 questions), Air Brakes (25) and Combination Vehicles (20) — each 80% to pass. Study them in failure-mode order over about seven days: breadth first, then PSI numbers, then coupling sequence."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "California CDL Written Test", href: "/resources/cdl-written-test" },
        { label: "How to Pass the Permit Test" },
      ]}
      path="/resources/cdl-written-test/how-to-pass"
      dateModified="2026-12-20"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How do I pass the California CDL permit test?"
        source="California Commercial Driver Handbook (DL-650)"
      >
        <p>
          The California CDL permit test is three separate knowledge tests — General
          Knowledge (50 questions), Air Brakes (25) and Combination Vehicles (20) — and you
          must score <strong>80% on each one</strong>. People who fail usually studied all
          three the same way: random practice questions. Each test fails you differently —
          General Knowledge on breadth, Air Brakes on exact PSI numbers, Combination on step
          order — so study them in that sequence, one failure mode at a time, over about
          seven days. The plan below gives the day-by-day order and the California numbers
          (including the <strong>55 PSI</strong> low-air warning that generic apps get
          wrong).
        </p>
      </QuickAnswer>

      <section>
        <h2 className={h2Class}>The three tests at a glance</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Test</th>
                <th className={thClass}>Questions</th>
                <th className={thClass}>To pass</th>
                <th className={thClass}>How it fails people</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {testsTable.map((row) => (
                <tr key={row.test}>
                  <td className="px-4 py-3 font-medium text-ink">{row.test}</td>
                  <td className={tdClass}>{row.questions}</td>
                  <td className={tdClass}>{row.pass}</td>
                  <td className={tdClass}>{row.fails}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          You get three attempts at each test. For the full rules — who takes which test,
          attempts, and the 14-day Commercial Learner&apos;s Permit hold before the skills
          test — see{" "}
          <a href="/resources/cdl-written-test" className={linkClass}>
            the California CDL written test overview: questions, passing score and
            requirements
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Why random practice questions stall</h2>
        <p className="mt-3 text-ink-muted">
          Apps shuffle all three tests into one deck, so a coupling-order question sits next
          to a following-distance question and neither sticks. Worse, many generic apps teach
          national figures that differ from California&apos;s handbook — most famously a 60
          PSI low-air warning, where California DL-650 says <strong>55 PSI</strong>. If you
          memorize the app&apos;s number, you can know the concept and still miss the
          question. Study handbook-first, subject by subject, and use practice questions only
          to check each block after you learn it.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>The 7-day study order</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Day</th>
                <th className={thClass}>Focus</th>
                <th className={thClass}>What &ldquo;done&rdquo; looks like</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {studyOrder.map((row) => (
                <tr key={row.day}>
                  <td className="px-4 py-3 font-medium text-ink">{row.day}</td>
                  <td className={tdClass}>{row.focus}</td>
                  <td className={tdClass}>{row.done}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Short on time? Compress to three days by merging Days 1–2, 3–4 and 5–6 — but do
          not merge subjects into one session. Keeping each test&apos;s failure mode separate
          is the whole point.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>The California numbers table (all three tests)</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Number</th>
                <th className={thClass}>Value</th>
                <th className={thClass}>Where it is tested</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {numbersTable.map((row) => (
                <tr key={row.number}>
                  <td className="px-4 py-3 font-medium text-ink">{row.number}</td>
                  <td className={tdClass}>{row.value}</td>
                  <td className={tdClass}>{row.tested}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          For the full air-brake set with the reasoning behind each value, see{" "}
          <a href="/resources/cdl-air-brakes/psi" className={linkClass}>
            CDL air brake PSI numbers: the complete California cheat sheet
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Study each test by its failure mode</h2>
        <p className="mt-3 text-ink-muted">
          <strong>General Knowledge — cover the map, don&apos;t chase topics.</strong> Fifty
          questions across driving safely and cargo means your misses cluster in blocks you
          skipped. Work the topic map in{" "}
          <a href="/resources/cdl-general-knowledge/how-to-pass" className={linkClass}>
            how to pass the CDL General Knowledge test: numbers table and study order
          </a>
          , and treat every &ldquo;what should you do&rdquo; question as a space-management
          question — including{" "}
          <a href="/resources/cdl-written-test/tailgating-question" className={linkClass}>
            what to do when you are being tailgated, and why the answer says &ldquo;increase
            your following distance&rdquo;
          </a>
          .
        </p>
        <p className="mt-3 text-ink-muted">
          <strong>Air Brakes — numbers first, concepts second.</strong> Twenty-five
          questions, and a large share hinge on the PSI table above. Learn what each part
          does, then drill the values until the California figures are automatic:{" "}
          <a href="/resources/cdl-air-brakes/how-to-pass" className={linkClass}>
            how to pass the CDL Air Brakes test
          </a>{" "}
          walks through the order, and{" "}
          <a href="/resources/cdl-air-brakes/low-air-warning" className={linkClass}>
            the California low-air warning at 55 PSI, not 60
          </a>{" "}
          covers the number apps get wrong.
        </p>
        <p className="mt-3 text-ink-muted">
          <strong>Combination — learn the chain, not the facts.</strong> &ldquo;What do you
          do right after connecting the air lines?&rdquo; is only answerable if you hold all
          16 coupling steps in order.{" "}
          <a href="/resources/cdl-combination-vehicles/how-to-pass" className={linkClass}>
            How to pass the CDL Combination Vehicles test: coupling order and glad hands
          </a>{" "}
          groups the steps into five blocks you can recite. The concept questions that sit
          beside the sequence — why the last trailer rolls first — are in{" "}
          <a
            href="/resources/cdl-combination-vehicles/rearward-amplification"
            className={linkClass}
          >
            rearward amplification and crack-the-whip explained
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>First attempt, all three tests ahead:</strong> follow the 7-day order
            above; resist starting with a shuffled practice deck.
          </li>
          <li>
            <strong>Failed one test by a few questions:</strong> do not re-study everything.
            Name the failure mode — breadth, numbers or sequence — and redo only that
            test&apos;s two days. You have three attempts per test; spend them on a fixed
            weakness, not a repeat.
          </li>
          <li>
            <strong>Failed two or three tests:</strong> your problem is sequencing, not
            ability. Restart at Day 1 and keep subjects in separate sessions this time.
          </li>
          <li>
            <strong>Permit passed, skills test next:</strong> the written plan ends here.
            Pre-trip inspection is a spoken performance, not a knowledge test — start with{" "}
            <a href="/resources/cdl-pre-trip/how-to-memorize" className={linkClass}>
              how to memorize the CDL pre-trip inspection
            </a>
            . Note that Entry-Level Driver Training (ELDT) is a separate requirement before
            the skills test; this page does not satisfy it.
          </li>
        </ul>
      </section>

      <section>
        <h2 className={h2Class}>Study the whole sprint in order</h2>
        <p className="mt-3 text-ink-muted">
          This page is the map; the three subject pages are the territory. If you want
          General Knowledge, Air Brakes numbers, Combination order and Pre-Trip structure in
          one short, ordered pass, see the{" "}
          <a href="/resources/cdl-study-guide" className={linkClass}>
            California CDL Exam Sprint Guide — what to study and how to prepare
          </a>{" "}
          ($9.99 one-time PDF, no subscription). It is a study aid built around DL-650, not a
          replacement for the handbook — always confirm against the current California
          Commercial Driver Handbook before your test.
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-written-test", label: "California CDL Written Test Overview" },
          {
            href: "/resources/cdl-general-knowledge/how-to-pass",
            label: "How to Pass the General Knowledge Test",
          },
          {
            href: "/resources/cdl-air-brakes/how-to-pass",
            label: "How to Pass the Air Brakes Test",
          },
          {
            href: "/resources/cdl-combination-vehicles/how-to-pass",
            label: "How to Pass the Combination Vehicles Test",
          },
          {
            href: "/resources/cdl-general-knowledge/warning-triangles",
            label: "Warning Triangles: 10, 100, 200 Feet — and When That Answer Is Wrong",
          },
          {
            href: "/resources/cdl-general-knowledge/railroad-crossing",
            label: "CDL Railroad Crossing Rules: Stop 15–50 Feet — Who Must Stop",
          },
          {
            href: "/resources/cdl-air-brakes/abs",
            label: "CDL ABS Rules: It Does Not Shorten Stopping Distance",
          },
          {
            href: "/resources/cdl-general-knowledge/cargo-tie-downs",
            label: "CDL Cargo Tie-Downs: How Many Do You Need?",
          },
          {
            href: "/resources/cdl-combination-vehicles/rearward-amplification",
            label: "Rearward Amplification & Crack-the-Whip: Why the Last Trailer Rolls First",
          },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How many questions are on the California CDL permit test?",
            answer:
              "It is three tests: General Knowledge has 50 questions, Air Brakes 25 and Combination Vehicles 20. You need 80% on each — 40, 20 and 16 correct respectively.",
          },
          {
            question: "What order should I study for the CDL permit test?",
            answer:
              "General Knowledge first (breadth), then Air Brakes (PSI numbers), then Combination (coupling sequence), then a mixed review day. Studying one subject per session beats shuffled practice questions.",
          },
          {
            question: "How many times can you fail the California CDL permit test?",
            answer:
              "You get three attempts at each knowledge test. If you fail the same test three times, your application is no longer valid and you must reapply — confirm current retesting rules with the California DMV.",
          },
          {
            question: "Why do apps say the low-air warning is 60 PSI?",
            answer:
              "60 PSI is the figure in many generic national materials. California's Commercial Driver Handbook (DL-650) uses 55 PSI, and California questions follow DL-650.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
