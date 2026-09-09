import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { SITE } from '../data/site'
import { whatsappLink } from '../utils/links'

export default function WhatsAppButton() {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ABHINOVA on WhatsApp at ${SITE.whatsappDisplay}`}
      className="fixed bottom-6 right-4 z-[85] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-[0_12px_40px_-8px_rgba(16,185,129,0.6)] transition focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/50 sm:right-6"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-70" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-accent-500 ring-2 ring-white" />
      </span>
    </motion.a>
  )
}