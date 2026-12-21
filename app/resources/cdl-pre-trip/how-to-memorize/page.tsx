import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "How to Memorize the CDL Pre-Trip Inspection (Without a Perfect Memory)",
  description:
    "Don't memorize a list — memorize a route and a sentence. The two structures that make the CDL pre-trip inspection stick, plus the five air brake check steps.",
  alternates: { canonical: "/resources/cdl-pre-trip/how-to-memorize" },
};

const routeRows = [
  { stop: "1. Front", check: "Lights, bumper, mirrors" },
  { stop: "2. Engine compartment", check: "Oil, coolant, belts, hoses" },
  { stop: "3. Side", check: "Tires, wheels, brakes, suspension" },
  { stop: "4. Rear", check: "Lights, doors, reflectors" },
  { stop: "5. In-cab", check: "Gauges, controls, horn, wipers, lights check — and the air brake check" },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to memorize the CDL pre-trip inspection",
  description:
    "Memorize a route and a sentence instead of a list: walk the truck in the same order every time and repeat one condition sentence for every part.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Walk the same route every time",
      text: "Front → engine compartment → side → rear → in-cab, in that order on every practice walk. When the route never changes, where you are standing tells you what comes next.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Say one sentence for every part",
      text: "Point at the part, touch it if you can, and say: \"Properly mounted and secure, not cracked, bent, or broken, no leaks.\" Add one part-specific phrase (tread depth, fluid level, belt condition) where it applies.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Run the five-step air brake check in order",
      text: "Governor cut-out about 125 PSI; leak test no more than 3 PSI lost in one minute (single vehicle) or 4 PSI (combination) with the foot brake held; low-air warning before 55 PSI in California; spring brakes pop out between 20 and 45 PSI; build-up from 85 to 100 PSI within 45 seconds.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Practice out loud, drill only your misses",
      text: "Walk the full inspection once a day saying everything out loud — silent reading does not build the performance. Keep a short list of the parts or steps you stumbled on and repeat just those between full walks.",
    },
  ],
};

export default function HowToMemorizePreTripPage() {
  return (
    <ResourcePage
      title="How to Memorize the CDL Pre-Trip Inspection"
      description="The pre-trip is a performance with a script. Two structures — a fixed route and one repeated sentence — do almost all the work."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Pre-Trip Inspection", href: "/resources/cdl-pre-trip" },
        { label: "How to Memorize It" },
      ]}
      path="/resources/cdl-pre-trip/how-to-memorize"
      dateModified="2026-12-21"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How do you memorize the pre-trip inspection?"
        source="California Commercial Driver Handbook (DL-650)"
      >
        <p>
          Don&apos;t memorize a list — memorize a <strong>route</strong> and a{" "}
          <strong>sentence</strong>. Walk the truck in the same order every time (front →
          engine → side → rear → in-cab), and for every part say the same sentence:{" "}
          <strong>
            &ldquo;Properly mounted and secure, not cracked, bent, or broken, no leaks.&rdquo;
          </strong>{" "}
          The examiner is listening for the words, in order.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          It&apos;s a script, not a memory test
        </h2>
        <p className="mt-3 text-ink-muted">
          Almost everyone who fails the pre-trip says the same thing afterward: &ldquo;There was
          just too much to remember.&rdquo; But the pre-trip is not a memory test in the way
          people think. It is a performance with a script — and scripts are learned by
          structure, not by cramming. Two structures do almost all the work: a fixed walking
          order, and one sentence you repeat for nearly every part.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Structure 1: the same route, every time
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Stop on the route</th>
                <th className="px-4 py-3 font-display font-semibold">What you check there</th>
                <th className="px-4 py-3 font-display font-semibold">What you say</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {routeRows.map((row) => (
                <tr key={row.stop}>
                  <td className="px-4 py-3 font-medium text-ink">{row.stop}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.check}</td>
                  <td className="px-4 py-3 text-ink-muted">
                    &ldquo;Properly mounted and secure, not cracked, bent, or broken, no
                    leaks.&rdquo;
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          When the route never changes, your feet remember what your brain forgets. On test
          day, if you go blank, you don&apos;t think &ldquo;what comes next on the list?&rdquo;
          — you think &ldquo;where am I standing?&rdquo; and the next part is the one in front
          of you. Practice the walk in the same order every single time, even when you only
          have ten minutes.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Structure 2: one sentence for every part
        </h2>
        <p className="mt-3 text-ink-muted">
          For nearly every component, the examiner wants to hear the same assessment:{" "}
          <strong>
            &ldquo;Properly mounted and secure, not cracked, bent, or broken, no leaks.&rdquo;
          </strong>{" "}
          Point at the part, touch it if you can, and say the sentence. Part-specific items
          (tire tread, belt tension, fluid levels) get one extra phrase each — but the base
          sentence carries you through most of the vehicle. The most common way people lose
          points is not forgetting a part; it&apos;s naming a part without saying its condition
          words. A named part with no defect words is an unfinished answer.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Then the air brake check: five steps, in order
        </h2>
        <p className="mt-3 text-ink-muted">
          The in-cab air brake check is the part of the pre-trip with actual numbers, and the
          sequence matters as much as the figures (California DL-650):
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Governor cut-out</strong> — build pressure until the governor cuts out,
            about 125 PSI.
          </li>
          <li>
            <strong>Leak test</strong> — engine off, foot brake held for one minute: no more
            than 3 PSI lost (single vehicle) or 4 PSI (combination).
          </li>
          <li>
            <strong>Low air warning</strong> — fan the brakes down; the warning must come on
            before pressure drops below 55 PSI (the California figure). Confirm{" "}
            <strong>both</strong> signals — the warning light <em>and</em> the buzzer — and
            say both out loud; naming only one is a common way to lose this step.
          </li>
          <li>
            <strong>Spring brakes</strong> — keep fanning; the parking brake valves pop out
            between 20 and 45 PSI.
          </li>
          <li>
            <strong>Build-up rate</strong> — pressure should rise from 85 to 100 PSI within 45
            seconds.
          </li>
        </ul>
        <p className="mt-3 text-ink-muted">
          Say each step and its number out loud, like you&apos;re talking to the examiner —
          because on test day, you are. If you can&apos;t say a step without looking, that step
          is your homework, not the whole list.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          How to practice in the last few days
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Walk it once a day, start to finish</strong>, saying everything out loud.
            Silent reading does not build the performance.
          </li>
          <li>
            <strong>Drill only your misses.</strong> Keep a short list of the parts or steps
            you stumbled on and repeat just those between full walks.
          </li>
          <li>
            <strong>Use the checklist where it&apos;s allowed.</strong> California&apos;s
            current vehicle inspection test lets you bring a checklist — but you still have to
            say the words out loud, so the checklist is a safety net, not a substitute.
          </li>
          <li>
            <strong>Stop the night before.</strong> One calm full walk beats five panicked
            ones.
          </li>
        </ul>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-written-test/how-to-pass", label: "How to Pass the California CDL Permit Test (All 3 Tests)" },
          { href: "/resources/cdl-pre-trip", label: "CDL Pre-Trip Inspection: The Complete Walkthrough" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers" },
          { href: "/resources/cdl-air-brakes/low-air-warning", label: "Low Air Warning (55 PSI)" },
          { href: "/resources/cdl-written-test", label: "California CDL Written Test" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How long does it take to memorize the pre-trip inspection?",
            answer:
              "With a fixed route and the repeated sentence, most learners can walk the full inspection confidently after several days of once-a-day out-loud practice. The bottleneck is almost never memory — it's practicing silently instead of speaking.",
          },
          {
            question: "What is the sentence you say for every part?",
            answer:
              "\"Properly mounted and secure, not cracked, bent, or broken, no leaks.\" Add part-specific checks (tread depth, fluid level, belt condition) where they apply.",
          },
          {
            question: "Can I bring a checklist to the California pre-trip test?",
            answer:
              "California's modernized vehicle inspection test allows a checklist. You still have to perform and narrate the inspection — the checklist doesn't speak for you.",
          },
          {
            question: "What are the most common pre-trip fails?",
            answer:
              "Skipping the in-cab light check, forgetting one of the five air brake check steps, and naming parts without saying their condition words.",
          },
          {
            question: "Do I have to touch every part?",
            answer:
              "The standard is \"point, touch, explain\": point at it, touch it when reachable, and explain its condition out loud. Touching anchors the routine and shows the examiner you actually inspected it.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
