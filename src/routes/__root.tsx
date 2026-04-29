import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import ClerkProvider from '../integrations/clerk/provider'


import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import Footer from '#/components/Footer'
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Home, Search } from "lucide-react";

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
  meta: [
    // Core
    { charSet: "utf-8" },
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1",
    },

    // Primary SEO
    { title: "Perspective | See Both Sides. Think Better." },
    {
      name: "description",
      content:
        "Explore any idea from multiple angles in seconds. Perspective presents clear, balanced arguments for and against any topic, helping you break out of echo chambers, think critically, and make more informed decisions.",
    },
    {
      name: "keywords",
      content:
        "AI debate tool, critical thinking AI, balanced arguments, pros and cons AI, unbiased AI, decision making tool, perspective AI, echo chamber breaker, debate assistant",
    },
    { name: "author", content: "Perspective" },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { name: "theme-color", content: "#050505" },

    // Open Graph (Facebook / LinkedIn / Discord / WhatsApp / Telegram / etc.)
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Perspective" },
    { property: "og:title", content: "Perspective | See Both Sides. Think Better." },
    {
      property: "og:description",
      content:
        "Break out of echo chambers. Instantly see balanced viewpoints, pros, cons, and deeper reasoning on any topic.",
    },
    { property: "og:url", content: "https://perspectivelab.vercel.app" },
    { property: "og:image", content: "https://perspectivelab.vercel.app/og-image.png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Perspective AI preview image" },
    { property: "og:locale", content: "en_US" },

    // Twitter / X
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Perspective | See Both Sides. Think Better." },
    {
      name: "twitter:description",
      content:
        "Balanced AI reasoning for any topic. Escape bias, compare arguments, and think critically.",
    },
    { name: "twitter:image", content: "https://perspectivelab.vercel.app/og-image.png" },
    { name: "twitter:url", content: "https://perspectivelab.vercel.app" },
    { name: "twitter:site", content: "@yourhandle" },
    { name: "twitter:creator", content: "@yourhandle" },

    // Apple / Mobile App Style
    { name: "apple-mobile-web-app-capable", content: "yes" },
    { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
    { name: "apple-mobile-web-app-title", content: "Perspective" },
    { name: "mobile-web-app-capable", content: "yes" },

    // Microsoft
    { name: "msapplication-TileColor", content: "#050505" },
    { name: "msapplication-navbutton-color", content: "#050505" },

    // Misc Rich Embed
    { name: "application-name", content: "Perspective" },
    { name: "format-detection", content: "telephone=no" },
  ],

  links: [
    {
      rel: "stylesheet",
      href: appCss,
    },

    // Favicon
    {
      rel: "icon",
      type: "image/png",
      href: "/logo.png",
    },

    {
      rel: "apple-touch-icon",
      href: "/logo.png",
    },

    // Canonical
    {
      rel: "canonical",
      href: "https://perspectivelab.vercel.app",
    },
  ],
}),
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* Ambient Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-24 -left-30 w-95 h-95 rounded-full bg-[#6e5548]/12 blur-[130px]"
        />

        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 35, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 -right-25 w-105 h-105 rounded-full bg-[#2d241f]/18 blur-[140px]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_55%)]" />
      </div>

      {/* Main */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 min-h-screen flex items-center justify-center">

        <div className="grid md:grid-cols-2 gap-14 items-center w-full">

          {/* Left */}
          <div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/3 text-sm text-white/55 backdrop-blur-xl mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#8a6f5e] animate-pulse" />
              Lost in the noise
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05 }}
              className="text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tight leading-none"
            >
              404
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight"
            >
              <span className="block">This page could not</span>
              <span className="block bg-linear-to-r from-[#e6d3c8] via-[#b79d90] to-[#7b6255] bg-clip-text text-transparent">
                be found.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-7 max-w-xl text-white/50 text-lg leading-8"
            >
              The page may have moved, been removed, or never existed.
              Even the clearest thinkers occasionally take a wrong turn.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white text-black font-medium hover:scale-105 transition-all duration-300"
              >
                <Home className="w-4 h-4" />
                Return Home
              </Link>

              <Link
                to="/examples"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border border-white/10 bg-white/3 text-white hover:bg-white/5 transition-all duration-300"
              >
                <Search className="w-4 h-4" />
                Explore Examples
              </Link>
            </motion.div>

          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative"
          >

            {/* Outer Glow */}
            <div className="absolute inset-0 rounded-[40px] bg-linear-to-br from-[#6e5548]/15 via-transparent to-[#2d241f]/15 blur-3xl" />

            {/* Card */}
            <div className="relative rounded-[40px] border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-10 shadow-[0_35px_120px_rgba(0,0,0,0.55)]">

              <div className="flex items-center justify-between mb-8">
                <p className="text-white/40 text-sm">Navigation Error</p>
                <img src="/logo.svg" alt="Perspective" className="w-8 h-8" />
              </div>

              {/* Animated Rings */}
              <div className="relative h-80 flex items-center justify-center">

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                  className="absolute w-56 h-56 rounded-full border border-white/10"
                />

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute w-40 h-40 rounded-full border border-[#8a6f5e]/30"
                />

                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity }}
                  className="w-24 h-24 rounded-full bg-linear-to-br from-[#4a372d] via-[#241c18] to-[#0e0e0e] border border-white/10 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                >
                  <img src="/logo.svg" alt="Perspective" className="w-10 h-10" />
                </motion.div>

              </div>

              <div className="pt-4 border-t border-white/8 flex items-center justify-between text-sm">
                <span className="text-white/40">Status</span>
                <span className="text-[#c9b1a4]">Page Missing</span>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* Bottom line */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

    </main>
  )
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ClerkProvider>
            {children}
            <Footer />
            <TanStackDevtools
              config={{
                position: 'bottom-right',
              }}
              plugins={[
                {
                  name: 'Tanstack Router',
                  render: <TanStackRouterDevtoolsPanel />,
                },
                TanStackQueryDevtools,
              ]}
            />
        </ClerkProvider>
        <Scripts />
      </body>
    </html>
  )
}
