import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";
import { airBrakeFacts } from "@/content/resources/air-brakes";

export const metadata: Metadata = {
  title: "When Do Spring Brakes Come On? 20–45 PSI Explained (California CDL)",
  description:
    "Spring brakes pop out automatically between 20 and 45 PSI — a range, not a single number. Here is the full pressure-drop timeline (cut-out, cut-in, California's 55 PSI warning, then spring brakes) and the fan-down test order.",
  alternates: { canonical: "/resources/cdl-air-brakes/spring-brakes" },
};

const timelineRows = [
  { stage: "Tanks fully charged", event: "Governor cut-out — compressor stops pumping", value: "120–140 PSI" },
  { stage: "Pressure drops from use", event: "Governor cut-in — compressor starts pumping again", value: "About 100 PSI" },
  { stage: "Air is being lost", event: "Low-air warning light and buzzer", value: "Before 55 PSI in California (many generic apps teach 60 PSI)" },
  { stage: "Air nearly gone", event: "Spring brakes pop out and apply automatically", value: "20–45 PSI" },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "CDL in-cab fan-down test: low-air warning and spring brakes",
  step: [
    {
      "@type": "HowToStep",
      name: "Build pressure to cut-out",
      text: "Build air pressure to governor cut-out (120–140 PSI), engine off, wheels chocked, parking brakes released.",
    },
    {
      "@type": "HowToStep",
      name: "Fan down to the low-air warning",
      text: "Fan the brake pedal to drop pressure. The low-air warning light and buzzer must come on before pressure falls below 55 PSI in California.",
    },
    {
      "@type": "HowToStep",
      name: "Keep fanning to spring brake pop-out",
      text: "Keep fanning. The parking brake valve should pop out between 20 and 45 PSI, applying the spring brakes.",
    },
    {
      "@type": "HowToStep",
      name: "Confirm air build-up",
      text: "Restart and confirm pressure rebuilds from 85 to 100 PSI within 45 seconds.",
    },
  ],
};

export default function SpringBrakesPage() {
  return (
    <ResourcePage
      title="When Do Spring Brakes Come On? (20–45 PSI)"
      description="Spring brakes apply automatically when air pressure falls to 20–45 PSI — a range, not a single number."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Air Brakes", href: "/resources/cdl-air-brakes/psi" },
        { label: "Spring Brakes" },
      ]}
      path="/resources/cdl-air-brakes/spring-brakes"
      dateModified="2026-12-21"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />

      <QuickAnswer
        question="At what PSI do spring brakes come on?"
        source="California Commercial Driver Handbook (DL-650)"
      >
        <p>
          On the California CDL test, spring brakes apply automatically when air pressure falls to{" "}
          <strong>{airBrakeFacts.springBrake.value}</strong>: the parking brake valve (yellow knob)
          pops out and the parking/emergency brakes lock on by spring force. It is a{" "}
          <strong>range, not one number</strong>, because the valve is built to pop anywhere inside
          it. The order matters as much as the value: the low-air warning comes first (before 55 PSI
          in California), and the spring brakes come after — never the other way around.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The pressure-drop timeline: where 20–45 PSI sits
        </h2>
        <p className="mt-3 text-ink-muted">
          Spring brakes are the last event in a falling-pressure sequence. Learn the whole line and
          no single number can be swapped on you:
        </p>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Falling pressure</th>
                <th className="px-4 py-3 font-display font-semibold">What happens</th>
                <th className="px-4 py-3 font-display font-semibold">Number</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {timelineRows.map((row) => (
                <tr key={row.stage}>
                  <td className="px-4 py-3 font-medium text-ink">{row.stage}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.event}</td>
                  <td className="px-4 py-3 font-display font-bold tabular-nums text-navy">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          For all four values plus leak rates in one place, see{" "}
          <a href="/resources/cdl-air-brakes/psi" className="text-navy underline underline-offset-2">
            CDL air brake PSI numbers: the complete California cheat sheet
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Why spring brakes are a range, not a number
        </h2>
        <p className="mt-3 text-ink-muted">
          Every other air brake value on the test is a point: cut-in about 100, warning at 55. Spring
          brakes are the exception, and that is exactly how the question catches people. The spring
          brakes are held off by air pressure and applied by a powerful spring; the parking brake
          valve is designed to pop out somewhere between 20 and 45 PSI as pressure falls. So the
          correct answer is always the range &ldquo;20 to 45&rdquo; — if an answer choice gives you
          one exact PSI for spring brakes, it is wrong, and if you catch yourself memorising one
          number, stop.
        </p>
        <p className="mt-3 text-ink-muted">
          The distractors are predictable: 55 PSI (that is California&apos;s low-air warning), 60 PSI
          (the generic warning figure), and 100 PSI (governor cut-in). Each belongs to a different
          row of the timeline above. For the warning number itself, see{" "}
          <a href="/resources/cdl-air-brakes/low-air-warning" className="text-navy underline underline-offset-2">
            California CDL low air warning PSI: 55 or 60?
          </a>
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The fan-down test: how this is checked in the cab
        </h2>
        <p className="mt-3 text-ink-muted">
          This number is tested twice — as a written question, and live during the pre-trip
          inspection&apos;s in-cab air brake check:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>Build air pressure to governor cut-out (120–140 PSI), engine off, wheels chocked, parking brakes released.</li>
          <li>
            Fan the brake pedal to drop pressure. The low-air warning light and buzzer must come on
            before pressure falls below 55 PSI — say so out loud.
          </li>
          <li>
            Keep fanning. The parking brake valve should pop out between 20 and 45 PSI, applying the
            spring brakes — say the range out loud.
          </li>
          <li>Restart and confirm pressure rebuilds from 85 to 100 PSI within 45 seconds.</li>
        </ol>
        <p className="mt-3 text-ink-muted">
          The full spoken sequence, with the leak test that comes before it, is in{" "}
          <a href="/resources/cdl-pre-trip/how-to-memorize" className="text-navy underline underline-offset-2">
            how to memorize the CDL pre-trip inspection
          </a>
          ; the written-test side is covered in{" "}
          <a href="/resources/cdl-air-brakes/how-to-pass" className="text-navy underline underline-offset-2">
            how to pass the CDL Air Brakes test
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You keep answering 55 or 60:</strong> you are naming the
            warning, not the spring brakes. Warning first (55 PSI in California), spring brakes later
            (20–45 PSI) — recite the timeline top to bottom.
          </li>
          <li>
            <strong className="text-navy">You memorised &ldquo;30 PSI&rdquo;:</strong> replace the
            single number with the range. The valve pops anywhere in 20–45; the test expects the
            range.
          </li>
          <li>
            <strong className="text-navy">Pre-trip test coming up:</strong> practise the fan-down
            steps above as one spoken script, numbers included, until the order is automatic.
          </li>
          <li>
            <strong className="text-navy">Studying all three permit tests:</strong> this page is one
            number in one subject — the study order for General Knowledge, Air Brakes and Combination
            together is in{" "}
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
          One number rarely fails anyone — a swapped pair does. If you want the Air Brakes numbers,
          General Knowledge, Combination order and Pre-Trip structure in one short, ordered pass, see
          the{" "}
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
          { href: "/resources/cdl-air-brakes/how-to-pass", label: "How to Pass the CDL Air Brakes Test" },
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers: The Complete Cheat Sheet" },
          { href: "/resources/cdl-air-brakes/low-air-warning", label: "Low Air Warning (55 PSI)" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "At what PSI do spring brakes pop out?",
            answer:
              "Between 20 and 45 PSI. As air pressure falls, the parking brake valve pops out somewhere in that range and the spring brakes apply automatically.",
          },
          {
            question: "Which comes first, the low-air warning or the spring brakes?",
            answer:
              "The warning, always. In California the low-air warning must come on before pressure drops below 55 PSI; the spring brakes apply later, at 20–45 PSI.",
          },
          {
            question: "Why is the spring brake answer a range instead of one number?",
            answer:
              "Because the valve is built to pop out anywhere between 20 and 45 PSI — there is no single exact pressure. Test questions expect \"20 to 45 PSI\"; a lone exact value is a distractor.",
          },
          {
            question: "What are spring brakes for?",
            answer:
              "They are the parking and emergency brakes. Air pressure holds them off while you drive; if air pressure is lost, the springs apply them automatically so the vehicle stops instead of rolling free. Confirm the details against the current California Commercial Driver Handbook (DL-650) before your test.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
