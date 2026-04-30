import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/sitemap')({
  component: RouteComponent,
})

function RouteComponent() {
  const sitemapData: [string, [string, string][]][] = [
    ['Product', [
      ['Home', '/'],
      ['How It Works', '/how-it-works'],
      ['Features', '/features'],
      ['Examples', '/examples'],
      ['Pricing', '/pricing']
    ]],
    ['Company', [
      ['About', '/about'],
      ['Careers', '/careers'],
      ['Mission', '/mission'],
      ['Press', '/press'],
      ['Contact', '/contact']
    ]],
    ['Resources', [
      ['FAQ', '/faq'],
      ['Blog', '/blog'],
      ['Guides', '/guides'],
      ['Changelog', '/changelog'],
      ['Support', '/support']
    ]],
    ['Legal', [
      ['Privacy Policy', '/privacy-policy'],
      ['Terms of Service', '/terms-of-service'],
      ['Cookies', '/cookie-policy'],
      ['Security', '/security'],
      ['Sitemap', '/sitemap']
    ]]
  ]

  return (
    <main className='min-h-screen bg-[#050505] text-white overflow-hidden'>
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-57.5 h-26.25 rounded-full bg-[#4a372d]/18 blur-[160px]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.45)_100%)]' />
      </div>
      <div className='relative px-6 py-16 md:px-12 lg:px-24'>
        <section className='max-w-6xl mx-auto pt-10 text-center'>
          <div className='inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm tracking-wide text-white/70 mb-8'>Sitemap</div>
          <h1 className='text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]'>Everything, organised beautifully.</h1>
          <p className='mt-8 text-xl text-white/65 max-w-3xl mx-auto leading-9'>Explore every page across Perspective. Designed for clarity, navigation, and discoverability.</p>
        </section>
        <section className='max-w-6xl mx-auto mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {sitemapData.map(([category, items], i) => <div key={i} className='rounded-4xl border border-white/10 bg-white/3 backdrop-blur-2xl p-8 shadow-[0_25px_80px_rgba(0,0,0,0.28)]'>
            <h2 className='text-2xl font-semibold tracking-tight'>{category}</h2>
            <div className='mt-6 space-y-4'>
              {items.map(([item, url], j) => <Link
                key={j}
                to={url}
                className='block text-white/65 hover:text-white transition cursor-pointer'
              >
                {item}
              </Link>)}
            </div>
          </div>)}
        </section>
        
      </div>
    </main>
  )
}
