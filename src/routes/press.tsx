import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { 
  Newspaper, 
  Download, 
  Mail, 
  Calendar, 
  FileText,
  Image,
  Users,
  Award,
  ArrowRight,
  Twitter,
  Lightbulb,
  Star,
  MessageCircle,
  ExternalLink
} from 'lucide-react'

export const Route = createFileRoute('/press')({
  component: PressPage,
})

function PressPage() {
  const fadeUp: Variants = {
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

  const pressReleases = [
    {
      date: "April 2026",
      title: "Perspective Launches to Help People Break Free from Echo Chambers",
      excerpt: "New AI-powered platform provides balanced analysis of complex topics, helping users make more informed decisions.",
      category: "Product Launch",
      link: "/press/launch-announcement"
    },
    {
      date: "Coming Soon",
      title: "Perspective Raises Pre-Seed Funding",
      excerpt: "Building the future of balanced information access with support from angel investors.",
      category: "Funding",
      link: "/press/funding-announcement"
    }
  ]

  const mediaKits = [
    {
      icon: Image,
      title: "Logo Package",
      description: "High-res logos in multiple formats (PNG, SVG) for web and print use.",
      size: "~5 MB",
      type: "ZIP"
    },
    {
      icon: Users,
      title: "Screenshots",
      description: "Product screenshots showing key features and interface.",
      size: "~8 MB",
      type: "ZIP"
    },
    {
      icon: Award,
      title: "Brand Guidelines",
      description: "Our brand colors, typography, and usage guidelines.",
      size: "~2 MB",
      type: "PDF"
    },
    {
      icon: FileText,
      title: "Press Kit",
      description: "Complete press kit with founder bio, product info, and high-res images.",
      size: "~15 MB",
      type: "ZIP"
    }
  ]

  const coverage = [
    {
      outlet: "TechCrunch",
      title: "This Startup is Fighting Echo Chambers with AI",
      date: "Coming Soon",
      link: "#"
    },
    {
      outlet: "Product Hunt",
      title: "Perspective - See Both Sides, Think Better",
      date: "Launching Soon",
      link: "#"
    },
    {
      outlet: "VentureBeat",
      title: "The Future of Balanced Information Access",
      date: "Coming Soon",
      link: "#"
    }
  ]

  const facts = [
    { label: "Founded", value: "April 2026" },
    { label: "Founder", value: "Solo Developer" },
    { label: "Headquarters", value: "Remote First" },
    { label: "Mission", value: "Better decisions through balanced perspectives" }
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
          className="text-center mb-20"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/60 mb-6"
          >
            <Newspaper className="w-4 h-4" />
            Press & Media
          </motion.div>
          
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
          >
            Press{' '}
            <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
              Resources
            </span>
          </motion.h1>
          
          <motion.p
            variants={fadeUp}
            className="text-white/55 text-lg md:text-xl max-w-3xl mx-auto"
          >
            Resources for journalists, analysts, and content creators.
            Get the latest news, brand assets, and information about Perspective.
          </motion.p>
        </motion.div>

        {/* Media Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 mb-16"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Media Contact</h2>
              <p className="text-white/50">
                For press inquiries, interview requests, or additional information
              </p>
            </div>
            <a
              href="mailto:press@perspective.ai"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              press@perspective.ai
            </a>
          </div>
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">Quick Facts</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {facts.map((fact, i) => (
              <div key={i} className="text-center">
                <div className="text-[#b79d90] text-sm mb-1">{fact.label}</div>
                <div className="font-semibold">{fact.value}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Press Releases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">Press Releases</h2>
          <div className="space-y-6">
            {pressReleases.map((release, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 hover:border-white/20 transition"
              >
                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                  <div>
                    <span className="text-xs text-[#b79d90] uppercase tracking-wider">{release.category}</span>
                    <h3 className="text-xl font-semibold mt-1">{release.title}</h3>
                  </div>
                  <span className="text-white/40 text-sm">{release.date}</span>
                </div>
                <p className="text-white/60 mb-4">{release.excerpt}</p>
                <a
                  href={release.link}
                  className="inline-flex items-center gap-2 text-sm text-[#b79d90] hover:text-[#c4a89a] transition"
                >
                  Read more
                  <ArrowRight className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Media Kit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">Media Kit</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {mediaKits.map((kit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6"
              >
                <kit.icon className="w-8 h-8 text-[#b79d90] mb-3" />
                <h3 className="text-lg font-semibold mb-2">{kit.title}</h3>
                <p className="text-white/50 text-sm mb-4">{kit.description}</p>
                <div className="flex justify-between items-center">
                  <div className="text-xs text-white/30">
                    {kit.size} • {kit.type}
                  </div>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition">
                    <Download className="w-3 h-3" />
                    Download
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-white/30 text-xs text-center mt-6">
            *Media kit coming soon - assets are being prepared
          </p>
        </motion.div>

        {/* In the News */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">In the News</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {coverage.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 text-center"
              >
                <div className="text-white/30 text-sm mb-2">{item.outlet}</div>
                <div className="font-medium mb-3">{item.title}</div>
                <div className="text-white/40 text-xs mb-4">{item.date}</div>
                <a
                  href={item.link}
                  className="inline-flex items-center gap-2 text-sm text-[#b79d90] hover:text-[#c4a89a] transition"
                >
                  Read article
                  <ExternalLink className="w-3 h-3" />
                </a>
              </motion.div>
            ))}
          </div>
          <p className="text-white/30 text-xs text-center mt-6">
            Coverage to be updated as Perspective gains press attention
          </p>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-center">About Perspective</h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-white/70 leading-relaxed mb-4">
                Perspective is an AI-powered platform that helps people make better decisions by providing balanced, 
                multi-sided analysis of complex topics. In an age of echo chambers and algorithmic polarization, 
                Perspective offers a refreshing alternative.
              </p>
              <p className="text-white/70 leading-relaxed mb-4">
                Founded in 2026 by a solo developer who recognized the growing need for tools that combat 
                confirmation bias, Perspective uses advanced language models to analyze topics from multiple 
                perspectives, presenting pros, cons, and nuanced insights.
              </p>
              <p className="text-white/70 leading-relaxed">
                The platform is currently in beta, with thousands of early users providing feedback to shape 
                the future of balanced information access.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Key Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">Key Messages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Lightbulb,
                title: "Combat Echo Chambers",
                description: "Helping people break free from algorithmic bubbles and confirmation bias"
              },
              {
                icon: Star,
                title: "Better Decisions",
                description: "Data shows users feel 85% more confident in their decisions after using Perspective"
              },
              {
                icon: MessageCircle,
                title: "Meaningful Dialogue",
                description: "Fostering understanding across different viewpoints and reducing polarization"
              }
            ].map((message, i) => (
              <div key={i} className="text-center">
                <message.icon className="w-8 h-8 text-[#b79d90] mx-auto mb-3" />
                <h3 className="font-semibold mb-2">{message.title}</h3>
                <p className="text-white/40 text-sm">{message.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Request Demo / Interview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 md:p-12 text-center">
            <Calendar className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Request an Interview</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-8">
              Want to speak with the founder? Have questions about Perspective? 
              We're available for interviews, podcasts, and media appearances.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:press@perspective.ai"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
              >
                <Mail className="w-4 h-4" />
                press@perspective.ai
              </a>
              <a
                href="https://twitter.com/perspectiveai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition"
              >
                <Twitter className="w-4 h-4" />
                @perspectiveai
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}