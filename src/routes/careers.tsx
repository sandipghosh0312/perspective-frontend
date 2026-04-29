import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/careers')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-215 h-105 rounded-full bg-[#4a372d]/18 blur-[150px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>Careers</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight max-w-5xl leading-[0.95]'>Build the future of clearer thinking.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl leading-9'>Perspective exists to reduce bias, challenge echo chambers, and help people make better decisions. We are building products for a world that needs more nuance, not more noise.</p>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid lg:grid-cols-2 gap-10 items-start'>
          <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
            <h2 className='text-4xl font-semibold tracking-tight'>We are not hiring at the moment</h2>
            <p className='mt-6 text-white/65 leading-8'>We are currently focused on building the foundation of Perspective and are not actively hiring for any roles right now. As we grow, we plan to build a thoughtful, high-performing team aligned with our mission.</p>
            <p className='mt-6 text-white/65 leading-8'>If you are excited by the idea of improving how people think, learn, and decide, we would still love to hear from you in the future.</p>
            <div className='mt-8 inline-flex px-5 py-3 rounded-full border border-white/10 bg-white/4 text-white/75'>No open positions currently</div>
          </div>
          <div>
            <h2 className='text-4xl font-semibold tracking-tight'>What we value</h2>
            <div className='mt-8 space-y-6'>
              {[
                ['Intellectual honesty', 'We value truth-seeking over ego and curiosity over certainty.'],
                ['Craftsmanship', 'We care deeply about product quality, design, and user experience.'],
                ['Ownership', 'Small teams move fast when people take responsibility.'],
                ['Calm ambition', 'We aim high without unnecessary noise or chaos.']
              ].map((item, i) => <div key={i} className='rounded-3xl border border-white/10 bg-white/3 backdrop-blur-2xl p-6'><h3 className='text-xl font-medium'>{item[0]}</h3><p className='mt-3 text-white/60 leading-8'>{item[1]}</p></div>)}
            </div>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28 grid lg:grid-cols-2 gap-10'>
          <div>
            <h2 className='text-4xl font-semibold tracking-tight'>Interested anyway?</h2>
            <p className='mt-6 text-white/65 leading-8'>Even without open roles, exceptional people are always interesting. If you believe you can meaningfully contribute to Perspective’s mission, keep an eye on future opportunities as we expand.</p>
          </div>
          <div className='rounded-4xl border border-white/10 bg-linear-to-b from-white/4 to-white/2 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
            <h2 className='text-3xl font-semibold tracking-tight'>Our belief</h2>
            <p className='mt-6 text-white/70 leading-8'>Great companies are built by thoughtful people solving meaningful problems. When the time is right, we intend to hire people who care about both excellence and impact.</p>
            <div className='mt-10 text-white/50'>Perspective © 2026 · Careers updated regularly.</div>
          </div>
        </section>
      </div>
    </main>
  )
}
