import { useEffect, useRef, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder';
import pocketPhoto from '@/assets/healing_journal_hero_pocket.jpg.asset.json';
import founderPhoto from '@/assets/healing_journal_founder_bw.jpg.asset.json';
import writePhoto from '@/assets/healing_journal_write_it_out.jpg.asset.json';
import learnPhoto from '@/assets/healing_journal_find_the_words.jpg.asset.json';
import calmPhoto from '@/assets/healing_journal_calm_your_body.jpg.asset.json';
import './landing.css';

const APP_URL = 'https://thehealingjournal.lovable.app/';
const title = 'The Healing Journal — A private place to come back to yourself';
const description = 'A private place to come back to yourself. Learn, find grounding tools, and journal privately on your device. Free to start, $15 once for lifetime access.';

export const Route = createFileRoute('/')({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { property: 'og:url', content: 'https://healingjournal.lovable.app/' },
      { property: 'og:image', content: 'https://healingjournal.lovable.app/og-image.png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Healing Journal logo' },
      { name: 'twitter:image', content: 'https://healingjournal.lovable.app/og-image.png' },
      { name: 'twitter:image:alt', content: 'Healing Journal logo' },
    ],
    links: [{ rel: 'canonical', href: 'https://healingjournal.lovable.app/' }],
  }),
});

function AccessLink({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'outline' }) {
  return (
    <Button asChild variant={variant} className="btn">
      <a href={APP_URL}>{children}</a>
    </Button>
  );
}

function LandingPhoto({ src, alt, label, className, loading = 'eager' }: { src: string; alt: string; label: string; className?: string; loading?: 'eager' | 'lazy' }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) return <PhotoPlaceholder label={label} />;

  return (
    <div className={`photo-content ${className ?? ''}`}>
      {!loaded && <PhotoPlaceholder label={label} />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        ref={(image) => {
          if (image?.complete && image.naturalWidth > 0) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function Index() {
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShowBar(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="journal-site">
      <nav>
        <div className="wrap">
          <a className="logo" href="#top">The Healing <em>Journal</em></a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap c">
          <span className="eye">A private journal for healing</span>
          <h1>A Private Place To <em>Come Back To Yourself.</em></h1>
          <p className="sub">For women finding their way back to themselves. You don’t have to have all the answers. You just need a place to start.</p>
          <a className="btn" ref={ctaRef} href={APP_URL}>Start Free →</a>
          <p className="note">Free to start · $15 once for lifetime · No card · No download</p>
          <div className="ph hero-photo" role="img" aria-label="The Healing Journal preview">
            <LandingPhoto src={pocketPhoto.url} alt="A phone showing The Healing Journal tucked into a back pocket" label="The Healing Journal, always with you" />
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          <span className="eye c">How it works</span>
          <h2 className="c">One Calm Place To <em>Write, Learn And Reset.</em></h2>

          <div className="step">
            <div><span className="n">01</span><h3>Write It Out</h3><p>Start with a guided prompt or write freely. Use Let It Out for the text you’ll never send. Your entries stay on your device.</p></div>
            <div className="box"><div className="ph step-preview"><LandingPhoto src={writePhoto.url} alt="Hands holding a phone with a guided journal prompt" label="Journal preview" loading="lazy" /></div></div>
          </div>

          <div className="step r">
            <div><span className="n">02</span><h3>Find The Words</h3><p>Trauma, the nervous system and the patterns behind how we feel, explained in plain language. Plus a Breakup Guide for the hard weeks.</p></div>
            <div className="box"><div className="ph step-preview"><LandingPhoto src={learnPhoto.url} alt="A phone showing Learn topics resting against a stack of books" label="Learn preview" loading="lazy" /></div></div>
          </div>

          <div className="step">
            <div><span className="n">03</span><h3>Calm Your Body</h3><p>When it’s too much, slow down with guided breathing, grounding, a body scan and calming sounds. An SOS tool is always one tap away.</p></div>
            <div className="box"><div className="ph step-preview"><LandingPhoto src={calmPhoto.url} alt="Hands holding a phone showing breathing and grounding tools" label="Regulate preview" loading="lazy" /></div></div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <span className="eye">Everything inside</span>
          <h2>Your Healing <em>Journal.</em></h2>
          <ul>
            <li><span className="tick">✓</span><span>Daily affirmation and mood check-in</span></li>
            <li><span className="tick">✓</span><span>Guided prompts, free writing and Let It Out</span></li>
            <li><span className="tick">✓</span><span>16 Learn cards and a Breakup Guide</span></li>
            <li><span className="tick">✓</span><span>Six calming tools and ambient sounds</span></li>
            <li><span className="tick">✓</span><span>Joy Jar and three small good things</span></li>
            <li><span className="tick">✓</span><span>Goals and small daily wins</span></li>
            <li><span className="tick">✓</span><span>Timeline, Then vs Now and a Letter to Future Me</span></li>
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap who">
          <div className="ph founder-photo" role="img" aria-label="Photo placeholder: Pam">
            <LandingPhoto src={founderPhoto.url} alt="Pam, founder of The Healing Journal" label="A quiet moment with Pam" />
          </div>
          <div>
            <span className="eye">Why I made this</span>
            <h2>Hi, I’m Pam. <em>I Built The Journal I Wish I’d Had.</em></h2>
            <p>There was a time I knew something wasn’t right, but I couldn’t explain what I was feeling or why. So I started writing, one page at a time.</p>
            <p>Three years later, I read those pages and saw how far I’d come. I wanted one place to learn, reflect, ground myself and see my progress. So I built it.</p>
            <blockquote>One day, you’ll look back and see the progress you can’t see today.</blockquote>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap c">
          <span className="eye">Privacy</span>
          <h2>Your Words. <em>Your Device.</em></h2>
          <p className="soft" style={{ maxWidth: '30em', margin: '0 auto 1em' }}>Journal entries, Let It Out and Joy reflections stay on your device, never on our server. Account data is encrypted, and we never sell your personal data.</p>
          <p style={{ fontSize: '.9rem' }}><Link to="/privacy">Read our privacy policy</Link></p>
        </div>
      </section>

      <section id="pricing">
        <div className="wrap c">
          <span className="eye">Pricing</span>
          <h2>Try It Free. <em>Keep It For $15.</em></h2>
          <p className="soft">One payment. Nothing to cancel.</p>
          <div className="plans" style={{ textAlign: 'left' }}>
            <div className="plan">
              <h3>Free Preview</h3><div className="amt">$0</div><p className="soft">Doesn’t expire. No card.</p>
              <ul><li>Home tab</li><li>4-7-8 breathing</li><li>3 Learn cards and the Breakup Guide</li><li>Let It Out</li><li>3 journal entries and Joy basics</li></ul>
              <a className="btn" href={APP_URL}>Start Free →</a>
            </div>
            <div className="plan inv">
              <h3>Lifetime Access</h3><div className="amt">$15</div><p style={{ opacity: '.8' }}>One time. Yours for a lifetime.</p>
              <ul><li>All 16 Learn cards</li><li>All calming tools and sounds</li><li>Unlimited journaling and Joy</li><li>Goals, daily wins and full Journey</li><li>Dark mode and multi-device sign-in</li></ul>
              <a className="btn" href={APP_URL}>Get Lifetime Access →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="wrap">
          <span className="eye c">Questions</span>
          <h2 className="c">Before You Begin, <em>Here’s What To Know.</em></h2>
          <div style={{ marginTop: '28px' }}>
            <details><summary>Is it really free to start?</summary><p>Yes. The free preview doesn’t expire and needs no credit card.</p></details>
            <details><summary>Is it a subscription?</summary><p>No. Lifetime access is one $15 payment.</p></details>
            <details><summary>Will anyone see what I write?</summary><p>No. Journal entries are saved only on your device and browser, never on our server. Clearing your browser or switching devices can lose them, and they can’t be recovered. The optional AI Thought Reframe sends only the thought you type to an AI service, and nothing is stored.</p></details>
            <details><summary>What is Let It Out?</summary><p>A private space to write everything you can’t say. Release it and watch it fade, or keep it as a journal entry. Nothing is sent anywhere, and nothing is saved unless you choose.</p></details>
            <details><summary>Do I need to download an app?</summary><p>No. It works in any browser on your phone, tablet or computer. Add it to your home screen and it opens like an app.</p></details>
            <details><summary>What if I don’t know what to write?</summary><p>Begin with a guided prompt, or write freely. There’s no wrong way to start.</p></details>
            <details><summary>Does this replace therapy?</summary><p>No. It’s a self-guided educational tool, not therapy, medical advice or treatment. Inside the app, the help button and SOS tool list crisis resources. In the US, call or text 988 for urgent help.</p></details>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap c">
          <p><a href="https://thehealingjournal.lovable.app/privacy">Privacy Policy</a><a href="https://thehealingjournal.lovable.app/terms">Terms of Use</a><Link to="/disclaimer">Disclaimer</Link></p>
          <p className="soft" style={{ maxWidth: '32em', margin: '0 auto 1em' }}>For adults 18+. Educational and reflective only. Not therapy, medical advice, diagnosis or treatment.</p>
          <p className="soft">© 2026 The Healing Journal</p>
        </div>
      </footer>

      <div className={`bar${showBar ? ' on' : ''}`}><a className="btn" href={APP_URL}>Start Free →</a></div>
    </div>
  );
}
