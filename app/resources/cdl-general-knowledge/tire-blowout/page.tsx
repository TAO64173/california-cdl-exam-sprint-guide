import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Tire Blowout: Hold the Wheel, Stay Off the Brake, Let It Slow",
  description:
    "On the CDL test a tire blowout means the opposite of instinct: hold the steering wheel firmly, stay off the brake unless you are about to hit something, and let the vehicle slow before pulling off. Heavy steering means a front tire; thumping or fishtailing means a rear tire.",
  alternates: { canonical: "/resources/cdl-general-knowledge/tire-blowout" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Handle a tire blowout (DL-650)",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Hold the steering wheel firmly",
      text: "Keep the vehicle in its lane and resist the pull toward the failed side; a failed front tire can twist the wheel out of your hand.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Stay off the brake",
      text: "Unless a collision is imminent, do not brake while fast and unsettled; braking on a failed tire could cause loss of control.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Let the vehicle slow down",
      text: "Ease off the accelerator and let the vehicle slow on its own.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Brake gently and pull off",
      text: "Once slow and under control, brake very gently, signal, pull completely off the road, and warn traffic behind you.",
    },
  ],
};

export default function TireBlowoutPage() {
  return (
    <ResourcePage
      title="Tire Blowout on the CDL Test: Do Not Brake First"
      description="When a tire fails at speed, the California Commercial Driver Handbook (DL-650, Section 2.17, Handling Emergencies) wants the opposite of the car-driver instinct: hold the steering wheel firmly, stay off the brake unless you are about to hit something, let the vehicle slow down on its own, then brake very gently and pull off the road."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Tire Blowout" },
      ]}
      path="/resources/cdl-general-knowledge/tire-blowout"
      dateModified="2026-12-31"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="What should you do first if a tire blows out at highway speed?"
        source="California Commercial Driver Handbook (DL-650), Section 2.17, Handling Emergencies"
      >
        <p>
          <strong>Hold the steering wheel firmly, stay off the brake</strong> unless you are about
          to hit something, <strong>let the vehicle slow down on its own</strong>, then brake very
          gently and pull off the road. Braking hard on a failed tire can cause loss of control.
          The handbook gives three clues to which tire went: <strong>sound</strong> (assume a bang
          you hear is yours), <strong>vibration</strong> (heavy thumping, often the only sign of a
          rear tire), and <strong>feel</strong> (steering that suddenly turns heavy means a front
          tire has failed).
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          First, which tire failed? Sound, vibration, feel
        </h2>
        <p className="mt-3 text-ink-muted">
          DL-650 lists three signs of tire failure, and test questions are built directly on them:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Sound.</strong> A loud bang may seem to come from
            another vehicle. The handbook&apos;s rule: assume any tire you hear blow is yours, and
            react to your own vehicle first.
          </li>
          <li>
            <strong className="text-navy">Vibration.</strong> A heavy thump or strong vibration
            can mean a tire has gone flat. With a rear tire, vibration may be the only warning you
            get.
          </li>
          <li>
            <strong className="text-navy">Feel.</strong> If the steering suddenly feels heavy, a
            front tire has probably failed — a failed front tire can twist the steering wheel out
            of your hand, which is why the handbook wants both hands on the wheel. If a rear tire
            fails, the back of the vehicle may fishtail side to side. And with dual rear tires,
            one flat dual may give you no sign at all in the cab — the only way to know is to stop
            and look.
          </li>
        </ul>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">What you notice</th>
                <th className="px-4 py-3 font-display font-semibold">Likely tire</th>
                <th className="px-4 py-3 font-display font-semibold">Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Loud bang</td>
                <td className="px-4 py-3 text-ink-muted">Any — assume yours</td>
                <td className="px-4 py-3 text-ink-muted">Sound alone does not locate it</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Heavy thumping / vibration</td>
                <td className="px-4 py-3 text-ink-muted">Rear (drive or trailer)</td>
                <td className="px-4 py-3 text-ink-muted">May be the only rear-tire clue</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">
                  Steering suddenly heavy, wheel pulls/twists
                </td>
                <td className="px-4 py-3 text-ink-muted">Front (steer)</td>
                <td className="px-4 py-3 text-ink-muted">
                  Front tire carries steering; no dual backup
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Rear fishtailing</td>
                <td className="px-4 py-3 text-ink-muted">Rear</td>
                <td className="px-4 py-3 text-ink-muted">Rear grip lost on one side</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Nothing at all</td>
                <td className="px-4 py-3 text-ink-muted">One of a rear dual pair</td>
                <td className="px-4 py-3 text-ink-muted">Partner tire carries the load silently</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The correction, in handbook order
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Hold the steering wheel firmly.</strong> Keep the
            vehicle in its lane and resist the pull toward the failed side with steady pressure —
            do not jerk the wheel toward the shoulder.
          </li>
          <li>
            <strong className="text-navy">Stay off the brake.</strong> Unless a collision is
            imminent, do not brake while the vehicle is still fast and unsettled. Braking when a
            tire has failed could cause loss of control, pulling the vehicle toward the failed
            side.
          </li>
          <li>
            <strong className="text-navy">Let the vehicle slow down.</strong> Ease off the
            accelerator and let rolling resistance and the failed tire bring speed down.
          </li>
          <li>
            <strong className="text-navy">Then brake very gently and pull off the road.</strong>{" "}
            Only once the vehicle is slow and under control, brake gently, signal, and ease
            completely off the road. Once stopped, warn traffic behind you — the triangle
            placement distances are covered in{" "}
            <a
              href="/resources/cdl-general-knowledge/warning-triangles"
              className="text-navy underline underline-offset-2"
            >
              CDL warning triangles: 10, 100 and 200 feet
            </a>
            .
          </li>
        </ol>
        <p className="mt-3 text-ink-muted">
          Memory line: <strong className="text-navy">grip, no brake, coast down, gentle stop</strong>{" "}
          — in that order. Any answer that starts with braking hard or steering sharply to the
          shoulder is the instinct answer, not the handbook answer.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The action trap: car advice is not CDL advice
        </h2>
        <p className="mt-3 text-ink-muted">
          Passenger-car materials sometimes tell drivers to maintain speed briefly, or even
          accelerate slightly, to stabilize the car after a blowout. That is car-handbook
          guidance. The CDL handbook sequence for a commercial vehicle is the one above: firm
          grip, off the brake, let it slow, gentle brake, pull off. If an option offers
          &ldquo;accelerate to regain control,&rdquo; it is testing whether you brought the car
          answer into a truck test.
        </p>
        <p className="mt-3 text-ink-muted">
          A blowout is also not a skid correction. Countersteering belongs to a drive-wheel
          braking skid; a front-wheel skid is cured only by slowing. Those opposite cures are in{" "}
          <a
            href="/resources/cdl-general-knowledge/skid-control"
            className="text-navy underline underline-offset-2"
          >
            CDL skid control: drive-wheel vs front-wheel skids and hydroplaning at 30 mph
          </a>{" "}
          — keep the three emergencies (blowout, drive-wheel skid, front-wheel skid) as three
          separate first moves.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You answered &ldquo;brake hard and pull over&rdquo;:</strong>{" "}
            swap the order — grip first, no brake, coast down, then gentle braking off the road.
          </li>
          <li>
            <strong className="text-navy">Steering went heavy with no bang:</strong> that is the
            handbook&apos;s front-tire sign; expect the wheel to pull and hold it firmly.
          </li>
          <li>
            <strong className="text-navy">Only thumping, steering normal:</strong> think rear
            tire; vibration may be your only clue, and a flat dual may feel like nothing at all.
          </li>
          <li>
            <strong className="text-navy">Prevention is the weak spot instead:</strong> tire tread,
            pressure and dual-tire checks sit in the pre-trip inspection — see{" "}
            <a
              href="/resources/cdl-pre-trip/how-to-memorize"
              className="text-navy underline underline-offset-2"
            >
              how to memorize the CDL pre-trip inspection
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Tire failure sits inside General Knowledge:</strong> the
            full subject order is in{" "}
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
        <h2 className="font-display text-xl font-bold text-navy">Keep the first move unswapped</h2>
        <p className="mt-3 text-ink-muted">
          One line carries the page:{" "}
          <strong className="text-navy">
            bang, thump or heavy wheel — grip, no brake, coast down, gentle stop.
          </strong>{" "}
          If you want the General Knowledge emergencies, Air Brakes pressures, Combination rules
          and Pre-Trip structure in one short, ordered pass, see the{" "}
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
          { href: "/resources/cdl-general-knowledge/skid-control", label: "CDL Skid Control: Drive-Wheel vs Front-Wheel Skids, Hydroplaning at 30 mph" },
          { href: "/resources/cdl-general-knowledge/warning-triangles", label: "CDL Warning Triangles: 10, 100 and 200 Feet" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "What should you do first if a front tire blows out at highway speed?",
            answer:
              "Hold the steering wheel firmly and stay off the brake until the vehicle has slowed, unless you are about to hit something. A failed front tire can twist the wheel out of your hand, and braking hard right away can cause loss of control, pulling the vehicle toward the failed side (DL-650 Section 2.17). Ease off the accelerator, let speed come down on its own, then brake very gently, signal, and pull completely off the road.",
          },
          {
            question: "How can you tell a tire has failed if you did not hear it blow?",
            answer:
              "By vibration and feel: heavy thumping or strong vibration, steering that suddenly feels heavy (a front tire), or the rear of the vehicle fishtailing side to side (a rear tire). DL-650 lists sound, vibration and feel as the three signs of tire failure. One flat tire in a rear dual pair may give no sign at all in the cab, because the partner tire carries the load — you may only know by stopping and looking.",
          },
          {
            question: "Why stay off the brake after a blowout?",
            answer:
              "Because braking when a tire has failed could cause loss of control while the vehicle is still fast and unsettled, pulling it toward the failed side. The handbook order is firm grip first, then let the vehicle slow down on its own, and only then brake very gently and pull off the road. The one exception is an imminent collision: if you are about to hit something, brake. Otherwise, hard braking first is the instinct answer the test is checking against.",
          },
          {
            question: "What does heavy steering mean on the CDL test?",
            answer:
              "It most likely means a front (steer) tire has failed. The front tires carry the steering and have no dual partner to share the load, so a failure makes the wheel feel heavy and can twist it out of your hand. A rear failure is more often felt as heavy thumping or vibration, or as the rear fishtailing — and on dual rear tires it may not be felt at all. Sound, vibration and feel are the three handbook signs to match to the tire.",
          },
          {
            question: "Should you accelerate briefly to stabilize the vehicle after a blowout?",
            answer:
              "No — that is passenger-car guidance, not the CDL handbook answer. Some car materials tell drivers to maintain speed briefly or accelerate slightly after a blowout. For a commercial vehicle, DL-650 Section 2.17 gives the opposite sequence: hold the steering wheel firmly, stay off the brake unless a collision is imminent, let the vehicle slow down, then brake very gently and pull off. An option offering acceleration is testing whether you brought the car answer into a truck test.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
