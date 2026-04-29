import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

export const Route = createFileRoute("/about")({
  component: RouteComponent,
});

function RouteComponent() {
  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    show: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.7,
      },
    }),
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white px-6 py-16 md:px-12 lg:px-24">

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute top-24 -left-30 w-105 h-105 rounded-full bg-[#6e5548]/10 blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute bottom-10 -right-30 w-105 h-105 rounded-full bg-[#2d241f]/15 blur-[140px]"
        />
      </div>

      {/* HERO */}
      <section className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8"
        >
          About Perspective
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={1}
          className="text-5xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-tight"
        >
          A calmer way to think in a noisy world.
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={2}
          className="mt-8 text-lg text-white/65 max-w-3xl leading-8"
        >
          Perspective was built for an internet that too often rewards certainty
          over truth, outrage over nuance, and repetition over reflection. Our
          mission is simple: help people explore ideas from multiple angles,
          reduce bias, and break free from digital echo chambers.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {[
            "Balanced viewpoints",
            "Bias-aware responses",
            "Clear structured analysis",
          ].map((x, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-3xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            >
              <h3 className="text-xl font-medium">{x}</h3>
              <p className="mt-3 text-white/60 leading-7">
                Designed to make difficult topics easier to understand without
                forcing you into one side.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ECHO CHAMBERS */}
      <section className="max-w-6xl mx-auto mt-24 grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl font-semibold tracking-tight">
            What are echo chambers?
          </h2>

          <p className="mt-6 text-white/65 leading-8">
            An echo chamber forms when people are repeatedly exposed only to
            views that confirm what they already believe. Algorithms, social
            circles, and selective media habits can gradually narrow the range
            of ideas a person encounters.
          </p>

          <p className="mt-6 text-white/65 leading-8">
            This affects politics, health, career choices, investing behaviour,
            relationships, and everyday judgement.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10 bg-white/3 p-8 backdrop-blur-xl"
        >
          <h3 className="text-2xl font-medium">Common effects</h3>

          <ul className="mt-6 space-y-4 text-white/65 leading-7 list-disc pl-5">
            <li>Increased polarisation and hostility.</li>
            <li>Overconfidence in incomplete information.</li>
            <li>Difficulty recognising nuance.</li>
            <li>Reduced creativity.</li>
            <li>Manipulation through repeated narratives.</li>
            <li>Stress and outrage fatigue.</li>
          </ul>
        </motion.div>
      </section>

      {/* HOW IT HELPS */}
      <section className="max-w-6xl mx-auto mt-24">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold tracking-tight"
        >
          How Perspective helps
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {[
            [
              "Compare viewpoints",
              "See strengths, weaknesses, risks, and counterarguments side by side.",
            ],
            [
              "Structured reasoning",
              "Responses are organised into summaries, pros, concerns, and deeper analysis.",
            ],
            [
              "Curiosity over conflict",
              "The goal is not to win arguments. It is to understand reality more clearly.",
            ],
            [
              "Modern intelligence underneath",
              "Perspective uses Gemini behind the hood to power thoughtful synthesis.",
            ],
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/3 p-7 backdrop-blur-xl"
            >
              <h3 className="text-xl font-medium">{item[0]}</h3>
              <p className="mt-3 text-white/60 leading-7">{item[1]}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY NOW */}
      <section className="max-w-6xl mx-auto mt-24">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold tracking-tight"
        >
          Why this matters now
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 text-white/65 leading-8 max-w-4xl"
        >
          We live in an age of infinite information but limited attention. The
          scarcest resource is no longer data—it is judgement.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-white/65 leading-8 max-w-4xl"
        >
          Perspective exists for students, founders, researchers, voters,
          teams, and curious minds who value clarity over tribalism.
        </motion.p>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-6xl mx-auto mt-24 rounded-4xl border border-white/10 bg-linear-to-b from-white/4 to-white/2 p-10">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-semibold tracking-tight"
        >
          Our belief
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-xl text-white/75 leading-9 max-w-4xl"
        >
          Better decisions begin with broader vision. When people gain
          perspective, they gain power: the power to question assumptions,
          challenge bias, and move forward with confidence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-white/45"
        >
          Perspective © 2026
        </motion.div>
      </section>
    </main>
  );
}