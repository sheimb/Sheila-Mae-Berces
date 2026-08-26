import { Globe, Mail, Phone, Send } from 'lucide-react'
import Section from './Section'
import { contactLinks } from '../data/portfolioData'

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s create something meaningful.">
      <div className="rounded-[2rem] border border-[#8d7452]/25 bg-[#141414]/80 p-8 shadow-[0_0_50px_rgba(180,132,69,0.12)]">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-lg leading-8 text-[#d7c0a0]">
              I’m interested in building thoughtful software, organizing information, or exploring systems with clarity and care.
            </p>
            <p className="text-[#c8b59a]">I’m open to collaboration, conversations, and new opportunities.</p>
          </div>
          <div className="grid gap-3">
            {contactLinks.map((link) => {
              const iconMap = {
                Email: <Mail size={18} />,
                Phone: <Phone size={18} />,
                LinkedIn: <Globe size={18} />,
                GitHub: <Send size={18} />,
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between rounded-[1rem] border border-[#8d7452]/20 bg-[#111111] px-4 py-4 text-[#e4d7bc] transition hover:border-[#d7b37b]/40"
                >
                  <span className="flex items-center gap-3">
                    {iconMap[link.label]}
                    <span>{link.label}</span>
                  </span>
                  <span className="text-sm text-[#b59e82]">{link.value}</span>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Contact
