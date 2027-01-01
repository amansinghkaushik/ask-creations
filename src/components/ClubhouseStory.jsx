// Written sections of the Clubhouse case study, styled like its slides: outlined label, staggered
// uppercase headline with small photos inside it, grey text, mint and cyan glow on black.
// Every fact is from Aman: see my-site/experience.md. Sizes use cqw so the sections scale with the slides.
const files = import.meta.glob('../assets/case-studies-story/clubhouse/*.webp', { eager: true, import: 'default' })
const img = (name) => files[`../assets/case-studies-story/clubhouse/${name}.webp`]

const mint = 'text-[#3EFEC0]'
const grey = 'text-[#999999]'
const card = 'relative overflow-hidden rounded-[clamp(20px,3.6cqw,44px)]'
const gap = 'mt-[clamp(40px,6cqw,72px)]'
const glass = 'border border-white/15 bg-[#2F7D62]/55 backdrop-blur-md'

// The blurred mint and cyan light behind the phones in the slides.
const glow = {
  backgroundImage:
    'radial-gradient(ellipse 75% 60% at 78% 108%, #3AE3AC 30%, transparent 78%), radial-gradient(ellipse 80% 75% at 62% 92%, #00D3E6 20%, transparent 74%)',
}

const Pill = ({ src, wide }) => (
  <img
    src={img(src)}
    alt=""
    loading="lazy"
    decoding="async"
    className={`mx-[0.12em] mb-[0.12em] inline-block h-[0.86em] rounded-full object-cover align-middle ${wide ? 'w-[3.1em]' : 'w-[1.75em]'}`}
  />
)

function Section({ tag, lines, text, children }) {
  return (
    <section className="@container bg-black font-sans text-white">
      <div className="px-[clamp(8px,5.6cqw,64px)] py-[clamp(56px,8cqw,104px)]">
        <p className="inline-block rounded-full border border-white/60 px-[1.25em] py-[0.5em] text-[clamp(12px,1.25cqw,14px)]">{tag}</p>
        <h2 className="mt-[clamp(28px,4cqw,48px)] font-medium uppercase text-[clamp(31px,6.5cqw,76px)] leading-[1.14] tracking-[-0.015em]">
          {lines.map(([indent, content], i) => (
            <span key={i} className="block" style={{ paddingLeft: `${indent}cqw` }}>{content} </span>
          ))}
        </h2>
        <div className={`${grey} mt-[clamp(28px,4cqw,48px)] space-y-4 text-pretty text-[clamp(16px,1.9cqw,21px)] leading-[1.5] @2xl:ml-auto @2xl:w-[56%]`}>
          {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {children}
      </div>
    </section>
  )
}

function Phone({ screen, alt, className = '' }) {
  return (
    <div className={`aspect-[402/874] overflow-hidden rounded-[13%/6%] bg-black p-[0.9cqw] ring-1 ring-white/30 shadow-[0_30px_80px_-10px_rgba(0,0,0,0.9)] ${className}`}>
      <img src={img(screen)} alt={alt} width="640" height="1391" loading="lazy" decoding="async" className="block h-full w-full rounded-[11.5%/5.2%] object-cover" />
    </div>
  )
}

function Why() {
  return (
    <Section
      tag="Why I made it"
      lines={[
        [0, 'A place for'],
        [7, <>creative <Pill src="group" wide /></>],
        [0, <span className={grey}>people</span>],
        [22, <span className={mint}>like us.</span>],
      ]}
      text={[
        'I wanted to design a platform where people like us, from the creative field, can come together and support each other.',
        'They can help each other collaborate, and find full-time, internship or freelance work.',
      ]}
    >
      <div className={`${card} ${gap} aspect-[4/5] @2xl:aspect-[16/10]`}>
        <img src={img('guitarist')} alt="Guitarist in silhouette under blue stage light" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_42%]" />
        <ul className="absolute inset-0 text-[clamp(16px,2.3cqw,26px)]">
          {[
            ['Collab', 'left-[6%] top-[7%]'],
            ['Full-time', 'right-[6%] top-[22%]'],
            ['Internship', 'left-[6%] bottom-[22%]'],
            ['Freelance', 'right-[6%] bottom-[7%]'],
          ].map(([name, place]) => (
            <li key={name} className={`${glass} absolute ${place} rounded-[clamp(14px,2.2cqw,26px)] px-[1.5em] py-[1.1em]`}>{name}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

const steps = ['Check what already exists', 'Study what it offers', 'Improve on it']

function First() {
  return (
    <Section
      tag="Before the first screen"
      lines={[
        [12, 'Simpler to use.'],
        [0, <>More <Pill src="guitarist" /> soul</>],
        [6, <span className={mint}>and personality.</span>],
      ]}
      text={[
        'First I checked whether a platform like this already existed. I studied the ones I found and what they offered, then worked on improving the idea.',
        'I wanted Clubhouse to have a simpler flow, and the soul and personality that a platform for artists should have.',
      ]}
    >
      <div className={`${card} ${gap} bg-[#0B0B0B] @2xl:aspect-[16/10]`}>
        <div aria-hidden="true" className="absolute inset-0" style={glow} />
        <ol className="relative p-[clamp(24px,5cqw,56px)] text-[clamp(16px,1.9cqw,21px)] @2xl:absolute @2xl:inset-y-0 @2xl:left-0 @2xl:flex @2xl:flex-col @2xl:justify-center">
          {steps.map((step, i) => (
            <li key={step}>
              {i > 0 && <span aria-hidden="true" className="ml-[2.2em] block h-[clamp(24px,4cqw,44px)] w-px bg-[#3EFEC0]" />}
              <span className={`inline-block rounded-full px-[1.5em] py-[0.8em] ${i === 2 ? 'bg-[#3EFEC0] text-black' : 'bg-[#333333]'}`}>{step}</span>
            </li>
          ))}
        </ol>
        <div className="relative mx-auto mt-2 h-[92cqw] w-[62%] @2xl:absolute @2xl:right-[9%] @2xl:top-[9%] @2xl:mt-0 @2xl:h-auto @2xl:w-[35%]">
          <Phone screen="home" alt="Clubhouse home screen with Collabs and Jobs tabs, creative categories and a music collaboration" />
        </div>
      </div>
    </Section>
  )
}

const tabs = [
  ['collabs', 'Collabs', 'Find people to create with.', 'Browse by field, such as music, art, fashion or film, then tap Let\u2019s Collab.', 'Collab posts in the Clubhouse app, with a music project and a Let\u2019s Collab button'],
  ['jobs', 'Jobs', 'Find work.', 'Filter by full-time, internship or freelance, see the pay, then tap Apply Now.', 'Job posts in the Clubhouse app, with full-time, internship and freelance filters and an Apply Now button'],
]

function Tabs() {
  return (
    <Section
      tag="The main idea"
      lines={[
        [0, 'Two tabs.'],
        [18, <span className={grey}>One app.</span>],
        [30, <span className={mint}>No mix-ups.</span>],
      ]}
      text={['Collabs and Jobs each have their own tab on the home screen, so nobody gets confused or mistakes one for the other. That was the main idea from the start.']}
    >
      <div className="mt-[clamp(80px,13cqw,150px)] grid divide-y divide-white/20 @2xl:grid-cols-2 @2xl:divide-x @2xl:divide-y-0">
        {tabs.map(([screen, name, line, how, alt]) => (
          <div key={screen} className="flex flex-col py-12 first:pt-0 last:pb-0 @2xl:px-[4cqw] @2xl:py-0 @2xl:first:pl-0 @2xl:last:pr-0">
            <div className="pb-[clamp(24px,3.6cqw,42px)]">
              <h3 className="inline-block border-b border-white pb-[0.35em] pr-[1.2em] text-[clamp(26px,3.6cqw,42px)] leading-none">{name}</h3>
              <p className="mt-6 text-[clamp(18px,2.1cqw,24px)] leading-[1.25]">{line}</p>
              <p className={`${grey} mt-2 text-pretty text-[clamp(15px,1.6cqw,18px)] leading-[1.5]`}>{how}</p>
            </div>
            <img src={img(screen)} alt={alt} width="804" height="1142" loading="lazy" decoding="async" className="mt-auto block w-full rounded-b-[clamp(18px,2.6cqw,30px)]" />
          </div>
        ))}
      </div>
    </Section>
  )
}

function Feeling() {
  const tile = `${card} flex min-h-[clamp(170px,27cqw,310px)] flex-col justify-between p-[clamp(18px,2.8cqw,32px)]`
  const name = 'text-[clamp(15px,1.7cqw,19px)]'
  return (
    <Section
      tag="The feeling"
      lines={[
        [0, 'Like being'],
        [10, <>at a <Pill src="crowd" /></>],
        [26, <span className={mint}>concert.</span>],
      ]}
      text={[
        'I wanted people to feel more energetic when they open Clubhouse, like they\u2019re at a concert.',
        'To give it that personality, I chose a brand mood, a colour, the typography and an image style. I also made the layout intentional, so it does more than show information.',
      ]}
    >
      <div className={`${card} ${gap} aspect-[4/5] @2xl:aspect-[16/10]`}>
        <img src={img('concert')} alt="Crowd with raised hands in front of a stage lit in blue and pink" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Phone screen="profile" alt="Profile of a singer in the Clubhouse app, with a stage photo, a short bio and posts" className="absolute left-1/2 top-[11%] w-[58%] -translate-x-1/2 @2xl:w-[36%]" />
      </div>
      <div className="mt-[clamp(16px,2.4cqw,28px)] grid grid-cols-2 gap-[clamp(12px,2.4cqw,28px)] @2xl:grid-cols-3">
        <div className={`${tile} col-span-2 text-black @2xl:col-span-1`} style={{ backgroundImage: 'linear-gradient(150deg, #3EFEC0 35%, #00D3E6)' }}>
          <p className={name}>Colour</p>
          <p className="text-[clamp(18px,2.1cqw,24px)] leading-[1.25]">Mint and cyan light on black</p>
        </div>
        <div className={`${tile} bg-[#141414]`}>
          <p className={name}>Type</p>
          <p className="text-[clamp(38px,7cqw,80px)] font-light leading-none tracking-[-0.03em]">SF Pro</p>
        </div>
        <div className={tile}>
          <img src={img('gig')} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[45%_50%]" />
          <p className={`${name} relative`}>Images</p>
          <p className="relative text-[clamp(18px,2.1cqw,24px)] leading-[1.25]">Stage light and performers</p>
        </div>
      </div>
    </Section>
  )
}

// Shown after the slide with that number.
export const clubhouseStory = {
  4: <Why />,
  9: <Feeling />,
  11: <First />,
  12: <Tabs />,
}
