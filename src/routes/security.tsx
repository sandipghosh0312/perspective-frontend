import { createFileRoute } from '@tanstack/react-router'
import { motion, type Variants } from 'framer-motion'
import {
  Shield,
  Lock,
  Key,
  Database,
  Server,
  Users,
  FileText,
  Eye,
  CheckCircle,
  ShieldCheck,
  Fingerprint,
  AlertTriangle,
  Globe,
  Network,
  Clock,
  Bell,
  Mail,
} from 'lucide-react'

export const Route = createFileRoute('/security')({
  component: SecurityPage,
})

function SecurityPage() {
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
            <Shield className="w-4 h-4" />
            Security First
          </motion.div>
          
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6"
          >
            Your data is{' '}
            <span className="bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
              protected
            </span>
          </motion.h1>
          
          <motion.p
            variants={fadeUp}
            className="text-white/55 text-lg md:text-xl max-w-3xl mx-auto"
          >
            We employ industry-leading security practices to ensure your data remains safe,
            private, and always available when you need it.
          </motion.p>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24"
        >
          {[
            { label: "SOC 2 Type II", icon: ShieldCheck },
            { label: "GDPR Compliant", icon: Globe },
            { label: "Encrypted at Rest", icon: Lock },
            { label: "99.99% Uptime", icon: Clock }
          ].map((badge, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 text-center"
            >
              <badge.icon className="w-8 h-8 text-[#b79d90] mx-auto mb-3" />
              <div className="font-semibold text-sm">{badge.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Security Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">
            Enterprise-grade security
          </h2>
          <p className="text-white/50 text-center max-w-2xl mx-auto mb-12">
            Built on a foundation of security best practices and continuous monitoring
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Lock,
                title: "Encryption at Rest",
                description: "All data is encrypted using AES-256 encryption standards before being stored in our databases."
              },
              {
                icon: Network,
                title: "Encryption in Transit",
                description: "TLS 1.3 protocol ensures all data remains encrypted while moving between your browser and our servers."
              },
              {
                icon: Key,
                title: "Key Management",
                description: "Secure key rotation and management with AWS KMS, ensuring your encryption keys are never exposed."
              },
              {
                icon: Users,
                title: "Access Control",
                description: "Role-based access control (RBAC) with least-privilege principle for all internal systems."
              },
              {
                icon: Shield,
                title: "Vulnerability Scanning",
                description: "Automated daily vulnerability scans and weekly penetration testing by third-party security firms."
              },
              {
                icon: Eye,
                title: "Audit Logging",
                description: "Comprehensive audit trails for all access and changes to your data, retained for 12 months."
              },
              {
                icon: Fingerprint,
                title: "MFA Required",
                description: "Multi-factor authentication enforced for all team member accounts with elevated privileges."
              },
              {
                icon: Database,
                title: "Backup & Recovery",
                description: "Automated daily backups with cross-region replication and point-in-time recovery options."
              },
              {
                icon: AlertTriangle,
                title: "Threat Detection",
                description: "24/7 monitoring with automated threat detection and immediate incident response protocols."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6"
              >
                <feature.icon className="w-8 h-8 text-[#b79d90] mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Compliance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                Compliance & Certifications
              </h2>
              <p className="text-white/50 max-w-2xl mx-auto">
                We meet the highest standards of security and compliance
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "SOC 2 Type II",
                  description: "Audited for security, availability, and confidentiality",
                  icon: ShieldCheck
                },
                {
                  name: "GDPR",
                  description: "Full compliance with European data protection standards",
                  icon: Globe
                },
                {
                  name: "CCPA",
                  description: "California Consumer Privacy Act compliant",
                  icon: FileText
                },
                {
                  name: "HIPAA",
                  description: "Available for healthcare organizations (Enterprise)",
                  icon: Shield
                },
                {
                  name: "ISO 27001",
                  description: "Information security management certified",
                  icon: Lock
                },
                {
                  name: "PCI DSS",
                  description: "Payment card industry compliant",
                  icon: CreditCard
                }
              ].map((compliance, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                  <compliance.icon className="w-5 h-5 text-[#b79d90] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm">{compliance.name}</div>
                    <div className="text-white/40 text-xs">{compliance.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Infrastructure Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8">
              <Server className="w-10 h-10 text-[#b79d90] mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Secure Infrastructure</h3>
              <div className="space-y-3">
                {[
                  "Hosted on AWS with multiple availability zones",
                  "Dedicated VPC with network isolation",
                  "Web Application Firewall (WAF) protection",
                  "DDoS mitigation at network and application layers",
                  "Intrusion detection systems (IDS/IPS)",
                  "Regular security patches and updates"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#b79d90]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8">
              <Users className="w-10 h-10 text-[#b79d90] mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Internal Security</h3>
              <div className="space-y-3">
                {[
                  "Background checks for all employees",
                  "Security awareness training quarterly",
                  "Principle of least privilege access",
                  "Hardware security keys required",
                  "Zero-trust network architecture",
                  "Regular security drills and simulations"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle className="w-4 h-4 text-[#b79d90]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Incident Response */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-[#1a1614] to-[#0a0807] p-8 md:p-12">
            <div className="text-center mb-8">
              <Bell className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
              <h2 className="text-3xl font-semibold mb-4">Incident Response</h2>
              <p className="text-white/50 max-w-2xl mx-auto">
                We have a dedicated security team available 24/7 to respond to any security incidents
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { time: "< 15 min", label: "Detection Time" },
                { time: "< 1 hour", label: "Response Time" },
                { time: "< 4 hours", label: "Resolution Time" },
                { time: "24/7/365", label: "Monitoring" }
              ].map((metric, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-[#b79d90]">{metric.time}</div>
                  <div className="text-white/40 text-sm">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Data Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">
            Your data, your control
          </h2>
          <p className="text-white/50 text-center max-w-2xl mx-auto mb-12">
            We believe in transparency and giving you full control over your information
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Data Ownership",
                description: "You retain full ownership of all your data. We never sell or share your personal information with third parties."
              },
              {
                title: "Data Portability",
                description: "Export your data anytime in multiple formats. Take your information wherever you need it."
              },
              {
                title: "Deletion Rights",
                description: "Request complete deletion of your data at any time. We'll remove all associated information within 30 days."
              }
            ].map((right, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-6 text-center"
              >
                <Shield className="w-8 h-8 text-[#b79d90] mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">{right.title}</h3>
                <p className="text-white/50 text-sm">{right.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Report a Vulnerability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-12 text-center">
            <AlertTriangle className="w-12 h-12 text-[#b79d90] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Responsible Disclosure
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto mb-6">
              We take security seriously. If you discover a security vulnerability,
              please report it to us responsibly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:security@perspective.ai"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-medium hover:scale-105 transition"
              >
                <Mail className="w-4 h-4" />
                security@perspective.ai
              </a>
              <a
                href="https://keybase.io/perspective"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition"
              >
                <Key className="w-4 h-4" />
                PGP Key
              </a>
            </div>
          </div>
        </motion.div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pb-24"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
            Trusted by innovative companies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="text-center text-white/30 text-sm">
                Company Logo {i + 1}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

// Import CreditCard icon if not already imported
const CreditCard = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <line x1="1" y1="10" x2="23" y2="10"></line>
  </svg>
)