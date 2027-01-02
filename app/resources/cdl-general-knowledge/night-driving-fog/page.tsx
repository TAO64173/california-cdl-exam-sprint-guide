import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Night Driving & Fog: Low Beams 250 Feet, Dim at 500 and 500",
  description:
    "On the CDL test, low beams show about 250 feet and high beams about 350–500 feet. Dim within 500 feet of an oncoming vehicle and within 500 feet when following — not the 300-foot car rule. In fog, the handbook's best advice is not to drive; if you must, slow before entering, use low beams and fog lights, and turn on your 4-way flashers.",
  alternates: { canonical: "/resources/cdl-general-knowledge/night-driving-fog" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Drive in fog (DL-650 Section 2.12)",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Prefer not to drive",
      text: "The best advice for driving in fog is not to; pull off into a rest area or truck stop until visibility improves.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Slow down before entering",
      text: "Obey fog warning signs and slow down before you enter the fog, so you can stop within the distance you can see.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Low beams, fog lights, flashers",
      text: "Use low-beam headlights and fog lights even in daytime, and turn on 4-way flashers so traffic behind notices you sooner. High beams reflect off fog.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Do not follow taillights",
      text: "Lights ahead do not show where the road is; use roadside reflectors as a guide, watch for vehicles on the roadside, and avoid passing.",
    },
  ],
};

export default function NightDrivingFogPage() {
  return (
    <ResourcePage
      title="Night Driving and Fog on the CDL Test: 250 Feet, Dim at 500/500, Low Beams in Fog"
      description="The California Commercial Driver Handbook (DL-650, Sections 2.11–2.12) gives night driving three numbers and fog one blunt answer: low beams show about 250 feet, high beams about 350–500 feet, and you dim within 500 feet oncoming and 500 feet following. In fog, the best advice is not to drive in it at all."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Night Driving & Fog" },
      ]}
      path="/resources/cdl-general-knowledge/night-driving-fog"
      dateModified="2027-01-01"
      lastUpdatedLabel="January 2027"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How far can you see at night, and when do you dim your high beams?"
        source="California Commercial Driver Handbook (DL-650), Sections 2.11–2.12"
      >
        <p>
          <strong>Low beams let you see about 250 feet ahead; high beams about 350–500 feet.</strong>{" "}
          Dim your lights <strong>within 500 feet of an oncoming vehicle</strong> and{" "}
          <strong>when following another vehicle within 500 feet</strong>. Drive slowly enough to
          stop within the distance you can see. In fog,{" "}
          <strong>the best advice is not to drive in it</strong> — pull off into a rest area or
          truck stop until visibility improves. If you must drive, slow down before you enter the
          fog, use low-beam headlights and fog lights (even in daytime), and turn on your 4-way
          flashers. High beams in fog reflect back and make visibility worse.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The headlight numbers, in one table
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Question the test asks</th>
                <th className="px-4 py-3 font-display font-semibold">DL-650 answer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">
                  How far can you see with low beams?
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  About <strong className="text-navy">250 feet</strong>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">How far with high beams?</td>
                <td className="px-4 py-3 text-ink-muted">
                  About <strong className="text-navy">350–500 feet</strong>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">
                  Dim for an oncoming vehicle within…
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  <strong className="text-navy">500 feet</strong>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">
                  Dim when following another vehicle within…
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  <strong className="text-navy">500 feet</strong>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Speed at night</td>
                <td className="px-4 py-3 text-ink-muted">
                  Slow enough to{" "}
                  <strong className="text-navy">stop within the distance you can see</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          That last row is the idea behind the numbers. If your stopping distance is longer than
          your headlight range, you are overdriving your headlights — you will reach a hazard
          before you can stop for it. How stopping distance is built from perception, reaction and
          braking distance is covered in{" "}
          <a
            href="/resources/cdl-general-knowledge/stopping-distance"
            className="text-navy underline underline-offset-2"
          >
            CDL stopping distance: perception, reaction and braking
          </a>
          .
        </p>
        <p className="mt-3 text-ink-muted">
          Use high beams when it is safe and legal to do so. Drivers who always use low beams
          seriously cut down their ability to see ahead. High beams are for when you are not
          within 500 feet of an approaching vehicle — and the moment another vehicle is inside
          that distance, ahead of you or coming toward you, dim.
        </p>
        <p className="mt-3 text-ink-muted">
          If an oncoming driver does not dim, do not retaliate with your own high beams; that only
          increases glare for both of you. Look slightly to the right, toward the right lane or
          edge marking, and keep the glare out of the center of your vision.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The number trap: 300 feet is the car rule, 500/500 is the CDL answer
        </h2>
        <p className="mt-3 text-ink-muted">
          Many California drivers learned dimming from the passenger-car handbook: dim within 500
          feet of an oncoming vehicle and within <strong className="text-navy">300 feet</strong>{" "}
          of a vehicle you are following. That 300-foot following figure is car guidance. The CDL
          handbook (DL-650 Section 2.11.5) sets one habit for both directions:{" "}
          <strong className="text-navy">500 feet oncoming, 500 feet following</strong>. Dimming
          earlier than the car minimum is never a violation — but answering &ldquo;300 feet&rdquo;
          on the General Knowledge test is answering from the wrong handbook.
        </p>
        <p className="mt-3 text-ink-muted">
          Memory line:{" "}
          <strong className="text-navy">250 low, 350–500 high, dim at 500 and 500.</strong> If an
          option pairs 500 oncoming with 300 following, it is testing whether you brought the car
          answer into a truck test.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Fog: the handbook&apos;s best advice is &ldquo;don&apos;t&rdquo;
        </h2>
        <p className="mt-3 text-ink-muted">
          Section 2.12 is unusually direct: the best advice for driving in fog is not to. It is
          preferable to pull off the road into a rest area or truck stop until visibility is
          better. Fog is often unexpected, visibility can deteriorate rapidly, and you should not
          assume the fog will thin out after you enter it.
        </p>
        <p className="mt-3 text-ink-muted">If you must drive in fog, DL-650 lists the procedure:</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Obey all fog-related warning signs</strong> and any
            reduced speed they post.
          </li>
          <li>
            <strong className="text-navy">Slow down before you enter the fog</strong> — not after
            you are inside it and can no longer see a stopped vehicle. You should always be able
            to stop within the distance you can see ahead.
          </li>
          <li>
            <strong className="text-navy">Use low-beam headlights and fog lights</strong> for best
            visibility, even in daytime, and be alert for other drivers who forgot to turn their
            lights on. High beams reflect off the fog and reduce visibility further.
          </li>
          <li>
            <strong className="text-navy">Turn on your 4-way flashers</strong>, so vehicles
            approaching from behind get a quicker opportunity to notice your vehicle.
          </li>
          <li>
            <strong className="text-navy">Do not navigate by the lights ahead of you.</strong>{" "}
            Seeing taillights in front of you is not a true indication of where the road is — the
            vehicle may not be on the road at all. Use roadside reflectors as a guide to the
            road&apos;s edge and curves, watch for vehicles on the side of the roadway, and avoid
            passing.
          </li>
          <li>
            <strong className="text-navy">
              Do not stop on the side of the road unless absolutely necessary.
            </strong>{" "}
            A vehicle stopped in or beside a travel lane in fog is the vehicle the next driver
            cannot see. If you are forced to stop on or near the roadway, warn traffic behind you
            — triangle placement is in{" "}
            <a
              href="/resources/cdl-general-knowledge/warning-triangles"
              className="text-navy underline underline-offset-2"
            >
              CDL warning triangles: 10, 100 and 200 feet
            </a>
            .
          </li>
        </ol>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">
              You answered &ldquo;dim at 300 feet when following&rdquo;:
            </strong>{" "}
            that is the car rule. On the CDL test it is 500 feet both ways.
          </li>
          <li>
            <strong className="text-navy">
              You always drive on low beams &ldquo;to be safe&rdquo;:
            </strong>{" "}
            the handbook says the opposite — always using low beams seriously cuts your seeing
            distance. Use high beams when safe and legal, dim at 500/500.
          </li>
          <li>
            <strong className="text-navy">Fog ahead and your hand goes to the high beams:</strong>{" "}
            swap it — low beams plus fog lights, 4-way flashers on, slow down before you reach the
            fog bank.
          </li>
          <li>
            <strong className="text-navy">Following distance at night is the weak spot:</strong>{" "}
            the seconds rule is in{" "}
            <a
              href="/resources/cdl-written-test/tailgating-question"
              className="text-navy underline underline-offset-2"
            >
              the CDL tailgating / following-distance question
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Winter roads under the fog:</strong> the speed cuts —
            one-third wet, half packed snow, crawl on ice — are in{" "}
            <a
              href="/resources/cdl-general-knowledge/winter-driving"
              className="text-navy underline underline-offset-2"
            >
              CDL winter driving: 1/3 on wet, 1/2 on snow, crawl on ice
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">
              Night and fog sit inside General Knowledge safe driving:
            </strong>{" "}
            the full subject order is in{" "}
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
        <h2 className="font-display text-xl font-bold text-navy">Keep the three numbers unswapped</h2>
        <p className="mt-3 text-ink-muted">
          One line carries the page:{" "}
          <strong className="text-navy">
            250 low, 350–500 high, dim at 500 and 500 — and in fog, low beams or park it.
          </strong>{" "}
          If you want the General Knowledge safe-driving rules, Air Brakes pressures, Combination
          rules and Pre-Trip structure in one short, ordered pass, see the{" "}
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
          { href: "/resources/cdl-general-knowledge/stopping-distance", label: "CDL Stopping Distance: Perception, Reaction and Braking" },
          { href: "/resources/cdl-general-knowledge/warning-triangles", label: "CDL Warning Triangles: 10, 100 and 200 Feet" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "About how far ahead can you see with low-beam headlights at night?",
            answer:
              "About 250 feet, per DL-650 Section 2.11.4. With high beams you can see about 350–500 feet. Your speed at night must let you stop within whichever distance you can actually see — if your stopping distance is longer than your headlight range, you are overdriving your headlights and will reach a hazard before you can stop for it. That is why the handbook ties night speed to sight distance, not just to the posted limit.",
          },
          {
            question: "When should you dim your high beams on the CDL test?",
            answer:
              "Within 500 feet of an oncoming vehicle and when following another vehicle within 500 feet, per DL-650 Section 2.11.5. The 300-foot following distance is passenger-car guidance from the California car handbook, not the CDL figure. Dimming earlier than the car minimum is never a violation on the road, but on the General Knowledge test the expected pair is 500 and 500 — one habit for both directions.",
          },
          {
            question: "Which lights should you use when driving in fog?",
            answer:
              "Low-beam headlights and fog lights, even in daytime, with your 4-way flashers on so traffic approaching from behind notices your vehicle sooner (DL-650 Section 2.12). High beams are the wrong choice: they reflect off the fog and make visibility worse, not better. Also stay alert for other drivers who forgot to turn their lights on at all, and do not use the taillights ahead of you to judge where the road is.",
          },
          {
            question: "What is the best advice for driving in fog?",
            answer:
              "Do not drive in it. DL-650 Section 2.12 says the best advice is to pull off into a rest area or truck stop until visibility improves, because fog is often unexpected and can deteriorate rapidly. If you must drive, obey fog warning signs, slow down before entering the fog, use low beams and fog lights, turn on 4-way flashers, use roadside reflectors as your guide, avoid passing, and do not stop on the roadside unless absolutely necessary.",
          },
          {
            question: "What should you do if an oncoming driver does not dim their high beams?",
            answer:
              "Do not retaliate with your own high beams — that only increases glare for both drivers and makes the road harder for everyone to see. Instead, look slightly to the right, toward the right lane or edge marking, and keep the glare out of the center of your vision until the vehicle passes (DL-650 Section 2.11.5). Keep your own lights dimmed within 500 feet, and remember your speed still has to let you stop within the distance you can see.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
