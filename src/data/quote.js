export const QUOTE_SERVICES = [
  {
    id: 'website',
    label: 'Website',
    icon: 'monitor',
    pricing: { basic: 7999, standard: 14999, advanced: 29999 },
    note: 'Starting at 7999',
  },
  {
    id: 'mobile-app',
    label: 'Mobile App',
    icon: 'smartphone',
    pricing: { basic: 20000, standard: 20000, advanced: 20000 },
    note: 'Starting at 20000+',
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce',
    icon: 'cart',
    pricing: { basic: null, standard: null, advanced: null },
    note: 'Custom quote',
  },
  {
    id: 'crm',
    label: 'CRM',
    icon: 'database',
    pricing: { basic: 9999, standard: 9999, advanced: 9999 },
    note: 'Starting at 9999+',
  },
  {
    id: 'ai-automation',
    label: 'AI Automation',
    icon: 'bot',
    pricing: { basic: null, standard: null, advanced: null },
    note: 'Custom quote',
  },
  {
    id: 'branding',
    label: 'Branding',
    icon: 'palette',
    pricing: { basic: null, standard: null, advanced: null },
    note: 'Custom quote',
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    icon: 'megaphone',
    pricing: { basic: null, standard: null, advanced: null },
    note: 'Custom quote',
  },
  {
    id: 'custom-software',
    label: 'Custom Software',
    icon: 'code',
    pricing: { basic: null, standard: null, advanced: null },
    note: 'Custom quote',
  },
]

export const COMPLEXITY_LEVELS = [
  {
    id: 'basic',
    label: 'Basic',
    description: 'Core features, focused scope, faster delivery.',
  },
  {
    id: 'standard',
    label: 'Standard',
    description: 'Full featured package with design & optimisation.',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    description: 'Complex functionality, integrations & priority support.',
  },
]

export const QUOTE_DISCLAIMER =
  'Estimate only. Final pricing depends on project requirements.'