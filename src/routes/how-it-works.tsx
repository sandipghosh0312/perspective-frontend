import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/how-it-works')({
  component: RouteComponent,
})

function RouteComponent() {
  return (

    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-10 left-1/2 -translate-x-1/2 w-205 h-95 rounded-full bg-[#4a372d]/18 blur-[140px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>How It Works</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight max-w-5xl leading-[0.95]'>From question to clarity.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl leading-9'>Perspective is designed to help you move beyond one-sided answers. Ask a question, receive balanced analysis, and explore deeper reasoning in seconds.</p>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {[
            ['1. Ask Anything', 'Type a decision, dilemma, idea, trend, or controversial topic.'],
            ['2. AI Analysis', 'Perspective uses Gemini behind the hood to analyse context, trade-offs, and multiple viewpoints.'],
            ['3. Balanced Breakdown', 'Receive summaries, advantages, concerns, and deeper reasoning in a structured format.'],
            ['4. Think Better', 'Use the output to make smarter decisions with greater clarity and less bias.']
          ].map((item, i) => <div key={i} className='rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)]'><div className='text-sm text-white/40 mb-3'>STEP</div><h3 className='text-2xl font-medium leading-tight'>{item[0]}</h3><p className='mt-4 text-white/60 leading-8'>{item[1]}</p></div>)}
        </section>
        <section className='max-w-6xl mx-auto mt-28 grid lg:grid-cols-2 gap-10 items-start'>
          <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
            <h2 className='text-4xl font-semibold tracking-tight'>What makes it different?</h2>
            <ul className='mt-8 space-y-5 text-white/65 leading-8'>
              <li>• Not just answers — structured thinking.</li>
              <li>• Not just speed — thoughtful balance.</li>
              <li>• Not just opinions — multiple perspectives.</li>
              <li>• Not just information — judgement support.</li>
              <li>• Built for students, professionals, founders, and curious minds.</li>
            </ul>
          </div>
          <div>
            <h2 className='text-4xl font-semibold tracking-tight'>Designed for modern decisions</h2>
            <p className='mt-6 text-white/65 leading-8'>Whether you are comparing universities, evaluating a startup idea, understanding a political issue, choosing a career path, or navigating a personal dilemma, Perspective helps you think with more depth and less noise.</p>
            <p className='mt-6 text-white/65 leading-8'>In a world full of instant reactions, we believe careful thinking is a competitive advantage.</p>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28 rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-white/2 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
          <h2 className='text-4xl font-semibold tracking-tight'>Simple on the surface. Powerful underneath.</h2>
          <p className='mt-6 text-xl text-white/75 leading-9 max-w-4xl'>You bring the question. Perspective brings balance, structure, and clarity.</p>
          <div className='mt-10 text-white/50'>Perspective © 2026 · Better decisions begin with broader vision.</div>
        </section>
      </div>
    </main>
  )
}
