import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import { 
  BookOpen, 
  Mail, 
  Search,
  Sparkles,
  PenTool,
  Lightbulb,
  TrendingUp,
  Users,
  MessageCircle,
  Bell} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/blog')({
  component: BlogPage,
})

function BlogPage() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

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

  const upcomingTopics = [
    {
      icon: Lightbulb,
      title: "The Psychology of Echo Chambers",
      description: "Why our brains seek confirmation and how to break free"
    },
    {
      icon: TrendingUp,
      title: "AI and Decision Making",
      description: "How artificial intelligence can help (and hinder) better choices"
    },
    {
      icon: Users,
      title: "Building Better Debate Habits",
      description: "Practical tips for productive conversations across differences"
    },
    {
      icon: MessageCircle,
      title: "The Future of Information Access",
      description: "Rethinking how we consume and process news"
    }
  ]

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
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
            <BookOpen className="w-4 h-4" />
            Perspective Blog
          </motion.div>
          
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
          >
            Thoughts on{' '}
            <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
              better thinking
            </span>
          </motion.h1>
          
          <motion.p
            variants={fadeUp}
            className="text-white/55 text-lg md:text-xl max-w-3xl mx-auto"
          >
            Insights on decision-making, cognitive bias, AI, and building tools for clearer thinking.
          </motion.p>
        </motion.div>

        {/* Coming Soon Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 text-center">
            <PenTool className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">Blog Coming Soon</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              I'm currently writing the first articles. Subscribe to be notified when 
              the blog launches with fresh perspectives on thinking better.
            </p>
          </div>
        </motion.div>

        {/* Search Bar - Disabled for now */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="relative max-w-md mx-auto opacity-50">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search (coming soon)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none cursor-not-allowed"
            />
          </div>
        </motion.div>

        {/* No Posts State */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-20"
        >
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-[#b79d90]" />
                </div>
            <h3 className="text-xl font-semibold mb-2">No posts yet</h3>
            <p className="text-white/50 max-w-md mx-auto">
              The first article is being written. Check back soon for insights on better thinking and decision-making.
            </p>
          </div>
        </motion.div>

        {/* Upcoming Topics Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">Coming Up</h2>
            <p className="text-white/50">Topics I'm exploring for future articles</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingTopics.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6"
              >
                <topic.icon className="w-8 h-8 text-[#b79d90] mb-3" />
                <h3 className="font-semibold mb-2">{topic.title}</h3>
                <p className="text-white/40 text-sm">{topic.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-10">
            <div className="text-center mb-6">
              <Bell className="w-10 h-10 text-[#b79d90] mx-auto mb-3" />
              <h2 className="text-2xl font-semibold mb-2">Get notified when we launch</h2>
              <p className="text-white/50 max-w-md mx-auto">
                Be the first to read our articles on better thinking and decision-making.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 outline-none focus:border-white/20 transition"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
            </form>

            {isSubscribed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center text-green-400 text-sm"
              >
                Thanks! You'll hear from us when we launch.
              </motion.div>
            )}

            <p className="text-white/30 text-xs text-center mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>

        {/* Why a Blog? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6">
              <Lightbulb className="w-8 h-8 text-[#b79d90] mb-3" />
              <h3 className="text-lg font-semibold mb-2">Why I'm writing this blog</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                As a solo founder building Perspective, I'm constantly thinking about 
                how people process information, form beliefs, and make decisions. 
                This blog is where I'll share those thoughts — the research, the ideas, 
                and the lessons learned along the way.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6">
              <Users className="w-8 h-8 text-[#b79d90] mb-3" />
              <h3 className="text-lg font-semibold mb-2">What to expect</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Long-form articles on cognitive psychology, AI ethics, decision science, 
                and practical tools for clearer thinking. No fluff, no clickbait — 
                just thoughtful exploration of how we can all think better.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Connect Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 text-center">
            <MessageCircle className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-3">Have ideas for articles?</h2>
            <p className="text-white/60 max-w-xl mx-auto mb-6">
              I'd love to hear what topics you'd like me to explore. What questions 
              about thinking better, decision-making, or AI are on your mind?
            </p>
            <a
              href="mailto:blog@perspective.ai"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition"
            >
              <Mail className="w-4 h-4" />
              Suggest a topic
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}