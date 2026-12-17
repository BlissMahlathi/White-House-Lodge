import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

const maps = 'https://www.google.com/maps/search/?api=1&query=Tzaneen+White+House+Lodge%2C+62+Hamawasha+farm%2C+Tzaneen'
const directions = 'https://www.google.com/maps/dir/?api=1&destination=Tzaneen+White+House+Lodge%2C+62+Hamawasha+farm%2C+Tzaneen'
const whatsapp = (message: string) => `https://wa.me/27827166100?text=${encodeURIComponent(message)}`
const generalInquiry = whatsapp("Hi Tzaneen White House Lodge! I'd like to ask about booking a stay.")

const paths = {
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  calendar: 'M7 3v4m10-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
  guests: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3.9a4 4 0 0 1 0 7.8',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  chevron: 'm6 9 6 6 6-6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  phone: 'M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z',
  bed: 'M3 5v14m18-14v14M3 10h18v6H3m3-6V7h5v3m2 0V7h5v3',
  check: 'm5 12 4 4L19 6',
  star: 'm12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z',
  whatsapp: 'M5.2 17.3 4 21l3.9-1.1A9 9 0 1 0 5.2 17.3Z M9 7.6c-.5-.5-1.3.1-1.3 1.4 0 2.5 3.8 6.4 6.5 6.4 1.2 0 1.9-.7 1.8-1.3l-2.3-1.2-.9.9c-1.6-.7-2.6-1.7-3.3-3.3l.8-.8L9 7.6Z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
} as const

function Icon({ name, className = 'size-5' }: { name: keyof typeof paths; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill={name === 'star' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Brand() {
  return <a href="#home" className="inline-flex min-h-11 items-center gap-3" aria-label="Tzaneen White House Lodge home">
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-paper">
      <svg viewBox="0 0 40 40" className="size-7.5" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 22 14-11 14 11M10 22v9h20v-9M17 31v-7h6v7M13 22h2m10 0h2M7 33h26M22 12V8h5v8" /><path d="M4 29h3m26 0h3" />
      </svg>
    </span>
    <span className="leading-none"><span className="block font-display text-[19px] font-semibold tracking-tight">White House Lodge</span><span className="mt-1.5 block text-[12px] font-bold tracking-[0.20em] uppercase">Tzaneen, Limpopo</span></span>
  </a>
}

function LodgeImage({ scene, className }: { scene: 'hero' | 'garden' | 'room'; className: string }) {
  const [failed, setFailed] = useState(false)
  const descriptions = { hero: '', garden: 'Illustrative view of a white country lodge and its garden', room: 'Illustration of a country-lodge bedroom with a garden-facing window' }
  return failed
    ? <div className={`${className} grid place-items-center bg-[#405341] text-white`}><Icon name="pin" className="size-10" /></div>
    : <img className={className} src={`${import.meta.env.BASE_URL}images/lodge-${scene}.webp`} alt={descriptions[scene]} onError={() => setFailed(true)} loading={scene === 'garden' ? 'lazy' : 'eager'} />
}

const nav = [['Home', 'home'], ['Rooms', 'rooms'], ['About', 'about'], ['Reviews', 'reviews'], ['Location', 'location']]
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-14'
const eyebrow = 'text-sm font-bold uppercase tracking-[0.23em]'
const solid = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-forest px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-leaf'
const outline = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-forest/30 px-5 py-2.5 text-sm font-bold text-forest transition-colors hover:bg-forest/10'

function dateString(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function nextDay(value: string) {
  const date = new Date(`${value}T12:00:00`)
  date.setDate(date.getDate() + 1)
  return dateString(date)
}

function readableDate(value: string) {
  return new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${value}T12:00:00`))
}

function BookingForm({ roomInquiry = false }: { roomInquiry?: boolean }) {
  const today = dateString(new Date())
  const [arrival, setArrival] = useState(today)
  const [departure, setDeparture] = useState(() => nextDay(today))
  const [guests, setGuests] = useState('2')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const guestCount = guests === '6+' ? '6 or more guests' : `${guests} ${guests === '1' ? 'guest' : 'guests'}`
    const question = roomInquiry ? 'Which rooms are available for my stay? Could you please share the rates and bed arrangements?' : 'Could you please confirm availability and the price for my stay?'
    window.location.assign(whatsapp(`Hi Tzaneen White House Lodge! ${question}\n\nCheck-in: ${readableDate(arrival)}\nCheck-out: ${readableDate(departure)}\nGuests: ${guestCount}\n\nThank you!`))
  }

  return <div id={roomInquiry ? 'rooms/booking' : 'booking'} className={`${wrap} relative z-10 scroll-mt-6 ${roomInquiry ? '' : '-mt-12'}`}>
    <div className="rounded-lg border border-[#d6d8c9] bg-white px-5 py-5 shadow-[0_18px_50px_#17301f28] sm:px-7 lg:px-8">
      <form onSubmit={submit} className="grid gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.78fr_1.32fr] lg:items-end lg:gap-x-6" aria-label="Check availability on WhatsApp">
        {[
          { label: 'Check-in', value: arrival, min: today, change: (date: string) => { setArrival(date); if (date && departure <= date) setDeparture(nextDay(date)) } },
          { label: 'Check-out', value: departure, min: arrival ? nextDay(arrival) : nextDay(today), change: setDeparture },
        ].map(field => <label key={field.label} className="grid min-w-0 gap-1.5 text-sm font-bold">
          {field.label}
          <span className="relative flex min-h-12 items-center rounded-md border border-line bg-[#fbfaf6]">
            <Icon name="calendar" className="pointer-events-none absolute left-3 size-4.5 text-leaf" />
            <input className="min-h-12 w-full min-w-0 cursor-pointer rounded-md bg-transparent pr-2 pl-10 text-sm font-medium text-ink" type="date" required min={field.min} value={field.value} onChange={event => field.change(event.target.value)} />
          </span>
        </label>)}
        <label className="grid min-w-0 gap-1.5 text-sm font-bold">
          Guests
          <span className="relative flex min-h-12 items-center rounded-md border border-line bg-[#fbfaf6]">
            <Icon name="guests" className="pointer-events-none absolute left-3 size-4.5 text-leaf" />
            <select className="min-h-12 w-full cursor-pointer appearance-none rounded-md bg-transparent pr-8 pl-10 text-sm font-medium text-ink" value={guests} onChange={event => setGuests(event.target.value)}>
              {['1', '2', '3', '4', '5', '6+'].map(count => <option key={count} value={count}>{count} {count === '1' ? 'guest' : 'guests'}</option>)}
            </select>
            <Icon name="chevron" className="pointer-events-none absolute right-3 size-4 text-leaf" />
          </span>
        </label>
        <button className={`${solid} cursor-pointer self-end px-3`} type="submit"><Icon name="whatsapp" /> Check availability</button>
        <p className="text-sm text-muted sm:col-span-2 lg:col-span-4">Opens WhatsApp with your stay details. The lodge will confirm availability and price.</p>
      </form>
    </div>
  </div>
}

const roomTypes = [
  {
    name: 'Double Room',
    bestFor: 'Couples or solo travellers',
    setup: 'One double bed',
    features: ['Private bathroom', 'Fresh linen and towels', 'Bedside storage', 'Garden-facing option'],
  },
  {
    name: 'Twin Room',
    bestFor: 'Friends or colleagues',
    setup: 'Two single beds',
    features: ['Private bathroom', 'Fresh linen and towels', 'Individual bed space', 'Bed and seating area'],
  },
  {
    name: 'Family or Group Room',
    bestFor: 'Families or small groups',
    setup: 'Bed layout confirmed on request',
    features: ['Flexible sleeping arrangement', 'Private bathroom', 'Extra storage and space', 'Availability confirmed directly'],
  },
]

const offers = [
  { name: 'Agoda', price: 'R 697', href: 'https://www.agoda.com/search?text=Tzaneen%20White%20House%20Lodge' },
  { name: 'Bluepillow', price: 'R 694', href: 'https://za.bluepillow.com/' },
]

function RoomsPage() {
  return <main id="rooms/main" tabIndex={-1}>
    <section aria-labelledby="rooms-title" className="border-y border-line bg-[#efeee4]">
      <div className={`${wrap} grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-16`}>
        <div>
          <a href="#home" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline"><Icon name="arrow" className="size-4 rotate-180" /> Back to the lodge</a>
          <p className={`${eyebrow} mb-3 text-leaf`}>Stay in Tzaneen</p>
          <h1 id="rooms-title" className="font-display text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl lg:text-7xl">Rooms at<br className="hidden lg:block" /> the lodge</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">Planning a night in Tzaneen? Send your dates and guest count to find out which rooms are available and what they cost.</p>
          <a href="#rooms/booking" className={`${solid} mt-6`}><Icon name="whatsapp" /> Ask about rooms</a>
        </div>
        <figure className="relative overflow-hidden rounded-lg bg-forest">
          <LodgeImage scene="room" className="aspect-[1.5] w-full object-cover" />
          <figcaption className="absolute right-3 bottom-3 rounded bg-forest px-2 py-1 text-xs font-semibold text-white">Illustrative room image</figcaption>
        </figure>
      </div>
    </section>
    <section aria-labelledby="room-types-title" className="py-12 sm:py-16">
      <div className={`${wrap}`}>
        <div className="mb-7 max-w-2xl">
          <p className={`${eyebrow} mb-2 text-leaf`}>Choose your room style</p>
          <h2 id="room-types-title" className="font-display text-3xl font-medium sm:text-4xl">Find the right space for your stay</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">Room layouts and exact furnishings vary. Send an inquiry so the lodge can confirm the available room, bed arrangement and features for your dates.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {roomTypes.map(room => {
            const roomInquiry = whatsapp(`Hi Tzaneen White House Lodge! I'm interested in the ${room.name}. Please tell me about availability, bed setup, inside features and price.`)
            return <article key={room.name} className="flex min-h-97.5 flex-col border border-[#d6d8c9] bg-[#fbfaf6] p-5 sm:p-6">
              <div className="grid size-12 place-items-center border border-[#c6cbb7] bg-paper text-forest"><Icon name="bed" className="size-6" /></div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-leaf">{room.bestFor}</p>
              <h3 className="mt-2 font-display text-3xl font-medium text-ink">{room.name}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm font-bold text-forest"><Icon name="bed" className="size-4" /> {room.setup}</p>
              <ul className="mt-5 grid gap-2.5 text-sm text-muted">
                {room.features.map(feature => <li key={feature} className="flex items-start gap-2"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-leaf" /> {feature}</li>)}
              </ul>
              <a href={roomInquiry} target="_blank" rel="noreferrer" className={`${outline} mt-auto w-full`}><Icon name="whatsapp" /> Ask about this room</a>
            </article>
          })}
        </div>
      </div>
    </section>
    <section aria-labelledby="room-booking-title" className="py-12 sm:py-16">
      <div className={`${wrap} mb-6`}>
        <p className={`${eyebrow} mb-2 text-leaf`}>Book direct</p>
        <h2 id="room-booking-title" className="font-display text-3xl font-medium sm:text-4xl">Check room availability</h2>
      </div>
      <BookingForm roomInquiry />
      <div className={`${wrap} mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted`}>
        <span className="inline-flex items-center gap-2"><Icon name="clock" className="size-4" /> Check-in: 14:00</span>
        <span className="inline-flex items-center gap-2"><Icon name="clock" className="size-4" /> Check-out: 10:00</span>
      </div>
    </section>
  </main>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [hash, setHash] = useState(() => window.location.hash)
  const rooms = hash === '#rooms' || hash.startsWith('#rooms/')
  const bookingHref = rooms ? '#rooms/booking' : '#booking'

  useEffect(() => {
    const onHashChange = () => { setHash(window.location.hash); setMenu(false) }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = rooms ? 'Rooms | Tzaneen White House Lodge' : 'Tzaneen White House Lodge | Book on WhatsApp'
    if (hash === '#rooms') {
      document.getElementById('rooms/main')?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    } else if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    }
  }, [hash, rooms])

  return <div id="home">
    <a href={rooms ? '#rooms/main' : '#main'} className="sr-only z-50 bg-white p-3 focus:not-sr-only focus:absolute">Skip to content</a>
    <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/95 backdrop-blur-md">
      <div className={`${wrap} flex min-h-19.5 items-center justify-between gap-5`}>
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-4 md:flex lg:gap-8">
          {nav.map(([label, id]) => <a key={id} aria-current={rooms && id === 'rooms' ? 'page' : undefined} className="inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline aria-[current=page]:underline" href={`#${id}`}>{label}</a>)}
        </nav>
        <a href={bookingHref} className={`${solid} hidden md:inline-flex`}><Icon name="whatsapp" className="size-4.75" /> Book on WhatsApp</a>
        <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-md border border-forest/25 md:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
      {menu && <nav id="mobile-menu" aria-label="Mobile navigation" className="absolute inset-x-0 top-full grid gap-1 border-t border-line bg-paper p-5 shadow-lg md:hidden">
        {nav.map(([label, id]) => <a key={id} aria-current={rooms && id === 'rooms' ? 'page' : undefined} className="flex min-h-11 items-center rounded px-3 text-sm font-semibold hover:bg-forest/10 aria-[current=page]:bg-forest/10" href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
        <a className={solid} href={bookingHref} onClick={() => setMenu(false)}><Icon name="whatsapp" /> Book on WhatsApp</a>
      </nav>}
    </header>

    {rooms ? <RoomsPage /> : <main id="main">
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-142.5 items-center justify-center overflow-hidden bg-forest px-5 pt-10 pb-24 text-center text-white sm:min-h-152.5 sm:pt-12">
        <LodgeImage scene="hero" className="absolute inset-0 -z-20 size-full object-cover object-[center_58%] scale-[1.02]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#102319ba_0%,#1831248f_48%,#102319b3_100%),linear-gradient(180deg,#10231966_0%,#1023192e_55%,#1023199c_100%)]" />
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 border-y border-white/45 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#fffdf7]"><Icon name="pin" className="size-4" /> Tzaneen, Limpopo</p>
          <h1 id="hero-title" className="font-display text-[clamp(3.25rem,8vw,6.25rem)] leading-[0.96] font-medium tracking-normal text-balance drop-shadow-[0_3px_24px_#10231966]">Tzaneen White<br className="hidden sm:block" /> House Lodge</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#fffdf7] sm:text-xl">A peaceful country stay in the heart of Limpopo.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#booking" className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-[#e8ead9] px-6 py-3 text-sm font-bold text-forest transition-colors hover:bg-white"><Icon name="whatsapp" /> Book on WhatsApp</a>
            <a href="#about" className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-white/65 bg-[#203528a8] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-forest">Explore the lodge <Icon name="arrow" className="size-4" /></a>
          </div>
        </div>
      </section>

      <BookingForm />

      <section id="about" className={`${wrap} grid scroll-mt-8 items-center gap-9 py-16 sm:py-20 lg:grid-cols-[0.94fr_1.06fr] lg:gap-20 lg:py-24`} aria-labelledby="about-title">
        <div>
          <p className={`${eyebrow} mb-4 text-leaf`}>Welcome to the lodge</p>
          <h2 id="about-title" className="font-display text-4xl leading-[1.1] font-medium tracking-tight sm:text-[3.25rem]">A slower pace, <br className="hidden sm:block" /><em>the Tzaneen way.</em></h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">Take a break in the green hills of Limpopo. Set on Hamawasha Farm, White House Lodge makes a quiet base for exploring Tzaneen or taking a night off on your way through.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#rooms" className={solid}>Explore rooms <Icon name="arrow" className="size-4" /></a>
            <a href={directions} target="_blank" rel="noreferrer" className={outline}><Icon name="pin" className="size-4.5" /> Get directions</a>
          </div>
        </div>
        <figure className="relative overflow-hidden rounded-lg bg-forest">
          <LodgeImage scene="garden" className="aspect-[1.48] w-full object-cover object-center" />
          <figcaption className="absolute right-3 bottom-3 rounded bg-forest px-2 py-1 text-xs font-semibold text-white">Illustrative imagery</figcaption>
        </figure>
      </section>

      <section id="reviews" className="scroll-mt-8 border-y border-[#d8dacb] bg-[#efeee4]">
        <div className={`${wrap} grid items-center gap-7 py-12 sm:grid-cols-[auto_1fr_auto] sm:py-14`}>
          <div className="grid size-20 place-items-center border border-[#c6cbb7] bg-paper font-display text-3xl font-semibold text-forest">4.6</div>
          <div>
            <p className={`${eyebrow} text-leaf`}>Guest reviews</p>
            <h2 className="mt-2 font-display text-3xl font-medium sm:text-4xl">A stay guests remember</h2>
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-muted"><span className="flex text-[#8a5924]" aria-label="5 out of 5 stars"><Icon name="star" className="size-4" /><Icon name="star" className="size-4" /><Icon name="star" className="size-4" /><Icon name="star" className="size-4" /><Icon name="star" className="size-4" /></span> 129 Google reviews</p>
          </div>
          <a href={maps} target="_blank" rel="noreferrer" className={`${outline} justify-self-start`}>Read reviews on Google <Icon name="arrow" className="size-4" /></a>
        </div>
      </section>

      <section id="location" className={`${wrap} grid scroll-mt-8 gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <p className={`${eyebrow} text-leaf`}>Location & contact</p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight">Find the lodge</h2>
          <dl className="mt-6 grid gap-4 text-base text-muted">
            <div className="flex items-start gap-3"><Icon name="pin" className="mt-0.5 size-5 shrink-0 text-leaf" /><div><dt className="font-bold text-ink">Address</dt><dd>62 Hamawasha farm, Tzaneen, 0850</dd><dd>Plus Code: 554P+V7 Tzaneen</dd></div></div>
            <div className="flex items-center gap-3"><Icon name="phone" className="size-5 shrink-0 text-leaf" /><div><dt className="sr-only">Phone</dt><dd><a className="inline-flex min-h-11 items-center font-bold text-forest underline underline-offset-4" href="tel:+27827166100">082 716 6100</a></dd></div></div>
            <div className="flex items-start gap-3"><Icon name="clock" className="mt-0.5 size-5 shrink-0 text-leaf" /><div><dt className="font-bold text-ink">Arrival & departure</dt><dd>Check-in: 14:00 · Check-out: 10:00</dd></div></div>
          </dl>
          <a href={directions} target="_blank" rel="noreferrer" className={`${solid} mt-7`}>Get directions <Icon name="arrow" className="size-4" /></a>
        </div>
        <div id="prices" className="scroll-mt-8 rounded-lg border border-[#d6d8c9] bg-[#fbfaf6] p-5 sm:p-8">
          <p className={`${eyebrow} text-leaf`}>Other booking options</p>
          <h2 className="mt-3 font-display text-3xl font-medium">Compare prices</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">Example rates from the supplied listing, not live quotes. Check each provider for current prices, availability and cancellation terms.</p>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {offers.map(offer => <li key={offer.name}><a href={offer.href} target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-between gap-3 px-1 text-sm font-bold text-forest hover:underline"><span>{offer.name}</span><span className="flex items-center gap-3">{offer.price} <Icon name="arrow" className="size-4" /></span></a></li>)}
          </ul>
          <a className={`${outline} mt-6`} href={generalInquiry}><Icon name="whatsapp" /> Ask the lodge directly</a>
        </div>
      </section>
    </main>}

    <footer className="bg-forest text-paper">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-8`}>
        <Brand />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2"><a className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline" href="#prices">Compare prices</a><a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline" href={generalInquiry}><Icon name="whatsapp" /> WhatsApp us</a></div>
      </div>
    </footer>
  </div>
}

