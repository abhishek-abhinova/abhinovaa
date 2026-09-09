import {
  Monitor,
  Smartphone,
  Code2,
  ShoppingCart,
  Bot,
  Users,
  PenTool,
  Palette,
  Search,
  Megaphone,
  Share2,
  Cloud,
} from 'lucide-react'

export const SERVICES = [
  {
    id: 'website-development',
    num: '01',
    icon: Monitor,
    title: 'Website Development',
    description:
      'Modern, fast and conversion-focused websites that present your business professionally and turn visitors into customers.',
    bullets: ['Business websites', 'Marketing sites', 'Landing pages', 'Web apps'],
  },
  {
    id: 'mobile-app-development',
    num: '02',
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Intuitive iOS and Android apps built with modern frameworks that feel fast, native and delightful to use.',
    bullets: ['iOS & Android', 'Cross-platform', 'App UI/UX', 'API integration'],
  },
  {
    id: 'custom-software',
    num: '03',
    icon: Code2,
    title: 'Custom Software',
    description:
      'Bespoke tools and internal systems designed around your exact workflows — not off-the-shelf limitations.',
    bullets: ['Bespoke systems', 'Portals', 'Dashboards', 'Process automation'],
  },
  {
    id: 'ecommerce',
    num: '04',
    icon: ShoppingCart,
    title: 'E-Commerce',
    description:
      'Online stores with smooth checkout, secure payments and product experiences designed to convert browsers into buyers.',
    bullets: ['Online stores', 'Payments', 'Inventory', 'Store experience'],
  },
  {
    id: 'ai-solutions',
    num: '05',
    icon: Bot,
    title: 'AI Solutions',
    description:
      'Practical AI — chatbots, assistants, lead automation and workflow automation that save time and scale your team.',
    bullets: ['AI chatbots', 'AI assistants', 'Support automation', 'Workflow automation'],
  },
  {
    id: 'crm-solutions',
    num: '06',
    icon: Users,
    title: 'CRM Solutions',
    description:
      'Customer management systems that organise leads, customers, sales and follow-ups in one clear, simple place.',
    bullets: ['Lead management', 'Customer tracking', 'Sales pipeline', 'Reports'],
  },
  {
    id: 'uiux-design',
    num: '07',
    icon: PenTool,
    title: 'UI/UX Design',
    description:
      'Clean, researched interfaces where users understand your product instantly and enjoy using it.',
    bullets: ['Product design', 'Prototypes', 'Design systems', 'Usability'],
  },
  {
    id: 'branding',
    num: '08',
    icon: Palette,
    title: 'Branding & Graphic Design',
    description:
      'Logos, identities, posters and social designs that give your brand a consistent, memorable personality.',
    bullets: ['Logo & identity', 'Posters', 'Social media designs', 'Business cards'],
  },
  {
    id: 'seo',
    num: '09',
    icon: Search,
    title: 'SEO',
    description:
      'On-page and technical SEO built into your site so the right people can actually find you on Google.',
    bullets: ['Technical SEO', 'On-page SEO', 'Keyword strategy', 'Performance'],
  },
  {
    id: 'digital-marketing',
    num: '10',
    icon: Megaphone,
    title: 'Digital Marketing',
    description:
      'Campaigns across search, social and email that put your brand in front of the right audience.',
    bullets: ['Search ads', 'Social campaigns', 'Email', 'Campaign analytics'],
  },
  {
    id: 'social-media',
    num: '11',
    icon: Share2,
    title: 'Social Media Management',
    description:
      'Consistent, on-brand content and posting that keeps your business visible and engaged.',
    bullets: ['Content calendars', 'Posting', 'Community engagement', 'Reporting'],
  },
  {
    id: 'cloud-maintenance',
    num: '12',
    icon: Cloud,
    title: 'Cloud & Maintenance',
    description:
      'Hosting, updates, backups, monitoring and care that keep your digital products fast, safe and reliable.',
    bullets: ['Hosting & setup', 'Updates', 'Backups', 'Monitoring'],
  },
]

export const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'E-Commerce',
  'AI Solutions',
  'CRM Solutions',
  'Branding & Design',
  'Digital Marketing',
  'Custom Software',
  'Other',
]