import './style.css'

type Slide = {
  key: string
  label: string
  title: string
  subtitle?: string
  cards: string[]
  accent: 'mint' | 'cyan' | 'blue'
  backdrop: string
}

const backdropA = new URL('../DSC_0423.JPG', import.meta.url).href
const backdropB = new URL('../DSC_0404.JPG', import.meta.url).href
const backdropC = new URL('../IMG_2504.jpeg', import.meta.url).href

const slides: Slide[] = [
  {
    key: 'inside',
    label: 'From Inside MLSA',
    title: 'From Inside MLSA',
    cards: [
      'Broad experience: outreach, operations, events, sponsors, teams.',
      'Seen both sides: when things work and when they do not.',
      'This is perspective from execution, not observation.'
    ],
    accent: 'mint',
    backdrop: backdropA
  },
  {
    key: 'what',
    label: 'What MLSA Is',
    title: 'What MLSA Is',
    cards: [
      'Bridge: beginners to advanced, classroom to industry.',
      'Build: learn, build, find peers who push you.',
      'Events are outputs; identity = technical growth and consistent value.'
    ],
    accent: 'cyan',
    backdrop: backdropB
  },
  {
    key: 'missing',
    label: "What's Missing",
    title: "What's Missing",
    cards: [
      'Inconsistency: energy peaks at flagship events, then fades.',
      'Underused channels: LnDs, podcasts, dev team lack sustained output.',
      'Accountability: system, biannual performance reviews, KPIs.'
    ],
    accent: 'blue',
    backdrop: backdropC
  },
  {
    key: 'vision',
    label: 'Vision: System over Season',
    title: 'Vision: System over Season',
    cards: [
      'Recurring monthly checkpoints and visible roadmap.',
      'Clear owners and measurable team outputs.',
      'Frequent LnDs, reworked Logikal, continuous dev pipeline.',
      'Active every month: consistent, purposeful technical momentum.'
    ],
    accent: 'mint',
    backdrop: backdropA
  },
  {
    key: 'why',
    label: 'Why Me',
    title: 'Why Me',
    cards: [
      'Proven: handled pressure and coordinated diverse teams.',
      'Practical: execution-focused, outcomes over words.',
      'Committed: beyond position, beyond one year.'
    ],
    accent: 'cyan',
    backdrop: backdropB
  },
  {
    key: 'choice',
    label: 'The Choice',
    title: 'The Choice',
    cards: [
      'Option A: stay event-heavy, inconsistent.',
      'Option B: structure + heart -> disciplined, growth-driven MLSA.',
      'If you believe in continuity with results, I ask for your trust.'
    ],
    accent: 'blue',
    backdrop: backdropC
  }
]

const titleToSpans = (title: string) =>
  title
    .split(' ')
    .map((word, index) => `<span style="--word-delay:${index}">${word}</span>`)
    .join(' ')

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) {
  throw new Error('App container not found.')
}

app.innerHTML = `
  <header class="topbar">
    <div class="brand">From Inside MLSA</div>
    <div class="hint">Use scroll or arrow keys</div>
  </header>
  <nav class="progress" aria-label="Slide progress">
    ${slides
      .map(
        (slide, index) =>
          `<button class="dot${index === 0 ? ' active' : ''}" data-target="${slide.key}" aria-label="Go to ${
            slide.label
          }"></button>`
      )
      .join('')}
  </nav>
  <main id="deck">
    ${slides
      .map(
        (slide) => `
      <section id="${slide.key}" class="slide">
        <div class="slide-shell accent-${slide.accent}">
          <img src="${slide.backdrop}" alt="" class="cinema-backdrop" aria-hidden="true" />
          <div class="backdrop-overlay"></div>
          <div class="ambient ambient-a"></div>
          <div class="ambient ambient-b"></div>
          <div class="copy">
            <p class="eyebrow">${slide.label}</p>
            <h2>${titleToSpans(slide.title)}</h2>
            ${slide.subtitle ? `<p class="subtitle">${slide.subtitle}</p>` : ''}
            <div class="card-grid">
              ${slide.cards
                .map(
                  (card, index) => `
                <article class="info-card delay-${index + 1}">
                  <span class="index">0${index + 1}</span>
                  <p>${card}</p>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="visual-stack" aria-hidden="true">
            <div class="float-block float-1"></div>
            <div class="float-block float-2"></div>
            <div class="float-block float-3"></div>
            <div class="grid-glow"></div>
          </div>
        </div>
      </section>`
      )
      .join('')}
  </main>
`

const deck = document.querySelector<HTMLElement>('#deck')
const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.dot'))
const mappedSlides = Array.from(document.querySelectorAll<HTMLElement>('.slide'))

const updateActiveDot = (id: string) => {
  dots.forEach((dot) => {
    dot.classList.toggle('active', dot.dataset.target === id)
  })
}

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const target = dot.dataset.target
    if (!target) return
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})

if (deck) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!(entry.target instanceof HTMLElement)) return
        entry.target.classList.toggle('active', entry.isIntersecting)
        if (entry.isIntersecting) {
          const { id } = entry.target
          if (id) updateActiveDot(id)
        }
      })
    },
    { threshold: 0.65, root: deck }
  )

  mappedSlides.forEach((slide) => observer.observe(slide))
}

window.addEventListener('keydown', (event) => {
  if (!deck) return
  if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '].includes(event.key)) return
  event.preventDefault()

  const currentIndex = mappedSlides.findIndex((slide) => {
    const rect = slide.getBoundingClientRect()
    return rect.top >= 0 && rect.top < window.innerHeight * 0.5
  })

  const activeIndex = currentIndex === -1 ? 0 : currentIndex
  let nextIndex = activeIndex

  if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
    nextIndex = Math.min(activeIndex + 1, mappedSlides.length - 1)
  } else {
    nextIndex = Math.max(activeIndex - 1, 0)
  }

  mappedSlides[nextIndex]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
})
