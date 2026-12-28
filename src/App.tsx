import { useEffect, useRef, useState, type FormEvent } from 'react'

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
] as const
type Page = (typeof pages)[number]['id']
type IconName = 'sun' | 'arrow' | 'pin' | 'clock' | 'phone' | 'mail' | 'instagram' | 'facebook' | 'menu' | 'close'

const width = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[72px]'
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.18em] text-rust'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-rust px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-espresso'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-rust px-5 py-2 text-sm font-semibold text-rust transition-colors hover:bg-rust hover:text-white'
const hours = 'Daily, 7 am–4 pm'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    sun: <><path d="M3 18h18M6 21h12M6.5 16.5a5.5 5.5 0 0 1 11 0M12 3v3M4.2 7l2.2 2.2M19.8 7l-2.2 2.2M2 12l2.4.8m17.6-.8-2.4.8" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    phone: <path d="M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-1.5 2a14 14 0 0 1-7.5-7.5L9 8 7 3Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.4 6.7h.01" /></>,
    facebook: <path d="M14 21v-8h3l.5-3H14V8c0-1 .3-2 2-2h2V3.3l-2.5-.3C12.5 3 11 4.8 11 8v2H8v3h3v8" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Botanical({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} width="154" height="126" viewBox="0 0 154 126" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 117C51 111 96 81 131 24M31 111c30 5 47 2 65-10-19-4-35-2-50 6m13-8c23 0 41-7 54-22-20 0-33 5-47 17m18-14c20-4 37-16 44-33-16 4-29 13-37 26m21-23c15-8 25-21 29-42-14 8-22 19-25 35M36 110c5-23 2-40-10-53-3 23 1 38 10 50m17-7c10-23 9-46 0-58-9 20-9 38-2 55m20-10c13-23 15-42 8-59-12 20-14 38-10 55m20-14c12-21 18-40 13-55-13 16-18 35-15 53" />
  </svg>
}

function Photo({ file, alt, className = '', wrap = '', lazy = false }: { file: string; alt: string; className?: string; wrap?: string; lazy?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative isolate overflow-hidden bg-[#e7d5ba] ${wrap}`}>
    {failed ? <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-linear-to-br from-[#f1dfc6] to-[#d8ad8b] p-5 text-center text-espresso"><Icon name="sun" size={38} /><span className="text-sm">{alt}</span></div> :
      <img className={`absolute inset-0 h-full w-full object-cover ${className}`} src={`${import.meta.env.BASE_URL}images/${file}.webp`} alt={alt} loading={lazy ? 'lazy' : 'eager'} onError={() => setFailed(true)} />}
  </div>
}

function Brand() {
  return <a href="#/" className="inline-flex min-h-11 shrink-0 items-center gap-3" aria-label="Sunday Bakehouse home">
    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-current text-rust"><Icon name="sun" size={28} /></span>
    <span><span className="block font-display text-[27px] leading-[0.95] tracking-[-0.055em]">Sunday</span><span className="mt-1 block text-xs font-bold uppercase leading-none tracking-[0.19em]">Bakehouse</span></span>
  </a>
}

function hrefFor(page: Page) {
  return page === 'home' ? '#/' : `#/${page}`
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header className="relative z-10 border-b border-line bg-cream">
    <div className={`${width} flex min-h-[82px] items-center justify-between gap-2 md:gap-5`}>
      <Brand />
      <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex lg:gap-10">
        {pages.map(({ id, label }) => <a key={id} href={hrefFor(id)} aria-current={id === page ? 'page' : undefined} className={`relative flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-rust ${id === page ? 'text-rust after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:bg-rust' : ''}`}>{label}</a>)}
      </nav>
      <a className={`${outline} max-md:ml-auto max-md:size-11 max-md:p-0`} href="#/contact" aria-label="Plan a visit"><Icon name="pin" size={17} /><span className="hidden md:inline">Plan a visit</span></a>
      <button ref={toggle} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full border border-line text-rust md:hidden"><Icon name={open ? 'close' : 'menu'} /></button>
    </div>
    <nav id="mobile-nav" hidden={!open} aria-label="Mobile navigation" onKeyDown={(event) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() } }} className="border-t border-line px-6 py-3 md:hidden">
      {pages.map(({ id, label }) => <a key={id} href={hrefFor(id)} aria-current={id === page ? 'page' : undefined} onClick={() => { setOpen(false); if (id === page) toggle.current?.focus() }} className={`flex min-h-11 items-center rounded-md px-3 text-sm font-semibold ${id === page ? 'bg-oat text-rust' : ''}`}>{label}</a>)}
    </nav>
  </header>
}

const features = [
  { file: 'pastries', title: 'Small-batch bakes', description: 'Flaky croissants, fragrant buns, and slow-fermented sourdough, baked fresh every morning.', alt: 'A tray of golden, flaky butter croissants', position: 'object-[50%_42%]' },
  { file: 'coffee', title: 'Ethically sourced coffee', description: 'Thoughtfully brewed coffee, silky lattes, and house favorites crafted with care.', alt: 'A ceramic cup of coffee with leaf-shaped latte art', position: 'object-[50%_49%]' },
  { file: 'interior', title: 'A spot to settle in', description: 'A sunny corner for catching up with a friend, getting into a good book, or just watching the world go by.', alt: 'A sunlit bakery interior with a wood counter and pendant lights', position: 'object-[50%_46%]' },
]

function Stamp() {
  return <div className="absolute -right-2 -bottom-5 hidden size-[109px] rotate-[10deg] rounded-full bg-[#ead7aa] text-[#503429] shadow-md sm:block lg:-right-5 lg:-bottom-6 lg:size-[123px]" aria-label="Small batch, made daily">
    <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 120 120">
      <defs><path id="stamp-top" d="M 23 61 A 37 37 0 0 1 97 61" /><path id="stamp-bottom" d="M 21 62 A 39 39 0 0 0 99 62" /></defs>
      <circle cx="60" cy="60" r="53" fill="none" stroke="currentColor" strokeWidth=".7" />
      <text fill="currentColor" fontSize="12" fontWeight="700" letterSpacing="1.3"><textPath href="#stamp-top" startOffset="50%" textAnchor="middle">SMALL BATCH</textPath></text>
      <text fill="currentColor" fontSize="12" fontWeight="700" letterSpacing="1.3"><textPath href="#stamp-bottom" startOffset="50%" textAnchor="middle">MADE DAILY</textPath></text>
      <path d="M43 65h34m-29 5h24M50 61a10 10 0 0 1 20 0m-10-21v5m-15 1 4 4m26-4-4 4" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  </div>
}

function Home() {
  return <>
    <section className="relative isolate overflow-hidden">
      <Botanical className="pointer-events-none absolute -bottom-5 -left-9 w-[190px] -rotate-12 text-sage/55 max-lg:hidden" />
      <div className={`${width} grid items-center gap-10 pt-12 pb-15 sm:pt-15 sm:pb-[76px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[56px] lg:pt-[59px]`}>
        <div className="relative z-1 lg:pb-1">
          <p className={`${eyebrow} flex items-center gap-2`}><Icon name="pin" size={17} /> Hoboken, New Jersey</p>
          <h1 className="mt-5 font-display text-[clamp(3.3rem,6.05vw,6rem)] leading-[0.99] tracking-[-0.057em]">Easy like <br className="hidden lg:block" /><em className="font-normal text-rust">Sunday</em> morning.</h1>
          <p className="mt-6 max-w-[425px] text-base leading-[1.75] text-muted sm:text-lg">Welcome to Sunday Bakehouse, your neighborhood spot for fresh pastries, good coffee, and slow mornings in Hoboken.</p>
          <a className={`${button} mt-7`} href="#/menu">Explore the menu <Icon name="arrow" size={18} /></a>
        </div>
        <div className="relative min-w-0 sm:mr-2 lg:mr-0">
          <Photo file="morning" alt="Fresh croissants and a cappuccino in the bakery’s morning sunlight" wrap="aspect-[1.28] rounded-tl-[65px] rounded-tr-[8px] rounded-br-[65px] rounded-bl-[8px] sm:aspect-[1.52] sm:rounded-tl-[104px] sm:rounded-br-[103px] lg:aspect-[1.49]" />
          <Stamp />
        </div>
      </div>
    </section>
    <section className="border-y border-line bg-oat bg-paper bg-blend-soft-light py-12 sm:py-[58px]">
      <div className={width}>
        <div className="text-center">
          <p className={`${eyebrow} inline-flex items-center gap-3`}><span className="h-px w-6 bg-rust/55" /> Fresh from the bakehouse <span className="h-px w-6 bg-rust/55" /></p>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.65rem)] leading-none tracking-[-0.05em]">Good things take thyme.</h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">Baked by hand, brewed with care, and shared with neighbors.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-7">
          {features.map(({ file, title, description, alt, position }) => <article key={file} className="overflow-hidden rounded-t-[22px] rounded-b-[12px] border border-line bg-cream">
            <Photo file={file} alt={alt} wrap="aspect-[1.72]" className={position} lazy />
            <div className="p-5 sm:p-6">
              <h3 className="font-display text-[26px] leading-tight tracking-[-0.03em]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    <section className={`${width} flex flex-wrap items-center justify-between gap-6 py-11 sm:py-14`}>
      <div><p className={eyebrow}>See you soon</p><h2 className="mt-2 font-display text-4xl tracking-[-0.04em]">Come on in, neighbor.</h2><p className="mt-2 text-sm text-muted">{hours} · Hoboken, New Jersey</p></div>
      <a href="#/contact" className={outline}>Plan a visit <Icon name="arrow" size={17} /></a>
    </section>
  </>
}

const menu = [
  { title: 'Hot Drinks', description: 'Something warm to wrap your hands around.', groups: [
    { title: 'Coffee', items: [['Drip Coffee', '3.75'], ['Pour-Over', '5.50'], ['Café au Lait', '4.50']] },
    { title: 'Espresso', items: [['Espresso', '3.50'], ['Cortado', '4.25'], ['Cappuccino', '4.75'], ['Vanilla Latte', '5.50']] },
    { title: 'Tea & More', items: [['Masala Chai', '5.25'], ['Matcha Latte', '5.75'], ['Herbal Tea', '4.00'], ['Hot Chocolate', '4.75']] },
  ] },
  { title: 'Cold Drinks', description: 'A little refreshment, served over ice.', groups: [
    { title: '', items: [['Cold Brew', '4.75'], ['Iced Latte', '5.50'], ['Iced Matcha', '6.00'], ['House Lemonade', '4.50']] },
  ] },
  { title: 'Pastries', description: 'Made in small batches and baked fresh daily.', groups: [
    { title: '', items: [['Butter Croissant', '4.50'], ['Cardamom Bun', '5.00'], ['Pain au Chocolat', '5.00'], ['Sourdough Loaf', '9.00'], ['Cinnamon Roll', '5.25']] },
  ] },
]

function PageIntro({ kicker, title, description }: { kicker: string; title: string; description: string }) {
  return <div className="relative isolate overflow-hidden border-b border-line bg-oat bg-paper bg-blend-soft-light py-12 text-center sm:py-16">
    <Botanical className="absolute -right-5 -bottom-7 -z-1 w-[225px] -rotate-14 text-sage/45 max-sm:hidden" />
    <div className={width}><p className={eyebrow}>{kicker}</p><h1 className="mt-3 font-display text-[clamp(3.3rem,7vw,5.6rem)] leading-none tracking-[-0.06em]">{title}</h1><p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{description}</p></div>
  </div>
}

function Menu() {
  return <>
    <PageIntro kicker="At the bakehouse" title="The Menu" description="Good coffee, crisp refreshers, and fresh bakes." />
    <div className={`${width} grid gap-6 py-10 md:grid-cols-2 lg:gap-8 lg:py-13`}>
      {menu.map(({ title, description, groups }, index) => <section key={title} className={`rounded-[24px] border border-line bg-[#fcf7ee] p-5 sm:p-8 ${index === 0 ? 'md:col-span-2' : ''}`}>
        <h2 className="font-display text-4xl leading-none tracking-[-0.04em]">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
        <div className={`mt-5 grid gap-6 ${index === 0 ? 'md:grid-cols-3 lg:gap-10' : ''}`}>
          {groups.map(group => <div key={group.title}>{group.title && <h3 className={`${eyebrow} mb-2`}>{group.title}</h3>}<dl>
            {group.items.map(([item, price]) => <div key={item} className="flex min-h-11 items-center justify-between gap-3 border-b border-dashed border-line py-2 text-sm last:border-b-0 sm:text-base"><dt>{item}</dt><dd className="shrink-0 font-semibold tabular-nums text-rust">${price}</dd></div>)}
          </dl></div>)}
        </div>
      </section>)}
      <p className="text-sm leading-relaxed text-muted md:col-span-2">Pastries are available until sold out. Please ask us about ingredients or allergens when you visit.</p>
    </div>
  </>
}

function About() {
  return <>
    <PageIntro kicker="Rooted in Hoboken" title="About Sunday" description="Two Hoboken kids, a lifelong dream, and a place for the whole neighborhood." />
    <section className={`${width} grid items-center gap-9 py-11 sm:py-15 lg:grid-cols-2 lg:gap-17`}>
      <figure>
        <Photo file="interior" alt="Cozy bakery interior with warm sunlight, small tables, and a wooden counter" wrap="aspect-[1.25] rounded-tl-[74px] rounded-tr-xl rounded-br-[74px] rounded-bl-xl" className="object-[50%_48%]" />
        <figcaption className="mt-3 text-sm text-muted">A glimpse of the warm, sunlit space we dreamed of.</figcaption>
      </figure>
      <div>
        <p className={eyebrow}>Our story</p>
        <h2 className="mt-3 font-display text-[clamp(2.35rem,4.5vw,4.2rem)] leading-[1.02] tracking-[-0.05em]">The long way back home.</h2>
        <div className="mt-5 space-y-4 text-base leading-[1.75] text-muted">
          <p>We grew up a few blocks apart in Hoboken. The best parts of those years were often the simplest: a warm pastry on the walk home, catching up with neighbors on the stoop, and Sunday mornings that nobody was in a hurry to end.</p>
          <p>As a couple, we spent years dreaming about opening a bakery together. When it was finally time to find a home for it, we knew it had to be right here, in the neighborhood that raised us.</p>
          <p>Sunday Bakehouse is our little thank-you to Hoboken. We bake in small batches, keep the coffee on, and make sure there’s room at the table for whoever walks in.</p>
        </div>
        <a className={`${button} mt-6`} href="#/contact">Come say hello <Icon name="arrow" size={18} /></a>
      </div>
    </section>
  </>
}

function MapPlaceholder() {
  return <div className="relative isolate grid min-h-[245px] place-items-center overflow-hidden rounded-[24px] border border-line bg-[#e7e8d6] p-6 text-center">
    <svg aria-hidden="true" className="absolute inset-0 -z-1 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 500 280">
      <path fill="#d1dcd9" d="M385-10h130v305H289l70-109 35-28-11-46 19-46Z" />
      <path fill="#d3dbc1" d="m37 41 95-16 13 51-94 22zm206 135 70-22 15 23-54 72-52 12z" />
      <g fill="none" stroke="#faf5e9" strokeWidth="9"><path d="M-40 59 411-29M-25 108 429 18M-8 158 423 66M10 207l379-85M30 256l308-78M42 305l267-77M25-20l84 338M87-30l88 342M152-20l87 323M222-24l85 312M290-20l61 223M354-27l36 137" /></g>
    </svg>
    <div className="grid justify-items-center gap-2 rounded-2xl border border-line bg-cream px-6 py-4 shadow-sm">
      <span className="text-rust"><Icon name="pin" size={25} /></span><span className="font-display text-2xl leading-none">Hoboken, NJ</span><span className="text-sm text-muted">Illustrative map · address to come</span>
    </div>
  </div>
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const field = 'mt-2 min-h-12 w-full rounded-xl border border-[#a89380] bg-cream px-4 py-3 text-base placeholder:text-muted'
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }
  return <>
    <PageIntro kicker="Come on over" title="Find Us" description="Stop in for a coffee, or drop us a note. We’d love to hear from you." />
    <div className={`${width} grid gap-7 py-10 lg:grid-cols-2 lg:gap-10 lg:py-13`}>
      <div className="space-y-6">
        <section className="rounded-[24px] border border-line bg-[#fcf7ee] p-6 sm:p-8">
          <h2 className="font-display text-4xl tracking-[-0.045em]">Visit the bakehouse</h2>
          <address className="mt-4 space-y-2 text-base not-italic text-muted">
            <div className="flex min-h-11 items-center gap-3"><span className="text-rust"><Icon name="pin" /></span><span>Hoboken, NJ 07030</span></div>
            <div className="flex min-h-11 items-center gap-3"><span className="text-rust"><Icon name="clock" /></span>{hours}</div>
            <a className="flex min-h-11 w-fit items-center gap-3 hover:text-rust hover:underline" href="tel:+12015550148"><span className="text-rust"><Icon name="phone" /></span>(201) 555-0148</a>
            <span className="flex min-h-11 items-center gap-3 break-all"><span className="text-rust"><Icon name="mail" /></span>hello@sundaybakehouse.com</span>
          </address>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {[{ name: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' }, { name: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' }].map(({ name, label, url }) => <a key={name} className="grid size-11 place-items-center rounded-full border border-line text-rust transition-colors hover:bg-rust hover:text-white" href={url} aria-label={`${label} platform (bakery profile not yet linked)`}><Icon name={name as IconName} /></a>)}
            <span className="ml-1 text-sm text-muted">Bakery profiles coming soon</span>
          </div>
        </section>
        <MapPlaceholder />
      </div>
      <section className="self-start rounded-[24px] border border-line bg-oat p-6 sm:p-8">
        <h2 className="font-display text-4xl tracking-[-0.045em]">Send us a note</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">Have a question about the menu or a visit? This preview form checks your entries but doesn’t send messages.</p>
        <form className="mt-6 grid gap-4" onSubmit={onSubmit} onChange={() => setSubmitted(false)}>
          <label className="text-sm font-semibold">Name<input className={field} name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label className="text-sm font-semibold">Email<input className={field} name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label className="text-sm font-semibold">Message<textarea className={`${field} min-h-32 resize-y`} name="message" placeholder="What’s on your mind?" required /></label>
          <button className={`${button} justify-self-start`} type="submit">Submit <Icon name="arrow" size={18} /></button>
          <p role="status" className={submitted ? 'rounded-xl border border-line bg-cream px-4 py-3 text-sm text-espresso' : 'sr-only'}>{submitted ? 'Your form passed validation. No message was sent in this preview.' : ''}</p>
        </form>
      </section>
    </div>
  </>
}

function Footer() {
  return <footer className="border-t border-line bg-[#e9e9d9]">
    <div className={`${width} flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-7`}>
      <Brand />
      <p className="text-sm text-muted">Website built by <a href="https://everpagestudio.com/" target="_blank" rel="noopener noreferrer">EverpageStudio</a></p>
      <a href="#/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rust hover:underline"><Icon name="clock" size={17} /> {hours}</a>
    </div>
  </footer>
}

function currentPage(): Page {
  return pages.find(({ id }) => window.location.hash === hrefFor(id))?.id ?? 'home'
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const main = useRef<HTMLElement>(null)
  const previous = useRef(page)
  useEffect(() => {
    const onHashChange = () => setPage(currentPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useEffect(() => {
    const label = pages.find(({ id }) => id === page)?.label
    document.title = page === 'home' ? 'Sunday Bakehouse | Hoboken, NJ' : `${label} | Sunday Bakehouse`
    if (previous.current !== page) {
      previous.current = page
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
  }, [page])
  const content = { home: <Home />, menu: <Menu />, about: <About />, contact: <Contact /> }
  return <div className="flex min-h-screen flex-col bg-cream bg-paper bg-blend-soft-light text-espresso">
    <a href="#main" onClick={event => { event.preventDefault(); main.current?.focus(); main.current?.scrollIntoView() }} className="sr-only z-50 rounded-lg bg-cream px-4 py-3 text-rust focus:not-sr-only focus:absolute focus:top-3 focus:left-3">Skip to content</a>
    <Header key={page} page={page} />
    <main id="main" tabIndex={-1} ref={main} className="flex-1 outline-none">{content[page]}</main>
    <Footer />
  </div>
}
