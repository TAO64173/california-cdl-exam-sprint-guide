import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title:
    "How to Pass the CDL General Knowledge Test: Numbers Table + Study Order (California)",
  description:
    "The CDL General Knowledge test is 50 questions, 80% to pass. Learn the following-distance formula, the number table (triangles, tread, BAC, tie-downs), and a two-day study order from California DL-650.",
  alternates: { canonical: "/resources/cdl-general-knowledge/how-to-pass" },
};

const numbersTable = [
  {
    number: "Following distance",
    rule: "1 second for each 10 feet of vehicle length, plus 1 second if you are going over 40 mph",
  },
  {
    number: "Warning triangles",
    rule: "10 ft, 100 ft and 200 ft behind the vehicle on divided / one-way highways; on two-way roads, 10 ft at a corner plus 100 ft ahead and behind (see warning triangles placement)",
  },
  {
    number: "Railroad crossing stop",
    rule: "Required vehicles stop 15–50 ft from the nearest rail (see railroad crossing rules: who must stop, who slows)",
  },
  {
    number: "Tire tread depth",
    rule: "At least 4/32″ on steer (front) tires; at least 2/32″ on other tires",
  },
  {
    number: "Alcohol limit",
    rule: "0.04% BAC for CDL holders — half the regular-driver 0.08% limit",
  },
  {
    number: "Cargo tie-downs",
    rule: "At least 1 tie-down for each 10 feet of cargo, and never fewer than 2",
  },
];

const followingDistance = [
  { length: "20 ft", slow: "2 seconds", fast: "3 seconds" },
  { length: "30 ft", slow: "3 seconds", fast: "4 seconds" },
  { length: "40 ft", slow: "4 seconds", fast: "5 seconds" },
  { length: "50 ft", slow: "5 seconds", fast: "6 seconds" },
  { length: "60 ft", slow: "6 seconds", fast: "7 seconds" },
];

const topicMap = [
  {
    block: "1. Inspection & basic control",
    learn: "Pre-trip inspection purpose, basic vehicle control, shifting",
    check: "Why you inspect, what a defect means, smooth control inputs",
  },
  {
    block: "2. Seeing & communicating",
    learn: "Look far ahead, mirror use, signaling",
    check: "How early you spot hazards and warn others",
  },
  {
    block: "3. Speed management",
    learn: "Stopping distance grows with speed and weight; downgrades; curves",
    check: "Slowing before the curve or downgrade, not during",
  },
  {
    block: "4. Space management",
    learn: "Space ahead, behind, to the sides, above and below",
    check: "The following-distance formula and the tailgating answer",
  },
  {
    block: "5. Conditions",
    learn: "Night, fog, winter, hot weather, railroad crossings",
    check: "Reduced speed, increased space, the 15–50 ft rail stop",
  },
  {
    block: "6. Emergencies",
    learn: "Tire failure, brake failure, skids, fires, accident procedures",
    check: "First action in the first seconds — usually control, then stop safely",
  },
  {
    block: "7. Cargo (Section 3)",
    learn: "Inspecting cargo, weight and balance, securing loads",
    check: "Tie-down minimums, top-heavy loads, checking after starting out",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to calculate CDL following distance",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Divide vehicle length by 10",
      text: "Allow 1 second of following distance for each 10 feet of vehicle length. A 40-foot vehicle starts at 4 seconds.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Add 1 second over 40 mph",
      text: "If your speed is over 40 mph, add 1 second. The 40-foot vehicle at 55 mph needs 5 seconds.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Count against a fixed object",
      text: "Watch the vehicle ahead pass a fixed object, then count the seconds until you pass the same object to check your gap.",
    },
  ],
};

const linkClass = "text-navy underline underline-offset-2";
const h2Class = "font-display text-xl font-bold text-navy";
const tableWrapClass = "mt-4 overflow-x-auto rounded-sm border border-line";
const thClass = "px-4 py-3 font-display font-semibold";
const tdClass = "px-4 py-3 text-ink-muted";

export default function HowToPassGeneralKnowledgePage() {
  return (
    <ResourcePage
      title="How to Pass the CDL General Knowledge Test (California)"
      description="General Knowledge is the biggest of the three California CDL knowledge tests: 50 questions drawn from DL-650 Section 2 (Driving Safely) and Section 3 (Transporting Cargo Safely). Study it in handbook order, lock in the numbers table, and treat every situation question as a space-management question."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "California CDL Written Test", href: "/resources/cdl-written-test" },
        { label: "How to Pass the General Knowledge Test" },
      ]}
      path="/resources/cdl-general-knowledge/how-to-pass"
      dateModified="2026-12-19"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How do I pass the CDL General Knowledge test?"
        source="California Commercial Driver Handbook (DL-650), Sections 2 and 3"
      >
        <p>
          General Knowledge is the biggest of the three California CDL knowledge tests:{" "}
          <strong>50 questions</strong>, and you need <strong>40 correct (80%)</strong>.
          People rarely fail it on one hard topic — they fail it on breadth: safe-driving
          rules, space and speed management, and cargo securement, with a handful of exact
          numbers scattered across all of it. Study it in handbook order (driving safely
          first, cargo second), lock in the numbers table below — following distance,
          warning triangles, tire tread, BAC limit, cargo tie-downs — and treat every
          &ldquo;what should you do&rdquo; question as a space-management question, and you
          cover the core of the test.
        </p>
      </QuickAnswer>

      <section>
        <h2 className={h2Class}>The test at a glance</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Item</th>
                <th className={thClass}>General Knowledge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Questions</td>
                <td className={tdClass}>50</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Passing score</td>
                <td className={tdClass}>80% (40 correct)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Who takes it</td>
                <td className={tdClass}>Every CDL applicant (Class A, B and C)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Handbook source</td>
                <td className={tdClass}>
                  California Commercial Driver Handbook (DL-650), mainly Section 2 (Driving
                  Safely) and Section 3 (Transporting Cargo Safely)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Core topics</td>
                <td className={tdClass}>
                  Vehicle inspection basics, basic control, seeing &amp; communicating, speed
                  and space management, night/fog/winter driving, railroad crossings,
                  emergencies and skids, cargo inspection, weight, balance and securement
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          If you are still deciding which tests you need, start with{" "}
          <a href="/resources/cdl-written-test" className={linkClass}>
            the California CDL written test overview: questions, passing score and
            requirements
          </a>{" "}
          and come back here for the General Knowledge study order.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Why people miss General Knowledge questions</h2>
        <p className="mt-3 text-ink-muted">
          Air Brakes fails people on numbers and Combination fails people on sequence.
          General Knowledge fails people on <em>coverage</em>. Fifty questions drawn from
          two handbook sections means no single topic dominates — a few questions on space
          management, a few on speed, a few on cargo, a few on emergencies — so studying
          only the topics you like leaves whole blocks unprepared. The second trap is
          wording: many questions describe a situation (a tailgater, a curve, a downgrade, a
          shifting load) and the correct answer is whichever option creates more space,
          reduces speed gradually, or secures the load — even when another option sounds
          more active. Learn the principle and the phrasing together.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>The numbers table: memorize these cold</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Number</th>
                <th className={thClass}>Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {numbersTable.map((row) => (
                <tr key={row.number}>
                  <td className="px-4 py-3 font-medium text-ink">{row.number}</td>
                  <td className={tdClass}>{row.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Two of these are pure pattern traps. Steer-tire tread is <strong>double</strong>{" "}
          the other tires (4/32&Prime; vs 2/32&Prime;), and the CDL BAC limit is{" "}
          <strong>half</strong> the car limit (0.04% vs 0.08%). If an answer choice swaps
          the pair, it is wrong.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Following distance, calculated (the formula questions love)</h2>
        <p className="mt-3 text-ink-muted">
          The rule has two steps: divide your vehicle length by 10 to get seconds, then add
          1 second if your speed is over 40 mph.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Vehicle length</th>
                <th className={thClass}>At 40 mph or below</th>
                <th className={thClass}>Over 40 mph</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {followingDistance.map((row) => (
                <tr key={row.length}>
                  <td className="px-4 py-3 font-medium text-ink">{row.length}</td>
                  <td className={tdClass}>{row.slow}</td>
                  <td className={tdClass}>{row.fast}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Worked example: a 40-foot vehicle at 55 mph needs 40 ÷ 10 = 4 seconds, plus 1 for
          being over 40 mph — <strong>5 seconds</strong> of following distance. To check it
          on the road, watch the vehicle ahead pass a fixed object, then count the seconds
          until you pass the same object. The same space logic answers the most
          argued-about question in CDL prep —{" "}
          <a href="/resources/cdl-written-test/tailgating-question" className={linkClass}>
            what to do when you are being tailgated, and why the answer says &ldquo;increase
            your following distance&rdquo;
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Topic map: study in this order</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Block</th>
                <th className={thClass}>What to learn</th>
                <th className={thClass}>What the questions check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {topicMap.map((row) => (
                <tr key={row.block}>
                  <td className="px-4 py-3 font-medium text-ink">{row.block}</td>
                  <td className={tdClass}>{row.learn}</td>
                  <td className={tdClass}>{row.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className={h2Class}>Five traps that cost the last few questions</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Speeding up when tailgated</strong> — never. Slow down gently and open
            space <em>ahead</em> of you; flashing brake lights is explicitly a wrong answer.
          </li>
          <li>
            <strong>Swapping the tread pair</strong> — 4/32&Prime; is the steer axle,
            2/32&Prime; is everywhere else, not the reverse.
          </li>
          <li>
            <strong>Using the car BAC limit</strong> — CDL is 0.04%, not 0.08%.
          </li>
          <li>
            <strong>One tie-down on a short load</strong> — the minimum is 2 tie-downs no
            matter how short the cargo is. The length-by-length count is in{" "}
            <a href="/resources/cdl-general-knowledge/cargo-tie-downs" className="text-navy underline underline-offset-2">
              how many tie-downs does CDL cargo need
            </a>
            .
          </li>
          <li>
            <strong>Braking in the curve</strong> — slow to a safe speed <em>before</em>{" "}
            entering; braking hard in a curve risks a skid or rollover.
          </li>
        </ol>
      </section>

      <section>
        <h2 className={h2Class}>A two-day study order</h2>
        <p className="mt-3 text-ink-muted">
          <strong>Day 1 — Driving safely (Section 2).</strong> Read the section once
          end-to-end, then drill only three things: the following-distance calculation
          until you can do it for any length and speed, the numbers table above, and every
          &ldquo;what should you do&rdquo; scenario rewritten as{" "}
          <em>more space / gradual speed change / secure the load</em>.
        </p>
        <p className="mt-3 text-ink-muted">
          <strong>Day 2 — Cargo (Section 3) + mixed review.</strong> Learn the tie-down rule
          and weight/balance principles, then take a mixed 50-question practice set under
          time pressure and sort every miss by block in the topic map. Re-read only the
          blocks you missed — that is the highest-value hour before the test.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Failed General Knowledge by a few questions:</strong> your problem is
            probably coverage, not ability. Sort your misses by the topic-map blocks and
            re-read the two weakest blocks in DL-650.
          </li>
          <li>
            <strong>General Knowledge is your first test:</strong> follow the two-day order
            above; do not start with random practice questions before reading Sections 2
            and 3 once.
          </li>
          <li>
            <strong>Also preparing for Air Brakes:</strong> its numbers are separate from
            this page — including California&apos;s 55 PSI low-air warning, which differs
            from the 60 PSI figure many generic apps teach. See{" "}
            <a href="/resources/cdl-air-brakes/psi" className={linkClass}>
              CDL air brake PSI numbers: the complete California cheat sheet
            </a>
            .
          </li>
          <li>
            <strong>Class A, Combination still ahead:</strong> that test rewards sequence,
            not breadth — use{" "}
            <a
              href="/resources/cdl-combination-vehicles/how-to-pass"
              className={linkClass}
            >
              how to pass the CDL Combination Vehicles test: coupling order and glad hands
            </a>
            .
          </li>
          <li>
            <strong>Still have the other tests ahead:</strong> sequence all three instead of
            shuffling them —{" "}
            <a href="/resources/cdl-written-test/how-to-pass" className={linkClass}>
              how to pass the California CDL permit test: the 7-day study order
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className={h2Class}>Study the whole sprint in order</h2>
        <p className="mt-3 text-ink-muted">
          This page covers the General Knowledge breadth problem. If you want General
          Knowledge, Air Brakes numbers, Combination order and Pre-Trip structure in one
          short, ordered pass, see the{" "}
          <a href="/resources/cdl-study-guide" className={linkClass}>
            California CDL Exam Sprint Guide — what to study and how to prepare
          </a>{" "}
          ($9.99 one-time PDF, no subscription). It is a study aid built around DL-650, not
          a replacement for the handbook — always confirm against the current California
          Commercial Driver Handbook before your test.
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-written-test", label: "California CDL Written Test Overview" },
          {
            href: "/resources/cdl-written-test/tailgating-question",
            label: "The Tailgating Question, Explained",
          },
          {
            href: "/resources/cdl-general-knowledge/warning-triangles",
            label: "Warning Triangles: 10, 100, 200 Feet — and When That Answer Is Wrong",
          },
          {
            href: "/resources/cdl-general-knowledge/cargo-tie-downs",
            label: "CDL Cargo Tie-Downs: How Many Do You Need?",
          },
          {
            href: "/resources/cdl-general-knowledge/railroad-crossing",
            label: "CDL Railroad Crossing Rules: Stop 15–50 Feet — Who Must Stop",
          },
          {
            href: "/resources/cdl-general-knowledge/stopping-distance",
            label: "CDL Stopping Distance at 55 MPH: 142 + 61 + 216 = 419 Feet",
          },
          {
            href: "/resources/cdl-general-knowledge/downgrade-braking",
            label: "CDL Downgrade Braking: Snub Braking and the 5 mph Rule",
          },
          {
            href: "/resources/cdl-general-knowledge/skid-control",
            label: "CDL Skid Control: Drive-Wheel vs Front-Wheel Skids, Hydroplaning at 30 mph",
          },
          {
            href: "/resources/cdl-general-knowledge/tire-blowout",
            label: "CDL Tire Blowout: Hold the Wheel, Stay Off the Brake",
          },
          {
            href: "/resources/cdl-general-knowledge/night-driving-fog",
            label: "CDL Night Driving & Fog: Low Beams 250 Feet, Dim at 500 and 500",
          },
          {
            href: "/resources/cdl-general-knowledge/winter-driving",
            label: "CDL Winter Driving: Cut Speed by 1/3 Wet, 1/2 Snow, Crawl on Ice",
          },
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers" },
          {
            href: "/resources/cdl-combination-vehicles/how-to-pass",
            label: "How to Pass the Combination Vehicles Test",
          },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How many questions are on the CDL General Knowledge test?",
            answer:
              "50 questions, and you need 80% — 40 correct — to pass in California. Every CDL applicant takes this test.",
          },
          {
            question: "How do you calculate CDL following distance?",
            answer:
              "Allow 1 second for each 10 feet of vehicle length, and add 1 second if you are going over 40 mph. A 40-foot vehicle at 55 mph needs 5 seconds.",
          },
          {
            question: "Where do you place warning triangles on the CDL test?",
            answer:
              "On a divided or one-way highway, at 10 feet, 100 feet and 200 feet behind the vehicle. On a two-lane two-way road the pattern changes: one within 10 feet of a corner, one about 100 feet behind and one about 100 feet ahead.",
          },
          {
            question: "What is the minimum tire tread depth for a CDL vehicle?",
            answer:
              "At least 4/32 of an inch on the steer (front) tires and at least 2/32 of an inch on all other tires.",
          },
          {
            question: "How many cargo tie-downs does the CDL test require?",
            answer:
              "At least 1 tie-down for each 10 feet of cargo, and never fewer than 2 tie-downs in total.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
