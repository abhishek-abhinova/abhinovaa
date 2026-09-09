import { motion } from 'framer-motion'
import {
  Target,
  Palette,
  Boxes,
  Wallet,
  Smartphone,
  Bot,
  MessageSquare,
  LifeBuoy,
  Hammer,
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'

const ITEMS = [
  { icon: Target, title: 'Business-Focused Solutions', text: 'Every build is tied to a real business goal — customers, speed or growth.' },
  { icon: Palette, title: 'Modern Design', text: 'Clean, current and premium design that builds instant credibility.' },
  { icon: Boxes, title: 'Scalable Technology', text: 'Solutions built to grow with you — add features without starting over.' },
  { icon: Wallet, title: 'Affordable Starting Packages', text: 'Professional digital work starts at ₹7,999+, accessible to real businesses.' },
  { icon: Smartphone, title: 'Responsive Development', text: 'Designed and tested from 320px phones to 1920px desktops.' },
  { icon: Bot, title: 'AI-Ready Solutions', text: 'Chatbots, assistants and automation ready to make your workflows smarter.' },
  { icon: MessageSquare, title: 'Transparent Communication', text: 'Clear timelines, clear pricing, regular updates — no surprises.' },
  { icon: LifeBuoy, title: 'Post-Launch Support', text: 'Hosting, maintenance and care after launch keep you fast and safe.' },
  { icon: Hammer, title: 'Custom Development', text: 'When templates do not fit, we build exactly what your business needs.' },
]

export default function WhyAbhinova() {
  return (
    <section id="why" className="section scroll-mt-20 overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 grid-bg opacity-[0.06]" aria-hidden="true" />
      <div className="absolute right-24 top-16 h-72 w-72 rounded-full bg-royal-500/10 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          light
          tag="Why Abhinova"
          title={
            <>
              Built On Trust. <span className="text-gradient">Delivered With Quality.</span>
            </>
          }
          description="No inflated promises, no fake awards — just focused work, clear communication and digital products that perform."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.07} className="h-full">
              <div className="group flex h-full items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:border-white/25 hover:bg-white/10">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-royal-500/15 text-royal-300 transition-all duration-300 group-hover:bg-royal-500 group-hover:text-white">
                  <item.icon className="h-5 w-5" size={20} />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-navy-100/70">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}