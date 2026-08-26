import Section from './Section'
import { certifications } from '../data/portfolioData'

function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Recognitions that reflect growth in practice">
      <div className="grid gap-6 md:grid-cols-3">
        {certifications.map((certification) => (
          <div key={certification.title} className="rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-6 shadow-[0_0_50px_rgba(180,132,69,0.12)]">
            <p className="text-sm uppercase tracking-[0.3em] text-[#d7b37b]">Achievement</p>
            <h3 className="mt-3 text-xl font-semibold text-[#f7ebd8]">{certification.title}</h3>
            <p className="mt-4 leading-7 text-[#b59e82]">{certification.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Certifications
