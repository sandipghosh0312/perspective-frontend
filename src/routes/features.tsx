import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/features')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-245 h-115 rounded-full bg-[#4a372d]/20 blur-[170px]' />
        <div className='absolute right-0 top-40 w-105 h-105 rounded-full bg-white/3 blur-[170px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.5)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10 text-center'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>Features</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.92] max-w-5xl mx-auto'>Built for people who want to think better.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl mx-auto leading-9'>Perspective transforms questions into structured clarity. Designed to reduce bias, challenge echo chambers, and help you make higher-quality decisions.</p>
          <div className='mt-12 flex flex-wrap items-center justify-center gap-4'>
            <button className='px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-[1.02] transition'>Get Started</button>
            <button className='px-6 py-3 rounded-full border border-white/10 text-white/80 hover:bg-white/4 transition'>See Examples</button>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid lg:grid-cols-3 gap-6'>
          {[
            ['Balanced Perspectives', 'See multiple sides of complex issues rather than one-dimensional answers.'],
            ['Structured Reasoning', 'Receive summaries, pros, concerns, and deeper analysis in a clean format.'],
            ['Bias Reduction', 'Designed to interrupt confirmation loops and narrow thinking patterns.'],
            ['Decision Support', 'Use Perspective for careers, business moves, purchases, and life choices.'],
            ['Fast, Intelligent Responses', 'Powered by Gemini behind the hood for thoughtful synthesis at speed.'],
            ['Premium Experience', 'Minimal, elegant design built for focus and long-form thinking.']
          ].map((item, i) => <div key={i} className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)] hover:-translate-y-1 transition-all duration-300'><div className='text-sm text-white/35 mb-4'>0{i + 1}</div><h3 className='text-2xl font-semibold leading-tight'>{item[0]}</h3><p className='mt-5 text-white/60 leading-8'>{item[1]}</p></div>)}
        </section>
        <section className='max-w-6xl mx-auto mt-28 grid lg:grid-cols-2 gap-8 items-stretch'>
          <div className='rounded-4xl border border-[#6b4d3c]/40 bg-linear-to-b from-[#1b1411] to-[#0d0d0d] backdrop-blur-2xl p-10 shadow-[0_35px_120px_rgba(0,0,0,0.45)]'>
            <div className='text-sm text-white/40'>Core Engine</div>
            <h2 className='mt-4 text-4xl font-semibold tracking-tight'>Think beyond the first answer.</h2>
            <p className='mt-6 text-white/65 leading-8'>Most tools stop at quick replies. Perspective goes further by surfacing trade-offs, blind spots, second-order effects, and alternative interpretations.</p>
            <ul className='mt-8 space-y-4 text-white/75'>
              <li>• Compare upside vs downside</li>
              <li>• Recognise hidden assumptions</li>
              <li>• Explore long-term consequences</li>
              <li>• Improve judgement quality</li>
            </ul>
          </div>
          <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
            <div className='text-sm text-white/40'>Use Cases</div>
            <h2 className='mt-4 text-4xl font-semibold tracking-tight'>Useful every day.</h2>
            <div className='mt-8 grid sm:grid-cols-2 gap-4 text-white/70'>
              <div className='rounded-2xl bg-white/3 p-5'>Career decisions</div>
              <div className='rounded-2xl bg-white/3 p-5'>University choices</div>
              <div className='rounded-2xl bg-white/3 p-5'>Startup strategy</div>
              <div className='rounded-2xl bg-white/3 p-5'>Political topics</div>
              <div className='rounded-2xl bg-white/3 p-5'>Relationship dilemmas</div>
              <div className='rounded-2xl bg-white/3 p-5'>Major purchases</div>
            </div>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28'>
          <div className='rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-white/2 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)] grid lg:grid-cols-3 gap-8 items-center'>
            <div className='lg:col-span-2'>
              <div className='text-sm text-white/40'>Why it matters</div>
              <h2 className='mt-4 text-4xl font-semibold tracking-tight'>In a world of noise, judgement is leverage.</h2>
              <p className='mt-6 text-white/70 leading-8'>Information is abundant. Wisdom is scarce. Perspective helps users turn complexity into clarity and reaction into reflection.</p>
            </div>
            <div className='lg:text-right'>
              <button className='px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-[1.02] transition'>Try Perspective</button>
            </div>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28 text-center'>
          <h2 className='text-4xl md:text-6xl font-semibold tracking-tight'>Better decisions begin with broader vision.</h2>
          <p className='mt-6 text-xl text-white/75 leading-9 max-w-3xl mx-auto'>Perspective © 2026</p>
        </section>
      </div>
    </main>
  )
}
