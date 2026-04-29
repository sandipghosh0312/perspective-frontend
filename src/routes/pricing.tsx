import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/pricing')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-230 h-105 rounded-full bg-[#4a372d]/18 blur-[160px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10 text-center'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>Pricing</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]'>Simple pricing for clearer thinking.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl mx-auto leading-9'>Choose a plan that matches your curiosity, workflow, or team. Start free and upgrade when you need deeper analysis and higher limits.</p>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid lg:grid-cols-3 gap-6'>
          <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
            <div className='text-white/40 text-sm'>Starter</div>
            <h3 className='mt-3 text-3xl font-semibold'>Free</h3>
            <p className='mt-4 text-white/60 leading-8'>Perfect for exploring Perspective and occasional use.</p>
            <ul className='mt-8 space-y-4 text-white/70'>
              <li>• Daily limited queries</li>
              <li>• Standard response speed</li>
              <li>• Balanced summaries</li>
              <li>• Basic deep dives</li>
            </ul>
            <button className='mt-10 w-full py-3 rounded-full border border-white/10 hover:bg-white/4 transition'>Get Started</button>
          </div>
          <div className='rounded-4xl border border-[#6b4d3c]/40 bg-linear-to-b from-[#201713] to-[#0d0d0d] backdrop-blur-2xl p-8 shadow-[0_35px_120px_rgba(0,0,0,0.45)] relative overflow-hidden'>
            <div className='absolute top-4 right-4 px-3 py-1 rounded-full text-xs bg-white/10 text-white/80'>Most Popular</div>
            <div className='text-white/40 text-sm'>Pro</div>
            <h3 className='mt-3 text-3xl font-semibold'>$12<span className='text-lg text-white/45'>/month</span></h3>
            <p className='mt-4 text-white/65 leading-8'>For students, professionals, and power users who think deeply.</p>
            <ul className='mt-8 space-y-4 text-white/75'>
              <li>• Higher daily limits</li>
              <li>• Faster responses</li>
              <li>• Advanced deep analysis</li>
              <li>• Priority model access</li>
              <li>• Save conversation history</li>
              <li>• Early feature access</li>
            </ul>
            <button className='mt-10 w-full py-3 rounded-full bg-white text-black font-medium hover:scale-[1.02] transition'>Upgrade to Pro</button>
          </div>
          <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
            <div className='text-white/40 text-sm'>Team</div>
            <h3 className='mt-3 text-3xl font-semibold'>Custom</h3>
            <p className='mt-4 text-white/60 leading-8'>For organisations that need collaborative decision intelligence.</p>
            <ul className='mt-8 space-y-4 text-white/70'>
              <li>• Shared workspaces</li>
              <li>• Admin controls</li>
              <li>• Team billing</li>
              <li>• Usage analytics</li>
              <li>• Priority support</li>
            </ul>
            <button className='mt-10 w-full py-3 rounded-full border border-white/10 hover:bg-white/4sition'>Contact Sales</button>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28 grid lg:grid-cols-2 gap-10'>
          <div>
            <h2 className='text-4xl font-semibold tracking-tight'>Why pay for Perspective?</h2>
            <p className='mt-6 text-white/65 leading-8'>Because better decisions often create outsized returns. A clearer career move, stronger business choice, smarter investment, or wiser life decision can be worth far more than the price of a subscription.</p>
            <p className='mt-6 text-white/65 leading-8'>Perspective is not just another tool. It is leverage for judgement.</p>
          </div>
          <div className='rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-white/2 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
            <h2 className='text-3xl font-semibold tracking-tight'>Frequently asked</h2>
            <div className='mt-6 space-y-5 text-white/65'>
              <p><span className='text-white'>Can I cancel anytime?</span><br />Yes. No lock-ins.</p>
              <p><span className='text-white'>Is there a free plan?</span><br />Yes. Start free anytime.</p>
              <p><span className='text-white'>Do you offer student pricing?</span><br />Planned for future releases.</p>
            </div>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28 rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)] text-center'>
          <h2 className='text-4xl font-semibold tracking-tight'>Start free today</h2>
          <p className='mt-6 text-xl text-white/75 leading-9 max-w-3xl mx-auto'>Discover how much better decisions feel when you can see more than one side.</p>
          <div className='mt-10 text-white/50'>Perspective © 2026 · Better judgement compounds.</div>
        </section>
      </div>
    </main>
  )
}
