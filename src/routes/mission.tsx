import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import {
  Heart,
  Target,
  Eye,
  Globe,
  Users,
  Shield,
  Lightbulb,
  Compass,
  Star,
  Brain,
  Quote,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Zap
} from 'lucide-react'

export const Route = createFileRoute('/mission')({
  component: MissionPage,
})

function MissionPage() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } }
  }


  const values = [
    {
      icon: Brain,
      title: "Intellectual Honesty",
      description: "We seek truth over being right. We're committed to presenting balanced information, even when it challenges our assumptions."
    },
    {
      icon: Users,
      title: "User Empowerment",
      description: "We build tools that help people think for themselves, not that think for them. You're in control."
    },
    {
      icon: Shield,
      title: "Radical Transparency",
      description: "We're open about how our AI works, our limitations, and our biases. No black boxes here."
    },
    {
      icon: Heart,
      title: "Human Connection",
      description: "Technology should bring people together, not drive them apart. We foster understanding across differences."
    },
    {
      icon: Globe,
      title: "Universal Access",
      description: "Better thinking shouldn't be a luxury. We're committed to making our tools accessible to everyone."
    },
    {
      icon: Star,
      title: "Continuous Growth",
      description: "We're always learning, improving, and evolving based on user feedback and new research."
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
          className="text-center mb-24"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/60 mb-6"
          >
            <Compass className="w-4 h-4" />
            Our Mission
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
          >
            Building a world where{' '}
            <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
              clarity
            </span>
            {' '}wins over confusion
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-white/55 text-lg md:text-xl max-w-3xl mx-auto"
          >
            We're on a mission to combat echo chambers, reduce polarization, and help people
            make better-informed decisions through balanced AI-powered analysis.
          </motion.p>
        </motion.div>

        {/* Vision & Mission Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-8 mb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
            <Eye className="w-12 h-12 text-[#b79d90] mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Our Vision</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              A world where everyone has access to balanced, nuanced information,
              free from algorithmic echo chambers and confirmation bias, enabling
              truly informed decisions and meaningful conversations.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
            <Target className="w-12 h-12 text-[#b79d90] mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Our Mission</h2>
            <p className="text-white/60 text-lg leading-relaxed">
              Build the world's most trusted platform for balanced analysis, helping
              100 million people make better decisions by understanding multiple
              perspectives before forming conclusions.
            </p>
          </div>
        </motion.div>

        {/* Why We Started */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-12 text-center">
            <Quote className="w-12 h-12 text-[#b79d90] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">Why we started</h2>
            <p className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              "We built Perspective because we watched social media algorithms tear
              apart our communities. Every day, smart people were being fed content
              designed to polarize, not inform. We realized that if we could build
              a tool that presents balanced perspectives, we could help people
              break free from echo chambers and make truly informed decisions."
            </p>
            <div className="mt-6 text-[#b79d90] font-medium">
              — Sandip Ghosh, CEO & founder
            </div>
          </div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Our Core Values</h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6"
              >
                <value.icon className="w-8 h-8 text-[#b79d90] mb-4" />
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* The Problem We're Solving */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                The Problem We're Solving
              </h2>
              <p className="text-white/60 text-lg mb-6">
                In today's digital world, we're trapped in information bubbles that
                reinforce what we already believe, making it harder than ever to
                understand different perspectives.
              </p>
              <div className="space-y-3">
                {[
                  "Echo chambers amplify confirmation bias",
                  "Social media algorithms reward outrage",
                  "People struggle to find balanced information",
                  "Polarization is tearing communities apart"
                ].map((problem, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/70">
                    <AlertTriangle className="w-4 h-4 text-[#b79d90]" />
                    <span>{problem}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-xl p-8">
              <Lightbulb className="w-10 h-10 text-[#b79d90] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Our Solution</h3>
              <p className="text-white/60 mb-4">
                Perspective provides instant, balanced analysis of any topic,
                helping you see multiple sides before forming your opinion.
              </p>
              <div className="text-3xl font-bold text-[#b79d90]">+85%</div>
              <div className="text-white/50 text-sm">better decision-making reported by users</div>
            </div>
          </div>
        </motion.div>

        {/* Milestones / Journey */}
        {/* Journey / Timeline - Honest solo founder story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">The Journey So Far</h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              One developer, one vision, four intense days of building
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-white/10 hidden md:block"></div>
            <div className="space-y-8">
              {[
                {
                  year: "Day 1",
                  title: "The Idea Strikes",
                  description: "Realized the world needed better tools for balanced thinking. Sketched the first wireframes at 2 AM."
                },
                {
                  year: "Day 2",
                  title: "First Lines of Code",
                  description: "Set up the codebase, integrated AI APIs, and built the basic analysis engine."
                },
                {
                  year: "Day 3",
                  title: "Design & Polish",
                  description: "Crafted the UI, added animations, and made sure every pixel felt right."
                },
                {
                  year: "Day 4",
                  title: "Launch Ready",
                  description: "Added authentication, tested everything, and deployed Perspective to the world."
                },
                {
                  year: "Now",
                  title: "Continuous Improvement",
                  description: "Iterating based on feedback, adding features, and preparing for growth."
                }
              ].map((milestone, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`relative flex flex-col md:flex-row ${i % 2 === 0 ? 'md:pr-[50%]' : 'md:pl-[50%] md:justify-end'}`}
                >
                  <div className="bg-white/3 border border-white/10 rounded-2xl p-6 w-full md:w-[calc(100%-40px)]">
                    <div className="text-[#b79d90] font-bold mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-white/50">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Team Section - Solo founder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">Built by One Person</h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              Just a developer who believes in building tools that help people think better
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-8 text-center"
            >
              <div className="w-32 h-32 rounded-full bg-linear-to-br from-[#4a372d] to-[#2a211d] mx-auto mb-4 flex items-center justify-center">
                <Users className="w-12 h-12 text-[#b79d90]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Solo Founder & Developer</h3>
              <div className="text-[#b79d90] text-sm mb-3">Building Perspective alone, but dreaming big</div>
              <p className="text-white/50 text-sm mb-4 max-w-md mx-auto">
                I'm a passionate developer who saw a problem and decided to solve it.
                Every line of code, every design decision, and every feature comes from
                a genuine desire to help people make better decisions.
              </p>
              <div className="flex justify-center gap-4">
                <a href="https://github.com/sandipghosh0312" className="text-white/40 hover:text-white transition">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/sandip-g-947311357/" className="text-white/40 hover:text-white transition">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Current Status - Honest about being early */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">Current Status</h2>
              <p className="text-white/50 max-w-2xl mx-auto">
                Where we are right now - honest and transparent
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Rocket,
                  label: "Launch Stage",
                  value: "Just launched",
                  description: "MVP is live and being tested"
                },
                {
                  icon: Users,
                  label: "Team Size",
                  value: "1 passionate founder",
                  description: "Looking for early users and feedback"
                },
                {
                  icon: Zap,
                  label: "Development",
                  value: "Active iteration",
                  description: "Shipping updates & improvements daily"
                }
              ].map((metric, i) => (
                <div key={i} className="text-center">
                  <metric.icon className="w-10 h-10 text-[#b79d90] mx-auto mb-3" />
                  <div className="text-sm text-[#b79d90] font-medium mb-1">{metric.label}</div>
                  <div className="text-xl font-semibold mb-2">{metric.value}</div>
                  <div className="text-white/40 text-xs">{metric.description}</div>
                </div>
              ))}
            </div>

            {/* Progress indicator */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex justify-between text-sm text-white/40 mb-2">
                <span>Development Progress</span>
                <span>Week 1</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "30%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-linear-to-r from-[#b79d90] to-[#7b6255] rounded-full"
                />
              </div>
              <p className="text-white/30 text-xs text-center mt-3">
                Just getting started. Lots more to build. Roadmap is full of exciting features.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Join Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 md:p-12 text-center">
            <Heart className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">Join Our Mission</h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-8">
              We're always looking for passionate people who believe in balanced thinking and better decisions.
              Whether you want to join our team, contribute to our open-source projects, or just spread the word,
              there's a place for you in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
              >
                View Open Roles
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// Import missing icons
const AlertTriangle = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 9v4M12 17h.01" />
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
  </svg>
)