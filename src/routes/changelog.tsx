import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { 
  Calendar, 
  Rocket, 
  Sparkles, 
  Bug, 
  Zap, 
  CheckCircle,
  ArrowRight,
  GitBranch,
  Tag,
  Megaphone,
  Wrench,
  Cpu,
  Palette,
  Globe,
  Bell
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/changelog')({
  component: ChangelogPage,
})

function ChangelogPage() {
  const [filter, setFilter] = useState<'all' | 'feature' | 'fix' | 'improvement'>('all')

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

  const updates = [
    {
      version: "0.1.0",
      date: "April 10, 2026",
      type: "feature" as const,
      title: "Initial MVP Launch",
      description: "First public release of Perspective with core features",
      items: [
        "AI-powered balanced analysis for any topic",
        "Pro/Con breakdown with structured arguments",
        "Deep dive mode for comprehensive insights",
        "User authentication via Clerk",
        "Responsive design for all devices",
        "Dark theme with premium UI/UX"
      ]
    },
    {
      version: "0.1.1",
      date: "April 12, 2026",
      type: "improvement" as const,
      title: "Performance & UI Polish",
      description: "Optimized user experience and fixed initial bugs",
      items: [
        "Improved loading times by 40%",
        "Enhanced mobile navigation menu",
        "Smoother scroll behavior on chat interface",
        "Better error handling and user feedback",
        "Updated typography for better readability"
      ]
    },
    {
      version: "0.1.2",
      date: "April 14, 2026",
      type: "fix" as const,
      title: "Bug Fixes & Stability",
      description: "Critical fixes and stability improvements",
      items: [
        "Fixed background transparency issues on mobile menu",
        "Resolved navigation state persistence",
        "Fixed flashing background on initial load",
        "Corrected analysis state indicators",
        "Improved API error handling"
      ]
    },
    {
      version: "0.2.0",
      date: "Coming Soon",
      type: "feature" as const,
      title: "New Features in Development",
      description: "Exciting features currently being built",
      items: [
        "Conversation history and saved analyses",
        "Export analysis as PDF/Text",
        "Custom topic categories",
        "Social sharing features",
        "Keyboard shortcuts for power users"
      ]
    }
  ]

  const filteredUpdates = updates.filter(update => {
    if (filter === 'all') return true
    return update.type === filter
  })

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'feature': return <Rocket className="w-4 h-4 text-green-400" />
      case 'fix': return <Bug className="w-4 h-4 text-red-400" />
      case 'improvement': return <Zap className="w-4 h-4 text-yellow-400" />
      default: return <Sparkles className="w-4 h-4 text-blue-400" />
    }
  }

  const getTypeBadge = (type: string) => {
    switch(type) {
      case 'feature': 
        return <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">New Feature</span>
      case 'fix': 
        return <span className="px-2 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-medium">Bug Fix</span>
      case 'improvement': 
        return <span className="px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-400 text-xs font-medium">Improvement</span>
      default: 
        return <span className="px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium">Update</span>
    }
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

      <div className="max-w-4xl mx-auto px-6 md:px-10">
        {/* Hero Section */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center mb-12"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/60 mb-6"
          >
            <GitBranch className="w-4 h-4" />
            Release Notes
          </motion.div>
          
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl font-semibold tracking-tight mb-6"
          >
            Changelog
          </motion.h1>
          
          <motion.p
            variants={fadeUp}
            className="text-white/55 text-lg max-w-2xl mx-auto"
          >
            Track the evolution of Perspective. New features, improvements, and fixes — all in one place.
          </motion.p>
        </motion.div>

        {/* Subscribe to Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-4 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-[#b79d90]" />
              <span className="text-sm text-white/70">Get notified about new updates</span>
            </div>
            <a
              href="/blog"
              className="text-sm text-[#b79d90] hover:text-[#c4a89a] transition inline-flex items-center gap-1"
            >
              Subscribe via blog
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {[
            { value: 'all', label: 'All Updates', icon: Sparkles },
            { value: 'feature', label: 'New Features', icon: Rocket },
            { value: 'improvement', label: 'Improvements', icon: Zap },
            { value: 'fix', label: 'Bug Fixes', icon: Bug }
          ].map((filterOption) => (
            <button
              key={filterOption.value}
              onClick={() => setFilter(filterOption.value as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all ${
                filter === filterOption.value
                  ? 'bg-white text-black'
                  : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10'
              }`}
            >
              <filterOption.icon className="w-3 h-3" />
              {filterOption.label}
            </button>
          ))}
        </motion.div>

        {/* Changelog Entries */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="space-y-8 mb-16"
        >
          {filteredUpdates.map((update, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative"
            >
              {/* Version Badge - Left side on desktop */}
              <div className="hidden md:block absolute -left-32 top-0 w-24 text-right">
                <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 inline-block">
                  <Tag className="w-3 h-3 inline-block mr-1 text-[#b79d90]" />
                  <span className="text-sm font-mono text-white/80">{update.version}</span>
                </div>
              </div>

              {/* Content Card */}
              <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl overflow-hidden">
                {/* Header */}
                <div className="border-b border-white/10 p-6 bg-white/5">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(update.type)}
                        <h2 className="text-xl font-semibold">{update.title}</h2>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-white/40 text-sm flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {update.date}
                        </span>
                        {getTypeBadge(update.type)}
                      </div>
                    </div>
                    
                    {/* Mobile version badge */}
                    <div className="md:hidden">
                      <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5">
                        <Tag className="w-3 h-3 inline-block mr-1 text-[#b79d90]" />
                        <span className="text-sm font-mono text-white/80">{update.version}</span>
                      </div>
                    </div>
                  </div>
                  
                  {update.description && (
                    <p className="text-white/60 mt-3">{update.description}</p>
                  )}
                </div>

                {/* Items List */}
                <div className="p-6">
                  <ul className="space-y-2">
                    {update.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-[#b79d90] shrink-0 mt-0.5" />
                        <span className="text-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Roadmap Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold mb-2">What's Next?</h2>
              <p className="text-white/50">Features currently in development</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Cpu,
                  title: "Advanced Analytics",
                  description: "Deeper insights with sentiment analysis and trend detection",
                  status: "In Progress"
                },
                {
                  icon: Palette,
                  title: "Custom Themes",
                  description: "Personalize your Perspective experience",
                  status: "Planning"
                },
                {
                  icon: Globe,
                  title: "Multi-language Support",
                  description: "Analyze topics in 20+ languages",
                  status: "Research"
                },
                {
                  icon: Wrench,
                  title: "API Access",
                  description: "Integrate Perspective into your own applications",
                  status: "Planning"
                }
              ].map((item, i) => (
                <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <item.icon className="w-5 h-5 text-[#b79d90]" />
                    <span className="text-xs text-yellow-400/70">{item.status}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-white/40 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RSS / Follow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pb-24 text-center"
        >
          <div className="inline-flex items-center gap-2 text-white/40 text-sm">
            <Megaphone className="w-4 h-4" />
            <span>Follow development on</span>
            <a href="https://twitter.com/perspectiveai" target="_blank" rel="noopener noreferrer" className="text-[#b79d90] hover:text-[#c4a89a] transition">
              Twitter/X
            </a>
            <span>•</span>
            <a href="#" className="text-[#b79d90] hover:text-[#c4a89a] transition">
              RSS Feed (Coming soon)
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}