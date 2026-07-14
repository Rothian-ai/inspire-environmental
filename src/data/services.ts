import type { ServiceEntry } from './types'

/** Full service catalogue. `featured` services surface on the homepage. */
export const services: ServiceEntry[] = [
  {
    slug: 'sediment-profile-imaging-plan-view-spi-pv-surveys',
    title: 'Sediment Profile and Plan View Imaging (SPI/PV) Surveys',
    excerpt:
      'Non-extractive, image-based benthic surveys that reveal sediment structure and ecosystem function — the technology INSPIRE pioneered.',
    image: '/images/service-spi-pv.jpg',
    featured: true,
  },
  {
    slug: 'dredged-material-management',
    title: 'Dredged Material Management',
    excerpt: 'Assessment, monitoring, and beneficial-use guidance for dredged material placement across marine and coastal sites.',
    image: '/images/service-dredged.jpg',
    featured: true,
  },
  {
    slug: 'benthic-habitat-mapping',
    title: 'Benthic Habitat Mapping',
    excerpt: 'Integrated acoustic and imagery mapping that classifies seabed habitats and cross-references Essential Fish Habitat.',
    image: '/images/service-habitat-mapping.webp',
    featured: true,
  },
  {
    slug: 'fisheries-monitoring-plans',
    title: 'Fisheries Monitoring Plans',
    excerpt: 'Regulator-ready monitoring plans designed and ushered through permitting for offshore wind and coastal projects.',
    image: '/images/service-fisheries-monitoring.jpg',
    featured: true,
  },
  {
    slug: 'rovs-high-resolution-video-3d-photogrammetry',
    title: 'ROVs, High Resolution Video & 3D Photogrammetry',
    excerpt: 'Advanced imaging of hard structures, reefs, and infrastructure — building 3D models for condition and ecology assessment.',
    image: '/images/service-rov.jpg',
    featured: true,
  },
  {
    slug: 'data-visualization',
    title: 'Data Visualization',
    excerpt: 'Turning complex marine datasets into clear, interactive visuals and digital twins via the Popup platform.',
    image: '/images/service-data-viz.jpg',
    featured: true,
  },
  { slug: 'benthic-resource-assessments', title: 'Benthic Resource Assessments', excerpt: 'Characterizing benthic communities and resources to support baseline studies, permitting, and monitoring.', image: '/images/service-benthic-resource.jpg' },
  { slug: 'essential-fish-habitat-efh-assessments', title: 'Essential Fish Habitat (EFH) Assessments', excerpt: 'Assessments that map and evaluate Essential Fish Habitat to inform impact analysis and consultation.', image: '/images/service-efh.jpg' },
  { slug: 'sediment-grab-sampling', title: 'Sediment Grab Sampling', excerpt: 'Conventional grab sampling for sediment physical, chemical, and biological characterization.', image: '/images/service-grab.jpg' },
  { slug: 'towed-video-surveys', title: 'Towed Video Surveys', excerpt: 'Continuous towed video transects for efficient seabed and habitat reconnaissance.', image: '/images/service-towed.jpg' },
  { slug: 'submerged-aquatic-vegetation-surveys', title: 'Submerged Aquatic Vegetation Surveys', excerpt: 'Mapping and monitoring of seagrass and other submerged aquatic vegetation.', image: '/images/service-sav.jpg' },
  { slug: 'forward-scouting', title: 'Forward Scouting', excerpt: 'Early-stage reconnaissance combining SPI/PV and MBES to identify environmental constraints and route options.', image: '/images/service-forward-scouting.jpg' },
  { slug: 'nature-based-design', title: 'Nature-Based Design Advisory and Support', excerpt: 'Advisory and evidence to design, permit, and verify nature-positive marine infrastructure.', image: '/images/service-nbd.jpg' },
  { slug: 'habitat-creation-and-restoration', title: 'Habitat Creation and Restoration', excerpt: 'Design and monitoring support for habitat creation, restoration, and enhancement.', image: '/images/service-habitat-restoration.jpg' },
  { slug: 'benthic-monitoring-plans-and-implementation', title: 'Benthic Monitoring Plans and Implementation', excerpt: 'Comprehensive benthic monitoring plans and their field implementation over a project lifecycle.', image: '/images/service-benthic-monitoring.jpg' },
  { slug: 'marine-growth-services', title: 'Marine Growth Services', excerpt: 'Prediction, assessment, and quantification of marine growth on introduced hard structures.', image: '/images/service-marine-growth.jpg' },
  { slug: 'sound-field-modelling', title: 'Sound Source, Propagation, and Mitigation Modelling', excerpt: 'Physics-based modelling of underwater sound sources, propagation, and mitigation across the project lifecycle.', image: '/images/service-sound-modelling.jpg' },
  { slug: 'underwater-noise-exposure-assessments', title: 'Marine Acoustic Regulatory Support', excerpt: 'Regulator-aligned underwater noise exposure assessments and permitting support.', image: '/images/service-acoustic-regulatory.jpg' },
  { slug: 'protected-species-mitigation-and-monitoring-plans-psmmps', title: 'Animal Risk Modelling and Assessments', excerpt: 'Species-specific risk modelling, protected-species mitigation, and monitoring plans.', image: '/images/service-animal-risk.jpg' },
  { slug: 'ports-and-harbors-development-support', title: 'Ports and Harbors Development Support', excerpt: 'Environmental science supporting port and harbor development, expansion, and dredging.', image: '/images/service-ports.jpg' },
  { slug: 'contaminated-sediment-characterization', title: 'Contaminated Sediment Characterization', excerpt: 'Characterizing contaminated sediments and predicting contaminant fate for risk assessment and remediation.', image: '/images/service-contaminated.jpg' },
  { slug: 'expert-witness-and-litigation-support', title: 'Expert Witness and Litigation Support', excerpt: 'Scientifically defensible expert testimony and litigation support.', image: '/images/service-witness.jpg' },
  { slug: 'public-engagement', title: 'Public Engagement', excerpt: 'Stakeholder, community, and Tribal engagement to build understanding and project acceptability.', image: '/images/service-public.jpg' },
  { slug: 'regulatory-support-services', title: 'Regulatory Support Services', excerpt: 'End-to-end regulatory strategy, permitting, and compliance support.', image: '/images/service-regulatory.jpg' },
  { slug: 'gis', title: 'Geospatial Science and Mapping', excerpt: 'GIS analysis, spatial modelling, and mapping for marine and coastal projects.', image: '/images/service-gis.jpg' },
  { slug: 'learning-outreach', title: 'Learning & Outreach', excerpt: 'Educational materials, training, and outreach that make marine science understandable.', image: '/images/service-learning.jpg' },
  { slug: 'acoustic-telemetry', title: 'Acoustic Telemetry', excerpt: 'Tracking the presence and movement of fish species using acoustic receivers and transmitters.', image: '/images/service-telemetry.jpg' },
  { slug: 'environmental-dna-edna-studies', title: 'Environmental DNA (eDNA) Studies', excerpt: 'Non-extractive eDNA sampling to characterize species presence and community composition.', image: '/images/service-edna.jpg' },
  { slug: 'baited-remote-under-water-video-bruv-and-plan-view-pv-surveys', title: 'Baited Remote Underwater Video (BRUV) and Plan View (PV) Surveys', excerpt: 'Non-extractive video surveys characterizing fish communities and habitat use.', image: '/images/service-bruv.jpg' },
  { slug: 'trawl-surveys', title: 'Trawl Surveys', excerpt: 'Conventional trawl surveys for fisheries resource characterization.', image: '/images/service-trawl.jpg' },
  { slug: 'trap-and-fish-pot-surveys', title: 'Trap and Fish Pot Surveys', excerpt: 'Ventless trap and fish pot surveys managed in partnership with commercial fishers.', image: '/images/service-traps.jpg' },
  { slug: 'image-analysis', title: 'Image Analysis', excerpt: 'Automated and expert analysis of benthic and structural imagery, including feature detection.', image: '/images/service-image-analysis.png' },
  { slug: 'data-analytics-and-management', title: 'Data Management', excerpt: 'Cloud-based data standardization, integration, and portfolio-level management.', image: '/images/service-data-viz.jpg' },
  { slug: 'strategic-construction-noise-consulting', title: 'Strategic Construction Noise Consulting', excerpt: 'Strategic consulting to manage construction noise impacts and mitigation.', image: '/images/service-noise-consulting.jpg' },
]

export const featuredServices = services.filter((s) => s.featured)
export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]))
export const serviceByTitle = Object.fromEntries(services.map((s) => [s.title, s]))
