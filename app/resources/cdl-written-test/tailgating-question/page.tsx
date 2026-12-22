import type { Metadata } from "next";
import ResourcePage from "@/components/resources/ResourcePage";
import QuickAnswer from "@/components/resources/QuickAnswer";
import ProductCta from "@/components/resources/ProductCta";
import RelatedLinks from "@/components/resources/RelatedLinks";
import ResourceFaq from "@/components/resources/ResourceFaq";

export const metadata: Metadata = {
  title: "CDL Test Question Explained: What To Do When You're Being Tailgated",
  description:
    "The tailgating question confuses almost everyone. The answer — increase your following distance — means the distance to the vehicle in front of you. Here's the logic.",
  alternates: { canonical: "/resources/cdl-written-test/tailgating-question" },
};

export default function TailgatingQuestionPage() {
  return (
    <ResourcePage
      title="CDL Test Question Explained: Being Tailgated"
      description="What to do when you're being tailgated — and why the test's answer wording confuses almost everyone."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "CDL Written Test", href: "/resources/cdl-written-test" },
        { label: "The Tailgating Question" },
      ]}
      path="/resources/cdl-written-test/tailgating-question"
      dateModified="2026-12-21"
      lastUpdatedLabel="December 2026"
    >
      <QuickAnswer
        question="What should you do when you are being tailgated?"
        source="CDL Manual, Section 2.7.2 (Managing Space Behind)"
      >
        <p>
          <strong>
            Increase the following distance between you and the vehicle in front of you
          </strong>{" "}
          — by slowing down gently. Do not speed up, and do not flash your brake lights.
        </p>
      </QuickAnswer>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          Why this question trips people up
        </h2>
        <p className="mt-3 text-ink-muted">
          If you missed this question on a practice test, you are in good company — it is one of
          the most argued-about questions in CDL prep. The answer choice reads &ldquo;increase
          the following distance between the two vehicles,&rdquo; and most people reasonably
          ask: the two vehicles are me and the tailgater, and the only way to open that gap is
          to speed up… which is obviously wrong. The question is badly worded. But the answer is
          right, and once you see the three words the answer choice dropped, the logic is
          simple.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">The missing three words</h2>
        <p className="mt-3 text-ink-muted">
          The full answer is: increase the following distance between you and the vehicle{" "}
          <strong>in front of you</strong>. You are not trying to get away from the tailgater.
          You are giving <em>yourself</em> more room ahead, so that if traffic slows, you can
          brake gradually instead of hard — and the driver glued to your rear bumper gets the
          time and distance they need to react instead of rear-ending you.
        </p>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          The logic the test is checking
        </h2>
        <p className="mt-3 text-ink-muted">
          Section 2.7.2 of the CDL manual (&ldquo;Space Behind&rdquo;) lays out the reasoning:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-ink-muted">
          <li>
            <strong>Slow down a little</strong> to open up space ahead of you. A bigger gap in
            front means gentler stops.
          </li>
          <li>
            <strong>Avoid quick changes.</strong> Signal early, change speed gradually — nothing
            that surprises the driver behind you.
          </li>
          <li>
            <strong>Do not speed up.</strong> It is safer to be tailgated at a low speed than at
            a high one: if the tailgater does hit you, lower speed means less damage, and a
            loaded truck needs far more room to stop.
          </li>
          <li>
            <strong>Do not flash your brake lights or play tricks.</strong> The manual says this
            explicitly: &ldquo;Avoid tricks. Don&apos;t turn on your taillights or flash your
            brake lights.&rdquo; Brake-checking a tailgater in a commercial vehicle is dangerous
            and, on the test, a wrong answer every time.
          </li>
          <li>
            <strong>If you can, let them pass</strong> — change lanes or pull over where
            it&apos;s safe, and let the problem drive away.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl font-bold text-navy">
          How to spot this question in any wording
        </h2>
        <p className="mt-3 text-ink-muted">
          The real permit test uses this same idea with slightly different phrasing. Any answer
          that involves speeding up, flashing lights, tapping brakes, or &ldquo;teaching the
          tailgater a lesson&rdquo; is wrong. Any answer that involves more space ahead of you,
          slower speed, and gradual movements is right. Learn the phrase, not just the logic,
          because the phrase is what appears on the test.
        </p>
      </section>

      <RelatedLinks
        links={[
          { href: "/resources/cdl-written-test/how-to-pass", label: "How to Pass the California CDL Permit Test (All 3 Tests)" },
          { href: "/resources/cdl-written-test", label: "California CDL Written Test" },
          { href: "/resources/cdl-study-guide", label: "California CDL Study Guide" },
          { href: "/resources/cdl-pre-trip", label: "California CDL Pre-Trip Inspection" },
          {
            href: "/resources/cdl-general-knowledge/warning-triangles",
            label: "Warning Triangles: 10, 100, 200 Feet — and When That Answer Is Wrong",
          },
          { href: "/resources/cdl-air-brakes/psi", label: "Air Brake PSI Numbers" },
        ]}
      />

      <ResourceFaq
        items={[
          {
            question: "Why isn't the answer \"slow down\"?",
            answer:
              "Slowing down is how you do it — but the test's phrasing for the result is \"increase your following distance\" (to the vehicle ahead). On the written test, pick the following-distance answer; it includes slowing down.",
          },
          {
            question: "Should I flash my brake lights to warn a tailgater?",
            answer:
              "No. The CDL manual specifically lists flashing brake lights as a \"trick\" to avoid. It can provoke the tailgater and shorten their reaction distance.",
          },
          {
            question: "Is it ever right to speed up when tailgated?",
            answer:
              "No. Higher speed means a longer stopping distance for you and a harder impact if they hit you. The manual's guidance is the opposite: lower speed, more space ahead.",
          },
          {
            question: "Where does this come from in the handbook?",
            answer:
              "Section 2.7, \"Managing Space,\" especially 2.7.2 on the space behind you. The same section covers space ahead, to the sides, above and below — all frequent test topics.",
          },
        ]}
      />

      <ProductCta />
    </ResourcePage>
  );
}
