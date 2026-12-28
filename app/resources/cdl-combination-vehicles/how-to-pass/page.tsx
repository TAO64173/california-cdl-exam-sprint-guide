import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title:
    "How to Pass the CDL Combination Vehicles Test: Coupling Order + Glad Hands (California)",
  description:
    "Stuck on the CDL Combination Vehicles test? Learn the 16-step coupling order, the 10-step uncoupling order, and the red/blue glad-hand rules from California DL-650 — in the order the test asks about them.",
  alternates: { canonical: "/resources/cdl-combination-vehicles/how-to-pass" },
};

const couplingBlocks = [
  {
    block: "1. Inspect & secure",
    steps: "1–2",
    what: "Inspect the fifth wheel (secure mount, greased, tilted down toward the rear, jaws open, release handle in automatic lock position; lock a sliding fifth wheel). Check the kingpin is not bent or broken. Inspect the area and chock the trailer wheels (or confirm spring brakes are on).",
  },
  {
    block: "2. Line up & touch",
    steps: "3–6",
    what: "Position the tractor directly in front of the trailer — never back under at an angle, which can push the trailer sideways and break the landing gear. Back slowly until the fifth wheel just touches the trailer. Secure the tractor (parking brake, neutral). Check trailer height: low enough that the tractor raises it slightly when backing under.",
  },
  {
    block: "3. Air first, then lock",
    steps: "7–9",
    what: "Connect the air lines: emergency to emergency, service to service, glad-hand seals clean and uncracked. Supply air to the trailer and check for crossed lines (engine off, apply and release trailer brakes, listen). Then lock the trailer brakes by pulling out the trailer air supply knob.",
  },
  {
    block: "4. Back under & prove it",
    steps: "10–13",
    what: "Back under slowly in the lowest reverse gear until the kingpin locks into the fifth wheel. Check the connection: raise the landing gear slightly and pull gently forward against the locked trailer brakes (the tug test). Secure the vehicle (neutral, parking brake, engine off, take the key). Inspect the coupling: no space between upper and lower fifth wheel, jaws closed around the shank of the kingpin — not the head — locking lever in lock position with the safety latch in place.",
  },
  {
    block: "5. Finish",
    steps: "14–16",
    what: "Connect the electrical cord and check air lines for damage and clearance. Raise the landing gear fully and secure the crank handle. Remove and store the wheel chocks.",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to couple a tractor-semitrailer (DL-650 16 steps, grouped)",
  description:
    "The 16 coupling steps from California DL-650 Section 6.4, grouped into five blocks: inspect, line up, connect air, back under and prove the connection, then finish.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Inspect and secure",
      text: "Inspect the fifth wheel and kingpin; inspect the area and chock the trailer wheels.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Line up and touch",
      text: "Position the tractor directly in front of the trailer, back slowly until the fifth wheel just touches, secure the tractor, and check trailer height.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Connect air and lock trailer brakes",
      text: "Connect emergency to emergency and service to service, supply air, check for crossed lines, then pull out the trailer air supply knob to lock the trailer brakes.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Back under and prove the connection",
      text: "Back under slowly until the kingpin locks, tug-test against the locked trailer brakes, secure the vehicle, and inspect the coupling: no gap between the plates, jaws around the shank of the kingpin.",
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Finish",
      text: "Connect the electrical cord, raise the landing gear fully, and remove and store the wheel chocks.",
    },
  ],
};

const linkClass = "text-navy underline underline-offset-2";
const h2Class = "font-display text-xl font-bold text-navy";
const tableWrapClass = "mt-4 overflow-x-auto rounded-sm border border-line";
const thClass = "px-4 py-3 font-display font-semibold";
const tdClass = "px-4 py-3 text-ink-muted";

export default function HowToPassCombinationVehiclesPage() {
  return (
    <ResourcePage
      title="How to Pass the CDL Combination Vehicles Test (California)"
      description="The Combination Vehicles test is an order test: the 16 coupling steps, the 10 uncoupling steps, and which air line does what. Learn the sequence as one story and you cover the core of DL-650 Section 6."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "California CDL Written Test", href: "/resources/cdl-written-test" },
        { label: "How to Pass the Combination Vehicles Test" },
      ]}
      path="/resources/cdl-combination-vehicles/how-to-pass"
      dateModified="2026-12-18"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How do I pass the CDL Combination Vehicles test?"
        source="California Commercial Driver Handbook (DL-650), Section 6"
      >
        <p>
          The Combination Vehicles test is <strong>20 questions</strong> and you need{" "}
          <strong>16 correct (80%)</strong>. Most missed questions are not facts to memorize
          in isolation — they are <em>order</em> questions: the 16 coupling steps, the 10
          uncoupling steps, and which air line does what. Learn the coupling sequence as one
          story — inspect, line up, connect air, lock trailer brakes, back under, prove the
          connection, then finish — and the glad-hand rules (emergency/red fills the trailer
          tanks; service/blue applies the brakes) and you cover the core of Section 6 of the
          California Commercial Driver Handbook (DL-650).
        </p>
      </QuickAnswer>

      <section>
        <h2 className={h2Class}>The test at a glance</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Item</th>
                <th className={thClass}>Combination Vehicles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Questions</td>
                <td className={tdClass}>20</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Passing score</td>
                <td className={tdClass}>80% (16 correct)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Who takes it</td>
                <td className={tdClass}>Class A applicants</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Handbook source</td>
                <td className={tdClass}>DL-650, Section 6 (Combination Vehicles)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Core topics</td>
                <td className={tdClass}>
                  Coupling/uncoupling order, trailer air brakes &amp; glad hands, fifth wheel
                  &amp; kingpin checks, inspecting a combination vehicle
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          If you are still deciding which tests you need, start with{" "}
          <a href="/resources/cdl-written-test" className={linkClass}>
            the California CDL written test overview: questions, passing score and
            requirements
          </a>{" "}
          and come back here for the Combination-specific sequence.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Why people miss Combination questions</h2>
        <p className="mt-3 text-ink-muted">
          The pattern in learner forums is consistent: General Knowledge and Air Brakes
          passed, Combination failed by a few questions. The reason is structural. General
          Knowledge rewards facts; Combination rewards <em>sequence</em>. A question like
          &ldquo;what do you do right after connecting the air lines?&rdquo; has one correct
          answer only if you hold the whole 16-step chain in order. Studying random practice
          questions without the chain is why app-only studying stalls on this test.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>The 16 coupling steps, grouped so they stick</h2>
        <p className="mt-3 text-ink-muted">
          DL-650 lists 16 coupling steps for a tractor-semitrailer. Grouped by purpose, they
          form five blocks:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Block</th>
                <th className={thClass}>Steps</th>
                <th className={thClass}>What happens</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {couplingBlocks.map((row) => (
                <tr key={row.block}>
                  <td className="px-4 py-3 font-medium text-ink">{row.block}</td>
                  <td className="px-4 py-3 font-display font-bold tabular-nums text-navy">
                    {row.steps}
                  </td>
                  <td className={tdClass}>{row.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Memory hook:{" "}
          <strong>
            Inspect → Line up → Air → Lock → Back under → Prove → Finish.
          </strong>{" "}
          If a question asks what comes next, find the block first, then the step inside it.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Glad hands: the two lines you must not cross</h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className={thClass}>Line</th>
                <th className={thClass}>Usual color</th>
                <th className={thClass}>Job</th>
                <th className={thClass}>If it fails / is crossed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Emergency (supply)</td>
                <td className={tdClass}>Red</td>
                <td className={tdClass}>
                  Fills the trailer air tanks; controls the trailer emergency brakes
                </td>
                <td className={tdClass}>
                  Loss of pressure brings the trailer emergency brakes on
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Service (control)</td>
                <td className={tdClass}>Blue</td>
                <td className={tdClass}>
                  Carries air controlled by the brake pedal (or trailer hand valve) to apply
                  the trailer brakes
                </td>
                <td className={tdClass}>
                  Crossed lines can leave you with no trailer brakes when you press the pedal
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Colors are common but not universal — some rigs use tags instead, so learn the{" "}
          <em>function</em>, not only the color. That is also why step 8 (supply air, then
          listen while applying and releasing the trailer brakes) exists: it is the
          crossed-line check, and the test asks about its purpose.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>The 10 uncoupling steps (roughly coupling in reverse)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink-muted">
          <li>Position the rig on firm, level ground, tractor lined up with the trailer.</li>
          <li>
            Ease pressure on the locking jaws: shut off the trailer air supply to lock the
            trailer brakes, back up gently.
          </li>
          <li>Chock the trailer wheels (if it has no spring brakes).</li>
          <li>Lower the landing gear until it firmly supports the trailer.</li>
          <li>
            Disconnect the air lines and electrical cable; put glad hands in dummy couplers
            (or couple them together) and hang the electrical plug facing down so moisture
            stays out.
          </li>
          <li>
            Unlock the fifth wheel: raise the release handle lock, pull the release handle,
            keep your body clear.
          </li>
          <li>
            Pull the tractor partially clear — stop with the frame still under the trailer,
            so the trailer cannot fall if the landing gear sinks or collapses.
          </li>
          <li>Secure the tractor.</li>
          <li>Inspect the trailer supports (landing gear holding, ground firm).</li>
          <li>Pull the tractor clear of the trailer.</li>
        </ol>
        <p className="mt-3 text-ink-muted">
          The two steps learners most often swap: landing gear goes <strong>down before</strong>{" "}
          you disconnect air lines and unlock, and you stop <strong>partially clear</strong>{" "}
          to check the supports before pulling fully out.
        </p>
      </section>

      <section>
        <h2 className={h2Class}>Where Combination overlaps Air Brakes (California numbers)</h2>
        <p className="mt-3 text-ink-muted">
          Combination questions assume your Air Brakes numbers. Two that appear in
          combination form:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Leak rate, combination vehicle:</strong> no more than{" "}
            <strong>3 PSI/min</strong> static (foot off the brake) and{" "}
            <strong>4 PSI/min</strong> applied (foot on the brake) — the 2/3/3/4 pattern
            across single/combination. Full table:{" "}
            <a href="/resources/cdl-air-brakes/leak-rate" className={linkClass}>
              CDL air brake leak rate: static vs applied limits
            </a>
            .
          </li>
          <li>
            <strong>Low air warning:</strong> California DL-650 puts the warning at{" "}
            <strong>55 PSI</strong> — note this differs from the 60 PSI figure many generic
            apps teach. All the numbers on one page:{" "}
            <a href="/resources/cdl-air-brakes/psi" className={linkClass}>
              CDL air brake PSI numbers: the complete California cheat sheet
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className={h2Class}>Five traps that cost the last few questions</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Backing under at an angle</strong> — never; it can shove the trailer
            sideways and break the landing gear.
          </li>
          <li>
            <strong>Trailer height wrong</strong> — too high and the kingpin can ride over
            the jaws; a visible gap between the fifth-wheel plates means something is wrong.
          </li>
          <li>
            <strong>Jaws around the head of the kingpin</strong> — they must close around the{" "}
            <strong>shank</strong>.
          </li>
          <li>
            <strong>Landing gear only partly raised</strong> — raise it fully; partial gear
            can catch on tracks or uneven ground.
          </li>
          <li>
            <strong>Skipping the crossed-line check</strong> — supplying air is not enough;
            you apply and release the trailer brakes and listen before locking them and
            backing under.
          </li>
        </ol>
      </section>

      <section>
        <h2 className={h2Class}>Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Failed Combination by a few questions:</strong> your facts are probably
            fine; drill the 16/10 step chains until you can recite the blocks without
            looking, then re-test.
          </li>
          <li>
            <strong>Passed General Knowledge, Combination still ahead:</strong> read DL-650
            Section 6 once end-to-end, then study this page&apos;s tables; do not start with
            random practice questions. (Still working on General Knowledge? See{" "}
            <a href="/resources/cdl-general-knowledge/how-to-pass" className={linkClass}>
              how to pass the CDL General Knowledge test
            </a>
            .)
          </li>
          <li>
            <strong>Concepts, not order, are your weak spot:</strong> rearward amplification,
            crack-the-whip, offtracking and jackknife are compared in{" "}
            <a
              href="/resources/cdl-combination-vehicles/rearward-amplification"
              className={linkClass}
            >
              rearward amplification and crack-the-whip: why the last trailer rolls first
            </a>
            .
          </li>
          <li>
            <strong>Also shaky on Air Brakes numbers:</strong> fix the PSI numbers first (
            <a href="/resources/cdl-air-brakes/how-to-pass" className={linkClass}>
              how to pass the CDL Air Brakes test: numbers + test sequence
            </a>
            ) — Combination questions borrow them.
          </li>
          <li>
            <strong>Preparing for the pre-trip inspection too:</strong> the coupling-system
            checks overlap; use{" "}
            <a href="/resources/cdl-pre-trip/how-to-memorize" className={linkClass}>
              how to memorize the CDL pre-trip inspection
            </a>{" "}
            for the spoken walk-around order.
          </li>
          <li>
            <strong>Still have the other tests ahead:</strong> sequence all three instead of
            shuffling them —{" "}
            <a href="/resources/cdl-written-test/how-to-pass" className={linkClass}>
              how to pass the California CDL permit test: the 7-day study order
            </a>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 className={h2Class}>Study the whole sprint in order</h2>
        <p className="mt-3 text-ink-muted">
          This page covers the Combination sequence. If you want General Knowledge, Air
          Brakes numbers, Combination order and Pre-Trip structure in one short, ordered
          pass, see the{" "}
          <a href="/resources/cdl-study-guide" className={linkClass}>
            California CDL Exam Sprint Guide — what to study and how to prepare
          </a>{" "}
          ($9.99 one-time PDF). It is a study aid built around DL-650, not a replacement for
          the handbook — always confirm against the current California Commercial Driver
          Handbook before your test.
        </p>
      </section>

      <RelatedLinks
        links={[
          {
            href: "/resources/cdl-combination-vehicles/rearward-amplification",
            label: "Rearward Amplification & Crack-the-Whip: Why the Last Trailer Rolls First",
          },
          {
            href: "/resources/cdl-combination-vehicles/right-turn",
            label: "CDL Right Turn: Button Hook, Not Jug Handle",
          },
          { href: "/resources/cdl-written-test", label: "California CDL Written Test Overview" },
          {
            href: "/resources/cdl-air-brakes/how-to-pass",
            label: "How to Pass the CDL Air Brakes Test",
          },
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers" },
          { href: "/resources/cdl-air-brakes/leak-rate", label: "Air Brake Leak Rate" },
          {
            href: "/resources/cdl-pre-trip/how-to-memorize",
            label: "How to Memorize the Pre-Trip",
          },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How many questions are on the CDL Combination Vehicles test?",
            answer:
              "20 questions, and you need 80% — 16 correct — to pass in California.",
          },
          {
            question: "What is the correct coupling order on the CDL test?",
            answer:
              "Inspect the fifth wheel, chock the wheels, line up straight, back slowly to touch, secure the tractor, check trailer height, connect the air lines (emergency to emergency, service to service), supply air and check for crossed lines, lock the trailer brakes, back under until the kingpin locks, tug-test the connection, secure the vehicle, inspect the coupling, connect the electrical cord, raise the landing gear fully, and remove the chocks — 16 steps in DL-650 Section 6.4.",
          },
          {
            question: "Which glad hand is red and which is blue?",
            answer:
              "Usually red is the emergency (supply) line, which fills the trailer air tanks, and blue is the service line, which applies the trailer brakes when you press the pedal. Colors are not guaranteed on every rig, so learn each line's function.",
          },
          {
            question: "What does a gap between the upper and lower fifth wheel mean?",
            answer:
              "Something is wrong with the coupling — the kingpin may be sitting on top of the closed jaws instead of locked in them. The jaws must close around the shank of the kingpin, with no visible space between the plates.",
          },
          {
            question: "Do I connect the air lines before or after backing under the trailer?",
            answer:
              "Before. You connect the lines, supply air, check for crossed lines, and lock the trailer brakes — then back under. The electrical cord is connected after the coupling is inspected.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
