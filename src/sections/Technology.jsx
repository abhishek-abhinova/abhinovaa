import { motion } from 'framer-motion'
import {
  Atom,
  Braces,
  Server,
  Code2,
  Database,
  Leaf,
  Smartphone,
  Brain,
  Cloud,
  GitBranch,
} from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import { TECH_STACK } from '../data/process'

const ICON_MAP = {
  react: Atom,
  js: Braces,
  ts: Braces,
  node: Server,
  python: Code2,
  database: Database,
  leaf: Leaf,
  flutter: Smartphone,
  mobile: Smartphone,
  brain: Brain,
  cloud: Cloud,
  git: GitBranch,
}

export default function Technology() {
  return (
    <section id="technology" className="section scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          tag="Technology Ecosystem"
          title={
            <>
              Built With A Modern <span className="text-gradient">Technology Stack</span>
            </>
          }
          description="The right tools for the right job — a professional ecosystem we use to build premium digital products."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TECH_STACK.map((tech, i) => {
            const Icon = ICON_MAP[tech.icon] || Atom
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.06 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center gap-3 rounded-3xl border border-navy-100 bg-white p-6 text-center shadow-soft transition hover:border-royal-500/30 hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-800 transition group-hover:bg-royal-500 group-hover:text-white">
                  <Icon className="h-5 w-5" size={22} />
                </span>
                <p className="text-sm font-semibold text-navy-800">{tech.name}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}