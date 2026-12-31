import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Skid Control: Drive-Wheel vs Front-Wheel Skids and Hydroplaning at 30 mph",
  description:
    "On the CDL test the two skids have opposite cures: a drive-wheel braking skid means stop braking and countersteer, a front-wheel skid can only be cured by slowing down. Hydroplaning can start as low as 30 mph in the CDL handbook — not the 35 mph car number.",
  alternates: { canonical: "/resources/cdl-general-knowledge/skid-control" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Correct a drive-wheel braking skid (DL-650)",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Stop braking",
      text: "Release the brakes so the rear drive wheels roll again and stop sliding.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Steer where you want to go",
      text: "Turn the steering wheel quickly in the direction you want the vehicle to travel.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Countersteer",
      text: "As the vehicle turns back on course it tends to keep turning; turn the wheel quickly the other way to avoid skidding in the opposite direction.",
    },
  ],
};

export default function SkidControlPage() {
  return (
    <ResourcePage
      title="Skid Control on the CDL Test: Two Skids, Opposite Cures"
      description="A skid is tires losing grip, and the California Commercial Driver Handbook (DL-650, Section 2.19) gives the two main skids opposite corrections — which is exactly where test answers get swapped. Drive-wheel skid: stop braking, steer, countersteer. Front-wheel skid: only slowing down works. Hydroplaning can start as low as 30 mph."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Skid Control" },
      ]}
      path="/resources/cdl-general-knowledge/skid-control"
      dateModified="2026-12-30"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How do you correct a drive-wheel skid, and how is a front-wheel skid different?"
        source="California Commercial Driver Handbook (DL-650), Sections 2.19 and 2.6.2"
      >
        <p>
          The two skids have <strong>opposite corrections</strong>, and swapping them is the test
          trap. <strong>Drive-wheel skid</strong> — the rear wheels lose traction from too much
          braking or acceleration, by far the most common:{" "}
          <strong>
            stop braking so the rear wheels roll again, steer where you want to go, then
            countersteer
          </strong>{" "}
          as the vehicle comes back in line. <strong>Front-wheel skid</strong> — the front end
          goes straight no matter how you turn the wheel: steering cannot fix it, and{" "}
          <strong>the only cure is to let the vehicle slow down</strong>, easing off hard turning
          and hard braking. And <strong>hydroplaning</strong>, tires riding on water like water
          skis, can happen <strong>as low as 30 mph</strong> when there is a lot of water —
          release the accelerator, push in the clutch, and <strong>do not use the brakes</strong>.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The four causes — three are your inputs, one is your speed
        </h2>
        <p className="mt-3 text-ink-muted">
          DL-650 lists four ways a skid starts: <strong className="text-navy">over-braking</strong>{" "}
          (braking too hard and locking the wheels — using the speed retarder on a slippery road
          counts too), <strong className="text-navy">over-steering</strong> (turning sharper than
          the vehicle can turn), <strong className="text-navy">over-acceleration</strong> (too
          much power spinning the drive wheels), and{" "}
          <strong className="text-navy">driving too fast for conditions</strong>, which causes
          most serious skids. If a question describes a skid with no dramatic input, speed is
          usually the cause it wants.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Drive-wheel skid: let the rear wheels roll, then countersteer
        </h2>
        <p className="mt-3 text-ink-muted">
          This is the common one: the rear (drive) wheels lose traction through excessive braking
          or acceleration.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">From acceleration</strong> (usually ice or snow): taking
            your foot off the accelerator can easily stop it. If it is very slippery, push in the
            clutch so the engine does not keep the wheels from turning freely.
          </li>
          <li>
            <strong className="text-navy">From braking:</strong> the locked rear wheels slide
            sideways — a straight truck spins out, and in a combination the trailer can push the
            tractor into a <strong className="text-navy">jackknife</strong>. Correct it in order:{" "}
            <strong className="text-navy">stop braking</strong> (the rear wheels roll again and
            stop sliding), <strong className="text-navy">steer</strong> quickly in the direction
            you want to travel, then <strong className="text-navy">countersteer</strong> — as the
            vehicle turns back on course it tends to keep turning, and unless you turn the wheel
            quickly the other way you skid in the opposite direction. Think of steer and
            countersteer as one move.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Front-wheel skid: steering is dead, only slowing works
        </h2>
        <p className="mt-3 text-ink-muted">
          Most front-wheel skids come from driving too fast for conditions; the other handbook
          causes are <strong className="text-navy">lack of tread on the front tires</strong> and{" "}
          <strong className="text-navy">
            cargo loaded so too little weight sits on the front axle
          </strong>
          . The sign is unmistakable: the front end tends to go in a straight line regardless of
          how much you turn the steering wheel, and on a very slippery surface you may not be able
          to steer around a curve at all. Because the steering tires have no grip, more steering
          does nothing.{" "}
          <strong className="text-navy">
            The only way to stop a front-wheel skid is to let the vehicle slow down
          </strong>
          : stop turning and/or braking so hard, and slow as quickly as possible without skidding.
        </p>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold" />
                <th className="px-4 py-3 font-display font-semibold">Drive-wheel skid</th>
                <th className="px-4 py-3 font-display font-semibold">Front-wheel skid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Which wheels lost grip</td>
                <td className="px-4 py-3 text-ink-muted">Rear / drive wheels</td>
                <td className="px-4 py-3 text-ink-muted">Front / steering wheels</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Typical cause</td>
                <td className="px-4 py-3 text-ink-muted">Over-braking or over-acceleration</td>
                <td className="px-4 py-3 text-ink-muted">
                  Too fast; worn front tread; front axle too light
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">What you feel</td>
                <td className="px-4 py-3 text-ink-muted">
                  Rear slides sideways; combination may jackknife
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  Front plows straight however you turn
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">DL-650 correction</td>
                <td className="px-4 py-3 text-ink-muted">
                  Stop braking → steer → countersteer
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  Slow down; ease off hard turning/braking
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Memory line</td>
                <td className="px-4 py-3 text-ink-muted">
                  <strong className="text-navy">Rear slides: release and steer</strong>
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  <strong className="text-navy">Front slides: slow down</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Hydroplaning: the CDL number is 30 mph, not 35
        </h2>
        <p className="mt-3 text-ink-muted">
          When water or slush collects on the road, tires can lose contact and ride on the water —
          little or no traction, and you may not be able to steer or brake. It does not take much
          water:{" "}
          <strong className="text-navy">
            hydroplaning can occur at speeds as low as 30 mph if there is a lot of water
          </strong>
          , and it is more likely with{" "}
          <strong className="text-navy">low tire pressure or worn tread</strong> (the grooves
          carry water away; shallow grooves do not work well). Watch for clear reflections, tire
          splashes and raindrops on the road — signs of standing water.
        </p>
        <p className="mt-3 text-ink-muted">
          Note the number trap: passenger-car materials usually say hydroplaning starts around 35
          mph. The CDL handbook figure is <strong className="text-navy">30 mph</strong> — that is
          the answer the permit test is built on.
        </p>
        <p className="mt-3 text-ink-muted">
          If it happens:{" "}
          <strong className="text-navy">release the accelerator and push in the clutch</strong> so
          the vehicle slows and the wheels turn freely.{" "}
          <strong className="text-navy">Do not use the brakes to slow down</strong> while
          hydroplaning. If the drive wheels start to skid, the clutch stays in to let them roll.
        </p>
        <p className="mt-3 text-ink-muted">
          Prevention is speed matched to the surface (DL-650 Section 2.6.2): reduce speed by about{" "}
          <strong className="text-navy">one-third on a wet road</strong> (55 → about 35 mph), by{" "}
          <strong className="text-navy">half or more on packed snow</strong>, and to a{" "}
          <strong className="text-navy">crawl on ice</strong>.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">
              You answered &ldquo;countersteer&rdquo; for a front-wheel skid:
            </strong>{" "}
            swap it — countersteering belongs to the drive-wheel braking skid; the front-wheel
            cure is slowing down.
          </li>
          <li>
            <strong className="text-navy">You picked 35 mph for hydroplaning:</strong> that is the
            car-handbook number; the CDL figure is as low as 30 mph with a lot of water.
          </li>
          <li>
            <strong className="text-navy">
              The skid started with the retarder on a slippery road:
            </strong>{" "}
            that counts as over-braking — and how ABS reduces over-braking skids is covered in{" "}
            <a
              href="/resources/cdl-air-brakes/abs"
              className="text-navy underline underline-offset-2"
            >
              CDL ABS: what it does and what it does not do
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">The trailer is pushing the tractor sideways:</strong>{" "}
            that is the jackknife end of a drive-wheel skid; how jackknife differs from offtracking
            and rearward amplification is in{" "}
            <a
              href="/resources/cdl-combination-vehicles/rearward-amplification"
              className="text-navy underline underline-offset-2"
            >
              rearward amplification, offtracking and jackknife compared
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Speed choice on grades is the weak spot instead:</strong>{" "}
            see{" "}
            <a
              href="/resources/cdl-general-knowledge/downgrade-braking"
              className="text-navy underline underline-offset-2"
            >
              CDL downgrade braking: snub braking and brake fade
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">A tire blew instead of sliding:</strong> that is a
            different first move — grip, no brake, coast down — covered in{" "}
            <a
              href="/resources/cdl-general-knowledge/tire-blowout"
              className="text-navy underline underline-offset-2"
            >
              CDL tire blowout: hold the wheel, stay off the brake
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">Skid control sits inside General Knowledge:</strong> the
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
        <h2 className="font-display text-xl font-bold text-navy">Keep the cures unswapped</h2>
        <p className="mt-3 text-ink-muted">
          One line carries the page:{" "}
          <strong className="text-navy">
            rear slides, release and steer; front slides, slow down; water under the tires, 30 mph
            and no brakes.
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
          { href: "/resources/cdl-air-brakes/abs", label: "CDL ABS: What It Does and What It Does Not Do" },
          { href: "/resources/cdl-general-knowledge/downgrade-braking", label: "CDL Downgrade Braking: Snub Braking and the 5 mph Rule" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "How do you correct a drive-wheel braking skid?",
            answer:
              "Stop braking so the rear wheels roll again and stop sliding, steer quickly in the direction you want to travel, then countersteer as the vehicle comes back on course — without the countersteer it tends to keep turning and skid the opposite way (DL-650 Section 2.19.2). This is the most common skid, caused by excessive braking or acceleration. In a combination vehicle, an uncorrected drive-wheel skid can let the trailer push the tractor into a jackknife.",
          },
          {
            question: "How do you correct a front-wheel skid?",
            answer:
              "Slow down — it is the only way. In a front-wheel skid the front end goes straight regardless of how much you turn the steering wheel, so stop turning and/or braking so hard and let the vehicle slow as quickly as possible without skidding (DL-650 Section 2.19.3). Most front-wheel skids come from driving too fast for conditions; lack of tread on the front tires and cargo loaded so too little weight sits on the front axle are the other handbook causes.",
          },
          {
            question: "At what speed can hydroplaning occur on the CDL test?",
            answer:
              "As low as 30 mph if there is a lot of water, per the CDL handbook (DL-650 Section 2.6.2). Low tire pressure and worn tread make it more likely, because the tire grooves are what carry water away. The roughly 35 mph figure in passenger-car materials is a different handbook's number — on the permit test, 30 mph is the answer. Watch for clear reflections, tire splashes and raindrops on the road as signs of standing water.",
          },
          {
            question: "What should you do if your vehicle hydroplanes?",
            answer:
              "Release the accelerator and push in the clutch so the vehicle slows and the wheels turn freely. Do not use the brakes to slow down while hydroplaning — the tires are riding on water with little or no traction, and braking will not help you steer or stop. If the drive wheels start to skid, keep the clutch in to let them roll. Prevention is speed matched to the surface: about one-third slower on a wet road, half or more on packed snow, a crawl on ice.",
          },
          {
            question: "What are the four causes of a skid?",
            answer:
              "Over-braking (braking too hard and locking the wheels — using the speed retarder on a slippery road counts too), over-steering (turning sharper than the vehicle can turn), over-acceleration (too much power spinning the drive wheels), and driving too fast for conditions, which causes most serious skids (DL-650 Section 2.19). Three of the four are driver inputs; the fourth, speed, is the one to suspect when a test question describes a skid with no dramatic input.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
