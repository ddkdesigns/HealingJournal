import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer — The Healing Journal" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "description", content: "Educational use disclaimer and crisis support information for The Healing Journal." },
      { property: "og:title", content: "Disclaimer — The Healing Journal" },
      { property: "og:description", content: "Educational use disclaimer and crisis support information for The Healing Journal." },
      { property: "og:url", content: "https://healingjournal.lovable.app/disclaimer" },
      { name: "twitter:title", content: "Disclaimer — The Healing Journal" },
      { name: "twitter:description", content: "Educational use disclaimer and crisis support information for The Healing Journal." },
    ],
    links: [{ rel: "canonical", href: "https://healingjournal.lovable.app/disclaimer" }],
  }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <main className="min-h-screen px-6 py-24" style={{ background: "#F7F3EE", color: "#5F4B58" }}>
      <div className="mx-auto max-w-[680px]">
        <Link to="/" className="font-body story-link" style={{ color: "#9B8494", fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", fontWeight: 500 }}>
          ← Back
        </Link>
        <h1 className="font-display mt-8 mb-10" style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, letterSpacing: "-0.015em", fontWeight: 400 }}>
          Disclaimer
        </h1>

        <div className="font-body font-light space-y-6" style={{ fontSize: 16, lineHeight: 1.95, color: "#5F4B58" }}>
          <p style={{ color: "#9B8494", fontSize: 14 }}>Last updated: January 1, 2026</p>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>General Information Only</h2>
            <p>The Healing Journal is a digital educational wellness tool designed to help users understand nervous system regulation, document their healing journey, and access self-guided grounding and reflection exercises. The information, tools, affirmations, breathing exercises, grounding techniques, and thought reframing features provided within this application are intended for general informational and educational purposes only.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Not a Medical Product</h2>
            <p>The Healing Journal is not a medical device, clinical tool, diagnostic instrument, or therapeutic service. Nothing within this application constitutes medical advice, mental health treatment, psychiatric care, or a substitute for professional medical, psychological, or psychiatric evaluation or treatment. The wellness and trauma-informed features in this app are designed for general educational support and do not diagnose, treat, cure, or prevent any condition, disorder, or disease.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Not Professional Advice</h2>
            <p>I am not a licensed medical, legal, financial, or mental health professional. This tool does not provide professional advice, diagnosis, or treatment of any kind. Always consult a qualified professional for advice related to your specific situation.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Not a Substitute for Professional Help</h2>
            <p>If you are experiencing a mental health crisis, severe emotional distress, thoughts of self-harm, or any medical emergency, please contact a qualified healthcare professional or emergency services immediately. Crisis support: call or text 988. Text HOME to 741741. The nervous system regulation tools, breathing exercises, and affirmations in this app are not crisis intervention tools.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Accuracy of Information</h2>
            <p>While we make every effort to keep the content within The Healing Journal accurate and up to date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or suitability of the information and features provided. Your use of any information or tools within this app is strictly at your own risk.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Results Not Guaranteed</h2>
            <p>Individual results from using The Healing Journal will vary. We do not guarantee any specific outcome, improvement in emotional regulation, nervous system function, or any other result from use of this application.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Age Requirement</h2>
            <p>This application is intended for users aged 18 and older. By using this app you confirm that you meet this age requirement.</p>
          </section>
          <section>
            <h2 className="font-display mb-2" style={{ fontSize: 24 }}>Limitation of Liability</h2>
            <p>DDKDesignsCo and its owner(s) shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of or inability to use this application.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
