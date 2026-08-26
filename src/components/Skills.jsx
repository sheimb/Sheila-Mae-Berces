import Section from './Section'
import { FiCode } from 'react-icons/fi'
import { FaAws } from 'react-icons/fa'
import {
  SiAndroidstudio,
  SiCplusplus,
  SiCisco,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJira,
  SiMysql,
  SiOpenjdk,
  SiPhp,
  SiPython,
  SiTailwindcss,
  SiVirtualbox,
  SiVmware,
} from 'react-icons/si'
import { skills } from '../data/portfolioData'

const iconMap = {
  FaAws,
  FiCode,
  SiAndroidstudio,
  SiCplusplus,
  SiCisco,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJira,
  SiMysql,
  SiOpenjdk,
  SiPhp,
  SiPython,
  SiTailwindcss,
  SiVirtualbox,
  SiVmware,
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="A technical toolkit shaped for thoughtful delivery">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skillGroup) => (
          <div key={skillGroup.category} className="rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-6">
            <h3 className="text-lg font-semibold text-[#f7ebd8]">{skillGroup.category}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillGroup.items.map((item) => {
                const Icon = iconMap[item.icon] || FiCode

                return (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-[#8d7452]/25 bg-[#171717] px-3 py-2 text-sm text-[#e4d7bc]"
                  >
                    <Icon className="h-4 w-4 text-[#f1c56b]" />
                    <span>{item.name}</span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
