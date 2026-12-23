import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";

export const metadata: Metadata = {
  title: "CDL Warning Triangles: 10, 100, 200 Feet — and When That Answer Is Wrong",
  description:
    "On a divided or one-way highway, warning triangles go 10, 100 and 200 feet behind the vehicle. On a two-lane two-way road the pattern changes — here is the three-situation table California CDL candidates mix up.",
  alternates: { canonical: "/resources/cdl-general-knowledge/warning-triangles" },
};

const situationRows = [
  {
    situation: "Divided or one-way highway",
    first: "10 ft behind, traffic side",
    second: "100 ft behind",
    third: "200 ft behind",
  },
  {
    situation: "Two-lane, two-way road",
    first: "Within 10 ft of a front or rear corner",
    second: "About 100 ft behind",
    third: "About 100 ft ahead",
  },
  {
    situation: "Hill, curve or obstruction within 500 ft",
    first: "Move the triangle on the blocked side out to 100–500 ft, where it can be seen in time",
    second: "—",
    third: "—",
  },
];

export default function WarningTrianglesPage() {
  return (
    <ResourcePage
      title="Where Do You Place Warning Triangles? (CDL)"
      description="Warning triangle placement depends on the road: 10/100/200 feet behind on divided or one-way highways, 10 plus 100 ahead and behind on two-way roads."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Warning Triangles" },
      ]}
      path="/resources/cdl-general-knowledge/warning-triangles"
      dateModified="2026-12-22"
      lastUpdatedLabel="December 2026"
    >
      <QuickAnswer
        question="Where do you place warning triangles on the CDL test?"
        source="California Commercial Driver Handbook (DL-650), Section 2"
      >
        <p>
          It depends on the road, and the test always tells you which road. On a{" "}
          <strong>divided or one-way highway</strong>: triangles at{" "}
          <strong>10, 100 and 200 feet behind</strong> the vehicle. On a{" "}
          <strong>two-lane road with traffic in both directions</strong>: one within{" "}
          <strong>10 feet of a corner</strong> of the vehicle, one about{" "}
          <strong>100 feet behind</strong>, and one about <strong>100 feet ahead</strong>. If a hill
          or curve blocks the view within 500 feet, move the triangle on that side farther out — up
          to 500 feet — so approaching drivers get warning in time. Whichever pattern applies, get
          the triangles out <strong>within 10 minutes</strong> of stopping.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The three situations, side by side
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Situation in the question</th>
                <th className="px-4 py-3 font-display font-semibold">Triangle 1</th>
                <th className="px-4 py-3 font-display font-semibold">Triangle 2</th>
                <th className="px-4 py-3 font-display font-semibold">Triangle 3</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {situationRows.map((row) => (
                <tr key={row.situation}>
                  <td className="px-4 py-3 font-medium text-ink">{row.situation}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.first}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.second}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.third}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          One line to carry into the test:{" "}
          <strong className="text-navy">
            one-way traffic, all three go back (10-100-200); two-way traffic, warn both directions
            (10, 100 back, 100 ahead).
          </strong>
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Why the two-way pattern is different
        </h2>
        <p className="mt-3 text-ink-muted">
          On a divided highway, every approaching driver comes from behind you, so all three
          triangles line up behind the vehicle, each one warning earlier than the last. On a
          two-lane two-way road, traffic can approach from the front as well — a triangle 200 feet
          behind does nothing for the driver coming toward your front bumper. That is why the third
          triangle moves to about 100 feet ahead of the vehicle, and the close one sits within 10
          feet of a corner, marking the vehicle itself. If you memorised only &ldquo;10, 100,
          200&rdquo; and the question says &ldquo;two-lane road carrying traffic in both
          directions,&rdquo; that memorised answer is the trap.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The hill and curve rule (500 feet)
        </h2>
        <p className="mt-3 text-ink-muted">
          Spacing assumes drivers can see the triangles. If you stop within 500 feet of a curve, a
          hill crest, or anything else that blocks the view, the triangle in that direction has to
          move back beyond the obstruction — placed 100 to 500 feet from the vehicle, wherever it
          gives approaching traffic ample warning. The number the question is fishing for is 500:
          stopped just past a blind curve, your farthest warning belongs up to 500 feet back, not at
          the standard 200.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The 10-minute rule and flashers
        </h2>
        <p className="mt-3 text-ink-muted">
          Two details ride along with the distances. Turn on your hazard flashers right away when
          you stop on the road or shoulder, and place the warning devices within 10 minutes. When
          you walk the triangles out, hold each one between you and the traffic coming toward you so
          drivers see it — and you — sooner. Confirm the details against the current California
          Commercial Driver Handbook (DL-650), Section 2, before your test.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You only know 10-100-200:</strong> that is the
            divided/one-way answer. Add the two-way pattern (10 at a corner, 100 behind, 100 ahead)
            before test day — it is the version candidates miss.
          </li>
          <li>
            <strong className="text-navy">You swap the 200 and the 500:</strong> 200 ft is the
            farthest triangle on a divided highway; 500 ft only appears when a hill or curve blocks
            the view.
          </li>
          <li>
            <strong className="text-navy">Numbers generally are your weak spot:</strong> triangles
            are one row of a short list — following distance, tread depth, BAC and tie-downs are the
            others, in{" "}
            <a href="/resources/cdl-general-knowledge/how-to-pass" className="text-navy underline underline-offset-2">
              how to pass the CDL General Knowledge test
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
          One number rarely fails anyone — the right number in the wrong situation does. If you want
          the General Knowledge numbers, Air Brakes pressures, Combination order and Pre-Trip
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
          { href: "/resources/cdl-general-knowledge/how-to-pass", label: "How to Pass the CDL General Knowledge Test" },
          { href: "/resources/cdl-general-knowledge/cargo-tie-downs", label: "CDL Cargo Tie-Downs: How Many Do You Need?" },
          { href: "/resources/cdl-written-test/tailgating-question", label: "The Tailgating Question, Explained" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "Where do you place warning triangles on a divided highway?",
            answer:
              "At 10 feet, 100 feet and 200 feet behind the vehicle, toward approaching traffic.",
          },
          {
            question: "Where do warning triangles go on a two-lane, two-way road?",
            answer:
              "One within 10 feet of a front or rear corner of the vehicle, one about 100 feet behind it, and one about 100 feet ahead of it — traffic can approach from both directions.",
          },
          {
            question: "What changes if you stop near a hill or curve?",
            answer:
              "If a curve, hill crest or other obstruction blocks the view within 500 feet, move the triangle on that side farther out — 100 to 500 feet from the vehicle — so approaching drivers are warned in time.",
          },
          {
            question: "How soon must warning triangles be placed?",
            answer: "Within 10 minutes of stopping, with hazard flashers on right away.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
