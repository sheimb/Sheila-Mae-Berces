import Section from './Section'
import { experienceTimeline } from '../data/portfolioData'

function Timeline() {
  return (
    <Section id="experience" eyebrow="Experience" title="Professional experience with calm execution">
      <div className="rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-6 shadow-[0_0_50px_rgba(180,132,69,0.12)] sm:p-8">
        {experienceTimeline.map((item, index) => (
          <div key={item.title} className={`grid gap-6 ${index !== experienceTimeline.length - 1 ? 'mb-8 border-b border-[#8d7452]/20 pb-8' : ''} lg:grid-cols-[0.25fr_0.75fr]`}>
            <div>
              <div className="h-3 w-3 rounded-full bg-[#f1c56b]" />
              <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#d7b37b]">{item.period}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#f7ebd8]">{item.title}</h3>
              <p className="mt-1 text-[#c8b59a]">{item.company}</p>
              <ul className="mt-4 space-y-2 text-[#b59e82]">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d7b37b]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Timeline
