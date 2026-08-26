import Section from './Section'
import { projects } from '../data/portfolioData'

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work rooted in systems thinking and impact">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex h-full flex-col rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-6 shadow-[0_0_50px_rgba(180,132,69,0.12)] transition duration-300 hover:-translate-y-2 hover:border-[#d7b37b]/40 hover:bg-[#171717] hover:shadow-[0_0_70px_rgba(214,179,123,0.16)]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-[#f7ebd8]">{project.title}</h3>
                <span className="rounded-full border border-[#8d7452]/30 px-3 py-1 text-xs uppercase tracking-[0.3em] text-[#d7b37b]">
                  Case Study
                </span>
              </div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#9c8564]">{project.subtitle}</p>
              <p className="leading-7 text-[#b59e82]">{project.description}</p>
            </div>

            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#d7b37b]">Technologies</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-[#8d7452]/25 bg-[#171717] px-3 py-1 text-[#e4d7bc]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#d7b37b]">Problem</p>
                <p className="mt-2 leading-7 text-[#c8b59a]">{project.problem}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#d7b37b]">Solution</p>
                <p className="mt-2 leading-7 text-[#c8b59a]">{project.solution}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#d7b37b]">Results</p>
                <p className="mt-2 leading-7 text-[#c8b59a]">{project.result}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Projects
