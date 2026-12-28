import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";

export const metadata: Metadata = {
  title: "CDL Right Turn: Button Hook, Not Jug Handle — Swing Wide as You Finish",
  description:
    "If your truck cannot make a right turn without swinging into another lane, the California DL-650 answer is to turn wide as you complete the turn and keep the rear close to the curb. Swinging left first (the jug handle) is the trap: it invites cars to pass on your right.",
  alternates: { canonical: "/resources/cdl-combination-vehicles/right-turn" },
};

const shapeRows = [
  {
    row: "Where the swing happens",
    button: "As you complete the turn",
    jug: "Before you start, swinging left",
  },
  {
    row: "Rear of vehicle",
    button: "Stays close to the curb",
    jug: "Opens a gap on the right",
  },
  {
    row: "What the driver behind sees",
    button: "A vehicle clearly turning right",
    jug: "A vehicle that looks like it is turning left",
  },
  {
    row: "Result",
    button: "Nobody can pass on your right",
    jug: "A car may pass on your right and get squeezed against the curb",
  },
];

export default function RightTurnPage() {
  return (
    <ResourcePage
      title="The CDL Right Turn: Wide at the End, Not at the Start"
      description="When a long vehicle cannot make a right turn without swinging into another lane, the California Commercial Driver Handbook (DL-650, Section 2.7.6) says: turn wide as you complete the turn, and keep the rear of the vehicle close to the curb so no one can pass you on the right. Swinging wide to the left first is the jug handle — the wrong answer."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Combination Vehicles", href: "/resources/cdl-combination-vehicles/how-to-pass" },
        { label: "Right Turn" },
      ]}
      path="/resources/cdl-combination-vehicles/right-turn"
      dateModified="2026-12-28"
      lastUpdatedLabel="December 2026"
    >
      <QuickAnswer
        question="Your truck cannot make a right turn without swinging into another lane. What should you do?"
        source="California Commercial Driver Handbook (DL-650), Section 2.7.6"
      >
        <p>
          When a long vehicle cannot make a right turn without swinging into another lane, the
          California Commercial Driver Handbook (DL-650, Section 2.7.6) says:{" "}
          <strong>
            turn wide as you complete the turn, and keep the rear of the vehicle close to the curb
          </strong>{" "}
          so no one can pass you on the right. Do <strong>not</strong> swing wide to the left
          before you start — that is the <strong>jug handle</strong>, and it is the wrong answer:
          the driver behind you may think you are turning left and try to pass on your right, into
          the gap your trailer is about to close. The correct shape is the{" "}
          <strong>button hook</strong>: tight at the start, wide at the finish.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Why you need the extra room: offtracking
        </h2>
        <p className="mt-3 text-ink-muted">
          In a turn, the rear wheels follow a different, tighter path than the front wheels.
          DL-650 calls this <strong className="text-navy">offtracking</strong>, also known as{" "}
          <strong className="text-navy">cheating</strong>. The longer the vehicle, the more it
          offtracks; with more than one trailer, the rear wheels of the last trailer offtrack the
          most. That is why the front end must be steered wide enough that the rear does not run
          over the curb, a sign, or a person standing on the corner — and why the{" "}
          <em>timing</em> of that swing is the whole question. (The full offtracking and rollover
          picture sits in{" "}
          <a
            href="/resources/cdl-combination-vehicles/rearward-amplification"
            className="text-navy underline underline-offset-2"
          >
            rearward amplification and offtracking in combination vehicles
          </a>
          .)
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Button hook vs jug handle
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold" />
                <th className="px-4 py-3 font-display font-semibold">
                  Button hook (DL-650 correct)
                </th>
                <th className="px-4 py-3 font-display font-semibold">Jug handle (trap answer)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {shapeRows.map((row) => (
                <tr key={row.row}>
                  <td className="px-4 py-3 font-medium text-ink">{row.row}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.button}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.jug}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Memory line:{" "}
          <strong className="text-navy">
            wide at the end, not at the start — rear close to the curb.
          </strong>
        </p>
        <p className="mt-3 text-ink-muted">
          One warning on sources: some non-California practice materials teach &ldquo;swing wide to
          the left before turning right&rdquo; as the correct technique. For the California permit
          test, anchor on DL-650 Section 2.7.6: the swing belongs at the end of the turn, never
          the beginning.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">The right-turn checklist</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Approach slow, in the right lane</strong>, signal early,
            and check mirrors — a car beside your trailer is in the space your rear wheels will
            sweep.
          </li>
          <li>
            <strong className="text-navy">Keep the rear close to the curb</strong> as you start the
            turn, so nobody can slip between you and the curb.
          </li>
          <li>
            <strong className="text-navy">Steer the front end wide enough</strong> that the rear
            clears the curb and anyone near it.
          </li>
          <li>
            <strong className="text-navy">
              If you need part of another lane, take it as you finish
            </strong>{" "}
            the turn (button hook), not by swinging left first.
          </li>
          <li>
            <strong className="text-navy">Turn into the first available right lane</strong> of the
            street you are entering, when the turn allows it.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Left turns are the mirror image
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">
              Reach the center of the intersection before you start to turn.
            </strong>{" "}
            Turn too soon and offtracking can swing the left side of your vehicle into another
            vehicle.
          </li>
          <li>
            <strong className="text-navy">
              With two left-turn lanes, always use the right one
            </strong>{" "}
            — it gives your trailer the room its offtracking needs.
          </li>
        </ul>
        <p className="mt-3 text-ink-muted">
          Right turn: protect the curb side, swing late. Left turn: wait for the center, take the
          right lane of the pair. Both rules exist because the rear of the rig does not follow the
          front.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">You picked &ldquo;swing wide to the left first&rdquo;:</strong>{" "}
            that is the jug handle — the exact trap DL-650 warns about. Swap it for &ldquo;turn
            wide as you complete the turn.&rdquo;
          </li>
          <li>
            <strong className="text-navy">You know offtracking but not the turn shape:</strong> the
            definition and the rollover rules are in{" "}
            <a
              href="/resources/cdl-combination-vehicles/rearward-amplification"
              className="text-navy underline underline-offset-2"
            >
              rearward amplification: why the last trailer turns over first
            </a>
            ; this page is the steering technique that follows from it.
          </li>
          <li>
            <strong className="text-navy">Combination topics feel scattered:</strong> the whole
            subject order is in{" "}
            <a
              href="/resources/cdl-combination-vehicles/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the CDL Combination Vehicles test
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">
              This showed up on a General Knowledge question:
            </strong>{" "}
            turns live in GK Section 2.7 too — the rest of that subject is organized in{" "}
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
        <h2 className="font-display text-xl font-bold text-navy">Keep the shape in order</h2>
        <p className="mt-3 text-ink-muted">
          One turn, one shape:{" "}
          <strong className="text-navy">
            rear close to the curb, wide at the end, never left first — button hook, not jug
            handle
          </strong>
          , and on lefts, center first and the right lane of the pair. If you want the Combination
          order, General Knowledge numbers, Air Brakes pressures and Pre-Trip structure in one
          short, ordered pass, see the{" "}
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
          { href: "/resources/cdl-combination-vehicles/how-to-pass", label: "How to Pass the CDL Combination Vehicles Test" },
          { href: "/resources/cdl-combination-vehicles/rearward-amplification", label: "Rearward Amplification & Crack-the-Whip: Why the Last Trailer Rolls First" },
          { href: "/resources/cdl-general-knowledge/how-to-pass", label: "How to Pass the CDL General Knowledge Test" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question:
              "Your truck cannot make a right turn without swinging into another lane. What should you do?",
            answer:
              "Turn wide as you complete the turn and keep the rear of the vehicle close to the curb, per DL-650 Section 2.7.6. Keeping the rear close stops other drivers from passing on the right, into the gap your trailer is about to close. Do not swing wide to the left before starting the turn: drivers behind may think you are turning left and try to pass on your right. The correct shape is the button hook — tight at the start, wide at the finish.",
          },
          {
            question: "What is the difference between a button hook and a jug handle turn?",
            answer:
              "A button hook keeps the rear of the vehicle close to the curb and swings wide only as you finish the right turn; it is the technique DL-650 teaches. A jug handle swings wide to the left before starting the turn, opening a gap between your trailer and the curb. Drivers behind you may read that leftward swing as a left turn and pass on your right, where your offtracking rear wheels can squeeze them against the curb.",
          },
          {
            question: "What is offtracking (cheating) on the CDL test?",
            answer:
              "Offtracking is what happens in a turn when the rear wheels follow a different, tighter path than the front wheels; DL-650 also calls it cheating. The longer the vehicle, the more it offtracks, and with more than one trailer the rear wheels of the last trailer offtrack the most. That is why you steer the front end wide enough to keep the rear off the curb, signs and people on the corner.",
          },
          {
            question: "Why keep the rear of the vehicle close to the curb on a right turn?",
            answer:
              "So other drivers cannot pass you on the right. If a gap opens between your trailer and the curb, a car may move into it, expecting you to keep swinging left. But your rear wheels offtrack toward the curb as the turn finishes, closing that gap and squeezing the car. Keeping the rear close to the curb from the start removes the invitation and makes your right turn unmistakable to everyone behind you.",
          },
          {
            question: "Which lane do you use when there are two left-turn lanes?",
            answer:
              "Always the right one. The right of the two left-turn lanes gives your trailer the room its offtracking needs as it follows a tighter path than your front wheels. Also reach the center of the intersection before you start to turn: turning too soon lets offtracking swing the left side of your vehicle into another vehicle. Right turn, protect the curb side; left turn, wait for the center and take the right lane.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
