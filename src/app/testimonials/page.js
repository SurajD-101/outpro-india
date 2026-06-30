import { Star, Quote, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO',
    company: 'TechVentures India',
    industry: 'Technology',
    text: 'Outpro.India completely transformed our digital presence. Our lead generation increased by 340% within 3 months of launching the new website. The team was professional, proactive, and delivered beyond expectations.',
    rating: 5,
    project: 'Brand Refresh + Website',
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Director',
    company: 'FinEdge Corp',
    industry: 'Financial Services',
    text: 'The team delivered a world-class product on time and within budget. Their attention to brand consistency and user experience is unmatched in the industry. We saw a 280% increase in qualified leads within the first quarter.',
    rating: 5,
    project: 'Corporate Portal Development',
  },
  {
    name: 'Arun Mehta',
    role: 'Founder',
    company: 'GreenPath Logistics',
    industry: 'Supply Chain',
    text: 'Professional, creative, and technically excellent. Our new platform handles 10x the traffic with zero downtime. Outpro.India didn\'t just build a website — they engineered a business asset.',
    rating: 5,
    project: 'Cloud Platform Migration',
  },
  {
    name: 'Dr. Sunita Rao',
    role: 'CEO',
    company: 'MedCore Healthcare',
    industry: 'Healthcare',
    text: 'Building a HIPAA-compliant patient portal is complex. Outpro.India navigated every compliance requirement with precision while delivering an experience that our patients love. 92% satisfaction from day one.',
    rating: 5,
    project: 'Patient Portal Development',
  },
  {
    name: 'Karthik Nambiar',
    role: 'Head of Digital',
    company: 'RetailX India',
    industry: 'Retail',
    text: 'We\'ve worked with multiple agencies before Outpro. The difference is night and day. They think like business partners, not just vendors. Our e-commerce conversion rate improved by 67% after the redesign.',
    rating: 5,
    project: 'E-Commerce Redesign',
  },
  {
    name: 'Anita Desai',
    role: 'COO',
    company: 'EduPath Technologies',
    industry: 'EdTech',
    text: 'From the initial strategy session to final launch, Outpro.India kept us informed at every step. The platform they built for us now serves 50,000 students with 99.9% uptime. Exceptional work.',
    rating: 5,
    project: 'Learning Management Platform',
  },
  {
    name: 'Sanjay Bhatt',
    role: 'Director',
    company: 'CapFlow Investments',
    industry: 'Finance',
    text: 'We needed a premium digital identity that matched our reputation. Outpro delivered a brand and website that instantly elevated how investors and partners perceive us. Worth every rupee.',
    rating: 5,
    project: 'Brand Identity + Website',
  },
  {
    name: 'Meenakshi Pillai',
    role: 'Founder',
    company: 'OrganicBliss Foods',
    industry: 'FMCG',
    text: 'As a D2C brand, our website is everything. Outpro.India built us a beautiful, fast, and conversion-optimized site. Our online sales doubled within 60 days of launch. Incredible ROI.',
    rating: 5,
    project: 'D2C E-Commerce Store',
  },
  {
    name: 'Vivek Joshi',
    role: 'Managing Director',
    company: 'BuildRight Construction',
    industry: 'Real Estate',
    text: 'In a conservative industry, standing out digitally is hard. Outpro.India created a website that genuinely differentiates us. We\'ve won three major contracts directly attributed to clients finding us online.',
    rating: 5,
    project: 'Corporate Website',
  },
]

const stats = [
  { value: '95%', label: 'Client Retention Rate' },
  { value: '4.9/5', label: 'Average Client Rating' },
  { value: '200+', label: 'Clients Served' },
  { value: '98%', label: 'On-Time Delivery' },
]

export const metadata = {
  title: 'Testimonials — Outpro.India',
  description: 'Hear from businesses that trust Outpro.India for their digital growth.',
}

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy section-padding pt-36">
        <div className="container-xl mx-auto">
          <p className="section-label">Client Stories</p>
          <h1 className="h1 text-white max-w-2xl mb-6">
            Results That{' '}
            <span className="text-brand-gold">Speak for Themselves</span>
          </h1>
          <p className="body-lg text-white/70 max-w-xl">
            200+ businesses have trusted Outpro.India with their digital growth. Here's what they have to say.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {stats.map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-sm p-6 text-center">
                <div className="font-display text-3xl font-bold text-brand-gold mb-1">{s.value}</div>
                <div className="text-white/50 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-brand-light">
        <div className="container-xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-sm shadow-sm relative">
                <Quote size={32} className="absolute top-6 right-6 text-brand-accent/10" />
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="text-brand-gold fill-brand-gold" />
                  ))}
                </div>
                <p className="text-brand-navy text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-brand-navy text-sm">{t.name}</p>
                  <p className="text-brand-accent text-xs font-medium">{t.role}, {t.company}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-brand-slate text-xs">{t.industry}</span>
                    <span className="text-xs bg-brand-light text-brand-accent px-2 py-0.5 rounded-full font-medium">{t.project}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video CTA placeholder */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto text-center">
          <p className="section-label">Video Testimonials</p>
          <h2 className="h2 text-brand-navy mb-4">Hear It Directly</h2>
          <div className="gold-divider mx-auto mb-10" />
          <div className="grid md:grid-cols-3 gap-6">
            {['Rajesh Kumar — TechVentures', 'Priya Sharma — FinEdge', 'Arun Mehta — GreenPath'].map((name, i) => (
              <div key={i} className="bg-gradient-to-br from-brand-navy to-brand-blue rounded-sm aspect-video flex flex-col items-center justify-center cursor-pointer group hover:opacity-90 transition-opacity">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-3 group-hover:bg-brand-accent transition-colors">
                  <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-1" />
                </div>
                <p className="text-white text-sm font-medium">{name}</p>
                <p className="text-white/50 text-xs mt-1">Watch testimonial</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-accent">
        <div className="container-xl mx-auto text-center">
          <h2 className="h2 text-white mb-4">Join 200+ Satisfied Clients</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Ready to see what Outpro.India can do for your business? Let's start a conversation.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-brand-accent px-8 py-3.5 rounded-sm font-semibold hover:bg-gray-100 transition-colors">
            Get Your Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
