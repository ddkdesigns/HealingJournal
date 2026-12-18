import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — The Healing Journal" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "description", content: "The terms that apply when you use The Healing Journal, an educational self-guided wellness tool." },
      { property: "og:title", content: "Terms of Use — The Healing Journal" },
      { property: "og:description", content: "The terms that apply when you use The Healing Journal, an educational self-guided wellness tool." },
      { property: "og:url", content: "https://healingjournal.lovable.app/terms" },
      { name: "twitter:title", content: "Terms of Use — The Healing Journal" },
      { name: "twitter:description", content: "The terms that apply when you use The Healing Journal, an educational self-guided wellness tool." },
    ],
    links: [{ rel: "canonical", href: "https://healingjournal.lovable.app/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-screen px-6 py-20" style={{ background: '#F7F3EE', color: '#5F4B58' }}>
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="font-body text-sm" style={{ color: '#9B8494' }}>← Back</Link>
        <h1 className="font-display mt-6 mb-6" style={{ fontSize: 36 }}>Terms of Use</h1>
        <div className="font-body space-y-6" style={{ fontSize: 16, lineHeight: 1.7 }}>
          <p style={{ color: "#9B8494", fontSize: 14 }}>Last updated: January 1, 2026</p>
          <p>Please read these Terms of Use carefully before using The Healing Journal. By accessing or using this application you agree to be bound by these terms.</p>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>ACCEPTANCE OF TERMS</h2>
            <p>By creating an account or using The Healing Journal in any way you confirm that you are at least 18 years of age and agree to these Terms of Use and our Privacy Policy. Users under 18 are not permitted to create an account or use this service.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>NATURE OF THE SERVICE</h2>
            <p>The Healing Journal is an educational and informational self-guided wellness tool. It does not provide professional mental health treatment of any kind, does not constitute therapy, counselling, psychiatry, or any clinical service, and does not create a therapist-client, doctor-patient, or any professional advisory relationship of any kind.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>LICENSE TO USE</h2>
            <p>DDKDesignsCo grants you a personal, non-exclusive, non-transferable, revocable license to access and use The Healing Journal for your own personal, non-commercial wellness and educational purposes. This license does not include the right to resell, redistribute, sublicense, copy, or create derivative works from any part of this application.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>DIGITAL PRODUCT AND PAYMENT TERMS</h2>
            <p>The Healing Journal full access is available via a one-time payment processed through Stripe, or via a unique access code provided at the time of purchase through authorised sales channels. Due to the instant digital nature of this product all payments are final and non-refundable except where required by applicable law. Access codes are single-use, personal, and non-transferable. If you experience any technical issue preventing access contact us at ddkdesignsco@gmail.com and it will be resolved promptly.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>PROHIBITED USE</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Use The Healing Journal for any unlawful purpose or in violation of any applicable laws</li>
              <li>Attempt to gain unauthorised access to any part of the application, its servers, or databases</li>
              <li>Reverse engineer, decompile, or extract any source code from this application</li>
              <li>Use automated tools, bots, or scrapers to access any part of the application</li>
              <li>Share your account credentials or access code with any other person</li>
              <li>Attempt to disrupt the performance or availability of the app for other users</li>
            </ul>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>USER CONTENT</h2>
            <p>Any content you create within The Healing Journal — journal entries, goals, wins, and notes — remains your own. Journal entries are stored on your device only and are never accessed by us. By entering goal and wins data into the app you grant DDKDesignsCo a limited license to store and process that content solely for the purpose of providing the service to you. We do not claim ownership of your content.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>FREE TIER AND PAID TIER</h2>
            <p>The Healing Journal offers a free trial tier with limited features and a paid full-access tier. Free tier features are provided as-is and may be modified or discontinued at any time. Purchasing full access grants you access to all features available at the time of purchase.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>DISCLAIMERS</h2>
            <p>THE APPLICATION IS PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. DDKDESIGNSCO DOES NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>LIMITATION OF LIABILITY</h2>
            <p>TO THE FULLEST EXTENT PERMITTED BY LAW, DDKDESIGNSCO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THIS APPLICATION, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU FOR ACCESS TO THE SERVICE.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>MODIFICATIONS TO THE APP</h2>
            <p>DDKDesignsCo reserves the right to modify, suspend, or discontinue any part of the application at any time without notice. We will not be liable to you or any third party for any such modification, suspension, or discontinuation.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>CHANGES TO THESE TERMS</h2>
            <p>We reserve the right to update these Terms of Use at any time. The updated date at the top of this document will reflect any changes. Your continued use of the app after changes constitutes acceptance of the revised terms.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>GOVERNING LAW</h2>
            <p>These Terms of Use shall be governed by and construed in accordance with the laws of the State of New Mexico, United States, without regard to its conflict of law provisions.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>CONTACT</h2>
            <p>DDKDesignsCo</p>
            <p>ddkdesignsco@gmail.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}
