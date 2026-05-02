import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  Building, 
  Users, 
  Calendar, 
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Zap
} from 'lucide-react'

export const Route = createFileRoute('/contact-sales')({
  component: ContactSales,
})

function ContactSales() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    companySize: '',
    phone: '',
    message: '',
    interestedIn: [] as string[]
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const interests = [
    'Enterprise Plan',
    'Team Access',
    'API Access',
    'Custom Integration',
    'Dedicated Support',
    'SLA Agreement'
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interestedIn: prev.interestedIn.includes(interest)
        ? prev.interestedIn.filter(i => i !== interest)
        : [...prev.interestedIn, interest]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call - replace with your actual endpoint
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('Form submitted:', formData)
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#050505] text-white pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle className="w-10 h-10 text-green-500" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-semibold mb-4"
          >
            Thank you for reaching out!
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg mb-8"
          >
            Our sales team will get back to you within 24 hours.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
            >
              Return to Home
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -25, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute top-24 -left-30 w-105 h-105 rounded-full bg-[#6e5548]/10 blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 16, repeat: Infinity }}
          className="absolute bottom-20 -right-30 w-105 h-105 rounded-full bg-[#2d241f]/20 blur-[140px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_35%)]" />
      </div>

      {/* Navigation Spacer */}
      <div style={{ height: 100 }} />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/60 mb-6">
            <Building className="w-4 h-4" />
            Enterprise Solutions
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6">
            Talk to our{' '}
            <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
              sales team
            </span>
          </h1>
          <p className="text-white/55 text-lg md:text-xl max-w-3xl mx-auto">
            Ready to bring Perspective to your entire organization? Let's discuss custom solutions tailored to your needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          >
            <h2 className="text-2xl font-semibold mb-6">Request a consultation</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white/70 text-sm mb-2">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Work Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Company *</label>
                <input
                  type="text"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Company Size</label>
                <select
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:border-white/20 transition"
                >
                  <option className='text-black' value="">Select size</option>
                  <option className='text-black' value="1-10">1-10 employees</option>
                  <option className='text-black' value="11-50">11-50 employees</option>
                  <option className='text-black' value="51-200">51-200 employees</option>
                  <option className='text-black' value="201-500">201-500 employees</option>
                  <option className='text-black' value="501-1000">501-1000 employees</option>
                  <option className='text-black' value="1000+">1000+ employees</option>
                </select>
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">What are you interested in? *</label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleInterestToggle(interest)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        formData.interestedIn.includes(interest)
                          ? 'bg-white text-black'
                          : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Message (Optional)</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition resize-none"
                  placeholder="Tell us about your needs..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-white text-black font-medium hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Sending...
                  </div>
                ) : (
                  'Request Consultation'
                )}
              </button>
            </form>
          </motion.div>

          {/* Sales Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Info Card */}
            <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">Direct Contact</h3>
              <div className="space-y-4">
                <a href="mailto:sales@perspective.ai" className="flex items-center gap-4 text-white/70 hover:text-white transition group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40">Email</div>
                    <div>sales@perspective.ai</div>
                  </div>
                </a>
                <a href="tel:+18885551234" className="flex items-center gap-4 text-white/70 hover:text-white transition group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40">Phone</div>
                    <div>+1 (888) 555-1234</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 text-white/70">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40">Business Hours</div>
                    <div>Mon-Fri, 9 AM - 6 PM EST</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enterprise Benefits */}
            <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">Why go Enterprise?</h3>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: "SLA-backed uptime guarantee" },
                  { icon: Users, text: "Dedicated account manager" },
                  { icon: Zap, text: "Priority support & response times" },
                  { icon: Building, text: "Custom onboarding & training" },
                  { icon: Calendar, text: "Quarterly business reviews" }
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <benefit.icon className="w-5 h-5 text-[#b79d90]" />
                    <span className="text-white/80">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Response Time Card */}
            <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 text-center">
              <MessageCircle className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Fast Response Time</h3>
              <p className="text-white/50">
                Our sales team typically responds within 2-4 business hours.
              </p>
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-24 pb-24"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "What's included in the Enterprise plan?",
                a: "Enterprise includes everything in our Pro plan plus dedicated support, custom integrations, SLA guarantees, and team training sessions."
              },
              {
                q: "Do you offer custom pricing?",
                a: "Yes! We tailor pricing based on your team size, usage needs, and required features. Contact us for a custom quote."
              },
              {
                q: "Can I get a demo before purchasing?",
                a: "Absolutely! Our sales team will schedule a personalized demo to show you how Perspective can benefit your organization."
              },
              {
                q: "What about data security and compliance?",
                a: "We're SOC 2 Type II compliant and offer GDPR compliance features. Enterprise plans include custom DPA and security reviews."
              }
            ].map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-white/50 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}