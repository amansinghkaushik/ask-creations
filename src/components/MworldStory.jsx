// Written sections of the M-World case study, styled like its slides: navy and pale blue, small
// uppercase label with a raised number, large light headline, pixel lettering for single words.
// Every fact is from Aman: see my-site/experience.md. No visitor numbers (Aman, 2027-01-01).
// Sizes use cqw so the sections scale with the slides.
const files = import.meta.glob('../assets/case-studies-story/mworld/*.webp', { eager: true, import: 'default' })
const img = (name) => files[`../assets/case-studies-story/mworld/${name}.webp`]

const tile = 'overflow-hidden rounded-[clamp(14px,2cqw,24px)]'
const gap = 'mt-[clamp(40px,6cqw,72px)]'
const body = 'text-pretty text-[clamp(16px,1.9cqw,21px)] leading-[1.5]'

const themes = {
  navy: { box: 'bg-[#051E31] text-white', text: 'text-[#B4C6D6]' },
  pale: { box: 'bg-[#D7EEFF] text-[#051E31]', text: 'text-[#2C4A60]' },
}

const Pixel = ({ children }) => <span className="font-pixelify font-medium">{children}</span>

const Screen = ({ name, alt, width, height, className = '' }) => (
  <img src={img(name)} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={`block h-auto w-full ${className}`} />
)

function Section({ theme = 'navy', tag, number, title, text, children }) {
  const { box, text: muted } = themes[theme]
  return (
    <section className={`@container relative overflow-hidden font-sans ${box}`}>
      <div className="px-[clamp(20px,6.4cqw,72px)] py-[clamp(56px,8cqw,100px)]">
        <p className="text-[clamp(12px,1.25cqw,14px)] uppercase">
          {tag} <sup className="ml-0.5 text-[0.65em]">{number}</sup>
        </p>
        <h2 className="mt-[clamp(20px,2.6cqw,30px)] text-balance text-[clamp(34px,6.2cqw,70px)] font-light leading-[1.08] tracking-[-0.025em]">{title}</h2>
        <div className={`${body} ${muted} mt-[clamp(24px,3.4cqw,40px)] space-y-4 @2xl:ml-auto @2xl:w-[56%]`}>
          {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {children}
      </div>
    </section>
  )
}

const hurdles = ['Five pages', '15+ fields', 'File uploads', 'A five-minute wait']

function Problem() {
  return (
    <Section
      tag="The problem"
      number="01"
      title={<>People signed in.<br />Then they <Pixel>left.</Pixel></>}
      text={[
        'The founder, Harsh Jhankra, saw in the analytics that traffic dropped sharply after sign-in. Most visitors left before they reached the dashboard.',
        'I tested the process, and the cause was clear: setting up a business was too long and too complex.',
      ]}
    >
      <div className={`${gap} relative`}>
        <div className={`${tile} ml-auto w-[88%] opacity-55`}>
          <Screen name="form-uploads" alt="Last page of the old M-World setup form, asking for infographic uploads" width="1400" height="900" />
        </div>
        <div className={`${tile} relative -mt-[38cqw] w-[88%] shadow-[0_24px_70px_rgba(0,0,0,0.55)]`}>
          <Screen name="form-policies" alt="Page three of five in the old M-World setup form, asking for a privacy policy, terms and a refund policy" width="1400" height="906" />
        </div>
      </div>
      <ul className="mt-[clamp(24px,3.4cqw,40px)] grid grid-cols-2 gap-[clamp(8px,1.2cqw,14px)] text-center text-[clamp(14px,1.6cqw,18px)] @2xl:grid-cols-4">
        {hurdles.map((item) => (
          <li key={item} className="rounded-full border border-[#35A7FF]/60 px-3 py-[0.9em]">{item}</li>
        ))}
      </ul>
    </Section>
  )
}

const steps = [
  ['Describe your business', 'One prompt in plain words.'],
  ['Sign in', 'Only after the idea is in.'],
  ['Answer what\u2019s missing', 'The AI agent asks only for the details and assets it still needs.'],
  ['Explore', 'The business is created in the meantime.'],
]

function Prompt() {
  return (
    <Section
      theme="pale"
      tag="The new flow"
      number="02"
      title={<>Five pages became <Pixel>one prompt.</Pixel></>}
      text={['People now start by describing their business in their own words. The AI agent asks for the rest, and only if something is missing.']}
    >
      <div className={`${tile} ${gap}`}>
        <Screen name="prompt" alt="M-World start screen with one box that says: Describe your business you want to build" width="1800" height="1019" />
      </div>
      <ol className="mt-[clamp(32px,4.4cqw,52px)]">
        {steps.map(([name, detail], i) => (
          <li key={name}>
            {i > 0 && <span aria-hidden="true" className="block py-1 text-center text-[clamp(14px,1.6cqw,18px)] @2xl:w-[38%]">↓</span>}
            <div className="grid items-center gap-2 @2xl:grid-cols-[38%_1fr] @2xl:gap-0">
              <p className={`rounded-full px-4 py-[0.9em] text-center text-[clamp(16px,1.8cqw,20px)] ${i === 0 ? 'bg-[#0F2D43] text-white' : 'bg-[#EAF6FF]'}`}>{name}</p>
              <p className="flex items-center text-pretty text-center text-[clamp(15px,1.7cqw,19px)] leading-[1.45] text-[#2C4A60] @2xl:text-left">
                <span aria-hidden="true" className="mr-[2cqw] hidden h-px w-[6cqw] shrink-0 bg-[#35A7FF] @2xl:block" />
                <span className="mx-auto @2xl:mx-0">{detail}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

const changes = [
  ['Fill in a five-page form', 'Describe the business in one prompt'],
  ['Enter every detail and upload files', 'Add only what the AI agent still needs'],
  ['Wait five minutes on a blank screen with a timer', 'Explore while the business is created'],
]

function Result() {
  return (
    <Section
      tag="The result"
      number="03"
      title={<>No more waiting on a <Pixel>blank screen.</Pixel></>}
      text={[
        'The old flow ended with a five-minute timer. Now the business is created in the background, so people are free to explore.',
        'After launch, the team saw a big improvement over the old flow.',
      ]}
    >
      <div className={`${tile} ${gap}`}>
        <Screen name="departments" alt="M-World departments screen, with management, strategy, marketing and other teams run by AI agents" width="1800" height="1102" />
      </div>
      <div className="mt-[clamp(20px,2.6cqw,30px)] grid gap-[clamp(12px,1.8cqw,20px)] @2xl:grid-cols-2">
        {['Before', 'After'].map((name, side) => (
          <div key={name} className={`${tile} p-[clamp(22px,3.2cqw,36px)] ${side ? 'bg-[#35A7FF] text-[#051E31]' : 'bg-[#0F2D43] text-[#B4C6D6]'}`}>
            <h3 className="font-pixelify text-[clamp(22px,2.8cqw,32px)] leading-none">{name}</h3>
            <ul className="mt-[clamp(18px,2.6cqw,30px)] divide-y divide-current/25 text-[clamp(16px,1.8cqw,20px)] leading-[1.35]">
              {changes.map((row) => <li key={row[side]} className="py-[0.9em] last:pb-0">{row[side]}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-[clamp(40px,6cqw,72px)] border-t border-white/20 pt-[clamp(20px,2.6cqw,30px)] @2xl:grid @2xl:grid-cols-[44%_1fr]">
        <h3 className="text-[clamp(12px,1.25cqw,14px)] uppercase">My role</h3>
        <p className={`${body} mt-3 text-[#B4C6D6] @2xl:mt-0`}>
          Creative Head Intern at LafLabs, the company behind M-World, from July to October 2026. I also made the brand identity and the design system.
        </p>
      </div>
    </Section>
  )
}

const blocks = [
  ['head-1', 'One pixel'],
  ['head-5', 'A few more'],
  ['head-20', 'A shape'],
]

function Pixels() {
  return (
    <Section
      theme="pale"
      tag="The look"
      number="04"
      title={<>It all starts with one <Pixel>pixel.</Pixel></>}
      text={['Pixels are the building blocks of every digital product. In M-World, they stand for building a business from its smallest unit.']}
    >
      <div className={`${gap} grid grid-cols-3 gap-[clamp(8px,1.4cqw,16px)]`}>
        {blocks.map(([name, label]) => (
          <figure key={name}>
            <img src={img(name)} alt="" width="600" height="600" loading="lazy" decoding="async" className={`${tile} block h-auto w-full`} />
            <figcaption className="mt-2 font-pixelify text-[clamp(13px,1.7cqw,19px)]">{label}</figcaption>
          </figure>
        ))}
        <figure className="col-span-3 mt-[clamp(8px,1.4cqw,16px)]">
          <img src={img('head')} alt="M-World artwork: a marble head on sky blue, with its hair breaking into pixels" width="1200" height="1200" loading="lazy" decoding="async" className={`${tile} block aspect-square w-full object-cover object-[50%_20%] @2xl:aspect-[16/11]`} />
          <figcaption className="mt-2 font-pixelify text-[clamp(13px,1.7cqw,19px)]">The whole picture</figcaption>
        </figure>
      </div>
    </Section>
  )
}

// Shown after the slide with that number.
export const mworldStory = {
  3: <Problem />,
  6: <Prompt />,
  8: <Result />,
  12: <Pixels />,
}
