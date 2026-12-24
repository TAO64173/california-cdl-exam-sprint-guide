import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";
import CheckoutButton from "@/components/product/CheckoutButton";
import JsonLd from "@/components/seo/JsonLd";
import { assets } from "@/lib/assets";
import { site } from "@/lib/site";
import { product } from "@/content/product";
import { airBrakeFacts } from "@/content/resources/air-brakes";

// Product structured data mirrors content/product.ts (single source of truth
// for price/currency). No AggregateRating: there are no verified reviews.
const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.longDescription,
  image: `${site.url}${assets.cover.src}`,
  brand: { "@type": "Brand", name: product.name },
  offers: {
    "@type": "Offer",
    price: product.price,
    priceCurrency: product.currency,
    availability: "https://schema.org/InStock",
    url: `${site.url}/resources/cdl-study-guide`,
  },
};

export const metadata: Metadata = {
  title: "California CDL Study Guide: What to Study & How to Prepare",
  description:
    "How to study for the California CDL test — the high-frequency topics, the numbers to memorize, and a focused last-minute review approach.",
  alternates: { canonical: "/resources/cdl-study-guide" },
};

// 60-second self-check. Every value comes from the locked air-brake fact
// table or the product's locked key numbers — do not edit figures here.
const selfCheck = [
  {
    question: "At what pressure does the air compressor stop filling the tanks (governor cut-out)?",
    answer: airBrakeFacts.cutOut.value,
    guideSection: "Air Brakes",
  },
  {
    question: "At what pressure does the compressor start pumping again (governor cut-in)?",
    answer: airBrakeFacts.cutIn.value,
    guideSection: "Air Brakes",
  },
  {
    question: "In California, the low air pressure warning must come on before pressure drops to…?",
    answer: `${airBrakeFacts.lowAirWarning.floor} (California rule; federal material often cites 60 PSI)`,
    guideSection: "Air Brakes + Exam Traps",
  },
  {
    question: "Spring brakes pop out automatically when pressure falls to…?",
    answer: airBrakeFacts.springBrake.value,
    guideSection: "Air Brakes",
  },
  {
    question: "Applied air leak rate limits — single / combination / triple?",
    answer: "3 / 4 / 6 PSI per minute",
    guideSection: "Air Brakes",
  },
  {
    question: "Minimum tread depth — steer tires vs. other tires?",
    answer: "4/32″ steer, 2/32″ other tires",
    guideSection: "Key Numbers",
  },
  {
    question: "CDL blood alcohol limit?",
    answer: "0.04%",
    guideSection: "Key Numbers",
  },
  {
    question: "Warning triangles on a divided highway — placed at what distances?",
    answer: "10 / 100 / 200 ft",
    guideSection: "Key Numbers",
  },
];

const comparisonRows = [
  {
    label: "Cost",
    handbook: "Free",
    app: "Weekly or monthly subscription (commonly $6.99/week and up)",
    guide: `${product.priceLabel} one-time. No subscription, no auto-renewal.`,
  },
  {
    label: "What you get",
    handbook: "The complete official reference the questions come from",
    app: "Practice questions and mock tests while you keep paying",
    guide: "12 pages: key numbers, air brakes, pre-trip checkpoints, exam traps",
  },
  {
    label: "Time it takes",
    handbook: "Hours of reading, most of it not on your weak spots",
    app: "Ongoing sessions; access ends when the subscription does",
    guide: "One focused sitting; yours to re-read on test morning",
  },
  {
    label: "Best for",
    handbook: "Learning the material the first time",
    app: "Drilling questions over weeks",
    guide: "Final review when the test is close and numbers keep slipping",
  },
];

const studySteps = [
  {
    step: "Step 1",
    title: "Identify the tests you need",
    detail:
      "Every applicant takes General Knowledge. Class A adds Combination Vehicles; air-braked vehicles add Air Brakes. Endorsements add their own tests.",
  },
  {
    step: "Step 2",
    title: "Start with the official handbook",
    detail:
      "The California Commercial Driver Handbook (DL-650) is the source the test questions are drawn from. Use it as your base reference.",
  },
  {
    step: "Step 3",
    title: "Focus on high-value topics",
    detail:
      "Prioritize the areas that cause the most confusion — air brake numbers, following distance, and inspection checkpoints.",
  },
  {
    step: "Step 4",
    title: "Review numbers and rules",
    detail:
      "Lock in the exact figures and rules you'll be tested on, rather than re-reading everything.",
  },
  {
    step: "Step 5",
    title: "Practice",
    detail: "Check your understanding with practice questions, and review what you get wrong.",
  },
  {
    step: "Step 6",
    title: "Do a final focused review",
    detail:
      "Just before test day, review the high-value numbers and rules once more — not the entire handbook.",
  },
];

const highValueTopics = [
  "General Knowledge",
  "Air Brakes",
  "Pre-Trip Inspection",
  "Combination Vehicles",
  "Key numbers",
  "Common exam traps and easily confused concepts",
];

const keyNumbers = [
  { label: "Governor cut-out", value: airBrakeFacts.cutOut.value },
  { label: "Governor cut-in", value: airBrakeFacts.cutIn.value },
  { label: "Low air warning", value: airBrakeFacts.lowAirWarning.floor },
  { label: "Spring brakes", value: airBrakeFacts.springBrake.value },
];

export default function StudyGuidePage() {
  return (
    <ResourcePage
      title="California CDL Study Guide"
      description="How to study for the California CDL test — the high-frequency topics, the numbers to memorize, and a focused last-minute review approach."
      crumbs={[{ label: "Home", href: "/" }, { label: "California CDL Study Guide" }]}
      path="/resources/cdl-study-guide"
      dateModified="2026-12-24"
      lastUpdatedLabel="December 2026"
    >
      <JsonLd data={productSchema} />
      {/* Decision zone: who this is for, what gap it fills, price, direct checkout. */}
      <section className="rounded-sm border border-line bg-navy p-6 text-white">
        <p className="font-display text-xs font-bold uppercase tracking-wide text-yellow">
          Decide in 60 seconds
        </p>
        <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight">
          You don&apos;t need another handbook. You need the numbers to stop slipping.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Most California CDL permit candidates don&apos;t fail on concepts — they lose points on
          exact figures: 125 vs. 100 PSI, the 55 PSI California warning rule, leak rates,
          tread depths. The {product.name} is a {product.pageCount}-page {product.format} that
          concentrates exactly those numbers, the air brake sequence, pre-trip checkpoints, and
          the wording traps — built for the final review, not for learning from zero.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-white/80">
          <li>
            <strong className="text-white">It fits you if</strong> your test is days away, you
            keep mixing up numbers, or you&apos;re retaking a section you already failed once.
          </li>
          <li>
            <strong className="text-white">Skip it if</strong> you haven&apos;t opened the
            DL-650 handbook yet — start there first; it&apos;s free and it&apos;s the source.
          </li>
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="font-display text-3xl font-extrabold text-yellow">
            {product.priceLabel}
          </span>
          <span className="text-sm text-white/70">
            One-time purchase. No subscription, no auto-renewal.
          </span>
        </div>
        <CheckoutButton className="mt-4 max-w-sm" />
        <p className="mt-3 text-xs text-white/60">
          Instant PDF access after payment. Independent study aid — not affiliated with the
          California DMV, not real DMV exam questions, and not ELDT training. No guide can
          guarantee a pass.
        </p>
      </section>

      <QuickAnswer
        question="How should I study for the California CDL test?"
        source="California Commercial Driver Handbook (DL-650)"
      >
        <p>
          Start with the <strong>California Commercial Driver Handbook (DL-650)</strong>, identify
          which knowledge tests you need, focus on high-value topics, review the key numbers, practice
          the concepts, and do a focused last-minute review.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          60-Second Self-Check: Where Are Your Gaps?
        </h2>
        <p className="mt-3 text-ink-muted">
          Answer each one out loud before opening it. Every miss points to the section of the
          guide that fixes it — if you can answer all eight cold, you probably don&apos;t need
          the guide.
        </p>
        <div className="mt-4 space-y-2">
          {selfCheck.map((item, i) => (
            <details
              key={item.question}
              className="rounded-sm border border-line bg-paper px-4 py-3"
            >
              <summary className="cursor-pointer text-sm font-medium text-ink">
                {i + 1}. {item.question}
              </summary>
              <p className="mt-2 text-sm text-ink-muted">
                <strong className="font-display text-navy">{item.answer}</strong>
                {" — covered in the guide's "}
                {item.guideSection} section.
              </p>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Handbook vs. App Subscription vs. This Guide
        </h2>
        <p className="mt-3 text-ink-muted">
          Three different tools for three different jobs. Here is the honest comparison:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 pr-3 font-display text-navy"></th>
                <th className="py-2 pr-3 font-display text-navy">DL-650 Handbook</th>
                <th className="py-2 pr-3 font-display text-navy">Prep App</th>
                <th className="py-2 font-display text-navy">This Guide</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-b border-line align-top">
                  <th className="py-3 pr-3 font-medium text-ink">{row.label}</th>
                  <td className="py-3 pr-3 text-ink-muted">{row.handbook}</td>
                  <td className="py-3 pr-3 text-ink-muted">{row.app}</td>
                  <td className="py-3 font-medium text-ink">{row.guide}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          The guide does not replace the handbook, and it is not a question bank. It is the
          short, numbers-first review you run after the handbook — without a weekly bill.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          How to Study for the California CDL Test
        </h2>
        <ol className="mt-4 space-y-4">
          {studySteps.map((s) => (
            <li key={s.step} className="flex gap-3">
              <span className="font-display text-xs font-bold uppercase tracking-wide text-yellow-600">
                {s.step}
              </span>
              <div>
                <p className="font-medium text-ink">{s.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">High-Value Topics to Review</h2>
        <p className="mt-3 text-ink-muted">
          These are the areas worth prioritizing when you study:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          {highValueTopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Numbers to Memorize</h2>
        <p className="mt-3 text-ink-muted">
          A few air brake numbers show up repeatedly. These are manufacturer-specified figures, so
          remember them as approximate values:
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {keyNumbers.map((n) => (
            <div
              key={n.label}
              className="flex items-center justify-between rounded-sm border border-line bg-paper px-4 py-3"
            >
              <span className="text-sm text-ink-muted">{n.label}</span>
              <span className="font-display font-bold tabular-nums text-navy">{n.value}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          See the full set of{" "}
          <a href="/resources/cdl-air-brakes/psi" className="text-navy underline underline-offset-2">
            air brake PSI numbers
          </a>{" "}
          and the{" "}
          <a
            href="/resources/cdl-air-brakes/low-air-warning"
            className="text-navy underline underline-offset-2"
          >
            low air warning threshold
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Why a Short Study Guide Can Help</h2>
        <p className="mt-3 text-ink-muted">
          The official DL-650 handbook is the complete reference — and a short guide is not a
          replacement for it. What a focused guide does well is:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>Concentrate the high-value numbers and rules in one place.</li>
          <li>Give you a fast review instead of re-reading a full handbook.</li>
          <li>Serve as a last-minute refresher right before test day.</li>
        </ul>
        <p className="mt-3 text-ink-muted">
          A short guide is a <strong>supplement</strong>, not a substitute for the official handbook.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          What&apos;s in the {product.name}
        </h2>
        <p className="mt-3 text-ink-muted">
          The {product.name} is a {product.pageCount}-page {product.format.toLowerCase()} built for
          last-minute review. It concentrates the areas that are easy to forget:
        </p>
        <p className="mt-3 font-display font-semibold text-navy">{product.tagline}</p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>Key numbers — PSI, inches, feet, and percentages.</li>
          <li>Air brake rules and the pressure gradient.</li>
          <li>Pre-trip inspection checkpoints.</li>
          <li>Common exam traps and easily confused concepts.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Using the 12 Pages Against Your Test Date
        </h2>
        <div className="mt-4 space-y-4">
          <div>
            <p className="font-medium text-ink">7 days out</p>
            <p className="mt-1 text-sm text-ink-muted">
              Read the full guide once, slowly. Mark every number you could not have produced on
              your own — that list is your study plan for the week, cross-checked against the
              DL-650 sections it points to.
            </p>
          </div>
          <div>
            <p className="font-medium text-ink">48 hours out</p>
            <p className="mt-1 text-sm text-ink-muted">
              Run the Air Brakes and Key Numbers sections only. Say each figure out loud with its
              meaning (125 fills, 100 refills, 55 warns, 20–45 locks) until the sequence is
              automatic.
            </p>
          </div>
          <div>
            <p className="font-medium text-ink">24 hours out — or retaking after a fail</p>
            <p className="mt-1 text-sm text-ink-muted">
              Quick Review and Exam Traps only. If you failed a section, start with that
              section&apos;s numbers and traps, then re-run the 60-second self-check above until
              all eight answers come without hesitation.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">Delivery and Support</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong className="text-ink">Delivery:</strong> after payment you get instant access
            to the PDF — enter the email you used at checkout on the{" "}
            <a href="/access" className="text-navy underline underline-offset-2">
              access page
            </a>{" "}
            to download it. It is printable, and the copy you bought stays yours.
          </li>
          <li>
            <strong className="text-ink">Billing:</strong> {product.priceLabel} once. No
            subscription, no auto-renewal, nothing to cancel.
          </li>
          <li>
            <strong className="text-ink">If something goes wrong:</strong> if you don&apos;t
            receive access, can&apos;t download the file, or the file is corrupted, contact us
            and we will fix the delivery or replace the file. Full terms are in the{" "}
            <a href="/refund" className="text-navy underline underline-offset-2">
              refund policy
            </a>
            .
          </li>
          <li>
            <strong className="text-ink">Honest limits:</strong> this guide does not guarantee
            you will pass, and it is not affiliated with or endorsed by the California DMV. The
            DL-650 handbook remains the official source.
          </li>
        </ul>
        <h3 className="mt-6 font-display text-base font-bold text-navy">
          What This Guide Is Not
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong className="text-ink">Not real exam questions.</strong> It contains no DMV
            test questions and is not a question bank — it teaches the numbers, sequences, and
            wording traps behind the questions, drawn from the DL-650 handbook.
          </li>
          <li>
            <strong className="text-ink">Not ELDT training.</strong> Buying or reading this
            guide does not satisfy the federal Entry-Level Driver Training (ELDT) requirement,
            which must be completed with a provider listed on the FMCSA Training Provider
            Registry before the skills test.
          </li>
          <li>
            <strong className="text-ink">Not a pass guarantee.</strong> It is a 12-page final
            review for the written tests, not a substitute for studying the handbook or for
            behind-the-wheel training.
          </li>
          <li>
            <strong className="text-ink">Not a DMV product.</strong> It is an independent study
            aid, not affiliated with, endorsed by, or sponsored by the California DMV.
          </li>
        </ul>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-written-test/how-to-pass", label: "How to Pass the California CDL Permit Test (All 3 Tests)" },
          { href: "/resources/cdl-written-test", label: "California CDL Written Test" },
          { href: "/resources/cdl-written-test/tailgating-question", label: "The Tailgating Question, Explained" },
          { href: "/resources/cdl-pre-trip", label: "California CDL Pre-Trip Inspection" },
          { href: "/resources/cdl-pre-trip/how-to-memorize", label: "How to Memorize the Pre-Trip" },
          { href: "/resources/cdl-air-brakes/how-to-pass", label: "How to Pass the CDL Air Brakes Test" },
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers" },
          { href: "/resources/cdl-air-brakes/cut-out-pressure", label: "Cut-Out Pressure (125 PSI)" },
          { href: "/resources/cdl-air-brakes/cut-in-pressure", label: "Cut-In Pressure (100 PSI)" },
          { href: "/resources/cdl-air-brakes/low-air-warning", label: "Low Air Warning (55 PSI)" },
          { href: "/resources/cdl-air-brakes/leak-rate", label: "Air Brake Leak Rate" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "What is the best way to study for the California CDL test?",
            answer:
              "Start with the official DL-650 handbook, identify which tests you need, focus on high-value topics, review key numbers, practice, and do a focused final review.",
          },
          {
            question: "Do I need to read the whole California CDL handbook?",
            answer:
              "The handbook is the source of the test questions, so it's worth reviewing the sections that apply to you. A focused guide can help you review the high-value points without re-reading everything.",
          },
          {
            question: "What numbers do I need to memorize for the CDL test?",
            answer:
              "Air brake pressure values (cut-out, cut-in, low air warning, spring brakes), tire tread depth, following distance, and warning triangle placement are among the most common. See our Air Brake PSI page.",
          },
          {
            question: "Is a short study guide enough to pass?",
            answer:
              "No short guide can replace full preparation. A focused guide works best as a supplement and last-minute review — the official handbook remains your primary study source.",
          },
          {
            question: "What is the California CDL Exam Sprint Guide?",
            answer:
              "It is a 12-page PDF built for last-minute review of the California CDL written tests, priced at $9.99 one-time with no subscription. It concentrates the key numbers (PSI, feet, inches, percentages), the air brake pressure sequence, pre-trip inspection checkpoints, and common wording traps in one printable file. It fits candidates whose test is days away or who are retaking a failed section; it is not a replacement for the DL-650 handbook.",
          },
          {
            question: "How do I get the guide after paying?",
            answer:
              "You get instant PDF access after payment. Checkout is a one-time $9.99 charge — no subscription, no auto-renewal, and nothing to cancel later. After paying, enter the same email you used at checkout on the access page to download the PDF, then save or print it; the copy you bought stays yours. If access or the download fails, contact us and we will fix the delivery or replace the file.",
          },
          {
            question: "Does this guide contain real DMV exam questions?",
            answer:
              "No. The guide contains no real DMV exam questions and is not a question bank, so it cannot show you the exact questions on your test. What it does is concentrate the figures, sequences, and wording traps the questions are built from — for example 125 PSI cut-out, 100 PSI cut-in, and California's 55 PSI low-air warning rule — all aligned with the DL-650 handbook, which remains the official source.",
          },
          {
            question: "Does buying this guide satisfy the ELDT requirement?",
            answer:
              "No. This guide is an independent study aid for the written tests only; it is not Entry-Level Driver Training and does not satisfy the federal ELDT requirement. ELDT theory and behind-the-wheel training must be completed with a provider listed on the FMCSA Training Provider Registry before you can take the skills test. Use this guide to prepare for the permit knowledge tests, and complete ELDT separately through a registered provider.",
          },
        ]}
      />

      {/* Closing CTA: direct checkout, same path as the homepage pricing section. */}
      <aside className="mt-12 rounded-sm border border-line bg-navy p-6 text-white">
        <p className="font-display text-xs font-bold uppercase tracking-wide text-yellow">
          Numbers slipping? Fix that one thing.
        </p>
        <p className="mt-2 font-display text-lg font-bold">{product.name}</p>
        <p className="mt-1 text-sm text-white/70">{product.tagline}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span className="font-display text-2xl font-extrabold text-yellow">
            {product.priceLabel}
          </span>
          <span className="text-sm text-white/70">One-time. No subscription.</span>
        </div>
        <CheckoutButton className="mt-4 max-w-sm" />
      </aside>
    </ResourcePage>
  );
}
