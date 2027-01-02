import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "CDL Winter Driving: Cut Speed by 1/3 Wet, 1/2 Snow, Crawl on Ice",
  description:
    "On the CDL test, reduce speed by about one-third on wet roads (55 to about 35 mph), by half or more on packed snow, and to a crawl on ice — then stop at the first safe place. Check bridges and overpasses for ice, watch for a lack of spray from other vehicles, and never use the engine brake or retarder on slippery surfaces.",
  alternates: { canonical: "/resources/cdl-general-knowledge/winter-driving" },
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Winter vehicle checks (DL-650 Section 2.13.1)",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Coolant and antifreeze",
      text: "Cooling system full with enough antifreeze to protect against freezing, checked with a special coolant tester.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Defrosters, heater, wipers, washers",
      text: "Defrosters and heater working; wiper blades in good condition and pressing hard enough; washer working with windshield washer antifreeze in the reservoir.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Tires and chains",
      text: "Front tires at least 4/32 inch tread in each major groove, other tires at least 2/32 inch; chains that fit when the route may require them.",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Shutters, winterfront, exhaust",
      text: "Remove ice from radiator shutters and do not close the winterfront too far, or the engine can overheat and quit; exhaust leaks are especially dangerous with windows rolled up.",
    },
  ],
};

export default function WinterDrivingPage() {
  return (
    <ResourcePage
      title="Winter Driving on the CDL Test: 1/3 on Wet, 1/2 on Snow, Crawl on Ice"
      description="The California Commercial Driver Handbook (DL-650, Sections 2.6.2 and 2.13) gives winter driving three speed cuts and one stop rule: about one-third off on wet roads, half or more on packed snow, a crawl on ice — and if it is very slippery, do not drive at all."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "General Knowledge", href: "/resources/cdl-general-knowledge/how-to-pass" },
        { label: "Winter Driving" },
      ]}
      path="/resources/cdl-general-knowledge/winter-driving"
      dateModified="2027-01-02"
      lastUpdatedLabel="January 2027"
    >
      <JsonLd data={howToSchema} />
      <QuickAnswer
        question="How much should you reduce speed on wet roads, packed snow and ice?"
        source="California Commercial Driver Handbook (DL-650), Sections 2.6.2 and 2.13"
      >
        <p>
          <strong>
            On a wet road, reduce speed by about one-third — for example from 55 mph to about 35
            mph. On packed snow, reduce by half or more. On ice, slow to a crawl and stop driving
            as soon as you safely can.
          </strong>{" "}
          If it is very slippery, do not drive at all; stop at the first safe place. Check for ice
          especially on bridges and overpasses, and do not use the engine brake or speed retarder
          on slippery surfaces — they can make the drive wheels skid.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The three speed cuts, in one table
        </h2>
        <div className="mt-4 overflow-x-auto rounded-sm border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-display font-semibold">Road surface</th>
                <th className="px-4 py-3 font-display font-semibold">DL-650 speed cut</th>
                <th className="px-4 py-3 font-display font-semibold">From 55 mph</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Wet</td>
                <td className="px-4 py-3 text-ink-muted">
                  Reduce by about <strong className="text-navy">1/3</strong>
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  About <strong className="text-navy">35 mph</strong>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Packed snow</td>
                <td className="px-4 py-3 text-ink-muted">
                  Reduce by <strong className="text-navy">1/2 or more</strong>
                </td>
                <td className="px-4 py-3 text-ink-muted">
                  About <strong className="text-navy">27 mph or less</strong>
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-ink">Ice</td>
                <td className="px-4 py-3 text-ink-muted">
                  Reduce to a <strong className="text-navy">crawl</strong>
                </td>
                <td className="px-4 py-3 text-ink-muted">Stop as soon as you safely can</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-ink-muted">
          The wet-road row has a reason the test likes: a wet road can double your stopping
          distance, so you must drive slower to stop in the same distance as on dry pavement. How
          stopping distance is built is covered in{" "}
          <a
            href="/resources/cdl-general-knowledge/stopping-distance"
            className="text-navy underline underline-offset-2"
          >
            CDL stopping distance: perception, reaction and braking
          </a>
          .
        </p>
        <p className="mt-3 text-ink-muted">
          Memory line: <strong className="text-navy">third, half, crawl.</strong> Each surface is
          worse than the one before, and the cut grows with it. If an option offers &ldquo;reduce
          by 5 to 10 mph on wet roads&rdquo; or &ldquo;no more than 5 mph on ice,&rdquo; that is
          passenger-car handbook guidance — the CDL handbook answers in fractions: one-third,
          one-half, crawl.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          How to tell the road is icy before you slide on it
        </h2>
        <p className="mt-3 text-ink-muted">
          Section 2.13.2 tells you to check for ice, especially on{" "}
          <strong className="text-navy">bridges and overpasses</strong>, which freeze before the
          road around them. Two clues are pure test material:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">A lack of spray from other vehicles</strong> indicates
            ice has formed on the road. Wet pavement throws spray; ice does not.
          </li>
          <li>
            <strong className="text-navy">Ice on your mirrors and wiper blades</strong> means the
            road most likely is icy as well.
          </li>
        </ul>
        <p className="mt-3 text-ink-muted">
          Shaded areas also stay icy long after open road has melted, and ice that has begun to
          melt is wet — wet ice is much more slippery. When you first start out, start gently and
          slowly to get the feel of the road. Do not hurry.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Driving on slippery surfaces: smooth, and no retarder
        </h2>
        <p className="mt-3 text-ink-muted">
          Drive slowly and smoothly. Make turns as gently as possible, slow down before curves,
          and do not brake any harder than necessary.{" "}
          <strong className="text-navy">Do not use the engine brake or speed retarder</strong> —
          they slow only the drive wheels and can cause them to skid on slippery surfaces. That is
          the opposite habit from a dry downgrade, where engine braking is the point; the
          downgrade technique is in{" "}
          <a
            href="/resources/cdl-general-knowledge/downgrade-braking"
            className="text-navy underline underline-offset-2"
          >
            CDL downgrade braking
          </a>
          . Do not pass slower vehicles unless necessary.
        </p>
        <p className="mt-3 text-ink-muted">
          If the vehicle does start to skid, that is a different procedure — see{" "}
          <a
            href="/resources/cdl-general-knowledge/skid-control"
            className="text-navy underline underline-offset-2"
          >
            CDL skid control
          </a>
          . This page is about not getting there: speed cut first, ice check second, retarder off
          always.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Before winter driving: the Section 2.13.1 vehicle checks
        </h2>
        <p className="mt-3 text-ink-muted">
          Do your regular inspection, with extra attention to what cold attacks:
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">Coolant and antifreeze</strong> — cooling system full,
            enough antifreeze to protect against freezing, checked with a special{" "}
            <strong className="text-navy">coolant tester</strong>.
          </li>
          <li>
            <strong className="text-navy">Defrosting and heating</strong> — defrosters and heater
            working, and you know how to operate them; check mirror, battery-box or fuel-tank
            heaters if you expect to need them.
          </li>
          <li>
            <strong className="text-navy">Wipers and washers</strong> — blades in good condition
            and pressing hard enough to wipe clean, washer working with fluid in the reservoir,
            and <strong className="text-navy">windshield washer antifreeze</strong> so the fluid
            does not freeze.
          </li>
          <li>
            <strong className="text-navy">Tires and chains</strong> — enough tread (front tires at
            least 4/32 inch in each major groove, all other tires at least 2/32 inch) and chains
            that fit when the route may require them.
          </li>
          <li>
            <strong className="text-navy">Lights, windows and steps</strong> — clean and working;
            snow-covered lights and icy steps are winter hazards, not cosmetic ones.
          </li>
          <li>
            <strong className="text-navy">Radiator shutters and winterfront</strong> — remove ice
            from the shutters, and do not close the winterfront too far: blocked airflow can make
            the engine overheat and quit, even in cold weather.
          </li>
          <li>
            <strong className="text-navy">Exhaust system</strong> — leaks are especially dangerous
            in winter, when windows are rolled up and cab ventilation is poor.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          California chain controls (road rule, not a test number)
        </h2>
        <p className="mt-3 text-ink-muted">
          On California mountain highways, Caltrans and the CHP impose chain controls in three
          levels: <strong className="text-navy">R1</strong> (chains required, snow-tread tires
          allowed on light vehicles), <strong className="text-navy">R2</strong> (chains required
          except four-wheel drive with snow tires, which must still carry chains), and{" "}
          <strong className="text-navy">R3</strong> (chains on all vehicles, no exceptions — the
          highway is usually closed first). Chains go on the drive wheels, you pull completely off
          the roadway to install them, and the chain speed limit is whatever the signs post,
          commonly 25 or 30 mph. Know this for driving in California; the permit-test numbers
          remain the fractions above.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Which situation are you in?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-muted">
          <li>
            <strong className="text-navy">
              You answered &ldquo;slow down 5–10 mph when wet&rdquo;:
            </strong>{" "}
            that is the car rule. On the CDL test it is about one-third, 55 to about 35.
          </li>
          <li>
            <strong className="text-navy">The road looks wet but traffic throws no spray:</strong>{" "}
            treat it as ice — crawl, and stop at the first safe place.
          </li>
          <li>
            <strong className="text-navy">
              Your hand goes to the engine brake on a slick curve:
            </strong>{" "}
            retarder off on slippery surfaces; it can skid the drive wheels.
          </li>
          <li>
            <strong className="text-navy">Night or fog on top of winter roads:</strong> light
            distances and the fog procedure are in{" "}
            <a
              href="/resources/cdl-general-knowledge/night-driving-fog"
              className="text-navy underline underline-offset-2"
            >
              CDL night driving and fog: 250 feet, dim at 500/500
            </a>
            .
          </li>
          <li>
            <strong className="text-navy">
              Winter driving sits inside General Knowledge safe driving:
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
        <h2 className="font-display text-xl font-bold text-navy">Keep the fractions unswapped</h2>
        <p className="mt-3 text-ink-muted">
          One line carries the page:{" "}
          <strong className="text-navy">
            third on wet, half on snow, crawl on ice — and no spray means ice.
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
          { href: "/resources/cdl-general-knowledge/skid-control", label: "CDL Skid Control: Drive-Wheel vs Front-Wheel Skids" },
          { href: "/resources/cdl-general-knowledge/night-driving-fog", label: "CDL Night Driving & Fog: Low Beams 250 Feet, Dim at 500 and 500" },
          { href: "/resources/cdl-general-knowledge/stopping-distance", label: "CDL Stopping Distance: Perception, Reaction and Braking" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question:
              "By how much should you reduce speed on a wet road, packed snow and ice on the CDL test?",
            answer:
              "About one-third on wet roads (for example 55 mph to about 35 mph), half or more on packed snow, and to a crawl on ice — then stop driving as soon as you safely can, per DL-650 Section 2.6.2. The fractions grow as traction falls, which is the memory hook: third, half, crawl. Passenger-car guidance to slow by 5 to 10 mph when wet is not the CDL answer.",
          },
          {
            question: "How can you tell ice has formed on the road?",
            answer:
              "A lack of spray from other vehicles indicates ice has formed on the road, because wet pavement throws spray and ice does not. Ice on your mirrors and wiper blades also means the road most likely is icy. Check for ice especially on bridges and overpasses, which freeze before the road around them, and remember shaded areas stay icy after open road melts (DL-650 Section 2.13.2).",
          },
          {
            question: "Should you use the engine brake or retarder on slippery roads?",
            answer:
              "No — do not use the engine brake or speed retarder on slippery surfaces, because they slow only the drive wheels and can cause them to skid (DL-650 Section 2.13.2). Drive slowly and smoothly instead: gentle turns, slow down before curves, and brake no harder than necessary. That is the opposite habit from a dry downgrade, where engine braking is exactly what holds your speed.",
          },
          {
            question: "How do you check there is enough antifreeze for winter driving?",
            answer:
              "With a special coolant tester. The cooling system must be full, with enough antifreeze to protect against freezing (DL-650 Section 2.13.1). Use windshield washer antifreeze in the washer reservoir for the same reason, and check the rest of the winter list too: defrosters and heater working, wiper blades pressing hard enough, tire tread of 4/32 inch on front tires and 2/32 inch on others.",
          },
          {
            question: "What should you do if the road is very slippery?",
            answer:
              "Do not drive at all — stop at the first safe place and wait, per DL-650 Sections 2.6.2 and 2.13.2. On ice you reduce speed to a crawl and stop driving as soon as you safely can; pushing on to keep a schedule is how a slow drive becomes a skid. When you do start again, start gently and slowly to get the feel of the road before building speed.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
