import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";

export const metadata: Metadata = {
  title: "CDL Total Stopping Distance at 55 MPH: 142 + 61 + 216 = 419 Feet",
  description:
    "At 55 mph the California DL-650 splits stopping distance into perception (142 ft), reaction (61 ft) and braking (about 216 ft) — 419 feet minimum, and over 450 feet with air-brake lag. Which number belongs to which part, and why doubling speed quadruples braking distance.",
  alternates: { canonical: "/resources/cdl-general-knowledge/stopping-distance" },
};

const partsRows = [
  {
    part: "Perception distance",
    happening: "You see a hazard; your brain recognizes it",
    time: "1¾ seconds (alert driver)",
    distance: "142 ft",
  },
  {
    part: "Reaction distance",
    happening: "Your foot moves to the brake pedal",
    time: "¾ to 1 second",
    distance: "61 ft",
  },
  {
    part: "Brake lag distance (air brakes only)",
    happening: "Air travels through the lines before brakes apply",
    time: "about ½ second",
    distance: "about 32 ft",
  },
  {
    part: "Braking distance",
    happening: "Brakes are applied; vehicle slows to a stop",
    time: "—",
    distance: "about 216 ft (dry pavement, good brakes)",
  },
];

export default function StoppingDistancePage() {
  return (
    <ResourcePage
      title="CDL Stopping Distance: The 419 Feet Before You Stop"
      description="Total stopping distance is not just braking. In the California Commercial Driver Handbook (DL-650, Section 2.6), at 55 mph on dry pavement it is perception distance 142 feet + reaction distance 61 feet + braking distance about 216 feet = a minimum of 419 feet. With air brakes, add brake lag (about 32 feet) for over 450 feet."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Stopping Distance" },
      ]}
      path="/resources/cdl-general-knowledge/stopping-distance"
      dateModified="2026-12-27"
      lastUpdatedLabel="December 2026"
    >
      <QuickAnswer
        question="What is the total stopping distance at 55 mph?"
        source="California Commercial Driver Handbook (DL-650), Section 2.6"
      >
        <p>
          Total stopping distance is not just braking. In the California Commercial Driver
          Handbook (DL-650, Section 2.6), at <strong>55 mph</strong> on dry pavement it is{" "}
          <strong>
            perception distance 142 feet + reaction distance 61 feet + braking distance about 216
            feet = a minimum of 419 feet
          </strong>{" "}
          — longer than a football field. With <strong>air brakes</strong>, add a fourth part,{" "}
          <strong>brake lag distance (about 32 feet at 55 mph)</strong>, and the total is{" "}
          <strong>over 450 feet</strong>. If a question offers 216 feet as the <em>total</em>,
          that is the trap: 216 is only the braking part.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The four parts at 55 mph (DL-650 numbers)
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Part</th>
                <th className="px-4 py-3 font-display font-semibold">What is happening</th>
                <th className="px-4 py-3 font-display font-semibold">Time</th>
                <th className="px-4 py-3 font-display font-semibold">Distance at 55 mph</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {partsRows.map((row) => (
                <tr key={row.part}>
                  <td className="px-4 py-3 font-medium text-ink">{row.part}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.happening}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.time}</td>
                  <td className="px-4 py-3 font-medium text-ink">{row.distance}</td>
                </tr>
              ))}
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Total</td>
                <td className="px-4 py-3 text-ink-muted" />
                <td className="px-4 py-3 text-ink-muted" />
                <td className="px-4 py-3 font-medium text-ink">
                  419 ft minimum; over 450 ft with air brakes
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Memory order: <strong className="text-navy">see (142) → move (61) → air (32) → stop (216)</strong>.
          The first two parts are about the driver, the third is about the air system, the fourth
          is about friction. General Knowledge questions use the three-part version (142 + 61 + 216
          = 419); Air Brakes questions add brake lag as the fourth part. Same stop, different count
          — read which test the question belongs to.
        </p>
        <p className="mt-3 text-ink-muted">
          One warning on sources: some non-California materials teach 60 + 60 + 170 = about 290
          feet. That is a different handbook&apos;s rounding. For the California permit test,
          anchor on the DL-650 figures above:{" "}
          <strong className="text-navy">142, 61, 216, 419</strong>.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Why doubling speed quadruples braking distance
        </h2>
        <p className="mt-3 text-ink-muted">
          Perception, reaction and brake lag grow in a straight line with speed — double the speed,
          double those feet. Braking distance does not: it grows with the{" "}
          <strong className="text-navy">square</strong> of speed.
        </p>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Speed change</th>
                <th className="px-4 py-3 font-display font-semibold">
                  Braking distance and impact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">20 mph → 40 mph (double)</td>
                <td className="px-4 py-3 text-ink-muted">4 times greater</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">20 mph → 60 mph (triple)</td>
                <td className="px-4 py-3 text-ink-muted">9 times greater</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          So &ldquo;twice as fast, twice as far to stop&rdquo; is wrong where it matters most. The
          braking part — already the biggest number in the table — is the part that explodes. This
          is also why ABS does not rescue a short following gap: as covered in{" "}
          <a href="/resources/cdl-air-brakes/abs" className="text-navy underline underline-offset-2">
            CDL ABS: control, not a shorter stop
          </a>
          , ABS keeps wheels from locking so you can steer; it does not necessarily shorten
          stopping distance and does not change the four parts above.
        </p>
        <p className="mt-3 text-ink-muted">
          Conditions stretch every number: on{" "}
          <strong className="text-navy">wet roads, stopping distance can double</strong>. The
          419-foot figure assumes an alert driver, dry pavement and good brakes — it is a minimum,
          not a promise.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Stopping distance is not following distance
        </h2>
        <p className="mt-3 text-ink-muted">These two get swapped on practice tests:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Stopping distance</strong> (this page) is measured in{" "}
            <strong className="text-navy">feet</strong> and built from perception + reaction (+
            brake lag) + braking.
          </li>
          <li>
            <strong className="text-navy">Following distance</strong> is measured in{" "}
            <strong className="text-navy">seconds</strong>: at least 1 second for each 10 feet of
            vehicle length below 40 mph, plus 1 more second above 40 mph. The worked version is in{" "}
            <a
              href="/resources/cdl-written-test/tailgating-question"
              className="text-navy underline underline-offset-2"
            >
              the CDL tailgating / following-distance question
            </a>
            .
          </li>
        </ul>
        <p className="mt-3 text-ink-muted">
          If the question gives vehicle length and asks for seconds, it is following distance. If
          it gives 55 mph and asks for feet, it is stopping distance.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You picked 216 feet as the total:</strong> 216 is braking
            distance only. Add perception and reaction (and brake lag for air brakes) before
            calling anything a total.
          </li>
          <li>
            <strong className="text-navy">
              You counted four parts on a General Knowledge question:
            </strong>{" "}
            GK uses three parts totalling 419 ft; the fourth part, brake lag, belongs to Air
            Brakes — its PSI neighbours sit in{" "}
            <a
              href="/resources/cdl-air-brakes/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the CDL Air Brakes test
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">You memorized 290 feet from another site:</strong> switch
            to the DL-650 set — 142 / 61 / 216 / 419 — for California.
          </li>
          <li>
            <strong className="text-navy">Speed questions keep tripping you:</strong> braking
            distance follows the square law (double speed = 4×, triple = 9×); the driver parts only
            double. The rest of the GK number set is organized in{" "}
            <a
              href="/resources/cdl-general-knowledge/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the CDL General Knowledge test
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
          One stop, four numbers:{" "}
          <strong className="text-navy">
            142 see, 61 move, 32 air, 216 stop — 419 minimum, over 450 with air brakes
          </strong>
          , and braking distance follows the square of speed. If you want the General Knowledge
          numbers, Air Brakes pressures, Combination order and Pre-Trip structure in one short,
          ordered pass, see the{" "}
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
          { href: "/resources/cdl-air-brakes/abs", label: "CDL ABS: Control, Not a Shorter Stop" },
          { href: "/resources/cdl-written-test/tailgating-question", label: "The Tailgating Question, Explained" },
          { href: "/resources/cdl-general-knowledge/night-driving-fog", label: "CDL Night Driving & Fog: Stop Within What You Can See" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "What is the total stopping distance at 55 mph on the CDL test?",
            answer:
              "In the California DL-650, total stopping distance at 55 mph is a minimum of 419 feet on dry pavement: perception distance 142 feet, reaction distance 61 feet and braking distance about 216 feet. With air brakes, brake lag adds about 32 feet at 55 mph, making the total over 450 feet. The 419-foot figure assumes an alert driver and good brakes, so treat it as a floor, not a guarantee — wet roads can double it.",
          },
          {
            question: "What are the parts of total stopping distance?",
            answer:
              "Perception distance is seeing the hazard and recognizing it, about 1¾ seconds for an alert driver. Reaction distance is moving your foot to the brake pedal, ¾ to 1 second. Braking distance runs from brakes applied until you stop. Air-brake vehicles have a fourth part: brake lag distance, about ½ second while air travels through the lines before the brakes apply. General Knowledge uses the three-part version; Air Brakes adds lag.",
          },
          {
            question: "How far is brake lag at 55 mph?",
            answer:
              "About 32 feet. Air brakes take about half a second to apply after you press the pedal, because air must travel through the lines to the brake chambers. At 55 mph the vehicle covers roughly 32 feet in that half second, before braking even begins. That is why an air-brake total at 55 mph runs over 450 feet instead of the 419-foot three-part minimum used in General Knowledge.",
          },
          {
            question: "If you double your speed, how much longer is braking distance?",
            answer:
              "Four times longer. Braking distance grows with the square of speed: doubling from 20 to 40 mph makes impact and braking distance 4 times greater, and tripling to 60 mph makes them 9 times greater. Perception, reaction and brake lag distances only grow in a straight line, so they merely double. Because braking is already the largest part of the total, speed increases stretch the whole stop far more than intuition suggests.",
          },
          {
            question: "Does ABS shorten total stopping distance?",
            answer:
              "Not necessarily. ABS is an addition to your normal brakes that prevents wheel lockup so you can steer during hard braking; it does not increase or decrease normal braking capability, and it does not change the perception, reaction, brake lag and braking parts above. You may or may not stop faster with ABS. Never follow more closely because a vehicle has ABS — choose following distance for the full stopping distance.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
