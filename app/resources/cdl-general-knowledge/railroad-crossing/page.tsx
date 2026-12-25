import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Railroad Crossing Rules: Stop 15–50 Feet — Who Must Stop, Who Slows",
  description:
    "Vehicles that must always stop at railroad crossings stop 15 to 50 feet from the nearest rail, look and listen, then cross without shifting. Who is on the list, who only slows, and the low-clearance trailers that hang up.",
  alternates: { canonical: "/resources/cdl-general-knowledge/railroad-crossing" },
};

const groupRows = [
  {
    group: "Must stop (15–50 ft)",
    rule: "Full stop, look and listen both ways, cross without shifting gears",
    examples:
      "Bus carrying passengers; placarded hazmat load; any quantity of Division 2.3 chlorine; cargo tank used for hazmat, loaded or empty",
  },
  {
    group: "Slow to a stoppable speed",
    rule: "Approach slowly enough to stop before the nearest rail; cross only when clear",
    examples:
      "Ordinary freight tractor-trailer with no placards; straight truck with general cargo",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to stop and cross at a railroad crossing in a must-stop commercial vehicle",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Stop 15 to 50 feet from the nearest rail",
      text: "Check traffic behind you, stop gradually, and use a pullout lane if there is one.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Look and listen both ways",
      text: "Look and listen in both directions along the track; on double tracks check twice, because one train can hide another.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Confirm clear and room on the far side",
      text: "Make sure no train is approaching and the whole vehicle fits beyond the tracks; never stop on the tracks.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Cross without shifting gears",
      text: "Cross in a gear that carries you all the way over; do not shift gears while crossing the tracks.",
    },
  ],
};

export default function RailroadCrossingPage() {
  return (
    <ResourcePage
      title="CDL Railroad Crossings: The 15–50 Foot Stop, and Who Owes It"
      description="Vehicles that must always stop at railroad crossings stop 15 to 50 feet from the nearest rail, look and listen, then cross without shifting gears (DL-650 Section 2, Vehicle Code 22452). Who is on the must-stop list, who only slows, clearing times, and low-clearance trailers that hang up."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Railroad Crossings" },
      ]}
      path="/resources/cdl-general-knowledge/railroad-crossing"
      dateModified="2026-12-25"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How far from a railroad crossing must a CDL vehicle stop?"
        source="California Commercial Driver Handbook (DL-650), Section 2; Vehicle Code §22452"
      >
        <p>
          Not every truck stops at every railroad crossing.{" "}
          <strong>
            Buses carrying passengers, vehicles placarded for hazardous materials, any load of
            chlorine, and hazmat cargo tanks — loaded or empty — must stop between 15 and 50 feet
            from the nearest rail
          </strong>
          , look and listen both ways, and cross in a gear that needs no shifting on the tracks
          (California DL-650, Section 2; Vehicle Code §22452).{" "}
          <strong>
            Every other commercial vehicle slows enough to stop before the nearest rail
          </strong>{" "}
          and crosses only when the way is clear. The test swaps these two groups — that swap is
          the whole question.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Must stop vs. slow down: the two groups
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Group</th>
                <th className="px-4 py-3 font-display font-semibold">Rule at every crossing</th>
                <th className="px-4 py-3 font-display font-semibold">Examples the test uses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {groupRows.map((row) => (
                <tr key={row.group}>
                  <td className="px-4 py-3 font-medium text-ink">{row.group}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.rule}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Two details decide most questions. First,{" "}
          <strong className="text-navy">empty does not excuse a hazmat cargo tank</strong> — if the
          tank is used for hazardous materials, it stops loaded or empty. Second,{" "}
          <strong className="text-navy">size alone does not put you on the must-stop list</strong>{" "}
          — a big unplacarded rig slows and checks; a smaller placarded load stops. When a question
          lists a motor home, a pickup towing a boat, or a plain freight truck next to a placarded
          tank truck, only the tank truck owes the full stop.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The stop itself: four steps, in order
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Stop 15 to 50 feet from the nearest rail</strong> — closer
            than 15 or farther than 50 is not the legal stop the handbook describes. Check traffic
            behind you and stop gradually; use a pullout lane if there is one.
          </li>
          <li>
            <strong className="text-navy">Look and listen in both directions</strong> along the
            track for an approaching train and for signals. On{" "}
            <strong className="text-navy">double tracks, check twice</strong>: a train on one track
            can hide a train on the other, so after one train clears, look again before moving.
          </li>
          <li>
            <strong className="text-navy">Make sure no train is approaching</strong> and that there
            is room for your whole vehicle on the far side. Never let traffic trap you into stopping
            on the tracks.
          </li>
          <li>
            <strong className="text-navy">Cross in one gear without shifting.</strong> Pick a gear
            that carries you all the way over before you start; a missed shift on the rails can
            stall you in the worst possible place. Never race a train to the crossing — judging a
            train&apos;s speed is exactly what the handbook says drivers do badly.
          </li>
        </ol>
        <p className="mt-3 text-ink-muted">
          Timing is why step 3 matters: a typical tractor-trailer takes{" "}
          <strong className="text-navy">
            at least 14 seconds to clear a single track and more than 15 seconds to clear a double
            track
          </strong>
          . The gap you need is far larger than the gap a car needs.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Low-clearance trailers: the Combination twist
        </h2>
        <p className="mt-3 text-ink-muted">
          Railroad crossings with steep approaches can <strong className="text-navy">hang up</strong>{" "}
          trailers with low underneath clearance (DL-650, Section 6.1.4). The handbook names the
          repeat offenders:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Low-slung units</strong>: lowboy, car carrier, moving van,
            possum-belly livestock trailer.
          </li>
          <li>
            <strong className="text-navy">Single-axle tractor pulling a long trailer</strong> with
            its landing gear set to accommodate a tandem-axle tractor.
          </li>
        </ul>
        <p className="mt-3 text-ink-muted">
          If a question asks which rig is most likely to get stuck on a raised crossing, it is one
          of these — not the heaviest rig and not the longest one by itself. And if any vehicle does
          get stuck on the tracks, the handbook&apos;s first move is not to save the load:{" "}
          <strong className="text-navy">get out of the vehicle and away from the tracks</strong>.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You stopped 10 feet from the rail, or 75 feet back:</strong>{" "}
            both are outside the window — the required stop is <strong className="text-navy">15 to 50 feet</strong>{" "}
            from the nearest rail.
          </li>
          <li>
            <strong className="text-navy">You answered &ldquo;all trucks must stop&rdquo;:</strong>{" "}
            only the must-stop group stops every time; other commercial vehicles slow enough to stop
            before the nearest rail and cross when clear.
          </li>
          <li>
            <strong className="text-navy">You let the empty tanker roll through:</strong> a cargo
            tank used for hazmat stops <strong className="text-navy">loaded or empty</strong>.
          </li>
          <li>
            <strong className="text-navy">The rest of the General Knowledge numbers are shaky:</strong>{" "}
            following distance, triangles, tread depth and the 0.04 BAC limit sit in one table in{" "}
            <a href="/resources/cdl-general-knowledge/how-to-pass" className="text-navy underline underline-offset-2">
              how to pass the CDL General Knowledge test
            </a>
            , and triangle placement by road type is worked through in{" "}
            <a href="/resources/cdl-general-knowledge/warning-triangles" className="text-navy underline underline-offset-2">
              where to place warning triangles: 10, 100, 200 ft
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Combination concepts are the weak spot instead:</strong>{" "}
            why the last trailer rolls first is in{" "}
            <a href="/resources/cdl-combination-vehicles/rearward-amplification" className="text-navy underline underline-offset-2">
              rearward amplification and the crack-the-whip effect
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Studying all three permit tests:</strong> the study order
            for General Knowledge, Air Brakes and Combination together is in{" "}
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
          Railroad questions are rarely about trains — they are about which group your vehicle is in
          and whether the distance and gear rules were followed. If you want the General Knowledge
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
          { href: "/resources/cdl-general-knowledge/warning-triangles", label: "Warning Triangles: 10, 100, 200 Feet" },
          { href: "/resources/cdl-general-knowledge/cargo-tie-downs", label: "CDL Cargo Tie-Downs: How Many Do You Need?" },
          { href: "/resources/cdl-combination-vehicles/rearward-amplification", label: "Rearward Amplification and the Crack-the-Whip Effect" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How far from a railroad crossing must a CDL vehicle stop?",
            answer:
              "Vehicles required to stop — buses carrying passengers, placarded hazmat loads, chlorine loads and hazmat cargo tanks, loaded or empty — stop not less than 15 and not more than 50 feet from the nearest rail, then look and listen both ways before crossing without shifting gears. Other commercial vehicles do not owe that full stop; they slow enough to stop before the nearest rail and cross only when the way is clear.",
          },
          {
            question: "Which vehicles must always stop at railroad crossings?",
            answer:
              "Under the handbook rules, buses transporting passengers, vehicles carrying any quantity of Division 2.3 chlorine, vehicles required to be marked or placarded for listed hazardous materials, and cargo tanks used for hazmat — loaded or empty — must stop at railroad crossings. Ordinary unplacarded freight does not stop every time; it approaches at a speed that allows stopping before the nearest rail, then crosses when clear.",
          },
          {
            question: "Can you shift gears while crossing railroad tracks?",
            answer:
              "No. Cross in a gear that lets you complete the crossing without a change of gears, and do not shift while on the tracks — a missed shift can stall the vehicle on the rails. Choose the gear before you start across, make sure there is room for the whole vehicle on the far side, and never let traffic trap you into stopping on the tracks.",
          },
          {
            question: "How long does a tractor-trailer take to clear railroad tracks?",
            answer:
              "A typical tractor-trailer takes at least 14 seconds to clear a single track and more than 15 seconds to clear a double track, per the CDL handbook. That is why you confirm the far side can hold your whole vehicle before starting, and why double tracks need a second check: one train can hide another approaching on the other track.",
          },
          {
            question: "Which trailers can get stuck on a raised railroad crossing?",
            answer:
              "Trailers with low underneath clearance: lowboys, car carriers, moving vans and possum-belly livestock trailers, plus a single-axle tractor pulling a long trailer whose landing gear is set for a tandem-axle tractor. Steep crossing approaches can hang these units up on the rails. If a vehicle does get stuck on the tracks, get out and move away from the tracks first, before doing anything else.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
