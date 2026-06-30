import Link from 'next/link'
import { ArrowRight, TrendingUp, Users, Clock, Award } from 'lucide-react'

const caseStudies = [
  {
    title: 'FinEdge Corporate Portal',
    category: 'Web Development + UI/UX',
    client: 'FinEdge Corp',
    industry: 'Financial Services',
    duration: '12 weeks',
    description: 'A complete digital overhaul for one of India\'s fastest-growing fintech companies. We rebuilt their corporate site from scratch with Next.js, integrating HubSpot CRM and a custom lead scoring system.',
    challenge: 'FinEdge was losing high-value B2B leads due to a slow, outdated website that didn\'t reflect their product quality or market positioning.',
    solution: 'We designed a data-first website architecture focused on enterprise buyers, with dynamic case study pages, an interactive ROI calculator, and a direct-to-sales contact flow.',
    kpis: [
      { metric: '+280%', label: 'Lead Generation' },
      { metric: '98', label: 'PageSpeed Score' },
      { metric: '1.8s', label: 'Load Time' },
      { metric: '42%', label: 'Bounce Rate Drop' },
    ],
    tags: ['Next.js', 'HubSpot', 'GA4', 'Figma'],
    gradient: 'from-blue-600 to-blue-900',
  },
  {
    title: 'GreenPath Logistics Platform',
    category: 'Cloud Solutions + Development',
    client: 'GreenPath Logistics',
    industry: 'Supply Chain & Logistics',
    duration: '16 weeks',
    description: 'A high-availability logistics tracking platform handling real-time data for 50,000+ daily shipments. Deployed on AWS with auto-scaling and a custom operations dashboard.',
    challenge: 'GreenPath\'s legacy PHP platform was collapsing under 10x traffic growth, causing client-visible outages and data sync failures.',
    solution: 'We migrated to a microservices architecture on AWS ECS, implemented Redis caching, and built a real-time WebSocket dashboard for operations staff.',
    kpis: [
      { metric: '10x', label: 'Traffic Handled' },
      { metric: '99.99%', label: 'Uptime SLA' },
      { metric: '0', label: 'Data Loss Events' },
      { metric: '65%', label: 'Infra Cost Saved' },
    ],
    tags: ['AWS ECS', 'Node.js', 'Redis', 'WebSocket'],
    gradient: 'from-green-600 to-green-900',
  },
  {
    title: 'TechVentures Brand Refresh',
    category: 'Brand Strategy + UI/UX',
    client: 'TechVentures India',
    industry: 'Technology Consulting',
    duration: '8 weeks',
    description: 'A complete brand identity redesign and website rebuild for a technology consulting firm targeting enterprise clients across Southeast Asia.',
    challenge: 'TechVentures needed to reposition from a generic IT vendor to a premium strategic technology partner in the enterprise market.',
    solution: 'We developed a premium brand system with new positioning, logo, color palette, and a proposal-ready website featuring client success narratives and leadership credibility.',
    kpis: [
      { metric: '+340%', label: 'Organic Engagement' },
      { metric: '3x', label: 'Enterprise Enquiries' },
      { metric: '89', label: 'Brand Recall Score' },
      { metric: '12wks', label: 'To Full Rebrand' },
    ],
    tags: ['Figma', 'Brand Identity', 'Next.js', 'Copywriting'],
    gradient: 'from-purple-600 to-purple-900',
  },
  {
    title: 'MedCore Patient Portal',
    category: 'Web Development + Security',
    client: 'MedCore Healthcare',
    industry: 'Healthcare',
    duration: '20 weeks',
    description: 'A HIPAA-compliant patient portal enabling appointment booking, report access, telemedicine, and billing — serving 200,000+ patients across 12 hospitals.',
    challenge: 'MedCore needed to digitize patient interactions without compromising on data privacy or accessibility for elderly users.',
    solution: 'We built an accessible, multi-language portal with strict RBAC, end-to-end encryption, and offline-first mobile support using React Native.',
    kpis: [
      { metric: '92%', label: 'Patient Satisfaction' },
      { metric: '200K+', label: 'Active Users' },
      { metric: '0', label: 'Security Incidents' },
      { metric: '45%', label: 'Admin Cost Saved' },
    ],
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'HIPAA'],
    gradient: 'from-red-600 to-red-900',
  },
]

export const metadata = {
  title: 'Portfolio — Outpro.India',
  description: 'Case studies showcasing our work across web development, branding, and cloud solutions.',
}

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy section-padding pt-36">
        <div className="container-xl mx-auto">
          <p className="section-label">Our Work</p>
          <h1 className="h1 text-white max-w-2xl mb-6">
            Projects That{' '}
            <span className="text-brand-gold">Moved the Needle</span>
          </h1>
          <p className="body-lg text-white/70 max-w-xl">
            Every project we take on is measured by real outcomes. Here's what we've delivered for clients who trusted us with their digital growth.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto space-y-16">
          {caseStudies.map((project, i) => (
            <article key={i} className="border border-gray-100 rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              {/* Project Header */}
              <div className={`bg-gradient-to-r ${project.gradient} p-10`}>
                <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-2">{project.category}</p>
                <h2 className="h2 text-white mb-2">{project.title}</h2>
                <div className="flex flex-wrap gap-4 text-white/60 text-sm mt-4">
                  <span className="flex items-center gap-1.5"><Users size={13} /> {project.client}</span>
                  <span className="flex items-center gap-1.5"><Award size={13} /> {project.industry}</span>
                  <span className="flex items-center gap-1.5"><Clock size={13} /> {project.duration}</span>
                </div>
              </div>

              <div className="p-10">
                {/* KPIs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 p-6 bg-brand-light rounded-sm">
                  {project.kpis.map((kpi, j) => (
                    <div key={j} className="text-center">
                      <div className="font-display text-3xl font-bold text-brand-accent">{kpi.metric}</div>
                      <div className="text-brand-slate text-xs mt-1">{kpi.label}</div>
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div>
                    <h4 className="font-semibold text-brand-navy text-sm mb-2">Overview</h4>
                    <p className="text-brand-slate text-sm leading-relaxed">{project.description}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-navy text-sm mb-2">The Challenge</h4>
                    <p className="text-brand-slate text-sm leading-relaxed">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-brand-navy text-sm mb-2">Our Solution</h4>
                    <p className="text-brand-slate text-sm leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-brand-light text-brand-accent text-xs font-medium px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-navy">
        <div className="container-xl mx-auto text-center">
          <h2 className="h2 text-white mb-4">Your Project Could Be Next</h2>
          <p className="text-white/70 mb-8">Let's discuss your goals and build a solution that delivers real results.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-brand-accent text-white px-8 py-3.5 rounded-sm font-semibold hover:bg-blue-700 transition-colors">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
