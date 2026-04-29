import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cookie-policy')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='min-h-screen bg-[#050505] text-white'>
<div className='max-w-5xl mx-auto px-6 md:px-10 py-16'>
<header className='border-b border-white/10 pb-10'>
<p className='text-white/50 text-sm tracking-[0.2em] uppercase'>Legal</p>
<h1 className='mt-4 text-5xl md:text-7xl font-semibold tracking-tight'>Cookie Policy</h1>
<p className='mt-6 text-xl text-white/70 leading-9'>Effective Date: 2026-01-01 · Last Updated: 2026-01-01</p>
<p className='mt-6 text-lg text-white/75 leading-9'>This Cookie Policy explains how Perspective uses cookies and similar technologies when you visit or use our website and services.</p>
</header>
<section className='py-10 space-y-8 text-lg leading-9 text-white/80'>
<div><h2 className='text-3xl font-semibold text-white mb-4'>1. What Are Cookies?</h2><p>Cookies are small text files placed on your device by websites and online services. They help websites remember information about your visit, maintain sessions, improve security, and support functionality.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>2. How Perspective Uses Cookies</h2><p>Perspective uses cookies and similar technologies primarily for essential product functionality, especially secure authentication and session continuity.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>3. Authentication Cookies (Clerk)</h2><p>Perspective uses Clerk for sign up, sign in, and account sessions. Clerk may place cookies, tokens, or similar storage items to:</p><ul className='mt-4 list-disc pl-8 space-y-2'><li>Keep you signed in between page visits</li><li>Verify your identity after login</li><li>Protect sessions from misuse</li><li>Support logout and account switching</li><li>Help detect suspicious authentication activity</li></ul><p className='mt-4'>These cookies are generally necessary for core account functionality.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>4. Analytics Cookies</h2><p>Perspective is not currently using analytics cookies such as product analytics trackers from PostHog or similar tools. If analytics tools are introduced in the future, this policy will be updated before or when those tools are enabled.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>5. Advertising Cookies</h2><p>Perspective does not currently use advertising cookies for behavioural ad targeting.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>6. Third-Party Cookies</h2><p>Integrated providers such as Clerk may use their own cookies or storage mechanisms as part of authentication flows. Those technologies may be governed by their own policies. Clerk Privacy Policy: https://clerk.com/legal/privacy</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>7. Similar Technologies</h2><p>In addition to cookies, browsers and applications may use local storage, session storage, tokens, or similar mechanisms to preserve secure sessions and preferences.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>8. Your Choices</h2><p>You can usually control cookies through browser settings. You may block or delete cookies, but doing so may affect login functionality, account sessions, or other essential features.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>9. Consent</h2><p>Where required by law, Perspective may request consent before using non-essential cookies. Essential authentication cookies may still be used where necessary to provide secure account access.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>10. Future Changes</h2><p>If Perspective adds analytics, preferences, personalisation, payments, or other tools that use cookies, this Cookie Policy will be updated to reflect those changes clearly.</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>11. Contact</h2><p>Questions regarding cookies or tracking technologies may be sent to privacy@perspective.ai</p></div>
<div><h2 className='text-3xl font-semibold text-white mb-4'>Summary</h2><p>Right now, cookies are mainly used so login works securely through Clerk. We are not currently using analytics or advertising trackers.</p></div>
</section>
</div>
</main>
  )
}
