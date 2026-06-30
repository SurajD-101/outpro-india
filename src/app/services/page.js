import Link from 'next/link'
import { Code, Palette, BarChart, Shield, Cloud, MessageSquare, Globe, Database, Lock, Smartphone, Search, Zap, ArrowRight, ChevronRight } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Web Development',
    tagline: 'Performance-first websites and applications',
    desc: 'We build blazing-fast, fully responsive websites and web applications using Next.js, React, Node.js, and modern cloud infrastructure. Every project is architected for scale, security, and 95+ PageSpeed scores.',
    features: ['Next.js / React frontends', 'RESTful API development', 'Database architecture (PostgreSQL / MongoDB)', 'CI/CD pipeline setup', 'Load time < 2.5 seconds guaranteed'],
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    tagline: 'Human-centered design that converts',
    desc: "Our designers create visually stunning, intuitive interfaces backed by user research and conversion science. We deliver Figma/Adobe XD files before development so you see exactly what you're getting.",
    features: ['Custom design (no templates)', 'Figma handoff files', 'Responsive design systems', 'Accessibility compliance (WCAG 2.1)', 'A/B testing and iteration'],
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: BarChart,
    title: 'Digital Marketing',
    tagline: 'Data-driven campaigns that drive measurable results',
    desc: 'From SEO and paid ads to email automation and social strategy, our growth marketers design campaigns around your revenue targets — not vanity metrics.',
    features: ['Google Ads & Meta Ads management', 'SEO strategy and technical audit', 'GA4 + Search Console setup', 'Email automation (Mailchimp)', 'Monthly performance reporting'],
    color: 'from-green-500 to-green-700',
  },
  {
    icon: Shield,
    title: 'Brand Strategy',
    tagline: 'Identity that earns trust and commands attention',
    desc: 'We build brand identities that work — from naming and positioning to logo, color systems, and brand guidelines your whole team can use.',
    features: ['Brand positioning & messaging', 'Logo & visual identity system', 'Brand guidelines document', 'Typography & color palette', 'Stationery & collateral design'],
    color: 'from-orange-500 to-orange-700',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    tagline: 'Scalable infrastructure for enterprise operations',
    desc: 'We design and deploy cloud-native architectures on AWS, Google Cloud, and Azure. From serverless functions to containerized microservices, we build for reliability and cost efficiency.',
    features: ['AWS / GCP / Azure deployment', 'Docker & Kubernetes management', 'CDN setup (Cloudflare / Akamai)', 'SSL installation & DNS mapping', '24/7 monitoring & uptime SLAs'],
    color: 'from-cyan-500 to-cyan-700',
  },
  {
    icon: MessageSquare,
    title: 'IT Consulting',
    tagline: 'Strategic technology guidance from veterans',
    desc: 'Our CTOs and senior architects advise on digital transformation, tech stack selection, team structuring, and long-term platform roadmaps.',
    features: ['Technology audit & recommendations', 'Digital transformation roadmap', 'Vendor & tool selection', 'Team structure advisory', 'Security & compliance review'],
    color: 'from-red-500 to-red-700',
  },
  {
    icon: Smartphone,
    title: 'Mobile Development',
    tagline: 'Cross-platform apps your users will love',
    desc: 'We build React Native and Flutter applications that provide native experiences on iOS and Android from a single codebase.',
    features: ['React Native / Flutter development', 'iOS & Android deployment', 'Push notifications', 'Offline-first architecture', 'App Store Optimization'],
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    icon: Search,
    title: 'SEO & Content',
    tagline: 'Rank higher, reach further, convert better',
    desc: 'Technical SEO, content strategy, and copywriting that builds organic traffic and positions your brand as an authority in your sector.',
    features: ['Technical SEO audit', 'Keyword strategy & content mapping', 'On-page & off-page optimization', 'Blog & long-form content creation', 'Schema markup implementation'],
    color: 'from-teal-500 to-teal-700',
  },
  {
    icon: Lock,
    title: 'Security & Compliance',
    tagline: "Protect what you've built",
    desc: 'From SSL and HTTPS enforcement to full security audits and VAPT, we help businesses protect their digital assets and comply with data regulations.',
    features: ['VAPT assessments', 'SSL & HTTPS implementation', 'Data privacy compliance (GDPR / IT Act)', 'Security patch management', 'Backup & disaster recovery'],
    color: 'from-slate-500 to-slate-700',
  },
]

export const metadata = {
  title: 'Services — Outpro.India',
  description: 'Comprehensive digital services from web development to brand strategy.',
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy section-padding pt-36">
        <div className="container-xl mx-auto">
          <p className="section-label">What We Offer</p>
          <h1 className="h1 text-white max-w-2xl mb-6">
            End-to-End Digital{' '}
            <span className="text-brand-gold">Services</span>
          </h1>
          <p className="body-lg text-white/70 max-w-xl">
            Everything your business needs to win online — under one roof, delivered by specialists who've done it hundreds of times.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => {
              const Icon = svc.icon
              return (
                <div key={i} className="card p-8 flex flex-col">
                  <div className={`w-12 h-12 rounded-sm flex items-center justify-center mb-5 bg-gradient-to-br ${svc.color}`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <p className="section-label">{svc.tagline}</p>
                  <h3 className="h3 text-brand-navy mb-3">{svc.title}</h3>
                  <p className="text-brand-slate text-sm leading-relaxed mb-5 flex-grow">{svc.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {svc.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-brand-navy">
                        <span className="text-brand-accent mt-0.5">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="text-brand-accent text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all mt-auto">
                    Get a Quote <ChevronRight size={14} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-brand-light">
        <div className="container-xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">How We Work</p>
            <h2 className="h2 text-brand-navy">Our Delivery Process</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: '01', title: 'Discovery', desc: 'Deep-dive into goals, audience, and constraints.' },
              { step: '02', title: 'Strategy', desc: 'Blueprint for architecture, design, and timeline.' },
              { step: '03', title: 'Design', desc: 'Figma prototypes, reviewed and approved by you.' },
              { step: '04', title: 'Build', desc: 'Pixel-perfect development with weekly demos.' },
              { step: '05', title: 'Launch', desc: 'Deploy, test, hand over, and train your team.' },
            ].map((phase) => (
              <div key={phase.step} className="text-center p-6 bg-white rounded-sm shadow-sm">
                <div className="font-display text-3xl font-bold text-brand-accent/20 mb-2">{phase.step}</div>
                <h4 className="font-semibold text-brand-navy mb-2">{phase.title}</h4>
                <p className="text-brand-slate text-xs leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-accent">
        <div className="container-xl mx-auto text-center">
          <h2 className="h2 text-white mb-4">Not Sure Where to Start?</h2>
          <p className="text-white/80 mb-8">Book a free 30-minute consultation and we'll map out the right services for your goals.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-brand-accent px-8 py-3.5 rounded-sm font-semibold hover:bg-gray-100 transition-colors">
            Book Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
