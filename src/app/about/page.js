import { Target, Eye, Heart, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const values = [
  { title: 'Integrity', desc: 'We do what we say. Transparent communication and honest timelines define us.' },
  { title: 'Excellence', desc: 'We hold ourselves to the highest standards on every pixel and every line of code.' },
  { title: 'Innovation', desc: 'We challenge conventions and bring creative solutions to complex problems.' },
  { title: 'Partnership', desc: 'Your success is our success. We invest in long-term client relationships.' },
]

const leadership = [
  { name: 'Arjun Nair', role: 'Chief Executive Officer', bio: 'Former Google APAC lead with 14 years driving digital transformation for Fortune 500 companies.' },
  { name: 'Sneha Rao', role: 'Chief Design Officer', bio: 'Award-winning UX architect who has shaped products used by 50M+ users globally.' },
  { name: 'Vikram Pillai', role: 'Chief Technology Officer', bio: 'Full-stack architect specializing in high-scale systems and cloud-native infrastructure.' },
  { name: 'Deepa Krishnan', role: 'Head of Client Success', bio: 'Client growth strategist with a track record of doubling revenue for mid-market brands.' },
]

const team = [
  { name: 'Rohan Menon', role: 'Lead Developer' },
  { name: 'Ananya Singh', role: 'Brand Strategist' },
  { name: 'Kabir Das', role: 'SEO & Analytics Lead' },
  { name: 'Meera Iyer', role: 'Content Director' },
  { name: 'Siddharth Bose', role: 'DevOps Engineer' },
  { name: 'Lakshmi Nair', role: 'Project Manager' },
  { name: 'Farhan Sheikh', role: 'Motion Designer' },
  { name: 'Riya Kapoor', role: 'Growth Marketer' },
]

export const metadata = {
  title: 'About Us — Outpro.India',
  description: 'Meet the team behind India\'s most trusted corporate digital solutions company.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy section-padding pt-36">
        <div className="container-xl mx-auto">
          <p className="section-label">Our Story</p>
          <h1 className="h1 text-white max-w-3xl mb-6">
            We Started with a Simple Belief:{' '}
            <span className="text-brand-gold">Great Design Drives Growth</span>
          </h1>
          <p className="body-lg text-white/70 max-w-2xl">
            Founded in 2016, Outpro.India was built on the conviction that Indian businesses deserve world-class digital experiences. Today, we're trusted by 200+ companies across industries.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="section-label">Who We Are</p>
            <h2 className="h2 text-brand-navy mb-4">Built in India. Built for the World.</h2>
            <div className="gold-divider" />
            <p className="body-lg mb-5">
              Outpro.India is a full-service digital solutions company headquartered in Bangalore. We combine strategy, design, and engineering to deliver digital products that perform.
            </p>
            <p className="text-brand-slate text-base leading-relaxed mb-5">
              Our team of 50+ specialists spans web development, brand design, cloud infrastructure, digital marketing, and IT consulting. We've helped startups, mid-market companies, and enterprise clients build their digital presence from the ground up.
            </p>
            <p className="text-brand-slate text-base leading-relaxed">
              What sets us apart is our obsession with outcomes. Every project we take on is measured against real business KPIs — not just aesthetics.
            </p>
          </div>
          <div className="bg-brand-light p-10 rounded-sm">
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '2016', label: 'Founded' },
                { value: '200+', label: 'Projects' },
                { value: '50+', label: 'Experts' },
                { value: '18', label: 'Industries Served' },
              ].map((stat) => (
                <div key={stat.label} className="text-center py-6 border-b border-gray-200 last:border-0">
                  <div className="font-display text-4xl font-bold text-brand-accent mb-1">{stat.value}</div>
                  <div className="text-brand-slate text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="section-padding bg-brand-navy">
        <div className="container-xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Target,
                label: 'Our Mission',
                text: 'To empower every Indian business with a digital presence that is world-class, conversion-optimized, and built to scale.',
              },
              {
                icon: Eye,
                label: 'Our Vision',
                text: "To be the most trusted digital partner for India's growing economy — known for delivering results, not just deliverables.",
              },
              {
                icon: Heart,
                label: 'Our Purpose',
                text: 'We believe digital growth should be accessible to every ambitious business, regardless of size or sector.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-sm">
                  <Icon size={28} className="text-brand-gold mb-4" />
                  <p className="section-label text-brand-gold/80">{item.label}</p>
                  <p className="text-white/70 text-sm leading-relaxed">{item.text}</p>
                </div>
              )
            })}
          </div>

          <div>
            <h2 className="h2 text-white text-center mb-2">Our Core Values</h2>
            <div className="gold-divider mx-auto mb-10" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v) => (
                <div key={v.title} className="bg-white/5 border border-white/10 p-6 rounded-sm">
                  <h3 className="text-brand-gold font-semibold mb-2">{v.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-brand-light">
        <div className="container-xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">Who Leads</p>
            <h2 className="h2 text-brand-navy">Leadership Team</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader) => (
              <div key={leader.name} className="bg-white p-6 rounded-sm shadow-sm text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-brand-blue to-brand-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-display font-bold text-xl">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold text-brand-navy text-sm mb-0.5">{leader.name}</h3>
                <p className="text-brand-accent text-xs font-medium mb-3">{leader.role}</p>
                <p className="text-brand-slate text-xs leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label">The Team</p>
            <h2 className="h2 text-brand-navy">Meet the Experts Behind the Work</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {team.map((member) => (
              <div key={member.name} className="text-center p-5 border border-gray-100 rounded-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-brand-light rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-brand-accent font-bold text-sm">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <p className="font-semibold text-brand-navy text-sm">{member.name}</p>
                <p className="text-brand-slate text-xs mt-0.5">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-accent">
        <div className="container-xl mx-auto text-center">
          <h2 className="h2 text-white mb-4">Let's Build Something Together</h2>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-brand-accent px-8 py-3.5 rounded-sm font-semibold hover:bg-gray-100 transition-colors">
            Start a Conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
