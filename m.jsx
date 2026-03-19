/**
 * Landing page — marketing, hero, features, pricing, FAQ
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PlatformIcon } from '../components/ui'
import { useScrolled } from '../hooks'

const PLATFORMS = [
  { id: 'tiktok',     name: 'TikTok'     },
  { id: 'youtube',    name: 'YouTube'    },
  { id: 'instagram',  name: 'Instagram'  },
  { id: 'facebook',   name: 'Facebook'   },
  { id: 'twitter',    name: 'X / Twitter'},
  { id: 'snapchat',   name: 'Snapchat'   },
  { id: 'vimeo',      name: 'Vimeo'      },
]

const FEATURES = [
  { icon: '✓', title: 'Fact Check',       desc: 'Instant verdict on any claim. True, Misleading, or False — with cited sources you can verify yourself.' },
  { icon: '◎', title: 'Deep Explain',     desc: "Not sure what the video is really saying? Get a clear, human explanation in plain language." },
  { icon: '◷', title: 'Comment Pulse',    desc: 'Know what 500 comments actually say — sentiment, key opinions, what people agree and disagree on.' },
  { icon: '⬡', title: 'Trend Context',    desc: "Why is this going viral? What's the story behind it? Get the full picture." },
  { icon: '⊕', title: 'Deep Dive',        desc: 'Get related concepts, deeper knowledge, and rabbit holes worth exploring.' },
  { icon: '⊘', title: 'Source Finder',    desc: '2–3 credible references for every analysis. Real links. Real sources.' },
]

const TESTIMONIALS = [
  { name: 'Amara K.',  handle: '@amaravibes',    platform: 'tiktok',    text: "I was about to share a fake health video. Veritas flagged it in 8 seconds with sources. Genuinely life-changing for how I consume content." },
  { name: 'James O.',  handle: '@jamestech_ng',  platform: 'youtube',   text: "The comment summary is unreal. I posted a controversial video, tagged it, and got a full breakdown of how people were actually reacting." },
  { name: 'Priya M.',  handle: '@priyamakes',    platform: 'instagram', text: "I stay on TikTok now instead of constantly switching to Google. The explain feature is my daily driver for learning." },
  { name: 'Tunde B.',  handle: '@tundecreates',  platform: 'tiktok',    text: "My whole FYP is fact-checked now. It changed how I share things with my family entirely. Everyone needs this." },
]

const FAQS = [
  { q: 'Which platforms are supported?',          a: 'TikTok, YouTube, Instagram Reels, Facebook Video, X/Twitter, Snapchat Spotlight, Vimeo, and Dailymotion. yt-dlp supports 1000+ sites so we continue expanding.' },
  { q: 'How fast is the analysis?',               a: 'A cold analysis (first time seeing a video) takes 8–15 seconds. Popular videos that have already been analyzed return in under 1 second from cache.' },
  { q: 'How accurate is it?',                     a: 'Veritas uses Gemini 2.0 Flash as primary AI, with GPT-4o mini and Claude Haiku as fallbacks. Every fact-check includes a confidence score and real sources so you can verify independently.' },
  { q: 'What are credits?',                       a: 'Every analysis costs 1 credit. You get 5 free analyses every day, reset at midnight UTC. After that, buy credit packs from $3.' },
  { q: 'Does it work as a phone app?',            a: 'Yes — Veritas is a Progressive Web App. Install it from your browser and it works exactly like a native app on both Android and iOS, including appearing in your share sheet.' },
  { q: 'Can I share a TikTok directly to Veritas?', a: 'Yes. On Android, after installing, Veritas appears in the share sheet. Tap Share in TikTok → select Veritas → analysis opens as an overlay you can minimize.' },
]

export default function Landing() {
  const navigate   = useNavigate()
  const scrolled   = useScrolled()
  const [heroUrl, setHeroUrl]   = useState('')
  const [openFaq, setOpenFaq]   = useState(null)

  const handleHeroSubmit = (e) => {
    e.preventDefault()
    navigate(heroUrl.trim()
      ? `/signup?url=${encodeURIComponent(heroUrl)}`
      : '/signup'
    )
  }

  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ── NAVBAR ── */}
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 'var(--z-sticky)',
        padding: '0 var(--space-8)',
        height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(15,14,13,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.3s var(--ease)',
      }}>
        <div className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>
          Veritas<span style={{ color: 'var(--amber)' }}>.</span>
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <Link to="/login">
            <button className="btn btn-ghost btn-sm">Sign in</button>
          </Link>
          <Link to="/signup">
            <button className="btn btn-primary btn-sm">Get started</button>
          </Link>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: 'calc(60px + var(--space-20)) var(--space-6) var(--space-20)',
        textAlign: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute', top: '35%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw', height: '70vw', maxWidth: 700, maxHeight: 700,
          background: 'radial-gradient(circle, rgba(224,123,57,0.1) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}/>

        <div style={{ maxWidth: 720, position: 'relative' }}>
          {/* Eyebrow */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 'var(--radius-full)',
            background: 'var(--amber-glow)', border: '1px solid var(--amber-border)',
            fontSize: 12, fontWeight: 600, color: 'var(--amber)',
            marginBottom: 'var(--space-8)',
            animation: 'fadeUp 0.6s var(--ease) both',
          }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--amber)', animation: 'pulseDot 2s ease infinite' }}/>
            AI-powered video intelligence
          </div>

          {/* Headline */}
          <h1 className="font-display" style={{
            fontSize: 'clamp(46px, 9vw, 92px)',
            lineHeight: 1.03,
            letterSpacing: '-0.03em',
            fontWeight: 900,
            marginBottom: 'var(--space-6)',
            animation: 'fadeUp 0.6s 0.1s var(--ease) both',
          }}>
            Stop guessing.<br/>
            <em style={{ color: 'var(--amber)', fontStyle: 'italic' }}>Start knowing.</em>
          </h1>

          {/* Subheadline */}
          <p style={{
            fontSize: 'clamp(16px, 2.5vw, 20px)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: 500,
            margin: '0 auto var(--space-10)',
            fontWeight: 300,
            animation: 'fadeUp 0.6s 0.2s var(--ease) both',
          }}>
            Paste any video link. Ask anything. Get the truth —
            with sources — in under 15 seconds.
          </p>

          {/* Hero form */}
          <form onSubmit={handleHeroSubmit} style={{
            display: 'flex', gap: 8,
            maxWidth: 540, margin: '0 auto var(--space-3)',
            flexWrap: 'wrap',
            animation: 'fadeUp 0.6s 0.3s var(--ease) both',
          }}>
            <input
              className="input input-lg"
              type="url"
              placeholder="Paste a TikTok or YouTube link…"
              value={heroUrl}
              onChange={(e) => setHeroUrl(e.target.value)}
              style={{ flex: 1, minWidth: 200 }}
              aria-label="Video URL"
            />
            <button type="submit" className="btn btn-primary btn-lg">Analyze →</button>
          </form>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', animation: 'fadeUp 0.6s 0.35s var(--ease) both' }}>
            Free to start · No card required · 5 free analyses daily
          </p>
        </div>

        {/* Platforms */}
        <div style={{ marginTop: 'var(--space-20)', animation: 'fadeUp 0.6s 0.4s var(--ease) both' }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 'var(--space-5)' }}>
            Works with
          </p>
          <div className="platform-list">
            {PLATFORMS.map(({ id, name }) => (
              <div key={id} className="platform-item">
                <PlatformIcon platform={id} size={22}/>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: 'var(--space-24) var(--space-6)', maxWidth: 1080, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 5vw, 52px)', letterSpacing: '-0.02em', marginBottom: 10 }}>
            How it works
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Three steps. Under 15 seconds.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-4)' }}>
          {[
            { step: '01', title: 'Paste the link',   desc: 'Copy any video URL from TikTok, YouTube, Instagram, or share it directly from your phone.' },
            { step: '02', title: 'Ask your question', desc: 'Choose Fact Check, Explain, Comment Pulse, Trends, or ask anything custom.' },
            { step: '03', title: 'Get the truth',     desc: 'AI analyzes video, audio, and comments. You get a verdict, explanation, sources, and confidence score.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div className="font-display" style={{
                position: 'absolute', top: -8, right: 0,
                fontSize: 80, fontWeight: 900, lineHeight: 1,
                color: 'rgba(224,123,57,0.05)', pointerEvents: 'none',
              }}>{step}</div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--amber)', marginBottom: 10, textTransform: 'uppercase' }}>
                Step {step}
              </div>
              <h3 className="font-display" style={{ fontSize: 20, marginBottom: 8, letterSpacing: '-0.01em' }}>{title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: 'var(--space-24) var(--space-6)', background: 'var(--ink-soft)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(28px, 5vw, 52px)', letterSpacing: '-0.02em', marginBottom: 10 }}>
              Everything you need<br/>
              <em style={{ color: 'var(--amber)' }}>to think clearly</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="card card-interactive">
                <div style={{
                  width: 42, height: 42, borderRadius: 'var(--radius-md)',
                  background: 'var(--amber-glow)', border: '1px solid var(--amber-border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 17, color: 'var(--amber)', marginBottom: 'var(--space-4)',
                }}>{icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SAMPLE RESULT ── */}
      <section style={{ padding: 'var(--space-24) var(--space-6)', maxWidth: 760, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(26px, 4vw, 44px)', letterSpacing: '-0.02em', marginBottom: 8 }}>
            See a real result
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>This is what a Veritas fact-check looks like</p>
        </div>

        <div className="result-card">
          <div className="result-section" style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <PlatformIcon platform="tiktok" size={13}/>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>TikTok · @drhealth_tips · 2.4M views</span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.6 }}>
                "Drinking lemon water every morning boosts metabolism by 30% and cures inflammation permanently"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="badge badge-misleading">! Misleading</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>62% confidence</span>
              </div>
            </div>
          </div>
          <div className="result-section">
            <div className="result-label">Analysis</div>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-secondary)' }}>
              Lemon water provides hydration and Vitamin C, but the "30% metabolism boost" claim has zero peer-reviewed backing. Studies show minor temporary effects from water intake itself — not lemon specifically. "Cures inflammation" significantly overstates the evidence.
            </p>
          </div>
          <div className="result-section">
            <div className="result-label">Sources</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="source-item">↗ Harvard Health — Benefits of hydration</span>
              <span className="source-item">↗ PubMed — Water-induced thermogenesis meta-analysis</span>
            </div>
          </div>
          <div className="result-section" style={{ background: 'rgba(224,123,57,0.03)' }}>
            <div className="result-label">Comment Pulse</div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--text-primary)' }}>Mixed skepticism.</strong> ~40% dispute the 30% figure, 35% share personal anecdotes supporting lemon water generally, 25% ask for sources which aren't provided in the video.
            </p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: 'var(--space-24) var(--space-6)', background: 'var(--ink-soft)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(26px, 4vw, 44px)', letterSpacing: '-0.02em' }}>
              Real people.<br/>
              <em style={{ color: 'var(--amber)' }}>Real truth.</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-4)' }}>
            {TESTIMONIALS.map(({ name, handle, platform, text }) => (
              <div key={handle} className="testimonial">
                <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: 'var(--space-5)' }}>
                  "{text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="avatar-initials">{name[0]}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{handle}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>
                    <PlatformIcon platform={platform} size={13}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: 'var(--space-24) var(--space-6)', maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(26px, 4vw, 44px)', letterSpacing: '-0.02em', marginBottom: 8 }}>
            Simple pricing
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Start free. Pay only when you need more.</p>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: 'var(--space-8)', marginBottom: 'var(--space-4)' }}>
          <div className="font-display" style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Free</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 'var(--space-5)' }}>
            5 analyses every day, forever. No card needed.
          </p>
          <Link to="/signup">
            <button className="btn btn-secondary btn-md">Get started free</button>
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
          {[
            { credits: 30,  price: 3,  label: null,         per: '$0.10' },
            { credits: 100, price: 8,  label: 'BEST VALUE',  per: '$0.08' },
            { credits: 300, price: 20, label: null,          per: '$0.07' },
          ].map(({ credits, price, label, per }) => (
            <div key={credits} className={`pricing-card ${label ? 'featured' : ''}`}>
              {label && <div className="pricing-badge">{label}</div>}
              <div className="font-display" style={{ fontSize: 38, fontWeight: 900, marginBottom: 4 }}>${price}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--amber)', marginBottom: 4 }}>{credits} credits</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 'var(--space-5)' }}>{per} per analysis</div>
              <Link to="/signup">
                <button className={`btn btn-${label ? 'primary' : 'outline'} btn-md btn-full`}>
                  Buy {credits} credits
                </button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: 'var(--space-24) var(--space-6)', background: 'var(--ink-soft)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(26px, 4vw, 40px)', letterSpacing: '-0.02em', marginBottom: 'var(--space-12)', textAlign: 'center' }}>
            Questions answered
          </h2>
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className="faq-item">
              <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {q}
                <span className={`faq-icon ${openFaq === i ? 'open' : ''}`}>+</span>
              </button>
              {openFaq === i && <div className="faq-answer">{a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: 'var(--space-24) var(--space-6)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 50% 60%, rgba(224,123,57,0.07) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}/>
        <h2 className="font-display" style={{
          fontSize: 'clamp(36px, 7vw, 72px)',
          letterSpacing: '-0.03em', fontWeight: 900,
          marginBottom: 'var(--space-6)', lineHeight: 1.05,
        }}>
          The truth is<br/>
          <em style={{ color: 'var(--amber)' }}>one tap away.</em>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 16, marginBottom: 'var(--space-8)' }}>
          Join the people who think clearer, share smarter, and stay informed.
        </p>
        <Link to="/signup">
          <button className="btn btn-primary btn-xl">Start for free →</button>
        </Link>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        padding: 'var(--space-8) var(--space-8)',
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 12,
      }}>
        <div className="font-display" style={{ fontSize: 17, fontWeight: 700 }}>
          Veritas<span style={{ color: 'var(--amber)' }}>.</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>© 2025 Veritas · Built for truth</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'var(--text-muted)' }}>
          <a href="#" style={{ color: 'inherit' }}>Privacy</a>
          <a href="#" style={{ color: 'inherit' }}>Terms</a>
          <a href="mailto:hello@veritas.app" style={{ color: 'inherit' }}>Contact</a>
        </div>
      </footer>
    </div>
  )
}