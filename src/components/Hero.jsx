import { ArrowRight, Download, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function Hero() {
  const [displayedText, setDisplayedText] = useState('')
  const fullText = 'I build software with curiosity, logic, and purpose.'

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1))
      index += 1

      if (index >= fullText.length) {
        clearInterval(interval)
      }
    }, 55)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 py-28 sm:px-6 lg:px-8">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center rounded-full border border-[#8d7452]/40 bg-[#171717]/70 px-4 py-2 text-sm text-[#d7b37b] shadow-[0_0_20px_rgba(180,132,69,0.14)]">
            <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[#f1c56b]" />
            Available for thoughtful software work
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.4em] text-[#a89272]">Sheila Mae Berces</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-[#f7ebd8] sm:text-5xl lg:text-6xl">
              {displayedText}
              <span className="ml-1 inline-block h-8 w-[0.5rem] animate-pulse bg-[#f1c56b] align-middle sm:h-10" />
            </h1>
            <p className="max-w-2xl text-lg text-[#c8b59a] sm:text-xl">
              Computer Science Graduate · Software Developer · Systems Support · Data-Focused Developer
            </p>
          </div>

          <p className="max-w-2xl text-base leading-8 text-[#b59e82] sm:text-lg">
            I’m a Computer Science graduate with experience in software development, database management, information systems, and technical projects involving applications, simulations, and networking.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#d7b37b]/40 bg-[#d7b37b]/15 px-5 py-3 text-sm font-medium text-[#f7ebd8] transition hover:bg-[#d7b37b]/25"
            >
              Explore Projects <ArrowRight size={16} />
            </a>
            <a
              href="/resume.pdf"
              target="_self"
              rel="noopener noreferrer"
              download="Sheila-Mae-Berce-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#8d7452]/40 px-5 py-3 text-sm font-medium text-[#e6d5b5] transition hover:border-[#d7b37b]/50 hover:text-[#f7ebd8]"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#8d7452]/40 px-5 py-3 text-sm font-medium text-[#e6d5b5] transition hover:border-[#d7b37b]/50 hover:text-[#f7ebd8]"
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <div className="rounded-[2rem] border border-[#8d7452]/30 bg-[#151515]/80 p-6 shadow-[0_0_80px_rgba(180,132,69,0.15)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-[#d7b37b]/50 hover:shadow-[0_0_90px_rgba(214,179,123,0.2)]">
            <div className="rounded-[1.5rem] border border-[#8d7452]/20 bg-[#111111]/80 p-5">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f1c56b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#b9aa8b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#6d5a3d]" />
              </div>
              <div className="mt-4 flex justify-center">
                <div className="flex h-56 w-56 items-center justify-center overflow-hidden rounded-[1.8rem] border border-[#8d7452]/30 bg-[#171717] shadow-[0_0_44px_rgba(214,179,123,0.28)] sm:h-72 sm:w-72">
                  <img
                    src="/profile.svg"
                    alt="Sheila Mae Berces"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1rem] border border-[#8d7452]/20 bg-[#171717] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#d7b37b]/40 hover:bg-[#1b1b1b]">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9c8564]">Core</p>
                  <p className="mt-2 text-base text-[#f7ebd8]">Software Development</p>
                </div>
                <div className="rounded-[1rem] border border-[#8d7452]/20 bg-[#171717] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#d7b37b]/40 hover:bg-[#1b1b1b]">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#9c8564]">Focus</p>
                  <p className="mt-2 text-base text-[#f7ebd8]">Database & Systems Thinking</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
