import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";

export const metadata: Metadata = {
  title: "CDL ABS Rules: It Does Not Shorten Stopping Distance — Yellow Lamp Guide",
  description:
    "ABS keeps wheels from locking so you can steer under hard braking — it does not necessarily shorten stopping distance. Where the yellow malfunction lamp sits on tractor and trailer, what a steady lamp means, and how to brake with ABS.",
  alternates: { canonical: "/resources/cdl-air-brakes/abs" },
};

const doesRows = [
  {
    does: "Prevent wheel lockup during hard brake applications",
    doesNot: "Guarantee a shorter stopping distance",
  },
  {
    does: "Help you keep control and steer around an obstacle while braking",
    doesNot: "Increase your normal braking capability",
  },
  {
    does: "Reduce skids caused by over-braking",
    doesNot: "Let you drive faster, follow more closely, or drive less carefully",
  },
  {
    does: "Work on only the tractor, only the trailer, or even one axle and still add control",
    doesNot: "Replace your regular brakes — it is an addition to them",
  },
];

const lampRows = [
  { unit: "Tractor, truck, bus", location: "On the instrument panel" },
  { unit: "Trailer", location: "On the left side, at the front or rear corner" },
  {
    unit: "Converter dolly (built on/after March 1, 1998)",
    location: "On the left side",
  },
];

export default function AbsPage() {
  return (
    <ResourcePage
      title="CDL ABS: Control, Not a Shorter Stop"
      description="Antilock braking (ABS) keeps wheels from locking up during hard braking so you can keep steering — it does not necessarily shorten stopping distance (DL-650 Sections 2.18 and 6.3). What ABS does and does not do, where the yellow malfunction lamp sits, what a steady lamp means, and how to brake with ABS."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Air Brakes", href: "/resources/cdl-air-brakes/how-to-pass" },
        { label: "ABS" },
      ]}
      path="/resources/cdl-air-brakes/abs"
      dateModified="2026-12-26"
      lastUpdatedLabel="December 2026"
    >
      <QuickAnswer
        question="Does ABS shorten your stopping distance?"
        source="California Commercial Driver Handbook (DL-650), Sections 2.18 and 6.3"
      >
        <p>
          Antilock braking (ABS) is a computerized system that keeps your wheels from locking up
          during hard braking.{" "}
          <strong>
            It does not necessarily shorten your stopping distance, and it does not increase or
            decrease your normal braking capability
          </strong>{" "}
          — it only activates when a wheel is about to lock, so you can keep steering while you
          brake hard (California DL-650, Sections 2.18 and 6.3).{" "}
          <strong>Brake as you always have; do not pump the brakes.</strong> A yellow malfunction
          lamp that stays on after the bulb check means you may have lost ABS at one or more wheels
          — but your regular brakes still work.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          What ABS does vs. what it does not do
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">ABS does</th>
                <th className="px-4 py-3 font-display font-semibold">ABS does not</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {doesRows.map((row) => (
                <tr key={row.does}>
                  <td className="px-4 py-3 font-medium text-ink">{row.does}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.doesNot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          The test&apos;s favorite wrong answer is &ldquo;ABS lets you stop faster, so you can
          follow closer.&rdquo; The handbook says the opposite:{" "}
          <strong className="text-navy">
            you may or may not stop faster with ABS, but you should be able to steer while braking
          </strong>
          . Never count on a shorter stop when you choose your following distance.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The yellow lamp: where it is and what it means
        </h2>
        <p className="mt-3 text-ink-muted">
          Vehicles with ABS have <strong className="text-navy">yellow malfunction lamps</strong>.
          Where you look depends on the unit:
        </p>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Unit</th>
                <th className="px-4 py-3 font-display font-semibold">Lamp location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {lampRows.map((row) => (
                <tr key={row.unit}>
                  <td className="px-4 py-3 font-medium text-ink">{row.unit}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">How to read the lamp:</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Bulb check at start-up:</strong> on newer vehicles the
            lamp comes on at start-up and goes out quickly. On older systems it may stay on until
            you are driving over <strong className="text-navy">5 mph</strong>. Either pattern is
            normal.
          </li>
          <li>
            <strong className="text-navy">
              Lamp stays on after the bulb check, or comes on while driving:
            </strong>{" "}
            you may have lost ABS control at one or more wheels.
          </li>
          <li>
            <strong className="text-navy">What to do:</strong> you still have regular brakes. Drive
            normally and get the system serviced soon. A steady ABS lamp is not &ldquo;no
            brakes&rdquo; — that confusion is a test trap, and it is different from the low-air
            warning and spring-brake behavior covered in{" "}
            <a
              href="/resources/cdl-air-brakes/spring-brakes"
              className="text-navy underline underline-offset-2"
            >
              spring brakes and the 20–45 PSI range
            </a>
            .
          </li>
        </ol>
        <p className="mt-3 text-ink-muted">
          Required-equipment dates are also testable: truck tractors with air brakes built on or
          after <strong className="text-navy">March 1, 1997</strong> must have ABS, and other
          air-brake vehicles — trucks, buses, trailers and converter dollies — built on or after{" "}
          <strong className="text-navy">March 1, 1998</strong> must have it. On older units it can
          be hard to tell; the handbook says to look under the vehicle for the ECU and wheel-speed
          sensor wires at the back of the brakes.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">How to brake with ABS</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Brake as you always have.</strong> Use only the braking
            force you need to stop safely and stay in control. Do not pump the brakes — the system
            modulates pressure faster than you can.
          </li>
          <li>
            <strong className="text-navy">Steer while you brake.</strong> Keeping the wheels
            rolling is the point: you can steer around an obstacle during hard braking instead of
            skidding straight.
          </li>
          <li>
            <strong className="text-navy">ABS on the trailer only:</strong> the trailer is less
            likely to swing out, but if you lose steering control or the tractor starts to
            jackknife, let up on the brakes — if you can do so safely — until you regain control.
            Why the last unit swings widest is explained in{" "}
            <a
              href="/resources/cdl-combination-vehicles/rearward-amplification"
              className="text-navy underline underline-offset-2"
            >
              rearward amplification and the crack-the-whip effect
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">ABS on one axle only</strong> still gives you more
            control than no ABS at all.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">
              You answered &ldquo;ABS shortens stopping distance&rdquo;:
            </strong>{" "}
            not necessarily — it preserves control and steering under hard braking; stopping
            distance still depends on speed, weight and road surface. The four parts that make up
            that distance are in{" "}
            <a
              href="/resources/cdl-general-knowledge/stopping-distance"
              className="text-navy underline underline-offset-2"
            >
              CDL stopping distance at 55 mph: 142 + 61 + 216 = 419 feet
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">The trailer&apos;s yellow lamp is on steady:</strong>{" "}
            ABS control may be lost at one or more wheels; regular brakes still work, drive
            normally, service soon. The lamp belongs on the trailer&apos;s{" "}
            <strong className="text-navy">left side</strong> — if a question puts it on the right,
            that option is wrong.
          </li>
          <li>
            <strong className="text-navy">You pumped the pedal in an ABS stop:</strong> brake
            normally with steady pressure and let the system work; pumping is for the technique
            questions, not for ABS.
          </li>
          <li>
            <strong className="text-navy">The PSI numbers around ABS are shaky:</strong> cut-in,
            cut-out, low-air warning and leak limits sit in one sequence in{" "}
            <a
              href="/resources/cdl-air-brakes/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the CDL Air Brakes test
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Studying all three permit tests:</strong> the study order
            for General Knowledge, Air Brakes and Combination together is in{" "}
            <a
              href="/resources/cdl-written-test/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the California CDL permit test: 7-day study order for all 3 tests
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Keep the numbers in order</h2>
        <p className="mt-3 text-ink-muted">
          ABS questions test a misconception, not a number: control yes, guaranteed shorter stop
          no, yellow lamp left side, regular brakes still there when the lamp stays on. If you want
          the Air Brakes pressures, General Knowledge numbers, Combination order and Pre-Trip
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
          { href: "/resources/cdl-air-brakes/how-to-pass", label: "How to Pass the CDL Air Brakes Test" },
          { href: "/resources/cdl-air-brakes/spring-brakes", label: "When Do Spring Brakes Come On? 20–45 PSI" },
          { href: "/resources/cdl-combination-vehicles/rearward-amplification", label: "Rearward Amplification and the Crack-the-Whip Effect" },
          { href: "/resources/cdl-general-knowledge/skid-control", label: "CDL Skid Control: Two Skids, Opposite Cures" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "Does ABS shorten your stopping distance on the CDL test?",
            answer:
              "Not necessarily. ABS is an addition to your normal brakes and does not decrease or increase your normal braking capability; it only activates when wheels are about to lock up. It helps you keep the vehicle under control and steer during hard braking, and you may or may not stop faster — so never follow more closely because a vehicle has ABS.",
          },
          {
            question: "Where is the ABS malfunction lamp on a trailer?",
            answer:
              "On the left side of the trailer, either on the front or rear corner — never the right side, which is how the wrong answer options usually phrase it. Tractors, trucks and buses have the yellow ABS malfunction lamp on the instrument panel, and converter dollies manufactured on or after March 1, 1998 are required to have a lamp on the left side.",
          },
          {
            question: "What does it mean if the ABS lamp stays on?",
            answer:
              "If the lamp stays on after the start-up bulb check — or comes on once you are under way — you may have lost ABS control at one or more wheels. On older systems the lamp can legitimately stay on until you are driving over 5 mph. Either way, your regular brakes still work: drive normally, keep your normal following distance, and get the ABS serviced soon.",
          },
          {
            question: "Should you pump the brakes with ABS?",
            answer:
              "No. When you drive a vehicle with ABS, brake as you always have, using only the braking force needed to stop safely and stay in control, and hold steady pressure while the system modulates each wheel. ABS keeps the wheels from locking so you can steer around an obstacle while braking; pumping the pedal works against the system instead of with it.",
          },
          {
            question: "Which vehicles are required to have ABS?",
            answer:
              "Truck tractors with air brakes built on or after March 1, 1997, and other air-brake vehicles — trucks, buses, trailers and converter dollies — built on or after March 1, 1998. On older units, look under the vehicle for the ECU and wheel-speed sensor wires. Having ABS on only the tractor, only the trailer, or even only one axle still gives you more control during braking than having none.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
