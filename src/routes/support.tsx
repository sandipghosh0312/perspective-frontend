import { createFileRoute, Link } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { 
  HelpCircle, 
  Mail, 
  MessageCircle, 
  BookOpen, 
  Bug,
  Clock,
  CheckCircle,
  ArrowRight,
  Search,
  Zap,
  Shield,
  Twitter,
  Github,
  Send,
  Plus,
  Minus,
  Rocket
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/support')({
  component: SupportPage,
})

function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openFaqs, setOpenFaqs] = useState<number[]>([])

  const fadeUp : Variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
    }
  }

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } }
  }

  const toggleFaq = (index: number) => {
    setOpenFaqs(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  const faqs = [
    {
      question: "What is Perspective?",
      answer: "Perspective is an AI-powered platform that helps you analyze any topic from multiple angles. It provides balanced pros and cons, helping you make more informed decisions by seeing both sides of an argument."
    },
    {
      question: "Is Perspective really free?",
      answer: "Yes! Perspective offers a generous free tier with unlimited analyses. I'm committed to keeping core features accessible to everyone. Premium features for power users and teams will be introduced in the future."
    },
    {
      question: "How does the AI work?",
      answer: "Perspective uses advanced language models to analyze your topic and generate balanced arguments from multiple perspectives. The AI considers different viewpoints, potential biases, and provides structured pros and cons for clarity."
    },
    {
      question: "Is my data private?",
      answer: "Absolutely. Your conversations are encrypted and I never sell your data. Privacy is a core value at Perspective. You can request data deletion at any time."
    },
    {
      question: "Can I use Perspective for research?",
      answer: "Yes! Many students and researchers use Perspective to gather balanced viewpoints for essays, research papers, and debates. It's a great starting point for understanding different perspectives on complex topics."
    },
    {
      question: "What topics can I analyze?",
      answer: "You can analyze virtually any topic - from philosophical questions to practical decisions, current events to hypothetical scenarios. The AI works best with clear, specific topics."
    },
    {
      question: "How accurate is the analysis?",
      answer: "The AI strives for accuracy and balance, but it's not perfect. It's best used as a thinking tool rather than an authoritative source. I recommend using critical thinking and cross-referencing with reliable sources for important decisions."
    },
    {
      question: "Can I save my analyses?",
      answer: "Coming soon! Conversation history and saved analyses are on the roadmap. For now, you can copy the results manually or take screenshots."
    },
    {
      question: "What platforms does Perspective support?",
      answer: "Perspective is a web application that works on all modern browsers - desktop, tablet, and mobile. No app installation required!"
    },
    {
      question: "How can I report a bug?",
      answer: "You can report bugs by emailing support@perspective.ai or using the contact form below. I appreciate detailed reports that help me fix issues faster!"
    }
  ]

  const guides = [
    {
      icon: Zap,
      title: "Getting Started",
      description: "Learn the basics of using Perspective",
      readTime: "3 min read",
      link: "/support/getting-started"
    },
    {
      icon: BookOpen,
      title: "Understanding Results",
      description: "How to interpret the AI analysis",
      readTime: "5 min read",
      link: "/support/understanding-results"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "How we protect your data",
      readTime: "4 min read",
      link: "/support/privacy-guide"
    },
    {
      icon: Rocket,
      title: "Tips & Tricks",
      description: "Get the most out of Perspective",
      readTime: "6 min read",
      link: "/support/tips-tricks"
    }
  ]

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
        {/* Hero Section */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center mb-16"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/60 mb-6"
          >
            <HelpCircle className="w-4 h-4" />
            Help Center
          </motion.div>
          
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
          >
            How can we{' '}
            <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
              help?
            </span>
          </motion.h1>
          
          <motion.p
            variants={fadeUp}
            className="text-white/55 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Find answers, guides, and support resources for all things Perspective.
          </motion.p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
            />
          </div>
        </motion.div>

        {/* Quick Contact Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {[
            {
              icon: Mail,
              title: "Email Support",
              description: "Get help within 24 hours",
              action: "support@perspective.ai",
              link: "mailto:support@perspective.ai"
            },
            {
              icon: MessageCircle,
              title: "Live Chat",
              description: "Coming soon",
              action: "Currently offline",
              link: "#",
              comingSoon: true
            },
            {
              icon: Twitter,
              title: "Twitter/X",
              description: "Quick updates and help",
              action: "@perspectiveai",
              link: "https://twitter.com/perspectiveai"
            }
          ].map((option, i) => (
            <a
              key={i}
              href={option.link}
              target={option.link.startsWith('http') ? "_blank" : undefined}
              rel={option.link.startsWith('http') ? "noopener noreferrer" : undefined}
              className={`rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 text-center hover:border-white/20 transition ${option.comingSoon ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <option.icon className="w-8 h-8 text-[#b79d90] mx-auto mb-3" />
              <h3 className="text-lg font-semibold mb-1">{option.title}</h3>
              <p className="text-white/40 text-sm mb-2">{option.description}</p>
              <div className="text-[#b79d90] text-sm font-medium">{option.action}</div>
            </a>
          ))}
        </motion.div>

        {/* Quick Guides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">Quick Guides</h2>
            <p className="text-white/50">Get started with these helpful resources</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6"
              >
                <guide.icon className="w-8 h-8 text-[#b79d90] mb-3" />
                <h3 className="font-semibold mb-1">{guide.title}</h3>
                <p className="text-white/40 text-sm mb-3">{guide.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-white/30 text-xs">{guide.readTime}</span>
                  <Link to={guide.link} className="text-[#b79d90] hover:text-[#c4a89a] transition">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-white/30 text-xs text-center mt-6">
            *Guides coming soon - documentation in progress
          </p>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">Frequently Asked Questions</h2>
            <p className="text-white/50">Everything you need to know about Perspective</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition"
                >
                  <span className="font-medium">{faq.question}</span>
                  {openFaqs.includes(i) ? (
                    <Minus className="w-4 h-4 text-white/40" />
                  ) : (
                    <Plus className="w-4 h-4 text-white/40" />
                  )}
                </button>
                {openFaqs.includes(i) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-white/60 text-sm leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Report Bug Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-10">
            <div className="text-center mb-6">
              <Bug className="w-12 h-12 text-[#b79d90] mx-auto mb-3" />
              <h2 className="text-2xl font-semibold mb-2">Found a bug?</h2>
              <p className="text-white/50 max-w-md mx-auto">
                Help me improve Perspective by reporting any issues you encounter
              </p>
            </div>

            <form className="max-w-xl mx-auto">
              <div className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Your email (so I can follow up)"
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Describe the issue in detail..."
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-white text-black font-medium hover:scale-[1.02] transition"
                >
                  Report Bug
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Status & Response Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 text-center">
              <Clock className="w-8 h-8 text-[#b79d90] mx-auto mb-3" />
              <h3 className="font-semibold mb-1">Response Time</h3>
              <p className="text-white/60 text-sm mb-2">Aiming to respond within</p>
              <div className="text-2xl font-bold text-[#b79d90]">24 hours</div>
              <p className="text-white/30 text-xs mt-2">Mon-Fri, 9am-6pm EST</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 text-center">
              <CheckCircle className="w-8 h-8 text-[#b79d90] mx-auto mb-3" />
              <h3 className="font-semibold mb-1">System Status</h3>
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm">All systems operational</span>
              </div>
              <p className="text-white/30 text-xs">Last checked: Today</p>
            </div>
          </div>
        </motion.div>

        {/* Feature Request */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 md:p-12 text-center">
            <Zap className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">Have a feature idea?</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-6">
              I'd love to hear your suggestions! As a solo founder, your feedback directly 
              shapes the future of Perspective.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:feedback@perspective.ai"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
              >
                <Send className="w-4 h-4" />
                Share Feedback
              </a>
              <a
                href="https://github.com/PerspectiveAI-App"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition"
              >
                <Github className="w-4 h-4" />
                GitHub Discussions
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}