/** Site-wide company facts, navigation, and shared content. */

export const company = {
  name: 'INSPIRE Environmental',
  tagline: 'Trusted Science. Effective Decision-Making.',
  subTagline: 'Global Perspective. Local Delivery from the USA and the UK.',
  locations: ['Newport, RI, USA', 'Aberdeen, Scotland'],
  addresses: {
    usa: '513 Broadway Suite 314, Newport, RI 02840',
    uk: 'Denmore Road, Bridge of Don, Aberdeen, Scotland, UK AB23 8JW',
  },
  phone: '1-401-849-9236',
  phoneHref: 'tel:14018499236',
  email: 'Inspire.Info@venterra-group.com',
  linkedin: 'https://www.linkedin.com/company/inspire-environmental',
  portal: 'https://fileshare.inspireenvironmental.com/#/signin',
  venterra: 'https://venterra-group.com/who-we-are/at-a-glance/',
}

export interface NavChild {
  label: string
  to: string
}

export interface NavItem {
  label: string
  to: string
  children?: NavChild[]
}

export const navigation: NavItem[] = [
  {
    label: 'Expertise',
    to: '/our-expertise',
    children: [
      { label: 'Soft Sediment Ecology', to: '/expertise/soft-sediment-ecology' },
      { label: 'Hard Habitat Ecology', to: '/expertise/hard-habitat-ecology' },
      { label: 'Fisheries', to: '/expertise/fisheries' },
      { label: 'Marine Acoustics', to: '/expertise/acoustics' },
      { label: 'Data Acquisition', to: '/expertise/data-acquisition' },
      { label: 'Nature-Based Design', to: '/expertise/nature-based-design' },
      { label: 'Advanced Data Services', to: '/expertise/advanced-data-services' },
    ],
  },
  {
    label: 'Sectors',
    to: '/sectors',
    children: [
      { label: 'Offshore Energy and Telecommunications', to: '/sector/energy-telecommunications' },
      { label: 'Integrated Sediment Management', to: '/sector/integrated-sediment-management' },
      { label: 'Government', to: '/sector/government' },
      { label: 'Coastal Resiliency and Climate Solutions', to: '/sector/climate-solutions' },
      { label: 'Aquaculture', to: '/sector/aquaculture' },
    ],
  },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  {
    label: 'About Us',
    to: '/about-us',
    children: [
      { label: 'Overview', to: '/about-us' },
      { label: 'Safety & Responsibility', to: '/safety-and-responsibility' },
      { label: 'Geographies', to: '/geographies' },
    ],
  },
  { label: 'Resources', to: '/resources' },
  { label: 'Careers', to: '/careers' },
]

export const whatWeDo = [
  {
    title: 'Trusted Science',
    body: "We are INSPIRE Environmental, leading the Venterra Group's global Environmental Service Line. We apply rigorous science to inform complex offshore development, providing specialized expertise in the assessment, monitoring, and management of marine and freshwater resources.",
  },
  {
    title: 'Effective Decision-Making',
    body: 'We support project decisions with targeted, innovative tools for data collection and interpretation. Our integrated, cost-efficient assessments characterize complex ecosystems and deliver clear visuals and digital tools to inform regulators and stakeholders.',
  },
  {
    title: 'Global Presence',
    body: "With offices in the United States and the United Kingdom, and as part of Venterra's global network, we deliver local expertise with international reach across offshore energy, ports, and coastal resilience markets.",
  },
  {
    title: 'Our Commitment',
    body: 'We implement industry-leading safety and quality standards to reduce risk in data acquisition and interpretation. We respect cultural values, community priorities, and environmental justice in how we work.',
  },
]

export const testimonials = [
  {
    quote:
      'Due to a lack of personnel, we had to shelve a really great project. INSPIRE came onboard, listened to our needs, conducted a deep dive to really understand the project and the data, and developed excellent data and GIS solutions to push the project across the finish line. Thank you!',
    author: 'Matt Dornback',
    role: 'Environmental Scientist, NOAA Office for Coastal Management',
    org: 'NOAA',
  },
  {
    quote:
      'INSPIRE is unique among consulting firms due to their attention to detail and the thoughtful way they present the data they collect and analyze.',
    author: 'Aileen Kenney',
    role: 'Ørsted U.S. Offshore Wind',
    org: 'Ørsted',
  },
  {
    quote:
      "INSPIRE Environmental's unparalleled benthic and fisheries expertise, along with their data visualization, has made them a preferred partner on the COPs we lead for our offshore wind clients. Highly recommended!",
    author: 'KC Sahl',
    role: 'National Director of Offshore Wind, VHB',
    org: 'VHB',
  },
]

export const stats = [
  { value: 500, suffix: '+', label: 'Marine science projects delivered worldwide' },
  { value: 71018, suffix: '', label: 'Hours worked in 2025 with zero injuries recorded' },
  { value: 50, suffix: '+', label: 'Countries with INSPIRE projects and exceptional HSSE records' },
  { value: 10, suffix: '+', label: 'Years in business with a stellar safety record' },
]

export const clientLogos = [
  { src: '/logos/client-1.png', alt: 'Client logo' },
  { src: '/logos/client-2.png', alt: 'Client logo' },
  { src: '/logos/client-3.png', alt: 'Client logo' },
  { src: '/logos/client-4.png', alt: 'Client logo' },
  { src: '/logos/client-5.png', alt: 'Client logo' },
  { src: '/logos/client-6.png', alt: 'Client logo' },
]

export const venterraBlurb = {
  eyebrow: 'Part of the Venterra Group — nine companies powering offshore wind',
  title: 'Together, we deliver the integrated engineering and environmental expertise that drives offshore wind forward',
  body: 'INSPIRE Environmental is part of the Venterra Group, a global family of nine specialist companies delivering the full range of engineering and scientific services for offshore wind. Together, we support every stage of the project lifecycle—from early site assessment and design through installation, operation, and decommissioning—helping developers build cleaner energy with confidence.',
}
