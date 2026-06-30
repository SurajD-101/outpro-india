'use client'
import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react'

const services = [
  'Web Development',
  'UI/UX Design',
  'Digital Marketing',
  'Brand Strategy',
  'Cloud Solutions',
  'IT Consulting',
  'Mobile Development',
  'SEO & Content',
  'Security & Compliance',
  'Other',
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call — replace with your backend endpoint
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-navy section-padding pt-36">
        <div className="container-xl mx-auto">
          <p className="section-label">Let's Talk</p>
          <h1 className="h1 text-white max-w-2xl mb-6">
            Start Your{' '}
            <span className="text-brand-gold">Digital Journey</span>{' '}
            Today
          </h1>
          <p className="body-lg text-white/70 max-w-xl">
            Tell us about your project and we'll get back to you within one business day with a tailored plan.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-xl mx-auto grid lg:grid-cols-5 gap-14">

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="h3 text-brand-navy mb-2">Get in Touch</h2>
              <div className="gold-divider" />
              <p className="text-brand-slate text-sm leading-relaxed">
                Whether you have a clear brief or just a rough idea, we're happy to talk. Our team responds to every enquiry personally.
              </p>
            </div>

            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Phone', value: '+91 99999 99999', href: 'tel:+919999999999' },
                { icon: Mail, label: 'Email', value: 'hello@outpro.india', href: 'mailto:hello@outpro.india' },
                { icon: MapPin, label: 'Address', value: 'Koramangala, Bangalore 560034, Karnataka, India', href: null },
                { icon: Clock, label: 'Business Hours', value: 'Mon–Fri, 9:00 AM – 7:00 PM IST', href: null },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-brand-light rounded-sm flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-brand-accent" />
                    </div>
                    <div>
                      <p className="text-brand-slate text-xs font-medium uppercase tracking-wider mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-brand-navy text-sm font-medium hover:text-brand-accent transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-brand-navy text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Map placeholder */}
            <div className="bg-brand-light rounded-sm h-48 flex items-center justify-center border border-gray-100">
              <div className="text-center">
                <MapPin size={28} className="text-brand-accent mx-auto mb-2" />
                <p className="text-brand-slate text-xs">Koramangala, Bangalore</p>
                <a
                  href="https://maps.google.com/?q=Koramangala,Bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-accent text-xs font-medium mt-1 block hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="h3 text-brand-navy mb-3">Message Received!</h3>
                <p className="text-brand-slate text-sm max-w-md">
                  Thank you for reaching out. A member of our team will personally respond to your enquiry within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-brand-navy text-xs font-semibold mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-brand-navy text-xs font-semibold mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-brand-navy text-xs font-semibold mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-brand-navy text-xs font-semibold mb-1.5">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Corp"
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-brand-navy text-xs font-semibold mb-1.5">Service Needed</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors bg-white"
                    >
                      <option value="">Select a service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-brand-navy text-xs font-semibold mb-1.5">Estimated Budget</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors bg-white"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-1L">Under ₹1 Lakh</option>
                      <option value="1L-5L">₹1 – 5 Lakhs</option>
                      <option value="5L-15L">₹5 – 15 Lakhs</option>
                      <option value="15L-50L">₹15 – 50 Lakhs</option>
                      <option value="50L+">₹50 Lakhs+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-brand-navy text-xs font-semibold mb-1.5">Project Details *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project, goals, and any specific requirements..."
                    className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-brand-navy focus:outline-none focus:border-brand-accent transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center disabled:opacity-60"
                >
                  {loading ? 'Sending...' : <>Send Message <Send size={15} /></>}
                </button>
                <p className="text-brand-slate text-xs text-center">
                  We respond to every enquiry within 1 business day. Your information is always kept private.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
