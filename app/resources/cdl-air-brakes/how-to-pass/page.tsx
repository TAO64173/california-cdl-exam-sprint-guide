import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import { airBrakeFacts } from "@/content/resources/air-brakes";

export const metadata: Metadata = {
  title: "How to Pass the CDL Air Brakes Test: Numbers + Test Sequence (California)",
  description:
    "The CDL air brakes test is a numbers test. Every pressure number, the leak rates, the three traps that catch people, and the six-step air brake check in examiner order.",
  alternates: { canonical: "/resources/cdl-air-brakes/how-to-pass" },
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
    >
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
        <p className="mt-3 text-ink-muted">
          All of these in one table:{" "}
          <a href="/resources/cdl-air-brakes/psi" className="text-navy underline underline-offset-2">
            the complete air brake PSI cheat sheet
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
