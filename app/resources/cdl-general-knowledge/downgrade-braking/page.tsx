import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Downgrade Braking: Snub Braking, Brake Fade, and the 5 mph Rule",
  description:
    "On a long steep downgrade, the California DL-650 answer is a low gear chosen before the grade plus snub braking: brake to about 5 mph below your safe speed (about 3 seconds), release, and repeat. Light steady pressure all the way down is how brakes overheat and fade.",
  alternates: { canonical: "/resources/cdl-general-knowledge/downgrade-braking" },
};

const snubRows = [
  { safe: "40 mph (handbook example)", brakeAt: "40 mph", releaseAt: "about 35 mph" },
  { safe: "35 mph", brakeAt: "35 mph", releaseAt: "about 30 mph" },
  { safe: "30 mph", brakeAt: "30 mph", releaseAt: "about 25 mph" },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Snub braking on a long downgrade (DL-650)",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Pick safe speed and low gear at the top",
      text: "Before starting down, choose a safe speed for total weight, grade length and steepness, road conditions and weather, and shift to a low gear so engine braking does most of the holding.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Brake at the safe speed",
      text: "When speed reaches your safe speed, apply the brakes just hard enough to feel a definite slowdown.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Release about 5 mph below",
      text: "Release the brakes at about 5 mph below the safe speed; each application lasts about 3 seconds.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Repeat to the bottom",
      text: "When speed climbs back to the safe speed, repeat the snub all the way down the grade.",
    },
  ],
};

export default function DowngradeBrakingPage() {
  return (
    <ResourcePage
      title="Downgrade Braking on the CDL Test: Snub, Don't Drag"
      description="On a long, steep downgrade, the California Commercial Driver Handbook (DL-650, Section 2.16) puts the work in this order: pick a safe speed and a low gear before you start down, let engine braking do most of the holding, and use the service brakes only as a supplement — in short, firm snubs to about 5 mph below your safe speed. Light, steady pressure all the way down is how brakes overheat and fade."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Downgrade Braking" },
      ]}
      path="/resources/cdl-general-knowledge/downgrade-braking"
      dateModified="2026-12-29"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="What is the proper braking technique on a long, steep downgrade?"
        source="California Commercial Driver Handbook (DL-650), Section 2.16"
      >
        <p>
          On a long, steep downgrade, the California Commercial Driver Handbook (DL-650, Section
          2.16) puts the work in this order:{" "}
          <strong>
            pick a safe speed and a low gear before you start down, let engine braking do most of
            the holding, and use the service brakes only as a supplement — in short, firm snubs.
          </strong>{" "}
          A snub means: apply the brakes just hard enough to feel a definite slowdown, release
          when you are <strong>about 5 mph below your safe speed</strong> (the application lasts{" "}
          <strong>about 3 seconds</strong>), and repeat when speed climbs back. The trap answer —
          light, steady pressure all the way down — is exactly what overheats brakes until they{" "}
          <strong>fade</strong>: you press harder and harder for the same slowing, and kept hot,
          they can fade until you cannot slow or stop at all.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          First decide the speed, then the gear — both at the top
        </h2>
        <p className="mt-3 text-ink-muted">
          Your most important choice is a speed not too fast for the{" "}
          <strong className="text-navy">total weight</strong> of vehicle and cargo, the{" "}
          <strong className="text-navy">length</strong> of the grade, its{" "}
          <strong className="text-navy">steepness</strong>,{" "}
          <strong className="text-navy">road conditions</strong>, and{" "}
          <strong className="text-navy">weather</strong>. A posted limit or a &ldquo;Maximum Safe
          Speed&rdquo; sign is a ceiling, never a promise that the speed suits your load.
        </p>
        <p className="mt-3 text-ink-muted">
          Then <strong className="text-navy">shift to a low gear before starting down</strong>.
          Engine braking is greatest near governed rpm in the lower gears, and it is the principal
          way to control speed on the grade; the brakes are saved for slowing as conditions
          require. Do not try to downshift after speed has built up: you may not get into a lower
          gear — or back into any gear — and all engine braking effect is lost.
        </p>
        <p className="mt-3 text-ink-muted">
          One wording trap: older-truck guidance says use the same gear going down that you would
          need to climb. DL-650 adds that{" "}
          <strong className="text-navy">
            modern trucks may need lower gears going down than going up
          </strong>{" "}
          — know what is right for your vehicle, and do not treat &ldquo;same gear down as
          up&rdquo; as unconditional.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Snub braking, step by step</h2>
        <p className="mt-3 text-ink-muted">Once you are in the right low gear:</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Let speed reach your safe speed</strong> for the grade.
          </li>
          <li>
            <strong className="text-navy">
              Apply the brakes just hard enough to feel a definite slowdown.
            </strong>
          </li>
          <li>
            <strong className="text-navy">Release at about 5 mph below the safe speed.</strong>{" "}
            Each application should last about 3 seconds.
          </li>
          <li>
            <strong className="text-navy">When speed climbs back to the safe speed, repeat</strong>{" "}
            — all the way to the bottom.
          </li>
        </ol>
        <p className="mt-3 text-ink-muted">
          The handbook&apos;s own example: safe speed 40 mph → brake at 40, bring it down to about
          35, release, repeat.
        </p>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Safe speed</th>
                <th className="px-4 py-3 font-display font-semibold">Brake at</th>
                <th className="px-4 py-3 font-display font-semibold">Release at</th>
                <th className="px-4 py-3 font-display font-semibold">Each application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {snubRows.map((row) => (
                <tr key={row.safe}>
                  <td className="px-4 py-3 font-medium text-ink">{row.safe}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.brakeAt}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.releaseAt}</td>
                  <td className="px-4 py-3 text-ink-muted">about 3 seconds</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          Memory line:{" "}
          <strong className="text-navy">
            five under, three seconds, fully release — snub, don&apos;t drag.
          </strong>
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Why dragging the brakes causes fade
        </h2>
        <p className="mt-3 text-ink-muted">
          Brakes turn speed into heat. On a long grade, light continuous pressure keeps them hot
          with no cooling break, and DL-650 is blunt about the result: brakes{" "}
          <strong className="text-navy">
            fade or fail from excessive heat caused by using them too much and not relying on the
            engine braking effect
          </strong>
          . The first sign is needing more and more pedal pressure for the same slowing. Adjustment
          matters too: every brake must do its share — brakes{" "}
          <strong className="text-navy">out of adjustment</strong> stop contributing first, and
          the rest overheat and fade.
        </p>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold" />
                <th className="px-4 py-3 font-display font-semibold">
                  Snub braking (DL-650 correct)
                </th>
                <th className="px-4 py-3 font-display font-semibold">
                  Light steady pressure (trap answer)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Pedal</td>
                <td className="px-4 py-3 text-ink-muted">Firm, short applications</td>
                <td className="px-4 py-3 text-ink-muted">Light drag, never fully released</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Between applications</td>
                <td className="px-4 py-3 text-ink-muted">
                  Brakes released, cooling while the engine holds the grade
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  No cooling break; heat keeps building
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Result</td>
                <td className="px-4 py-3 text-ink-muted">Speed trimmed 5 mph at a time</td>
                <td className="px-4 py-3 text-ink-muted">
                  Brake fade: harder pressing, less slowing, possible failure
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          If the brakes are already fading
        </h2>
        <p className="mt-3 text-ink-muted">
          Do not wait for total failure. DL-650&apos;s escape route is built for exactly this:
          many steep downgrades have <strong className="text-navy">escape ramps</strong> — a long
          bed of loose, soft material, sometimes with an upgrade — made to stop runaway vehicles
          safely without injuring drivers and passengers. Know where they are before the grade
          (plan the route, heed length and steepness signs), and if you cannot hold speed, take
          the ramp: escape ramps save lives, equipment, and cargo. Going slow enough and braking
          properly will almost always prevent brake failure on long downgrades in the first place.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">
              You picked &ldquo;apply light, steady pressure all the way down&rdquo;:
            </strong>{" "}
            that is the fade recipe. Swap it for low gear first, then snubs to 5 mph under.
          </li>
          <li>
            <strong className="text-navy">
              You are mixing up snub braking with emergency braking:
            </strong>{" "}
            snub is the downgrade supplement technique above; flat-ground stopping distance is a
            different question — see{" "}
            <a
              href="/resources/cdl-general-knowledge/stopping-distance"
              className="text-navy underline underline-offset-2"
            >
              CDL stopping distance: perception, reaction, and braking distance
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">This showed up on an Air Brakes question:</strong> the
            same technique is restated in Air Brakes Section 5.4.6 — the rest of that subject,
            including the California pressure numbers, is organized in{" "}
            <a
              href="/resources/cdl-air-brakes/how-to-pass"
              className="text-navy underline underline-offset-2"
            >
              how to pass the CDL Air Brakes test
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Mountain driving sits inside General Knowledge:</strong>{" "}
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
        <h2 className="font-display text-xl font-bold text-navy">Keep the order in order</h2>
        <p className="mt-3 text-ink-muted">
          One grade, one order:{" "}
          <strong className="text-navy">
            speed and gear at the top, engine holds, brakes snub five under — never drag.
          </strong>{" "}
          If you want the General Knowledge numbers, Air Brakes pressures, Combination rules and
          Pre-Trip structure in one short, ordered pass, see the{" "}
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
          { href: "/resources/cdl-general-knowledge/stopping-distance", label: "CDL Stopping Distance at 55 MPH: 142 + 61 + 216 = 419 Feet" },
          { href: "/resources/cdl-air-brakes/how-to-pass", label: "How to Pass the CDL Air Brakes Test" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "What is the proper braking technique on a long, steep downgrade?",
            answer:
              "Choose a safe speed and a low gear before starting down, let engine braking do most of the work, and supplement with snub braking: apply just hard enough to feel a definite slowdown, release at about 5 mph below your safe speed (about 3 seconds per application), and repeat when speed climbs back, per DL-650 Section 2.16.4. Light, steady pressure all the way down is the wrong answer — it overheats the brakes until they fade.",
          },
          {
            question: "What is snub braking?",
            answer:
              "Snub braking is the DL-650 downgrade technique: firm, short brake applications that slow you about 5 mph below your safe speed, then a full release so the brakes cool while the engine holds the grade. With a 40 mph safe speed, you brake at 40, release at about 35, and repeat to the bottom. Each application lasts about 3 seconds. The full release between snubs is the point — it is what dragging never allows.",
          },
          {
            question: "What causes brake fade on a downgrade?",
            answer:
              "Excessive heat from using the brakes too much instead of relying on engine braking — typically light, steady dragging, too high a speed, or the wrong gear chosen too late. Brakes out of adjustment make it worse: they stop contributing first and overload the rest, which then overheat. Fading brakes need harder and harder pedal pressure for the same slowing, and kept hot they can fade until you cannot slow or stop at all.",
          },
          {
            question: "When do you select the gear for a downgrade?",
            answer:
              "Before you start down, at the top of the grade, together with your safe speed. Trying to downshift after speed builds up risks not getting into a lower gear — or any gear — and losing all engine braking effect. Older guidance says use the same gear down as up, but DL-650 notes modern trucks may need a lower gear going down than they would need to climb the same grade.",
          },
          {
            question: "What do you do if your brakes fail on a downgrade?",
            answer:
              "Use an escape ramp if one is available. Escape ramps are built on many steep downgrades — a long bed of loose, soft material, sometimes with an upgrade — to stop runaway vehicles safely, and DL-650 notes they save lives, equipment, and cargo. Planning ahead is the real answer: a safe speed, a low gear chosen at the top, and proper snubbing almost always prevent the failure in the first place.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
