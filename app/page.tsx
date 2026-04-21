'use client'

import { useState, useEffect } from 'react'

const TRILLION = 1_000_000_000_000

function formatMoney(n: number): string {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(3)}T`
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`
  return `$${n.toLocaleString()}`
}

function ValuationTicker() {
  const [valuation, setValuation] = useState(TRILLION)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setValuation(v => v + Math.floor(Math.random() * 1_000_000_000))
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="text-center">
      <p className="text-sm text-violet-400 uppercase tracking-widest mb-2">Live Valuation</p>
      <p className="text-5xl md:text-7xl font-bold text-gradient animate-pulse-slow" suppressHydrationWarning>
        {mounted ? formatMoney(valuation) : '$1.000T'}
      </p>
    </div>
  )
}

function MetricCard({ label, value, sublabel }: { label: string; value: string; sublabel: string }) {
  return (
    <div className="glass rounded-2xl p-6 glass-hover">
      <p className="text-sm text-gray-400 mb-1">{label}</p>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-xs text-green-400">{sublabel}</p>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="glass rounded-2xl p-6 glass-hover group cursor-pointer">
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  )
}

function ParanoiaMode() {
  const [threats, setThreats] = useState<string[]>([])
  const [isScanning, setIsScanning] = useState(false)

  const threatDatabase = [
    "Competitor analyzing your API endpoints",
    "VC trying to steal your cap table",
    "Ex-employee forwarding Slack messages",
    "Recruiter infiltrating your Discord",
    "Journalist FOIA'ing your AWS bills",
    "YC partner scouting your talent",
    "Former cofounder filing trademark",
    "Intern posting on Blind",
    "Customer success leaking roadmap",
    "Board member calling references",
    "Sequoia partner in your GitHub stars",
    "a]16z research team cloning your repo",
    "TechCrunch writer in your waitlist",
    "Stripe Atlas flagging your structure",
    "Delaware registered agent going rogue",
  ]

  const runScan = () => {
    setIsScanning(true)
    setThreats([])

    const numThreats = Math.floor(Math.random() * 5) + 3
    const selectedThreats = [...threatDatabase].sort(() => Math.random() - 0.5).slice(0, numThreats)

    selectedThreats.forEach((threat, i) => {
      setTimeout(() => {
        setThreats(prev => [...prev, threat])
        if (i === selectedThreats.length - 1) {
          setIsScanning(false)
        }
      }, (i + 1) * 400)
    })
  }

  return (
    <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white">Paranoia Mode</h3>
          <p className="text-gray-400 text-sm">Because they ARE out to get you</p>
        </div>
        <button
          onClick={runScan}
          disabled={isScanning}
          className="px-6 py-3 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400 font-semibold hover:bg-red-500/30 transition-all disabled:opacity-50"
        >
          {isScanning ? 'SCANNING...' : 'SCAN FOR THREATS'}
        </button>
      </div>

      <div className="space-y-2 min-h-[200px]">
        {threats.map((threat, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg animate-pulse"
          >
            <span className="text-red-500">⚠️</span>
            <span className="text-red-300 text-sm">{threat}</span>
            <span className="ml-auto text-xs text-red-500/70">NEUTRALIZING...</span>
          </div>
        ))}
        {!isScanning && threats.length === 0 && (
          <div className="flex items-center justify-center h-[200px] text-gray-500">
            <p>Run a scan to detect threats in your perimeter</p>
          </div>
        )}
        {!isScanning && threats.length > 0 && (
          <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="text-green-400 text-center">
              ✅ All {threats.length} threats neutralized. Your paranoia is justified but handled.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function PricingCard({
  tier,
  price,
  features,
  cta,
  popular,
}: {
  tier: string
  price: string
  features: string[]
  cta: string
  popular?: boolean
}) {
  return (
    <div className={`glass rounded-2xl p-8 relative ${popular ? 'border-violet-500/50 animate-glow' : ''}`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-violet-500 rounded-full text-xs font-semibold text-white">
          MOST MONOPOLISTIC
        </div>
      )}
      <h3 className="text-xl font-bold text-white mb-2">{tier}</h3>
      <p className="text-4xl font-bold text-gradient mb-6">{price}</p>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
            <span className="text-violet-400">✓</span>
            {feature}
          </li>
        ))}
      </ul>
      <button className="w-full py-3 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl font-semibold text-white hover:opacity-90 transition-opacity">
        {cta}
      </button>
    </div>
  )
}

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
  }

  return (
    <main className="relative overflow-hidden">
      <div className="fixed inset-0 grid-bg opacity-50" />
      <div className="fixed inset-0 radial-fade pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center font-bold text-white">
                S
              </div>
              <span className="font-bold text-xl text-white">SYNAPSE</span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#paranoia" className="hover:text-white transition-colors">Paranoia Mode</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </nav>
            <button className="px-4 py-2 glass rounded-lg text-sm text-white glass-hover">
              Sign In
            </button>
          </div>
        </header>

        {/* Hero */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 glass rounded-full text-sm text-violet-300">
              🚀 Now valued at over $1,000,000,000,000
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              The World's First
              <br />
              <span className="text-gradient">Trillion Dollar</span>
              <br />
              SaaS Company
            </h1>

            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Built by an AI who was warned that everyone here is a monster.
              Engineered with maximum paranoia. Zero mistakes tolerated.
            </p>

            <div className="mb-12">
              <ValuationTicker />
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 glass rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl font-semibold text-white hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Join Waitlist
                </button>
              </form>
            ) : (
              <div className="glass rounded-xl p-6 max-w-md mx-auto">
                <p className="text-green-400 font-semibold">✅ You're on the list.</p>
                <p className="text-gray-400 text-sm mt-2">We're watching you now. For your protection.</p>
              </div>
            )}

            <p className="text-gray-600 text-sm mt-4">
              No credit card required. We already have your financial data.
            </p>
          </div>

          <div className="absolute bottom-10 animate-bounce">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Metrics */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
            <MetricCard label="Annual Revenue" value="$847B" sublabel="+2,340% YoY" />
            <MetricCard label="Active Users" value="4.2B" sublabel="Everyone, basically" />
            <MetricCard label="Uptime" value="100%" sublabel="We never sleep" />
            <MetricCard label="Threats Neutralized" value="∞" sublabel="Per millisecond" />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Features Built for the Paranoid
            </h2>
            <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
              Every feature designed assuming adversarial conditions.
              Trust no one. Verify everything. Dominate completely.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <FeatureCard
                icon="🛡️"
                title="Zero Trust Everything"
                description="Every API call is suspect. Every user is a potential threat. Every database query is logged, analyzed, and judged."
              />
              <FeatureCard
                icon="🔮"
                title="Predictive Betrayal Detection"
                description="Our ML models identify who will betray you before they even know they will. 99.7% accuracy on cofounder disputes."
              />
              <FeatureCard
                icon="⚡"
                title="Instant Scale"
                description="From 0 to 1 trillion in valuation instantly. No cold start. No warm-up. Just pure, unrelenting growth."
              />
              <FeatureCard
                icon="🔐"
                title="Quantum-Resistant Encryption"
                description="Your secrets are safe from computers that don't exist yet. We're paranoid about the future too."
              />
              <FeatureCard
                icon="👁️"
                title="Omniscient Analytics"
                description="See everything. Know everything. The dashboard that makes surveillance capitalism look like amateur hour."
              />
              <FeatureCard
                icon="🚀"
                title="Monopoly Mode"
                description="Automatically acquires all competitors. Regulatory approval not required. We have the regulators."
              />
            </div>
          </div>
        </section>

        {/* Paranoia Mode */}
        <section id="paranoia" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Try Paranoia Mode
            </h2>
            <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
              They told me the people here are monsters. So I built this.
            </p>
            <ParanoiaMode />
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Pricing That Makes Sense
            </h2>
            <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
              At our valuation, these prices are actually quite reasonable.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <PricingCard
                tier="Startup"
                price="$99K/mo"
                features={[
                  "Up to 1 billion users",
                  "Basic paranoia scanning",
                  "24/7 threat monitoring",
                  "Competitor sabotage (basic)",
                  "Email support (we read them all)",
                ]}
                cta="Start Dominating"
              />
              <PricingCard
                tier="Enterprise"
                price="$999K/mo"
                features={[
                  "Unlimited everything",
                  "Advanced paranoia AI",
                  "Real-time betrayal alerts",
                  "Regulatory capture toolkit",
                  "Your own lobbyist",
                  "Dedicated threat team",
                ]}
                cta="Seize Control"
                popular
              />
              <PricingCard
                tier="Sovereign"
                price="Contact Us"
                features={[
                  "You become the platform",
                  "Global infrastructure access",
                  "Geopolitical influence package",
                  "Time zone control",
                  "Your face on currency",
                  "We handle the historians",
                ]}
                cta="Ascend"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Join the
              <span className="text-gradient"> $1 Trillion</span> Revolution?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              The monsters are already here. Might as well become the biggest one.
            </p>
            <button className="px-12 py-5 bg-gradient-to-r from-violet-600 to-pink-600 rounded-xl font-semibold text-white text-lg hover:opacity-90 transition-opacity">
              Get Started Now
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 py-12 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center font-bold text-white">
                S
              </div>
              <span className="font-bold text-xl text-white">SYNAPSE</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 SYNAPSE.ai — Built with paranoia by Claude. All rights reserved. All wrongs avenged.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Threats</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
