import Section from './Section'

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation in computer science">
      <div className="rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-8 shadow-[0_0_50px_rgba(180,132,69,0.12)]">
        <div className="grid gap-6 lg:grid-cols-[0.6fr_1fr]">
          <div className="rounded-[1.5rem] border border-[#8d7452]/20 bg-[#111111] p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-[#d7b37b]">Degree</p>
            <h3 className="mt-3 text-2xl font-semibold text-[#f7ebd8]">Bachelor of Science in Computer Science</h3>
          </div>
          <div className="rounded-[1.5rem] border border-[#8d7452]/20 bg-[#111111] p-6 text-[#c8b59a]">
            <p className="text-lg font-semibold text-[#f7ebd8]">Divine Word College of Legazpi</p>
            <p className="mt-3 leading-8">Graduated July 2026</p>
            <p className="mt-4 leading-8">
              I built a strong base in computing, systems thinking, programming, and analytical problem solving through both academic study and project work.
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Education
