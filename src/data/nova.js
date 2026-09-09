import { SITE } from './site'

export const NOVA_SUGGESTIONS = [
  'What services do you offer?',
  'How much does a website cost?',
  'I need an app.',
  'I need a CRM.',
  'Can you integrate AI?',
  'How can I contact Abhinova?',
]

const WELCOME =
  `Hi! I'm Nova, your assistant at ABHINOVA. Ask me about our services, websites, apps, CRM, AI or how to get started.`

const RESPONSES = [
  {
    match: ['services', 'service', 'what do you do', 'offer', 'can you do'],
    answer:
      'ABHINOVA offers websites, mobile apps, custom software, e-commerce, AI solutions, CRM, UI/UX design, branding, SEO, digital marketing, social media management, and cloud & maintenance.',
  },
  {
    match: ['website cost', 'how much website', 'price website', 'website price'],
    answer:
      'Our website packages start from ₹7,999+. The final price depends on pages, features and complexity. Use our Quote Calculator for a quick estimate!',
  },
  {
    match: ['app', 'mobile app', 'need an app'],
    answer:
      'Yes! We build iOS and Android apps. Mobile app development starts from ₹20,000+. Share your idea and we will send you a clear quote.',
  },
  {
    match: ['crm', 'customer'],
    answer:
      'Yes, we build CRM solutions starting from ₹9,999+. We manage your leads, customers, sales and follow-ups in one organised system.',
  },
  {
    match: ['ai', 'integrate ai', 'chatbot'],
    answer:
      'Absolutely. We integrate practical AI — chatbots, assistants, customer support automation, lead automation and workflow automation.',
  },
  {
    match: ['contact', 'email', 'whatsapp', 'reach', 'talk', 'get in touch'],
    answer: `You can reach ABHINOVA on WhatsApp at ${SITE.whatsappDisplay} or email ${SITE.email}. Visit the Contact section to send a message.`,
  },
  {
    match: ['pricing', 'cost', 'price', 'budget', 'quote', 'package'],
    answer:
      'Websites start at ₹7,999+, mobile apps at ₹20,000+, CRM at ₹9,999+ and social media management at ₹4,999/month. E-commerce, AI, marketing and custom software are custom-quoted. Try the Quote Calculator for an estimate!',
  },
  {
    match: ['timeline', 'how long', 'delivery', 'duration', 'fast'],
    answer:
      'A standard business website usually takes 5–10 working days. Larger projects like apps, e-commerce and CRM take longer. We share a timeline before starting.',
  },
]

export function getNovaResponse(input) {
  const text = input.toLowerCase()
  const found = RESPONSES.find((r) => r.match.some((m) => text.includes(m)))
  if (found) {
    return found.answer
  }
  return (
    'Thanks for your question! For specific details, please message us on WhatsApp at ' +
    `${SITE.whatsappDisplay} or email ${SITE.email}. Our team will get back to you quickly.`
  )
}

export { WELCOME }