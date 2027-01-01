// Written sections of the Pawffy case study, styled like its slides: orange label, two-tone
// headline, grey text on the right, charcoal cards. Every fact is from Aman: see my-site/experience.md.
// Sizes use cqw so the sections scale with the slide column, as the slide images do.
const files = import.meta.glob('../assets/case-studies-story/pawffy/*.webp', { eager: true, import: 'default' })
const img = (name) => files[`../assets/case-studies-story/pawffy/${name}.webp`]

const card = 'relative overflow-hidden rounded-[clamp(16px,2cqw,28px)] bg-[#1B1B1B]'
const body = 'text-[clamp(15px,1.55cqw,18px)] leading-[1.6] text-pretty text-[#A3A3A3]'
const label = 'text-[clamp(11px,1.1cqw,13px)] uppercase tracking-[0.01em] text-[#F35422]'

function Section({ tag, title, accent, text, tone = 'bg-black', children }) {
  return (
    <section className={`@container ${tone} font-sans text-white`}>
      <div className="px-[clamp(8px,6.25cqw,80px)] py-[clamp(56px,7cqw,96px)]">
        <p className={label}>{tag}</p>
        <div className="mt-5 grid gap-6 @2xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] @2xl:gap-[6cqw]">
          <h2 className="font-medium text-[clamp(30px,4.6cqw,54px)] leading-[1.08] tracking-[-0.015em]">
            {title} <span className="block text-[#F35422]">{accent}</span>
          </h2>
          <div className={`${body} space-y-4 @2xl:pt-2`}>
            {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}

function Phone({ screen, alt = '', className = '' }) {
  return (
    <div className={`relative aspect-[402/874] overflow-hidden rounded-[13%/6%] bg-black p-[2.2%] ring-1 ring-white/25 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ${className}`}>
      <img src={img(screen)} alt={alt} width="560" height="1218" loading="lazy" decoding="async" className="block h-full w-full rounded-[11.5%/5.2%] object-cover object-top" />
    </div>
  )
}

const Star = ({ className }) => (
  <svg viewBox="0 0 56 56" aria-hidden="true" className={className}>
    <path fill="currentColor" d="M27.0029 0.856941C27.168 -0.285651 28.8172 -0.285645 28.9823 0.856947L31.3932 17.5365C31.5017 18.2873 32.374 18.6486 32.9816 18.1944L46.4806 8.10496C47.4053 7.41381 48.5714 8.57992 47.8802 9.50463L37.7908 23.0036C37.3366 23.6112 37.6979 24.4835 38.4487 24.592L55.1283 27.0029C56.2708 27.168 56.2708 28.8172 55.1282 28.9823L38.4487 31.3932C37.6979 31.5017 37.3366 32.374 37.7908 32.9816L47.8802 46.4806C48.5714 47.4053 47.4053 48.5714 46.4806 47.8802L32.9816 37.7908C32.374 37.3366 31.5017 37.6979 31.3932 38.4487L28.9823 55.1283C28.8172 56.2708 27.168 56.2708 27.0029 55.1282L24.592 38.4487C24.4835 37.6979 23.6112 37.3366 23.0036 37.7908L9.50462 47.8802C8.57991 48.5714 7.41381 47.4053 8.10496 46.4806L18.1944 32.9816C18.6486 32.374 18.2873 31.5017 17.5365 31.3932L0.856941 28.9823C-0.285651 28.8172 -0.285645 27.168 0.856947 27.0029L17.5365 24.592C18.2873 24.4835 18.6486 23.6112 18.1944 23.0036L8.10496 9.50463C7.41381 8.57991 8.57992 7.41381 9.50463 8.10496L23.0036 18.1944C23.6112 18.6486 24.4835 18.2873 24.592 17.5365L27.0029 0.856941Z" />
  </svg>
)

// The halftone dots behind the pets in the app, fading out from the middle.
const halftone = {
  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1.4px)',
  backgroundSize: '8px 8px',
  maskImage: 'radial-gradient(ellipse 65% 70% at 50% 55%, #000 10%, transparent 75%)',
}

function Start() {
  return (
    <Section
      tone="bg-[#111111]"
      tag="The starting point"
      title="Half finished screens."
      accent="A fresh start."
      text={[
        'Pawffy is a pet care app that connects pet owners with vets, groomers, walkers and trainers, and helps people adopt. When the client came to me, some screens already existed, but the layout and visual direction weren\u2019t what they wanted. Most of the flow was half finished, and nothing covered what happens when something goes wrong.',
        'I took what context I could from those screens and started the design from scratch.',
      ]}
    >
      <div className={`${card} mt-[clamp(36px,5cqw,64px)] aspect-[4/3] @2xl:aspect-[16/9] bg-gradient-to-b from-[#3A3A3A] to-black`}>
        <div className="absolute inset-0" style={halftone} />
        <div className="absolute inset-x-[7%] top-[13%] flex items-start justify-center gap-[3%]">
          <Phone screen="explore" alt="Pawffy search screen for pet owners, listing nearby pet sitters" className="mt-[11%] w-[28%]" />
          <Phone screen="onboard" alt="Pawffy welcome screen with a ginger cat and the words Adopt love, adopt friend" className="w-[32%]" />
          <Phone screen="vrequest" alt="Pawffy requests screen for care providers, with buttons to accept or reject a booking" className="mt-[11%] w-[28%]" />
        </div>
      </div>
    </Section>
  )
}

const flows = [
  {
    side: 'Pet owners',
    line: 'Find care and book it.',
    steps: [
      ['explore', 'Search', 'Search screen listing nearby providers'],
      ['service', 'Service', 'Choosing a vet service and seeing its price'],
      ['vetdark', 'Details', 'Adding the pet\u2019s symptoms to a vet booking'],
      ['confirm', 'Booked', 'Booking confirmed screen'],
    ],
  },
  {
    side: 'Care providers',
    line: 'Accept a job and finish it.',
    steps: [
      ['vrequest', 'Request', 'New booking requests to accept or reject'],
      ['vappt', 'Details', 'Walk details with the owner\u2019s note'],
      ['vwalk', 'In progress', 'A walk in progress with a timer and live map'],
      ['vdone', 'Completed', 'Completed walk in the requests list'],
    ],
  },
]

function Flows() {
  return (
    <Section
      tag="User flows"
      title="Map the paths."
      accent="Then design the pages."
      text={[
        'I mapped the user flows first. Pawffy has five user roles across two sides: pet owners looking for care, and the people who provide it. Each role needed a complete path through the app before I designed any pages.',
      ]}
    >
      <div className="mt-[clamp(36px,5cqw,64px)] space-y-[clamp(14px,1.6cqw,20px)]">
        {flows.map(({ side, line, steps }) => (
          <div key={side} className={`${card} p-[clamp(18px,3.4cqw,44px)]`}>
            <p className={label}>{side}</p>
            <h3 className="mt-2 text-[clamp(20px,2.3cqw,28px)] leading-tight">{line}</h3>
            <ol className="mt-[clamp(20px,3cqw,36px)] grid grid-cols-2 gap-x-[5%] gap-y-8 @2xl:grid-cols-4">
              {steps.map(([screen, name, alt], i) => (
                <li key={screen}>
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#F35422] text-[12px] font-semibold text-black tabular-nums">{i + 1}</span>
                    <span className="whitespace-nowrap text-[clamp(13px,1.3cqw,15px)]">{name}</span>
                    {i < steps.length - 1 && <span aria-hidden="true" className="h-px flex-1 bg-[#F35422]" />}
                  </div>
                  <Phone screen={screen} alt={alt} />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Look() {
  const text = 'relative text-pretty text-[clamp(15px,1.55cqw,18px)] leading-[1.5]'
  return (
    <Section
      tag="The new look"
      title="Warm and comforting."
      accent="Full of energy."
      text={[
        'Charcoal and white complete the palette, and the typefaces are Clash Display and Inter. Orange also marks the main actions, such as the button that moves a booking forward. I designed the app in light and dark mode.',
      ]}
    >
      <div className="mt-[clamp(36px,5cqw,64px)] grid gap-[clamp(14px,1.6cqw,20px)] @2xl:grid-cols-2">
        <div className={`${card} flex min-h-[clamp(260px,34cqw,400px)] flex-col justify-between bg-[#F35422]! p-[clamp(20px,3cqw,36px)] text-black`}>
          <Star className="absolute -right-[10%] -top-[22%] w-[52%] text-black" />
          <p className="relative text-[clamp(11px,1.1cqw,13px)] uppercase">Colour</p>
          <p className={`${text} max-w-[24em] font-medium`}>
            I chose bright orange because it feels warm and comforting, with some enthusiasm in it too. Black makes it stand out even more.
          </p>
        </div>
        <div className={`${card} flex min-h-[clamp(260px,34cqw,400px)] flex-col justify-between p-[clamp(20px,3cqw,36px)]`}>
          <p className={label}>Type</p>
          <p aria-hidden="true" className="my-6 font-clash font-semibold uppercase text-[clamp(44px,7.4cqw,88px)] leading-[0.9] tracking-[-0.02em]">
            Adopt <span className="whitespace-nowrap">love,<Star className="mb-[0.1em] ml-[0.1em] inline-block w-[0.6em] text-[#F35422]" /></span>
          </p>
          <p className={`${text} text-[#A3A3A3]`}>The big, bold type carries the same energy as having a healthy pet.</p>
        </div>
        <div className={`${card} bg-gradient-to-b from-[#333333] to-[#161616] @2xl:col-span-2 @2xl:min-h-[44cqw]`}>
          <div className="absolute inset-y-0 right-0 w-full @2xl:w-[62%]" style={halftone} />
          <div className="relative flex flex-col justify-between gap-6 p-[clamp(20px,3cqw,36px)] @2xl:absolute @2xl:inset-y-0 @2xl:left-0 @2xl:w-[42%]">
            <p className={label}>Photos</p>
            <p className={`${text} text-[#C4C4C4]`}>
              The cut-out animal photos are there because pet owners can relate to them. I wanted people to feel attached to the app and safe using it.
            </p>
          </div>
          <img src={img('pets')} alt="Cut-out photo of a border collie and a grey cat from the Pawffy welcome screen" loading="lazy" decoding="async" className="relative mx-auto block w-[88%] @2xl:absolute @2xl:bottom-0 @2xl:right-[3%] @2xl:h-[88%] @2xl:w-auto" />
        </div>
      </div>
    </Section>
  )
}

const questions = [
  ['vet', 'Vet', 'Symptoms, and when they started.'],
  ['groom', 'Groomer', 'Style, requests and add-ons.'],
  ['walk', 'Walker', 'Walk style, route and breaks.'],
  ['train', 'Trainer', 'Approach, location and pace.'],
  ['adopt', 'Adoption', 'Home, yard and other pets.'],
]

const vetSteps = [
  'Choose the type of appointment and see its price',
  'Pick a date and time',
  'Select a saved pet, or add a new one',
  'Say why you\u2019re visiting, which symptoms the pet has and when they started',
  'Check the details before you pay',
]

function Booking() {
  return (
    <Section
      tone="bg-[#111111]"
      tag="Booking"
      title="The hardest part:"
      accent="asking the right questions."
      text={[
        'A walk, a grooming session and a vet visit don\u2019t need the same details. At first I didn\u2019t know what each service had to ask for, so I studied other apps and used AI to help with the research.',
        'I designed separate booking flows for vets, groomers, walkers, trainers and adoption.',
      ]}
    >
      <div className="mt-[clamp(36px,5cqw,64px)] grid gap-[clamp(14px,1.6cqw,20px)] @2xl:grid-cols-6">
        {questions.map(([name, who, asks], i) => (
          <figure key={name} className={`${card} flex flex-col ${i < 2 ? '@2xl:col-span-3' : '@2xl:col-span-2'}`}>
            <figcaption className="p-[clamp(18px,2.4cqw,30px)]">
              <p className={label}>{who}</p>
              <p className="mt-2 text-[clamp(18px,1.9cqw,24px)] leading-tight">{asks}</p>
            </figcaption>
            <div className={`mx-auto mt-auto w-[84%] overflow-hidden rounded-t-[clamp(14px,1.8cqw,24px)] bg-white pt-[4%] ${i < 2 ? 'aspect-[10/8]' : 'aspect-[10/10]'}`}>
              <img src={img(`ask-${name}`)} alt={`${who} booking form in the Pawffy app`} width="720" height="788" loading="lazy" decoding="async" className="block w-full" />
            </div>
          </figure>
        ))}
      </div>
      <div className="mt-[clamp(40px,5cqw,64px)] grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] @2xl:gap-[6cqw]">
        <h3 className="text-[clamp(22px,2.6cqw,32px)] leading-[1.2]">The vet booking goes <span className="text-[#F35422]">one decision at a time.</span></h3>
        <div>
          <ol className="border-t border-white/15">
            {vetSteps.map((step, i) => (
              <li key={step} className="flex gap-5 border-b border-white/15 py-3.5 text-[clamp(15px,1.55cqw,18px)] leading-[1.45]">
                <span className="w-4 shrink-0 text-[#F35422] tabular-nums">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className={`${body} mt-6`}>The vet gets the symptoms before the appointment, and the owner can go back and edit the details before paying.</p>
        </div>
      </div>
    </Section>
  )
}

const stats = [
  ['8', 'weeks'],
  ['Nearly 200', 'phone screens, including light and dark versions'],
  ['40+', 'components in the Figma design system'],
]

const wall = [
  ['home', 'vet', 'vappt'],
  ['vrequest', 'onboard', 'groom'],
  ['service', 'vwalk', 'explore'],
  ['confirm', 'vdone', 'vetdark'],
]

function Delivered() {
  return (
    <Section
      tag="What I delivered"
      title="Eight weeks."
      accent="Both sides of the app."
      text={[
        'I designed the logo, the visual identity and both sides of the app, along with a Figma design system.',
        'The same client later came back with a second project.',
      ]}
    >
      <dl className="mt-[clamp(36px,5cqw,64px)] grid border-t border-white/15 @2xl:grid-cols-3 @2xl:border-b">
        {stats.map(([value, name]) => (
          <div key={name} className="flex flex-col-reverse justify-end border-b border-white/15 py-5 @2xl:border-b-0 @2xl:pr-6">
            <dt className="mt-1 text-[clamp(13px,1.35cqw,16px)] leading-[1.45] text-[#A3A3A3]">{name}</dt>
            <dd className="text-[clamp(28px,3.6cqw,44px)] font-medium tracking-[-0.015em]">{value}</dd>
          </div>
        ))}
      </dl>
      <div role="img" aria-label="Twelve Pawffy screens from both sides of the app, in light and dark mode" className={`${card} mt-[clamp(20px,3cqw,36px)] aspect-[4/3] @2xl:aspect-[16/10]`}>
        <div className="absolute left-1/2 top-1/2 grid w-[104%] -translate-x-1/2 -translate-y-1/2 rotate-[-14deg] grid-cols-4 gap-[2.2%]">
          {wall.map((column, i) => (
            <div key={column.join()} className={`space-y-[9%] ${i % 2 ? 'translate-y-[7%]' : '-translate-y-[5%]'}`}>
              {column.map((screen) => <Phone key={screen} screen={screen} />)}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// Shown after the slide with that number.
export const pawffyStory = {
  3: <><Start /><Flows /></>,
  5: <Look />,
  13: <Booking />,
  15: <Delivered />,
}
