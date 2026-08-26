import Section from './Section'
import { motion } from 'framer-motion'

function About() {
  return (
    <Section id="about" eyebrow="About" title="A developer journey shaped by curiosity and precision">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-8 shadow-[0_0_50px_rgba(180,132,69,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#d7b37b]/40 hover:shadow-[0_0_70px_rgba(214,179,123,0.16)]"
        >
          <p className="text-lg leading-8 text-[#d7c0a0]">
            My path began with a strong foundation in computer science fundamentals and grew through hands-on work in software development, databases, mobile applications, traffic simulation, and enterprise networking.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-[#8d7452]/25 bg-[#111111]/80 p-8"
        >
          <div className="space-y-6 text-[#c8b59a]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#d7b37b]">Journey</p>
              <p className="mt-2 text-lg leading-8">
                From understanding core concepts to building technical projects, each experience has sharpened my ability to connect logic, systems thinking, and practical implementation.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1rem] border border-[#8d7452]/20 bg-[#171717] p-4">
                <p className="text-sm font-semibold text-[#f7ebd8]">Mobile Applications</p>
                <p className="mt-1 text-sm text-[#b59e82]">Cross-platform solutions with thoughtful interfaces.</p>
              </div>
              <div className="rounded-[1rem] border border-[#8d7452]/20 bg-[#171717] p-4">
                <p className="text-sm font-semibold text-[#f7ebd8]">Database Systems</p>
                <p className="mt-1 text-sm text-[#b59e82]">Reliable data structures and organized information flows.</p>
              </div>
              <div className="rounded-[1rem] border border-[#8d7452]/20 bg-[#171717] p-4">
                <p className="text-sm font-semibold text-[#f7ebd8]">Traffic Simulation</p>
                <p className="mt-1 text-sm text-[#b59e82]">Modeling complex systems with measurable outcomes.</p>
              </div>
              <div className="rounded-[1rem] border border-[#8d7452]/20 bg-[#171717] p-4">
                <p className="text-sm font-semibold text-[#f7ebd8]">Networking</p>
                <p className="mt-1 text-sm text-[#b59e82]">Designing secure and scalable infrastructure concepts.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}

export default About
