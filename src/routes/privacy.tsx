import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — The Healing Journal" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "description", content: "How The Healing Journal keeps your journal entries private and stored on your own device." },
      { property: "og:title", content: "Privacy Policy — The Healing Journal" },
      { property: "og:description", content: "How The Healing Journal keeps your journal entries private and stored on your own device." },
      { property: "og:url", content: "https://healingjournal.lovable.app/privacy" },
      { name: "twitter:title", content: "Privacy Policy — The Healing Journal" },
      { name: "twitter:description", content: "How The Healing Journal keeps your journal entries private and stored on your own device." },
    ],
    links: [{ rel: "canonical", href: "https://healingjournal.lovable.app/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-20" style={{ background: '#F7F3EE', color: '#5F4B58' }}>
      <div className="mx-auto max-w-2xl">
        <Link to="/" className="font-body text-sm" style={{ color: '#9B8494' }}>← Back</Link>
        <h1 className="font-display mt-6 mb-6" style={{ fontSize: 36 }}>Privacy Policy</h1>
        <div className="font-body space-y-6" style={{ fontSize: 16, lineHeight: 1.7 }}>
          <p style={{ color: "#9B8494", fontSize: 14 }}>Last updated: January 1, 2026</p>
          <p>Your privacy is important to us. This Privacy Policy explains what information The Healing Journal collects, how it is used, and how it is protected.</p>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>INFORMATION WE COLLECT</h2>
            <p>When you create an account and use The Healing Journal we collect:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Email address (for account creation and authentication)</li>
              <li>First name or nickname (for personalised greeting)</li>
              <li>Account tier and payment status</li>
              <li>Goals and daily wins you create within the app</li>
              <li>Mood check-in selections (stored with goals and wins to personalise your experience)</li>
              <li>Streak and login timestamp data</li>
              <li>Theme preference and app settings</li>
              <li>Stripe customer ID and payment intent ID (no card details — handled exclusively by Stripe)</li>
              <li>Device type and browser information (for app performance)</li>
            </ul>
            <p>We do not collect your location, payment card details, or any sensitive personal identification beyond your email address.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>JOURNAL ENTRIES — DEVICE ONLY</h2>
            <p>Your journal entries are saved exclusively on your own device using your browser's localStorage. Journal entries are never transmitted to our servers. We do not collect, process, store, or have access to any journal entry content you write. Your words belong entirely to you.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>HOW WE USE YOUR INFORMATION</h2>
            <p>Your data is used solely to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide and operate The Healing Journal and its features</li>
              <li>Personalise your experience based on your name and preferences</li>
              <li>Save your goals, wins, and settings across sessions and devices</li>
              <li>Track your usage streak</li>
              <li>Process your payment and manage your account access tier</li>
              <li>Improve app performance and fix technical issues</li>
            </ul>
            <p>We do not sell, rent, trade, or share your personal information with third parties for marketing purposes.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>DATA STORAGE AND SECURITY</h2>
            <p>Your account data is stored securely using Supabase, hosted on Amazon Web Services (AWS) infrastructure. All data is encrypted in transit using HTTPS/TLS and encrypted at rest using AES-256 encryption. Row Level Security is enforced at the database level so your data is only accessible by your authenticated account. Even the creator of this app cannot access your personal data.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>LEGAL BASIS FOR PROCESSING (GDPR)</h2>
            <p>Email address and account data: Contract performance — necessary to provide the service you signed up for.</p>
            <p>First name and preferences: Legitimate interest — improving your experience.</p>
            <p>Payment records: Contract performance and legal obligation.</p>
            <p>Login and streak data: Legitimate interest.</p>
            <p>Journal entries: Not processed by us — device only.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>DATA RETENTION</h2>
            <p>Account data is retained for as long as your account is active. If your account has no login activity for 24 consecutive months we will notify you by email before deleting your account and data. Payment records are retained for 7 years to meet financial compliance obligations. If you delete your account all associated data is permanently removed. Journal entries are stored on your device only and are controlled entirely by you.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>THIRD PARTY SERVICES</h2>
            <p>The Healing Journal uses the following third-party services to operate:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Supabase (database and authentication) — privacy policy: supabase.com/privacy</li>
              <li>Stripe (payment processing) — privacy policy: stripe.com/privacy</li>
            </ul>
            <p>These providers have their own privacy policies governing their handling of data. We do not use Google Analytics, Facebook Pixel, or any advertising tracking technology.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>COOKIES AND SESSION TOKENS</h2>
            <p>The Healing Journal uses functional session tokens provided by Supabase to keep you signed in between visits. These are technically necessary for the service to function and do not require your consent under GDPR. They are not advertising or tracking cookies. No third-party cookies are used.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>YOUR RIGHTS (GDPR)</h2>
            <p>If you are located in the EU or UK you have the right to access, rectify, erase, restrict, and port your personal data, and to object to processing. You can delete your account and all data at any time from within the app under Account Settings. To exercise any right or submit a data request email: ddkdesignsco@gmail.com with the subject line "Data Rights Request." We will respond within 30 days. You have the right to lodge a complaint with your local supervisory authority. EU: edpb.europa.eu. UK: ico.org.uk.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>YOUR RIGHTS (CCPA)</h2>
            <p>If you are a California resident you have the right to know what data we collect, request deletion, and opt out of sale. We do not sell personal information.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>CHILDREN'S PRIVACY (COPPA)</h2>
            <p>The Healing Journal is intended for users aged 18 and older. We do not knowingly collect data from anyone under 18. If you believe we have inadvertently collected data from a minor contact us at ddkdesignsco@gmail.com and we will delete it immediately.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>DATA BREACH NOTIFICATION</h2>
            <p>In the event of a data breach affecting your personal data we will notify affected users within 72 hours of becoming aware of the breach as required by GDPR Article 33.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>CHANGES TO THIS POLICY</h2>
            <p>We may update this Privacy Policy from time to time. Changes will be reflected by the updated date at the top of this document. Continued use of the app after changes constitutes acceptance of the updated policy.</p>
          </section>
          <section className="space-y-3">
            <h2 className="font-display" style={{ fontSize: 24 }}>CONTACT AND DATA CONTROLLER</h2>
            <p>DDKDesignsCo</p>
            <p>ddkdesignsco@gmail.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}
