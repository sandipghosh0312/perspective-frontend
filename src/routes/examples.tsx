import { SignInButton, useAuth } from '@clerk/clerk-react';
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { EXAMPLE_PROMPTS, USE_CASES } from '#/constants';

export const Route = createFileRoute('/examples')({
  component: RouteComponent,
})

function RouteComponent() {
  const { isSignedIn } = useAuth();
  const navigate = useNavigate();

  const handleTryPrompt = (text: string) => {
    localStorage.setItem("prefill_prompt", text);
    navigate({ to: "/" });
  };

  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <SignInButton mode="modal">
        <button id="trigger-signin" className="hidden" />
      </SignInButton>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/ w-225 h-105 rounded-full bg-[#4a372d]/18 blur-[150px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>Examples</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight max-w-5xl leading-[0.95]'>See Perspective in action.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl leading-9'>From personal dilemmas to business strategy and world affairs, Perspective helps you examine important questions through multiple lenses.</p>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid md:grid-cols-2 gap-6'>
          {EXAMPLE_PROMPTS.map((item, i) => <div key={i} className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'><div className='text-sm text-white/35 mb-4'>EXAMPLE {i + 1}</div><h3 className='text-2xl font-medium leading-tight'>{item[0]}</h3><p className='mt-5 text-white/60 leading-8'>{item[1]}</p><button
            onClick={() => {
              if (isSignedIn) {
                handleTryPrompt(`${item[0]}\n\n${item[1]}`);
              } else {
                document.getElementById("trigger-signin")?.click();
              }
            }}
            className="mt-7 px-4 py-2 rounded-full border border-white/10 text-sm text-white/70 hover:text-white hover:bg-white/4 transition"
          >
            Try this prompt
          </button></div>)}
        </section>
        <section className='max-w-6xl mx-auto mt-28 grid lg:grid-cols-2 gap-10 items-start'>
          <div>
            <h2 className='text-4xl font-semibold tracking-tight'>Why examples matter</h2>
            <p className='mt-6 text-white/65 leading-8'>Many tools provide answers. Perspective helps users ask better questions. The examples above show how nuanced prompts can unlock clearer thinking, better planning, and more balanced decisions.</p>
            <p className='mt-6 text-white/65 leading-8'>The most powerful outcomes often begin with a single well-framed question.</p>
          </div>
          <div className='rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-white/2 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
            <h2 className='text-3xl font-semibold tracking-tight'>Use Perspective for</h2>
            <ul className='mt-6 space-y-4 text-white/65 leading-8'>
              {USE_CASES.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className='max-w-6xl mx-auto mt-28 rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)]'>
          <h2 className='text-4xl font-semibold tracking-tight'>Your turn</h2>
          <p className='mt-6 text-xl text-white/75 leading-9 max-w-4xl'>Bring your next difficult question to Perspective. We will help you examine it from more than one side.</p>
          <div className='mt-10 text-white/50'>Perspective © 2026 · Better questions lead to better decisions.</div>
        </section>
      </div>
    </main>
  )
}
