import {
  Rocket,
  Store,
  Building2,
  GraduationCap,
  ShoppingBag,
  HeartHandshake,
  Stethoscope,
  Landmark,
  UtensilsCrossed,
  Briefcase,
} from 'lucide-react'

export const INDUSTRIES = [
  {
    id: 'startups',
    icon: Rocket,
    title: 'Startups',
    description: 'Launch fast with a website or MVP that helps you validate ideas and attract first users.',
  },
  {
    id: 'small-businesses',
    icon: Store,
    title: 'Small Businesses',
    description: 'Get a professional online presence that helps local customers find and trust you.',
  },
  {
    id: 'real-estate',
    icon: Building2,
    title: 'Real Estate',
    description: 'Listings, property showcases and lead-capturing websites for agents and builders.',
  },
  {
    id: 'education',
    icon: GraduationCap,
    title: 'Education',
    description: 'Institutes, coaches and ed-tech platforms that inform, enrol and engage students.',
  },
  {
    id: 'ecommerce',
    icon: ShoppingBag,
    title: 'E-Commerce',
    description: 'Online stores built around smooth browsing, checkout and repeat purchases.',
  },
  {
    id: 'ngos',
    icon: HeartHandshake,
    title: 'NGOs',
    description: 'Mission-driven websites that build credibility, share impact and encourage support.',
  },
  {
    id: 'healthcare',
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'Clinics and practitioners communicating trust, services and appointment paths online.',
  },
  {
    id: 'finance',
    icon: Landmark,
    title: 'Finance',
    description: 'Secure, clear and compliant digital experiences for financial services.',
  },
  {
    id: 'hospitality',
    icon: UtensilsCrossed,
    title: 'Hospitality',
    description: 'Restaurants, hotels and venues with appetising menus, bookings and walk-in appeal.',
  },
  {
    id: 'professional-services',
    icon: Briefcase,
    title: 'Professional Services',
    description: 'Consultants, agencies and firms that win credibility and clients through their website.',
  },
]