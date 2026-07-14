import type { ProjectEntry } from './types'

/** Curated project case studies. Featured ones surface on the homepage carousel. */
export const projects: ProjectEntry[] = [
  {
    slug: 'morro-bay-california-wind-energy-area-risk-evaluation-fisheries-desktop-study-and-data-visualization-platform',
    title: 'Morro Bay, California Wind Energy Area Risk Evaluation',
    excerpt:
      'Risk Evaluation, Fisheries Desktop Study, and Data Visualization Platform. INSPIRE conducted a desktop Risk Assessment of permitting risks associated with a potential lease block within the Morro Bay Wind Energy Area.',
    image: '/images/project-morro-bay.png',
    sectors: ['Offshore Energy and Telecommunications'],
    featured: true,
    sections: [
      {
        title: 'Desktop Risk Assessment',
        body: 'INSPIRE, with its team of subject matter experts, provided a desktop Risk Assessment of potential permitting risks associated with the anticipated sale and subsequent purchase of a potential lease block within the Morro Bay Wind Energy Area. The subsequent report outlined the methodology used to make risk assumptions and broke down risk areas by group and spatial area, providing an overview of areas with the greatest potential risks and assumptions for potential impacts and implications.',
        image: '/images/project-morro-bay.png',
      },
    ],
  },
  {
    slug: 'us-epa-dredged-material-monitoring',
    title: 'US EPA Dredged Material Monitoring',
    excerpt:
      'Our data scientists worked closely with the U.S. Environmental Protection Agency to develop an intuitive database for tracking dredging projects and beneficial use applications.',
    image: '/images/project-epa.jpg',
    sectors: ['Government', 'Integrated Sediment Management'],
    featured: true,
    meta: [
      { label: 'Client', value: 'US EPA' },
      { label: 'Locations', value: 'Massachusetts Bay, Puerto Rico, Guam, New York Bight' },
      { label: 'Years', value: '2020–2022' },
    ],
    sections: [
      {
        title: 'Multi-region monitoring under a TSAWP II contract',
        body: 'As a sub-contractor under a TSAWP II Multiple-Award Contract, INSPIRE collected bathymetric, physical, chemical, and biological data to evaluate the environmental condition of dredged material placement sites and surrounding areas. This database combined two previously separate work streams to improve management of dredged sediment and coastal resources.',
        image: '/images/project-epa.jpg',
      },
    ],
  },
  {
    slug: 'monitoring-technologies-for-ghost-gear-and-ecosystem-biodiversity-white-paper',
    title: 'Monitoring Technologies for Ghost Gear and Ecosystem Biodiversity',
    excerpt: 'INSPIRE is participating on a team to refine monitoring technologies for ecosystem biodiversity associated with offshore wind development.',
    image: '/images/project-ghost-gear.jpg',
    sectors: ['Offshore Energy and Telecommunications'],
    featured: true,
    sections: [
      {
        title: 'Refining biodiversity monitoring technology',
        body: 'INSPIRE is participating on a team to refine monitoring technologies for ecosystem biodiversity associated with offshore wind development.',
        image: '/images/project-ghost-gear.jpg',
      },
    ],
  },
  {
    slug: 'comparative-acoustic-impacts-of-impact-and-vibratory-pile-driving',
    title: 'CAPE Holland Vibroacoustic Modelling',
    excerpt:
      'INSPIRE is working with CAPE Holland to develop simulations of the sound field resulting from vibratory pile installation and investigate noise-induced behavioral responses in marine mammals.',
    image: '/images/project-cape-holland.jpg',
    sectors: ['Offshore Energy and Telecommunications'],
    featured: true,
    sections: [
      {
        title: 'Comparing impact and vibratory pile driving',
        body: "INSPIRE and Venterra's Environmental Service Line are developing a detailed pile driving acoustic source model to compare potential impacts of impact and vibratory pile driving on select marine species. Using state-of-the-art finite element and acoustic propagation codes, INSPIRE is characterizing the sound sources of impact and vibratory pile driving through an extensive modelling effort comparing the resulting sound fields from different hammer types and pile geometries.",
        image: '/images/project-cape-holland.jpg',
      },
    ],
  },
  {
    slug: 'south-fork-offshore-wind-project',
    title: 'South Fork Offshore Wind Project',
    excerpt:
      'We collected SPI/PV imagery at 161 stations within the proposed South Fork Wind Farm, along the transmission cable route, and at reference stations.',
    image: '/images/project-sfw.jpg',
    sectors: ['Offshore Energy and Telecommunications'],
    meta: [
      { label: 'Client', value: 'Ørsted' },
      { label: 'Location', value: '~35 miles east of Montauk Point, NY' },
      { label: 'Capacity', value: '132 MW across 12 turbines' },
    ],
    sections: [
      {
        title: 'Benthic Assessment and Habitat Mapping',
        body: 'INSPIRE collected SPI/PV imagery at 161 stations sampled across two survey years (2017, 2018) within the wind farm and cable route, ground-truthed against MBES and side-scan sonar to map benthic habitats and cross-reference to Essential Fish Habitat (EFH).',
        image: '/images/project-sfw.jpg',
      },
      {
        title: 'Fisheries Monitoring',
        body: 'INSPIRE developed a Fisheries Research and Monitoring Plan aligned with BOEM 2019 guidelines and state recommendations, in partnership with the Commercial Fisheries Research Foundation (CFRF) managing beam trawl, fish pot, and ventless trap survey data.',
        image: '/images/project-telemetry.jpg',
      },
    ],
  },
  {
    slug: 'acoustic-telemetry-monitoring-of-highly-migratory-fish-species',
    title: 'Regional Monitoring of Highly Migratory Species Using Acoustic Telemetry',
    excerpt:
      'INSPIRE partnered with the Anderson Cabot Center for Ocean Life to conduct the first and largest regional fisheries monitoring effort for US offshore wind.',
    image: '/images/project-telemetry.jpg',
    sectors: ['Offshore Energy and Telecommunications'],
    meta: [
      { label: 'Partner', value: 'New England Aquarium' },
      { label: 'Scale', value: '350+ transmitters, 11 species, 70+ receivers' },
      { label: 'Area', value: 'Southern New England WEAs' },
    ],
    sections: [
      {
        title: 'Monitoring Offshore Wind Impacts on Highly Migratory Species',
        body: 'INSPIRE has partnered with the Anderson Cabot Center for Ocean Life at the New England Aquarium to monitor the presence and persistence of Highly Migratory Species (HMS) in and around the WEA south of Rhode Island and Massachusetts using acoustic telemetry. To date, INSPIRE scientists have contributed to the deployment of over 350 transmitters on 11 species of HMS, actively monitored by an array of at least 70 acoustic receivers positioned in nine lease areas. This is the first and largest regional fisheries monitoring effort for US offshore wind.',
        image: '/images/project-telemetry.jpg',
      },
    ],
  },
  {
    slug: 'monitoring-of-the-historic-area-remediation-site-hars-2019-2024',
    title: 'Monitoring of the Historic Area Remediation Site (HARS)',
    excerpt:
      'INSPIRE was the prime contractor on the USACE New York District contract for monitoring at the HARS, normalizing a 20-year record of bathymetric data.',
    image: '/images/project-hars.jpg',
    sectors: ['Government', 'Integrated Sediment Management'],
    meta: [
      { label: 'Client', value: 'USACE New York District' },
      { label: 'Location', value: 'New York Bight' },
      { label: 'Years', value: '2019–2024' },
    ],
    sections: [
      {
        title: 'Two decades of bathymetric monitoring',
        body: 'INSPIRE was the prime contractor on the USACE New York District’s contract for monitoring at the HARS. GIS analysts normalized approximately 20 years of bathymetric data to a 2017 surface and performed comparisons for 1, 2, 3, 5, and 10-year periods. Depth-change models were developed to estimate volumetric coverage of managed units, augmented by an interactive web-visualization with a slider tool allowing users to compare datasets themselves.',
        image: '/images/project-hars.jpg',
      },
    ],
  },
  {
    slug: 'empire-wind-offshore-wind-project',
    title: 'Empire Wind Offshore Wind Project',
    excerpt:
      'Fisheries scientists conducting BRUV monitoring at Empire Wind Farm are collaborating with eDNA researchers to conduct concurrent sampling.',
    image: '/images/project-empire.jpg',
    sectors: ['Offshore Energy and Telecommunications'],
    sections: [
      {
        title: 'BRUV and eDNA monitoring',
        body: 'INSPIRE is conducting a BRUV survey within the Empire Wind Lease Area to monitor potential changes in fish community composition over time and distance from turbines. This is paired with eDNA sampling to get a more complete understanding of the fish community.',
        image: '/images/project-empire.jpg',
      },
    ],
  },
  {
    slug: 'nyserda-offshore-wind-master-plan-2-0',
    title: "NYSERDA's Offshore Wind – Master Plan 2.0",
    excerpt:
      'Environmental desktop studies to inform both New York State and BOEM on the suitability of siting and leasing regional deep water zones for offshore wind development.',
    image: '/images/project-nyserda.jpg',
    sectors: ['Government', 'Offshore Energy and Telecommunications'],
    sections: [
      {
        title: 'Deep water siting studies',
        body: 'The New York State Offshore Master Plan 2.0 Deep Water was launched in 2022 as the state’s next step toward developing 2,400 MW of wind energy off the New York coast by 2030. Environmental desktop studies reviewed available data and identified gaps on resources in the Area of Analysis that may be impacted by offshore wind, informing siting and leasing recommendations to BOEM.',
        image: '/images/project-nyserda.jpg',
      },
    ],
  },
  {
    slug: 'mapping-seafood-waste-impacts',
    title: 'Mapping Seafood Waste Impacts',
    excerpt: 'For more than a decade, INSPIRE scientists have delineated the footprint and studied the environmental impacts of seafood waste discharged in Alaska.',
    image: '/images/project-seafood.jpg',
    sectors: ['Integrated Sediment Management'],
    sections: [
      {
        title: 'A decade of remediation support',
        body: 'For more than a decade, scientists from INSPIRE have been delineating the footprint and studying the environmental impacts of seafood waste discharged from floating and land-based processing plants across multiple Alaskan locations, serving as advisors during consent decree negotiations and developing data visualization tools to communicate findings to stakeholders and regulators.',
        image: '/images/project-seafood.jpg',
      },
    ],
  },
  {
    slug: 'deepwater-horizon-oil-spill',
    title: 'Deepwater Horizon Oil Spill',
    excerpt: 'Our team was hired to help assess benthic environmental concerns following the Deepwater Horizon oil spill.',
    image: '/images/project-dwh.jpg',
    sectors: ['Integrated Sediment Management'],
    sections: [
      {
        title: 'Benthic impact assessment',
        body: 'Our team was hired to help assess benthic environmental concerns following the Deepwater Horizon oil spill, bringing our reputation for data quality and integrity to a nationally significant environmental response.',
        image: '/images/project-dwh.jpg',
      },
    ],
  },
  {
    slug: 'biological-assessment-and-nature-inclusive-design-at-pier-39',
    title: 'Biological Assessment and Nature-Inclusive Design at Pier 39',
    excerpt:
      'INSPIRE provided biological assessment support to assist a possible change in remediation requirements at Pier 39.',
    image: '/images/project-pier39.jpg',
    sectors: ['Coastal Resiliency and Climate Solutions'],
    sections: [
      {
        title: 'Nature-inclusive remediation',
        body: 'INSPIRE Environmental provided biological assessment support to assist a possible change in remediation requirements to reduce the 1:1 ratio of suggested 10-acre offsite compensatory mitigation to offset conversion of habitat across the entire remediation area at Pier 39. Work involved reviewing species designations, assessing hardscape habitat potential, and recommending design enhancements for fish species like herring and rockfish.',
        image: '/images/project-pier39.jpg',
      },
    ],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))
