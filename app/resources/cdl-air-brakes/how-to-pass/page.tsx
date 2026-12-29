import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";
import { airBrakeFacts } from "@/content/resources/air-brakes";

export const metadata: Metadata = {
  title: "How to Pass the CDL Air Brakes Test: Numbers + Test Sequence (California)",
  description:
    "The CDL air brakes test is a numbers test. Every pressure number, the leak rates, the three traps that catch people, and the six-step air brake check in examiner order.",
  alternates: { canonical: "/resources/cdl-air-brakes/how-to-pass" },
};

const numberRows = [
  { check: "Governor cut-out", value: airBrakeFacts.cutOut.value, note: `Compressor stops building pressure (${airBrakeFacts.cutOut.range})` },
  { check: "Governor cut-in", value: airBrakeFacts.cutIn.value, note: "Compressor starts building pressure again" },
  { check: "Air build rate", value: "85 → 100 PSI in 45 seconds", note: "At fast idle" },
  {
    check: "Low-air warning",
    value: `Before ${airBrakeFacts.lowAirWarning.floor} (California)`,
    note: `Legal range ${airBrakeFacts.lowAirWarning.range}; some other states and federal material use 60 PSI`,
  },
  { check: "Spring brakes", value: airBrakeFacts.springBrake.value, note: "Apply automatically as pressure falls into this range" },
  { check: "Leak rate — static", value: "2 / 3 / 5 PSI per minute", note: "Single / combination / California triple, engine off, brakes released" },
  { check: "Leak rate — applied", value: "3 / 4 / 6 PSI per minute", note: "Single / combination / California triple, brake pedal held down" },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to perform the CDL air brake test",
  description:
    "The six-step in-cab air brake check in examiner order, with the California DL-650 pressure numbers.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Build pressure",
      text: `Start the engine and let the air pressure build to governor cut-out, ${airBrakeFacts.cutOut.range} (${airBrakeFacts.cutOut.value} on most trucks). Note the cut-in pressure, ${airBrakeFacts.cutIn.value}, when the compressor kicks back in.`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Check the build rate",
      text: "At fast idle, pressure should rise from 85 to 100 PSI within 45 seconds.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Static leak test",
      text: "Shut the engine off, release the parking brake, and watch the gauge for one minute. Lose no more than 2 PSI (single vehicle), 3 PSI (combination), or 5 PSI (California triple combination).",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Applied leak test",
      text: "Hold the brake pedal down firmly for one minute. Loss should be no more than 3 PSI (single), 4 PSI (combination), or 6 PSI (California triple combination).",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Low-air warning",
      text: `Turn the key on (engine off) and fan the brake pedal to drop pressure. The warning light and buzzer must come on before pressure reaches your state's limit: ${airBrakeFacts.lowAirWarning.floor} in California, 60 PSI in some other states and federal material.`,
    },
    {
      "@type": "HowToStep",
      position: 6,
      name: "Spring brake test",
      text: `Keep fanning the pedal. The parking brake knob should pop out and the spring brakes apply automatically when pressure falls to ${airBrakeFacts.springBrake.value}.`,
    },
  ],
};

export default function HowToPassAirBrakesPage() {
  return (
    <ResourcePage
      title="How to Pass the CDL Air Brakes Test"
      description="Learn the pressure numbers, learn the order things happen in as pressure falls, and say both out loud. That is most of the test."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Air Brake PSI Numbers", href: "/resources/cdl-air-brakes/psi" },
        { label: "How to Pass the Air Brakes Test" },
      ]}
      path="/resources/cdl-air-brakes/how-to-pass"
      dateModified="2026-12-17"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How do I pass the CDL air brakes test?"
        source="California Commercial Driver Handbook (DL-650)"
      >
        <p>
          The air brakes test is mostly a numbers test. If you can recite the pressure numbers
          and what each one protects against, you are most of the way there:{" "}
          <strong>governor cut-out {airBrakeFacts.cutOut.value}</strong>,{" "}
          <strong>cut-in {airBrakeFacts.cutIn.value}</strong>,{" "}
          <strong>low-air warning before {airBrakeFacts.lowAirWarning.floor}</strong> in
          California, and <strong>spring brakes at {airBrakeFacts.springBrake.value}</strong>.
          Then learn the sequence — warning first, spring brakes second — because the test
          loves asking what happens first as pressure falls.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The numbers that come up again and again
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Governor cut-out: {airBrakeFacts.cutOut.value}</strong> — the compressor
            stops building pressure ({airBrakeFacts.cutOut.range}).{" "}
            <a href="/resources/cdl-air-brakes/cut-out-pressure" className="text-navy underline underline-offset-2">
              Cut-out pressure explained →
            </a>
          </li>
          <li>
            <strong>Governor cut-in: {airBrakeFacts.cutIn.value}</strong> — the compressor
            starts building pressure again.{" "}
            <a href="/resources/cdl-air-brakes/cut-in-pressure" className="text-navy underline underline-offset-2">
              Cut-in pressure explained →
            </a>
          </li>
          <li>
            <strong>Air build rate:</strong> pressure should build from 85 to 100 PSI within 45
            seconds at fast idle.
          </li>
          <li>
            <strong>Low-air warning:</strong> must come on before pressure falls to the limit
            in your state handbook. California uses {airBrakeFacts.lowAirWarning.floor}{" "}
            (legal range {airBrakeFacts.lowAirWarning.range}); some other states and federal
            material use 60 PSI. This is the single most common trap, so check your own
            state&apos;s number rather than memorizing a universal one.{" "}
            <a href="/resources/cdl-air-brakes/low-air-warning" className="text-navy underline underline-offset-2">
              Why California says 55 and other guides say 60 →
            </a>
          </li>
          <li>
            <strong>Spring brakes: {airBrakeFacts.springBrake.value}</strong> — they apply
            automatically when pressure drops into this range.
          </li>
          <li>
            <strong>Leak rates:</strong> with the engine off and brakes released, lose no more
            than 2 PSI per minute (single vehicle), 3 PSI per minute (combination), or 5 PSI
            per minute (California triple combination). With the brake pedal held down, no
            more than 3, 4, or 6 PSI per minute respectively.{" "}
            <a href="/resources/cdl-air-brakes/leak-rate" className="text-navy underline underline-offset-2">
              Leak rates in full →
            </a>
          </li>
        </ul>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Check</th>
                <th className="px-4 py-3 font-display font-semibold">Number</th>
                <th className="px-4 py-3 font-display font-semibold">What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {numberRows.map((row) => (
                <tr key={row.check}>
                  <td className="px-4 py-3 font-medium text-ink">{row.check}</td>
                  <td className="px-4 py-3 font-display font-bold tabular-nums text-navy">{row.value}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          The same numbers as a standalone cheat sheet:{" "}
          <a href="/resources/cdl-air-brakes/psi" className="text-navy underline underline-offset-2">
            the complete air brake PSI numbers page
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Three habits that separate passing from failing
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Learn the sequence, not just the numbers.</strong> The test loves asking
            what happens first as pressure falls: low-air warning, then spring brakes. If you
            know the order, half the scenario questions answer themselves.
          </li>
          <li>
            <strong>Watch for swapped numbers.</strong> Wrong answers are usually a real number
            attached to the wrong system — for example, the cut-in pressure offered as the
            cut-out pressure.
          </li>
          <li>
            <strong>Read your state handbook&apos;s air brakes section once, slowly.</strong>{" "}
            The questions are drawn from it, and state-specific numbers like the low-air
            warning are where generic practice tests mislead people.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          How to perform the air brake test: six steps, in order
        </h2>
        <p className="mt-3 text-ink-muted">
          For the in-cab check, here is the standard sequence, in the order examiners expect
          to hear it:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Build pressure.</strong> Start the engine and let the air pressure build to
            governor cut-out, {airBrakeFacts.cutOut.range} ({airBrakeFacts.cutOut.value} on
            most trucks). Note the cut-in pressure as well, {airBrakeFacts.cutIn.value}, when
            the compressor kicks back in.
          </li>
          <li>
            <strong>Check the build rate.</strong> At fast idle, pressure should rise from 85
            to 100 PSI within 45 seconds.
          </li>
          <li>
            <strong>Static leak test.</strong> Shut the engine off, release the parking brake,
            and watch the gauge for one minute. You should lose no more than 2 PSI (single
            vehicle), 3 PSI (combination), or 5 PSI (California triple combination).
          </li>
          <li>
            <strong>Applied leak test.</strong> Hold the brake pedal down firmly for one
            minute. Loss should be no more than 3 PSI (single), 4 PSI (combination), or 6 PSI
            (California triple combination).
          </li>
          <li>
            <strong>Low-air warning.</strong> Turn the key on (engine off) and fan the brake
            pedal to drop pressure. The warning light and buzzer must come on before pressure
            reaches your state&apos;s limit: {airBrakeFacts.lowAirWarning.floor} in
            California, 60 PSI in some other states and federal material. Check your state
            handbook for the number that applies to you.
          </li>
          <li>
            <strong>Spring brake test.</strong> Keep fanning the pedal. The parking brake knob
            should pop out and the spring brakes apply automatically when pressure falls to{" "}
            {airBrakeFacts.springBrake.value}.
          </li>
        </ol>
        <p className="mt-3 text-ink-muted">
          Say each number out loud as you go. Examiners are listening for the values and the
          order: warning first, then spring brakes, never the other way around. The same
          check is part of the pre-trip inspection — see{" "}
          <a href="/resources/cdl-pre-trip/how-to-memorize" className="text-navy underline underline-offset-2">
            how to memorize the pre-trip
          </a>{" "}
          for how to drill it.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Where this shows up on test day
        </h2>
        <div className="mt-3 space-y-3 text-ink-muted">
          <p>
            <strong className="text-navy">On the written test</strong>, the trap is rarely a
            number you have never seen — it is a real number attached to the wrong system. A
            question asks for the governor cut-out and offers 100 PSI (the cut-in) as an
            option; another asks when the low-air warning must activate and offers 60 PSI,
            the federal figure, to a California candidate whose handbook says{" "}
            {airBrakeFacts.lowAirWarning.floor}. If you learned the numbers as a sequence —
            cut-out, cut-in, warning, spring brakes — each option has a place, and the
            swapped ones stand out.
          </p>
          <p>
            <strong className="text-navy">In the cab with the examiner</strong>, you perform
            the six steps above out loud. The examiner is listening for two things: the
            values, and the order. Fan the pedal down and say the warning number before it
            buzzes, then keep fanning and say the spring brake range before the knob pops.
            Candidates lose points by going silent at exactly the moment a number is due —
            narrating ahead of each event is what turns memorized numbers into a passed
            check.
          </p>
          <p>
            <strong className="text-navy">Taking Combination Vehicles too?</strong> That
            test borrows these air brake numbers and adds its own sequence questions. See{" "}
            <a
              href="/resources/cdl-combination-vehicles/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the CDL Combination Vehicles test
            </a>{" "}
            for the coupling order and glad-hand rules.
          </p>
          <p>
            <strong className="text-navy">Still have the other tests ahead?</strong> Sequence
            all three instead of shuffling them — see{" "}
            <a
              href="/resources/cdl-written-test/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the California CDL permit test: the 7-day study order
            </a>
            .
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Putting it together</h2>
        <p className="mt-3 text-ink-muted">
          Numbers, sequence, and your own state&apos;s handbook: that combination passes the
          air brakes test. If you want these numbers and traps laid out as a short
          California-focused sprint — air brakes, pre-trip checkpoints, and the questions
          people actually miss — that is what our{" "}
          <a href="/resources/cdl-study-guide" className="text-navy underline underline-offset-2">
            California CDL Exam Sprint Guide
          </a>{" "}
          covers. It is a supplement, not a replacement for the DL-650 handbook.
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers" },
          { href: "/resources/cdl-air-brakes/cut-out-pressure", label: "Cut-Out Pressure (125 PSI)" },
          { href: "/resources/cdl-air-brakes/cut-in-pressure", label: "Cut-In Pressure (100 PSI)" },
          { href: "/resources/cdl-air-brakes/low-air-warning", label: "Low Air Warning (55 PSI)" },
          { href: "/resources/cdl-air-brakes/spring-brakes", label: "When Do Spring Brakes Come On? (20–45 PSI)" },
          { href: "/resources/cdl-air-brakes/abs", label: "CDL ABS: Control, Not a Shorter Stop" },
          { href: "/resources/cdl-general-knowledge/downgrade-braking", label: "CDL Downgrade Braking: Snub Braking and Brake Fade" },
          { href: "/resources/cdl-air-brakes/leak-rate", label: "Air Brake Leak Rate" },
          { href: "/resources/cdl-pre-trip/how-to-memorize", label: "How to Memorize the Pre-Trip" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How do I pass the CDL air brakes test?",
            answer:
              "Memorize the pressure numbers (cut-out about 125 PSI, cut-in about 100 PSI, low-air warning before 55 PSI in California, spring brakes at about 20–45 PSI), learn the order things happen in as pressure falls, and read your state handbook's air brakes section — state-specific numbers are where generic practice tests mislead people.",
          },
          {
            question: "What happens first as air pressure falls: the warning or the spring brakes?",
            answer:
              "The low-air warning comes first — it must activate before pressure reaches your state's limit (55 PSI in California). The spring brakes apply automatically later, when pressure falls to about 20–45 PSI. Never the other way around.",
          },
          {
            question: "Is the low-air warning 55 PSI or 60 PSI?",
            answer:
              "It depends on your state. California tests 55 PSI (legal range 55–75 PSI); some other states and federal material use 60 PSI. Check your own state handbook rather than memorizing a universal number.",
          },
          {
            question: "What are the air brake leak rate limits?",
            answer:
              "Engine off, brakes released: no more than 2 PSI per minute (single vehicle), 3 (combination), or 5 (California triple combination). With the brake pedal held down: no more than 3, 4, or 6 PSI per minute respectively.",
          },
          {
            question: "How fast should air pressure build up?",
            answer:
              "At fast idle, pressure should rise from 85 to 100 PSI within 45 seconds.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
