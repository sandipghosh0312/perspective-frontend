import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-230 h-107.5 rounded-full bg-[#4a372d]/18 blur-[160px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10 text-center'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>Contact</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]'>Let’s talk.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl mx-auto leading-9'>Questions, partnerships, feedback, media requests, or thoughtful ideas — we would love to hear from you.</p>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid lg:grid-cols-2 gap-8 items-start'>
          <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
            <h2 className='text-3xl font-semibold tracking-tight'>Send us a message</h2>
            <p className='mt-4 text-white/60 leading-8'>We read every meaningful message and aim to respond as promptly as possible.</p>
            <div className='mt-8 space-y-5'>
              <input placeholder='Your name' className='w-full rounded-2xl px-5 py-4 bg-white/3 border border-white/10 outline-none placeholder:text-white/30' />
              <input placeholder='Email address' className='w-full rounded-2xl px-5 py-4 bg-white/3 border border-white/10 outline-none placeholder:text-white/30' />
              <input placeholder='Subject' className='w-full rounded-2xl px-5 py-4 bg-white/3 border border-white/10 outline-none placeholder:text-white/30' />
              <textarea placeholder='Your message' rows={6} className='w-full rounded-2xl px-5 py-4 bg-white/3 border border-white/10 outline-none placeholder:text-white/30 resize-none'></textarea>
              <button className='w-full py-4 rounded-full bg-white text-black font-medium hover:scale-[1.01] transition'>Send Message</button>
            </div>
          </div>
          <div className='space-y-6'>
            <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
              <h3 className='text-2xl font-semibold'>General enquiries</h3>
              <p className='mt-4 text-white/60 leading-8'>hello@perspective.ai</p>
            </div>
            <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
              <h3 className='text-2xl font-semibold'>Partnerships</h3>
              <p className='mt-4 text-white/60 leading-8'>partners@perspective.ai</p>
            </div>
            <div className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
              <h3 className='text-2xl font-semibold'>Press & media</h3>
              <p className='mt-4 text-white/60 leading-8'>press@perspective.ai</p>
            </div>
            <div className='rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-white/2 backdrop-blur-2xl p-8 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
              <h3 className='text-2xl font-semibold'>Our philosophy</h3>
              <p className='mt-4 text-white/65 leading-8'>The best conversations are honest, respectful, and curious. That is how we aim to communicate too.</p>
            </div>
          </div>
        </section>
        
      </div>
    </main>
  )
}
