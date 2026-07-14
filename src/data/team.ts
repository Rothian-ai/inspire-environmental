import type { StaffMember } from './types'

export interface TeamGroup {
  title: string
  subtitle: string
  members: StaffMember[]
}

export const teamGroups: TeamGroup[] = [
  {
    title: 'Management Team',
    subtitle: 'Meet the People Leading INSPIRE Environmental',
    members: [
      { name: 'Jeanine Boyle, BA', role: 'Chief Executive Officer', image: '/images/team/jeanine.jpg' },
      { name: 'Anntonette Zembrzuska Alberti, JD', role: 'VP of Strategic Growth', image: '/images/team/anntonette.jpg' },
      { name: 'Kathy Vigness-Raposa, PhD', role: 'VP of Science and Technical Delivery', image: '/images/team/kathy.jpg' },
      { name: 'Tina Knips, BS, CPA', role: 'VP of Finance and Administration', image: '/images/team/tina.jpg' },
      { name: 'Annie Murphy, PhD', role: 'Senior Director, Head of UK', image: '/images/team/annie.jpg' },
      { name: 'Marisa Guarinello, MS', role: 'Senior Director of Applied Geospatial Science', image: '/images/team/marisa.jpg' },
      { name: 'Brian Gervelis, MS', role: 'Director of Fisheries', image: '/images/team/brian.jpg' },
      { name: 'Lianne Allen-Jacobson, PhD', role: 'Director of Data Products and Analytics', image: '/images/team/lianne.jpg' },
    ],
  },
  {
    title: 'Technical Service Delivery',
    subtitle: 'Meet the People Behind INSPIRE Environmental',
    members: [
      { name: 'Dara Wilber, PhD', role: 'Senior Fisheries Scientist', image: '/images/team/dara.jpg' },
      { name: 'Connor Capizzano, PhD', role: 'Senior Scientist', image: '/images/team/connor.jpg' },
      { name: 'Cristian Graupe, PhD', role: 'Senior Scientist Marine Acoustics', image: '/images/team/cristian.jpg' },
      { name: 'Zach McKelvey, MS', role: 'Senior Scientist', image: '/images/team/zach.jpg' },
      { name: 'Alex Zygmunt, MS', role: 'Project Scientist', image: '/images/team/alex-z.webp' },
      { name: 'Quincy Milton III, MS, CE', role: 'Project Scientist', image: '/images/team/quincy.jpg' },
    ],
  },
  {
    title: 'Data Acquisition',
    subtitle: 'Meet the People Behind INSPIRE Environmental',
    members: [
      { name: 'Kristy Gustafson, BS', role: 'Field Logistics Manager', image: '/images/team/kristy.jpg' },
      { name: 'Mitchell Kennedy, BS', role: 'Field Operations Manager', image: '/images/team/mitch.jpg' },
      { name: 'Jack Reynolds, MS', role: 'Oceanographic Technician II', image: '/images/team/jack.jpg' },
      { name: 'James Roth', role: 'Equipment Coordinator', image: '/images/team/james.jpg' },
      { name: 'Charles "Chuck" Holloway, MS', role: 'Oceanographic Technician', image: '/images/team/chuck.jpg' },
    ],
  },
  {
    title: 'Data Science & GIS',
    subtitle: 'Meet the People Behind INSPIRE Environmental',
    members: [
      { name: 'Ben Taylor, BS', role: 'GIS Manager', image: '/images/team/ben.jpg' },
      { name: 'Kelsey Brown, MS', role: 'Data Specialist', image: '/images/team/kelsey.jpg' },
      { name: 'Jenn Croteau, BS', role: 'Project Scientist', image: '/images/team/jenn.jpg' },
      { name: 'Steve Sabo, BA', role: 'Image Specialist II and Graphic Designer', image: '/images/team/steve.jpg' },
      { name: 'Alex Rhoads, MS', role: 'Data Specialist II and Statistics', image: '/images/team/alex-r.jpg' },
    ],
  },
  {
    title: 'Finance and Functions',
    subtitle: 'Meet the People Behind INSPIRE Environmental',
    members: [
      { name: 'Ellen Bellagamba Fucile, MA', role: 'Reporting Manager', image: '/images/team/ellen.jpg' },
      { name: 'Kit van Wagner, MS, Ed.S.', role: 'Director of Training', image: '/images/team/kit.jpg' },
      { name: 'Jennifer Stone, MS', role: 'HSSE and Vessel Assurance Manager', image: '/images/team/jennifer-stone.jpg' },
      { name: 'Elena Maggiacomo, MBA', role: 'Staff Accountant', image: '/images/team/elena.jpg' },
      { name: 'Jennie Gomes, MBA', role: 'Report Production Assistant', image: '/images/team/jennie.jpg' },
      { name: 'Jenna Nizzardini', role: 'Bookkeeper', image: '/images/team/jenna.jpg' },
    ],
  },
  {
    title: 'Venterra Environmental Service Line — European Team',
    subtitle: "Meet the People Behind Venterra's Environmental Service Line",
    members: [
      { name: 'Catarina Aires, MS', role: 'Senior Offshore Environmental Consultant', image: '/images/team/catarina.jpg' },
      { name: "Joey O'Connor", role: 'Principal Marine Environmental Scientist', image: '/images/team/joey.jpg' },
      { name: 'Maggie Starr', role: 'Marine/Terrestrial Ecologist and Environmental Consultant', image: '/images/team/maggie.jpg' },
      { name: 'Charlotte Manwaring, BA', role: 'Senior Consultant', image: '/images/team/charlotte.jpg' },
      { name: 'Niamh Connolly, MS', role: 'Assistant Environmental Scientist', image: '/images/team/niamh.jpg' },
      { name: 'Harrison Bishop, BS', role: 'Engineer, Geologist and GIS Analyst', image: '/images/team/harrison.jpg' },
    ],
  },
  {
    title: 'Founders',
    subtitle: 'Meet the People Behind INSPIRE Environmental',
    members: [
      { name: 'Drew A. Carey, PhD', role: 'Founder / Principal Scientist Emeritus', image: '/images/team/drew.jpg' },
      { name: 'Joe Germano, PhD', role: 'Founder / Principal Scientist Emeritus', image: '/images/team/joe.jpg' },
    ],
  },
]

export interface TimelineEvent {
  year: string
  title: string
  body: string
  image: string
}

export const timeline: TimelineEvent[] = [
  {
    year: '2015',
    title: 'Our Origin Story',
    body: 'The union of two established environmental consulting firms: CoastalVision and Germano & Associates. The name, logo, and tagline for the new venture were crowd-sourced by prospective employees.',
    image: '/images/timeline-2015.jpg',
  },
  {
    year: '2015–2018',
    title: 'Getting Down to Business',
    body: 'INSPIRE engaged in multiple seafloor assessments with the largest inventory of Sediment Profile Image (SPI) cameras in the world, as well as more experience in data interpretation than any other provider. Work in the offshore wind industry facilitated INSPIRE’s expansion from a purely seafloor focus to other ocean science areas, including fisheries and marine acoustics.',
    image: '/images/timeline-2022.jpg',
  },
  {
    year: '2018',
    title: 'Move to New Offices',
    body: "INSPIRE's headquarters moved to the Innovate Newport building in the heart of Newport, Rhode Island. Located in a beautifully restored school building, INSPIRE Environmental's offices occupy the third floor with views across the neighborhood.",
    image: '/images/timeline-2018.jpg',
  },
  {
    year: '2022',
    title: 'Expansion',
    body: 'In July 2022, INSPIRE Environmental was acquired by the Venterra Group, an Offshore Wind Services group with a mission to support the development of offshore wind globally from inception to decommissioning. Venterra is facilitating the transition to renewable energy and our partnership drives growth and opportunity across all sectors of the business.',
    image: '/images/timeline-2022.jpg',
  },
  {
    year: '2024',
    title: "Leading Venterra's Environmental Service Line",
    body: "INSPIRE leads the Venterra Group's global Environmental Service Line. We provide global environmental assessments and ecological surveys for renewables, specializing in benthic habitats, fisheries, marine mammals, acoustics, and more. We set U.S. standards for benthic habitat assessments and support biodiversity and nature-based design in offshore wind projects worldwide.",
    image: '/images/timeline-2024.jpg',
  },
  {
    year: '2026',
    title: 'UK Expansion',
    body: "INSPIRE expanded its international offering with a permanent operational base in Aberdeen. The move brings its integrated marine environmental science capability directly into Europe's busiest offshore energy hub and enables rapid mobilisation across Scotland, the wider UK and Europe.",
    image: '/images/timeline-2026.jpg',
  },
]
