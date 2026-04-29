import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/disclaimer')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='min-h-screen bg-[#050505] text-white'>
      <div className='max-w-5xl mx-auto px-6 md:px-10 py-16'>
        <header className='border-b border-white/10 pb-10'>
          <p className='text-white/50 text-sm tracking-[0.2em] uppercase'>Legal</p>
          <h1 className='mt-4 text-5xl md:text-7xl font-semibold tracking-tight'>Disclaimer</h1>
          <p className='mt-6 text-xl text-white/70 leading-9'>Effective Date: 2026-01-01 · Last Updated: 2026-01-01</p>
          <p className='mt-6 text-lg text-white/75 leading-9'>This Disclaimer governs your use of Perspective. By using this service, you acknowledge and agree to the limitations outlined below.</p>
        </header>

        <section className='py-10 space-y-10 text-lg leading-9 text-white/80'>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>1. AI-Generated Content</h2>
            <p>Perspective provides responses generated using artificial intelligence systems. These responses are created based on patterns, probabilities, and available data, and are not guaranteed to be accurate, complete, or up-to-date.</p>
            <p className='mt-4'>AI outputs may contain errors, omissions, or unintended bias. You should independently verify any information before relying on it.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>2. No Professional Advice</h2>
            <p>Perspective is not a substitute for professional advice. The content provided through the service does not constitute:</p>
            <ul className='mt-4 list-disc pl-8 space-y-2'>
              <li>Legal advice</li>
              <li>Medical advice</li>
              <li>Financial or investment advice</li>
              <li>Psychological or counselling advice</li>
              <li>Emergency or safety guidance</li>
            </ul>
            <p className='mt-4'>Always consult a qualified professional for decisions involving significant risk.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>3. Decision Responsibility</h2>
            <p>All decisions made based on information from Perspective are solely your responsibility. Perspective is a tool for exploration and structured thinking, not a decision-making authority.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>4. Bias and Interpretation</h2>
            <p>While Perspective is designed to reduce bias and present multiple viewpoints, no system can guarantee complete neutrality. Outputs may still reflect limitations of training data or interpretation models.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>5. External Services</h2>
            <p>Perspective relies on third-party services such as authentication providers and AI infrastructure. We do not control these services and are not responsible for their performance, accuracy, or data handling practices.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>6. Availability and Reliability</h2>
            <p>The service is provided on an "as is" and "as available" basis. We do not guarantee uninterrupted access, error-free operation, or continuous availability.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>7. Limitation of Liability</h2>
            <p>To the fullest extent permitted by law, Perspective and its operators shall not be liable for any loss, damage, or consequence arising from:</p>
            <ul className='mt-4 list-disc pl-8 space-y-2'>
              <li>Reliance on AI-generated outputs</li>
              <li>Errors or inaccuracies in responses</li>
              <li>Service interruptions or downtime</li>
              <li>Third-party service failures</li>
              <li>User decisions or actions</li>
            </ul>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>8. User Responsibility</h2>
            <p>You are responsible for how you use Perspective. You should not rely on the service for high-risk decisions without proper validation.</p>
          </div>
          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>9. Changes to Disclaimer</h2>
            <p>This Disclaimer may be updated periodically. Continued use of the service after updates constitutes acceptance of the revised terms where permitted by law.</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>10. Contact</h2>
            <p>For questions regarding this Disclaimer, contact: legal@perspective.ai</p>
          </div>

          <div>
            <h2 className='text-3xl font-semibold text-white mb-4'>Plain English Summary</h2>
            <p>Perspective helps you think better, not decide for you. AI can be wrong. Always verify important information and never rely on it for critical decisions without expert advice.</p>
          </div>

        </section>
      </div>
    </main>
  )
}
