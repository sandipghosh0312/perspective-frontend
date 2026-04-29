import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

export const Route = createFileRoute('/faq')({
  component: RouteComponent,
})

function RouteComponent() {

  const faqs = [
    ['What is Perspective?', 'Perspective is an AI-powered platform designed to reduce bias, challenge echo chambers, and help users evaluate questions through multiple viewpoints.'],
    ['How is it different from normal AI chatbots?', 'Most tools optimise for direct answers. Perspective is designed for structured thinking, balanced reasoning, trade-off analysis, and nuanced decision support.'],
    ['What powers Perspective?', 'Perspective uses Gemini behind the hood for language understanding, synthesis, and intelligent reasoning workflows.'],
    ['Who is Perspective for?', 'Students, founders, professionals, researchers, teams, and curious individuals who want clearer thinking and better judgement.'],
    ['Can Perspective help with life decisions?', 'Yes. While no tool should replace human judgement, Perspective can help you compare options, recognise trade-offs, and think more clearly.'],
    ['Is there a free plan?', 'Yes. Users can begin with a free tier and upgrade later for higher limits and deeper analysis features.'],
    ['Do you store my conversations?', 'Privacy settings and data controls depend on product version and future releases. Transparent controls are a core priority.'],
    ['Are you hiring?', 'We are not hiring at the moment, but future opportunities may open as Perspective grows.'],
    ['Can I use Perspective for my company or team?', 'Yes. Team plans and collaborative workflows are part of the long-term roadmap.'],
    ['Why does Perspective matter?', 'Because modern life rewards fast opinions, while good outcomes often come from slow, balanced thinking.']
  ];
  const [open, setOpen] = useState(0);

  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-230 h-105 rounded-full bg-[#4a372d]/18 blur-[160px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-5xl mx-auto pt-10 text-center'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>FAQ</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]'>Questions, answered.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl mx-auto leading-9'>Everything you may want to know about Perspective, our mission, and how the platform works.</p>
        </section>
        <section className='max-w-4xl mx-auto mt-24 space-y-4'>
          {faqs.map((item, i) => <div key={i} className='rounded-[1.6rem] border border-white/10 bg-white/3 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.28)] overflow-hidden'>
            <button onClick={() => setOpen(open === i ? -1 : i)} className='w-full px-7 py-6 text-left flex items-center justify-between gap-6'>
              <span className='text-lg md:text-xl font-medium'>{item[0]}</span>
              <span className='text-2xl text-white/40'>{open === i ? '−' : '+'}</span>
            </button>
            <div className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className='overflow-hidden'>
                <p className='px-7 pb-7 text-white/65 leading-8'>{item[1]}</p>
              </div>
            </div>
          </div>)}
        </section>
        <section className='max-w-5xl mx-auto mt-28 rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-white/2 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)] text-center'>
          <h2 className='text-4xl font-semibold tracking-tight'>Still have questions?</h2>
          <p className='mt-6 text-xl text-white/75 leading-9 max-w-3xl mx-auto'>As Perspective grows, so will our documentation, support, and product ecosystem.</p>
          <div className='mt-10 text-white/50'>Perspective © 2026 · Clarity should be accessible.</div>
        </section>
      </div>
    </main>
  )
}
