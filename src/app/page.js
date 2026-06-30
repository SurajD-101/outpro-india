import Link from 'next/link'
import { ArrowRight, CheckCircle, TrendingUp, Users, Award, Globe, Code, Palette, BarChart, Shield, Cloud, MessageSquare, Star, ChevronRight } from 'lucide-react'

const metrics = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '95%', label: 'Client Retention Rate' },
  { value: '8+', label: 'Years of Excellence' },
  { value: '50+', label: 'Expert Professionals' },
]

const services = [
  { icon: Code, title: 'Web Development', desc: 'High-performance websites and web apps built with modern stacks.' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Human-centered design that converts visitors into customers.' },
  { icon: BarChart, title: 'Digital Marketing', desc: 'Data-driven campaigns that drive measurable growth.' },
  { icon: Shield, title: 'Brand Strategy', desc: 'Build a brand identity that resonates and endures.' },
  { icon: Cloud, title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure for enterprise operations.' },
  { icon: MessageSquare, title: 'IT Consulting', desc: 'Strategic technology guidance from industry experts.' },
]

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, TechVentures India',
    text: 'Outpro.India transformed our digital presence completely. Our lead generation increased by 340% within 3 months of the new website launch.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Director, FinEdge Corp',
    text: 'The team delivered a world-class product on time and within budget. Their attention to brand detail is unmatched in the industry.',
    rating: 5,
  },
  {
    name: 'Arun Mehta',
    role: 'Founder, GreenPath Logistics',
    text: 'Professional, creative, and technically excellent. Our new platform handles 10x the traffic with zero downtime. Outstanding work.',
    rating: 5,
  },
]

const portfolio = [
  { title: 'FinEdge Corporate Portal', category: 'Web Development', kpi: '+280% leads' },
  { title: 'GreenPath Logistics Platform', category: 'Cloud + Dev', kpi: '10x traffic handled' },
  { title: 'TechVentures Brand Refresh', category: 'Branding + UI', kpi: '340% engagement' },
  { title: 'MedCore Patient Portal', category: 'UI/UX Design', kpi: '92% satisfaction' },
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen bg-brand-navy flex items-center overflow-hidden">
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Blue glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container-xl mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-20 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
              <span className="text-white/80 text-xs font-medium tracking-wider">India's Premium Digital Partner</span>
            </div>
            <h1 className="h1 text-white mb-6">
              Build Your Digital{' '}
              <span className="text-brand-gold">Presence</span>{' '}
              That Converts
            </h1>
            <p className="body-lg text-white/70 mb-10 max-w-xl">
              Outpro.India crafts high-performance websites, strategies, and digital experiences that build trust, generate leads, and drive real business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary">
                Start Your Project <ArrowRight size={16} />
              </Link>
              <Link href="/portfolio" className="btn-outline">
                View Our Work
              </Link>
            </div>
          </div>
        </div>

        {/* Metrics bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-sm border-t border-white/10">
          <div className="container-xl mx-auto px-6 md:px-12 lg:px-20 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-display text-2xl font-bold text-brand-gold">{m.value}</div>
                <div className="text-white/50 text-xs mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES OVERVIEW ─── */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">What We Do</p>
            <h2 className="h2 text-brand-navy">Services Built for Growth</h2>
            <div className="gold-divider mx-auto" />
            <p className="body-lg max-w-xl mx-auto">
              From strategy to execution, we cover every dimension of your digital success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => {
              const Icon = svc.icon
              return (
                <div key={i} className="card p-8 group cursor-pointer">
                  <div className="w-12 h-12 bg-brand-light rounded-sm flex items-center justify-center mb-5 group-hover:bg-brand-accent transition-colors">
                    <Icon size={22} className="text-brand-accent group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="h3 text-brand-navy mb-3">{svc.title}</h3>
                  <p className="text-brand-slate text-sm leading-relaxed mb-4">{svc.desc}</p>
                  <Link href="/services" className="text-brand-accent text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ChevronRight size={14} />
                  </Link>
                </div>
              )
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="btn-primary">
              All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY OUTPRO ─── */}
      <section className="section-padding bg-brand-light">
        <div className="container-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Why Us</p>
              <h2 className="h2 text-brand-navy mb-4">Why Leading Businesses Choose Outpro.India</h2>
              <div className="gold-divider" />
              <p className="body-lg mb-8">
                We don't just build websites — we engineer digital assets that perform. Every decision we make is anchored in your business outcomes.
              </p>
              <ul className="space-y-4">
                {[
                  'Pixel-perfect execution with zero compromise on quality',
                  'Performance-first architecture — 95+ PageSpeed scores',
                  'Full transparency: you own all source code and assets',
                  'Dedicated account manager for every project',
                  'Post-launch support, updates, and maintenance plans',
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-brand-navy text-sm">
                    <CheckCircle size={18} className="text-brand-accent mt-0.5 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link href="/about" className="btn-primary">
                  Our Story <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, title: 'Results-Driven', desc: 'Every project tied to measurable KPIs' },
                { icon: Award, title: 'Award-Winning', desc: 'Recognized for design excellence' },
                { icon: Users, title: 'Client-First', desc: 'You are always in the loop' },
                { icon: Globe, title: 'Global Standards', desc: 'Built to international benchmarks' },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="bg-white p-6 rounded-sm shadow-sm">
                    <Icon size={24} className="text-brand-accent mb-3" />
                    <h4 className="font-semibold text-brand-navy text-sm mb-1">{item.title}</h4>
                    <p className="text-brand-slate text-xs">{item.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PORTFOLIO ─── */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">Our Work</p>
            <h2 className="h2 text-brand-navy">Featured Projects</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {portfolio.map((proj, i) => (
              <div
                key={i}
                className="relative group overflow-hidden bg-gradient-to-br from-brand-navy to-brand-blue rounded-sm p-10 cursor-pointer"
              >
                <div className="absolute top-4 right-4 text-xs font-semibold text-brand-gold bg-brand-gold/10 border border-brand-gold/30 px-3 py-1 rounded-full">
                  {proj.kpi}
                </div>
                <p className="section-label text-brand-accent/80 mb-2">{proj.category}</p>
                <h3 className="h3 text-white mb-4">{proj.title}</h3>
                <Link href="/portfolio" className="text-white/60 text-sm flex items-center gap-1 hover:text-white hover:gap-2 transition-all">
                  View Case Study <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/portfolio" className="btn-primary">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="section-padding bg-brand-navy">
        <div className="container-xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">Client Love</p>
            <h2 className="h2 text-white">What Our Clients Say</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="text-brand-gold fill-brand-gold" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/testimonials" className="btn-outline">
              Read More Stories <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="section-padding bg-brand-accent">
        <div className="container-xl mx-auto text-center">
          <h2 className="h2 text-white mb-4">Ready to Build Something Exceptional?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Let's discuss your project and how Outpro.India can help you achieve your business goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-brand-accent px-8 py-3.5 rounded-sm font-semibold hover:bg-gray-100 transition-colors">
              Get a Free Consultation <ArrowRight size={16} />
            </Link>
            <Link href="/portfolio" className="btn-outline border-white/60">
              See Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
