export interface ContentSection {
  eyebrow?: string
  title: string
  body: string
  image?: string
  imageAlt?: string
}

export interface StaffMember {
  name: string
  role: string
  image?: string
}

export interface RelatedProject {
  title: string
  excerpt?: string
  slug?: string
  image?: string
}

export interface RelatedResource {
  title: string
  type: 'Video' | 'Publication' | 'Brochure' | 'Webinar' | 'Story Map' | 'News'
  excerpt?: string
  image?: string
}

export interface DetailEntry {
  slug: string
  title: string
  /** short card blurb used on index pages and menus */
  excerpt: string
  /** hero paragraph on the detail page */
  intro: string
  image: string
  overview?: string
  overviewImage?: string
  sections: ContentSection[]
  staff?: StaffMember[]
  relatedServices?: string[] // service titles
  projects?: RelatedProject[]
  resources?: RelatedResource[]
}

export interface ServiceEntry {
  slug: string
  title: string
  excerpt: string
  image: string
  featured?: boolean
}

export interface ProjectEntry {
  slug: string
  title: string
  excerpt: string
  image?: string
  sectors: string[]
  meta?: { label: string; value: string }[]
  sections?: ContentSection[]
  featured?: boolean
}
