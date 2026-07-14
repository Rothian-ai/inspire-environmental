import type { DetailEntry } from './types'

export const sectors: DetailEntry[] = [
  {
    slug: 'energy-telecommunications',
    title: 'Offshore Energy and Telecommunications',
    excerpt:
      'Providing expertise in environmental impact assessments, regulatory compliance, and sustainable practices to ensure responsible and ecological operations.',
    intro:
      'The ocean provides abundant opportunities for renewable energy generation, particularly for coastal cities with large populations and limited space for energy development. With booming development in offshore wind, subsea electric and telecommunications cables, and traditional offshore energy, much of our work is focused on this sector.',
    image: '/images/sector-energy.jpg',
    overview:
      'This sector demands expertise in benthic ecology, fisheries, marine mammals, acoustics, and archaeology. Our team has a proven track record, successfully supporting the developers of over half of U.S. offshore wind lease areas and their subsea transmission cables. We also have a long history of providing environmental assessments, monitoring, and management for offshore oil, gas, and telecom projects globally.',
    sections: [
      {
        eyebrow: 'Offshore Wind',
        title: 'Full-lifecycle environmental support for offshore wind',
        body: 'Full-lifecycle environmental support for offshore wind around the globe—from derisking, site selection, and permitting to construction and operational monitoring and adaptive management.',
        image: '/images/energy-wind.jpg',
      },
      {
        eyebrow: 'Oil & Gas',
        title: 'Science-driven support for decommissioning',
        body: 'Science-driven environmental support for offshore oil and gas decommissioning—from baseline studies and non-extractive monitoring to acoustic modelling, reefing strategies, and stakeholder engagement.',
        image: '/images/energy-oilgas.png',
      },
      {
        eyebrow: 'Subsea Cables',
        title: 'Subsea Transmission and Telecommunications Cables',
        body: 'End-to-end environmental support for derisking, planning, routing, permitting, and monitoring for global subsea cable infrastructure.',
        image: '/images/energy-subsea.jpg',
      },
      {
        title: 'We Use Non-Extractive Survey Methodologies to Minimize Project Impacts',
        body: 'We primarily use non-extractive survey methodologies like the Sediment Profile Imaging/Plan View (SPI/PV) camera system, remotely operated vehicles (ROVs) equipped with high resolution camera systems, Baited Remote Underwater Video (BRUV), and eDNA to assess benthic and fish communities without causing harm to marine habitats and biota. These approaches avoid the negative environmental impacts associated with extractive surveys (grabs, trawls) and provide a more holistic and integrated view of the environment.',
        image: '/images/energy-bruv.jpg',
      },
    ],
    relatedServices: [
      'Sediment Profile and Plan View Imaging (SPI/PV) Surveys',
      'Benthic Resource Assessments',
      'Benthic Habitat Mapping',
      'Essential Fish Habitat (EFH) Assessments',
      'Fisheries Monitoring Plans',
      'Forward Scouting',
    ],
    projects: [
      {
        title: 'Empire Wind Offshore Wind Project',
        excerpt: 'INSPIRE is conducting a BRUV survey within the Empire Wind Lease Area, paired with eDNA sampling, to monitor changes in fish community composition over time and distance from turbines.',
        slug: 'empire-wind-offshore-wind-project',
        image: '/images/project-empire.jpg',
      },
      {
        title: 'Attentive Energy Export Cable Routes Forward Scouting Survey',
        excerpt: 'Forward Scouting combining SPI/PV and reconnaissance MBES with USVs to determine environmental constraints to proposed export cable routes.',
        slug: 'attentive-energy-export-cable-routes-forward-scouting-survey',
        image: '/images/project-attentive.jpg',
      },
      {
        title: 'Morro Bay, California Wind Energy Area Risk Evaluation',
        excerpt: "INSPIRE's experts conducted a desktop Risk Assessment to determine permitting risks related to the sale and purchase of a lease block in the Morro Bay Wind Energy Area.",
        slug: 'morro-bay-california-wind-energy-area-risk-evaluation-fisheries-desktop-study-and-data-visualization-platform',
        image: '/images/project-morro-bay.png',
      },
    ],
    resources: [
      { title: 'Global Best Practices for Early-Stage Offshore Wind Development', type: 'Webinar' },
      { title: 'Environmentally Conscious Projects', type: 'Publication', excerpt: 'INSPIRE provides credible, defensible science in support of offshore wind development by prioritizing non-invasive tools in environmental monitoring.' },
      { title: 'Tribal Consultation in Developing Fisheries Monitoring Plans for Offshore Wind Farms', type: 'Publication', excerpt: 'Indigenous communities have timeless relationships with fisheries that include a culture of respect, stewardship, and sustainability.' },
    ],
  },
  {
    slug: 'integrated-sediment-management',
    title: 'Integrated Sediment Management',
    excerpt:
      'Comprehensive solutions for the assessment, monitoring, and sustainable management of sediment-related issues in aquatic ecosystems, ensuring the long-term health and resilience of vital habitats.',
    intro:
      'Since founding, we have led integrated sediment management projects, including port development and expansion, dredged material management, contaminated sediment remediation, and seafood waste management. Using Sediment Profile Imaging (SPI) and bathymetric visualizations, we monitor seafloor health and offer guidance to regulators and developers.',
    image: '/images/sector-sediment.jpg',
    overview:
      'Experience is crucial for interpreting the impact of contaminated sediments on the environment. Our analysts measure benthic biology responses accurately, assessing sediment dynamics like erosion and resuspension. Integrating SPI images with physical processes, we predict contaminant fate, quantify benthic responses, and enhance risk assessments with high-resolution bathymetric and backscatter data.',
    sections: [
      {
        title: 'Sediment Monitoring for Ecosystem Health',
        body: 'From the beginning, our company has expertly monitored and assessed dredged material disposal sites. Using integrated SPI and bathymetric visualizations, we track material placement, measure sediment cap thickness, and observe site recovery. Our skilled staff use Sediment Profiling to establish ecological baselines and verify disposal events through detailed forensic analysis.',
        image: '/images/sediment-spi.jpg',
      },
    ],
    staff: [
      { name: 'Zach McKelvey, MS', role: 'Senior Scientist', image: '/images/team/zach.jpg' },
      { name: 'Quincy Milton III, MS, CE', role: 'Project Scientist', image: '/images/team/quincy.jpg' },
    ],
    relatedServices: [
      'Ports and Harbors Development Support',
      'Contaminated Sediment Characterization',
      'Sediment Profile and Plan View Imaging (SPI/PV) Surveys',
      'Sediment Grab Sampling',
      'Dredged Material Management',
      'Animal Risk Modelling and Assessments',
    ],
    projects: [
      {
        title: 'Mapping Milford Haven Waterway',
        excerpt: 'A detailed map and dataset of sedimentary habitats of the Milford Haven Waterway was compiled from seafloor images.',
        slug: 'milford-haven',
        image: '/images/project-milford.webp',
      },
      {
        title: 'Mapping Seafood Waste Impacts',
        excerpt: 'For more than a decade, scientists from INSPIRE have been delineating the footprint and studying the environmental impacts of seafood waste.',
        slug: 'mapping-seafood-waste-impacts',
        image: '/images/project-seafood.jpg',
      },
      {
        title: 'Deepwater Horizon Oil Spill',
        excerpt: 'Our team was hired to help assess benthic environmental concerns following the Deepwater Horizon oil spill.',
        slug: 'deepwater-horizon-oil-spill',
        image: '/images/project-dwh.jpg',
      },
    ],
    resources: [
      { title: 'Environmentally Conscious Projects', type: 'Publication', excerpt: 'Credible, defensible science in support of offshore wind development, prioritizing non-invasive tools.' },
      { title: 'SPI Applications for Sediment Management', type: 'Brochure', excerpt: 'INSPIRE assesses the health of the seafloor, delivering high-quality, cost-effective solutions across a wide range of sediment management issues.' },
      { title: "INSPIRE's Statement of Qualifications (SOQ)", type: 'Brochure', excerpt: 'Seeing is believing — since the earliest days of oceanography, marine scientists have sought to accurately represent the complex ecology of the seafloor.' },
    ],
  },
  {
    slug: 'government',
    title: 'Government',
    excerpt:
      'Collaborative services for government agencies, including policy development, regulatory compliance, and environmental impact assessments that support sustainable decision-making and ensure effective environmental management at all levels of governance.',
    intro:
      'We support national, state, Tribal, and local governments with expertise in ecosystem ecology, fisheries, marine acoustics, and archaeology. Our services include designating and monitoring dredged material sites, developing educational websites focused on marine acoustics, and conducting environmental studies that inform government land managers in making informed land use decisions.',
    image: '/images/sector-government.jpg',
    overview:
      'We provide subject matter expertise, environmental services, research, and policy support to governmental agencies including the U.S. Army Corps of Engineers, the U.S. Environmental Protection Agency, the U.S. Navy, the Bureau of Ocean Energy Management, the New York Energy Research and Development Agency, and the Massachusetts Clean Energy Commission.',
    sections: [
      {
        title: 'Effective Environmental Management for Government Agencies',
        body: 'We support government agencies to enhance environmental management, sustainability, and resilience. Our experienced team develops tailored strategies and programs to support effective natural resource management and protection, ensuring solutions meet the unique needs of public administration.',
        image: '/images/government-field.jpg',
      },
    ],
    staff: [
      { name: 'Marisa Guarinello, MS', role: 'Senior Director of Applied Geospatial Science', image: '/images/team/marisa.jpg' },
      { name: 'Connor Capizzano, PhD', role: 'Senior Scientist', image: '/images/team/connor.jpg' },
      { name: 'Zach McKelvey, MS', role: 'Senior Scientist', image: '/images/team/zach.jpg' },
      { name: 'Quincy Milton III, MS, CE', role: 'Project Scientist', image: '/images/team/quincy.jpg' },
    ],
    relatedServices: [
      'Sediment Profile and Plan View Imaging (SPI/PV) Surveys',
      'Benthic Resource Assessments',
      'Contaminated Sediment Characterization',
      'Animal Risk Modelling and Assessments',
      'Marine Acoustic Regulatory Support',
      'Forward Scouting',
    ],
    projects: [
      {
        title: "NYSERDA's Offshore Wind – Master Plan 2.0",
        excerpt: 'Environmental desktop studies to inform both New York State and BOEM on the suitability of siting and leasing regional deep water zones for OSW development.',
        slug: 'nyserda-offshore-wind-master-plan-2-0',
        image: '/images/project-nyserda.jpg',
      },
      {
        title: 'USACE New England District Environmental Services Contract',
        excerpt: 'INSPIRE provides management support to the USACE New England District Operations Division in the form of site monitoring for all of the New England Disposal Sites.',
        slug: 'usace-new-england-district-environmental-services-contract',
        image: '/images/project-usace.jpg',
      },
      {
        title: 'US EPA Dredged Material Monitoring',
        excerpt: 'Our data scientists developed an intuitive database for EPA to track dredging projects and beneficial use applications.',
        slug: 'us-epa-dredged-material-monitoring',
        image: '/images/project-epa.jpg',
      },
    ],
    resources: [
      { title: 'Environmentally Conscious Projects', type: 'Publication', excerpt: 'Credible, defensible science prioritizing non-invasive tools in environmental monitoring.' },
      { title: 'Monitoring Survey at the Isles of Shoals North Disposal Site', type: 'Publication' },
      { title: 'Monitoring Survey at the Rhode Island Sound Disposal Site', type: 'Publication' },
    ],
  },
  {
    slug: 'climate-solutions',
    title: 'Coastal Resiliency and Climate Solutions',
    excerpt:
      'Renewable energy integration and sustainable resource management to help organizations mitigate their environmental impact and transition to a low-carbon future.',
    intro:
      'As climate change reshapes coastal environments, resilient solutions depend on understanding the interaction between infrastructure, ecosystems, and communities. INSPIRE delivers integrated coastal science solutions utilizing desktop studies, satellite or aerial imagery mapping, habitat delineation, 3D models of underwater structure from photogrammetry, sound impact modeling, and stakeholder outreach and engagement.',
    image: '/images/sector-coastal.jpg',
    overview:
      'The need for experts in siting and permitting ocean-based climate solutions is rising, along with the demand for nature-based designs that protect vulnerable coastal ecosystems and communities from sea level rise. Monitoring climate change’s impact on marine ecology is increasingly crucial as ocean temperatures and storm intensity escalate.',
    sections: [
      {
        title: 'Customized solutions to coastal resilience projects',
        body: 'Our scientific team partners with clients to deliver practical, science-based solutions that reduce risk, streamline permitting, and support sustainable project delivery. We apply innovative, fit-for-purpose techniques to evaluate assets, characterize coastal habitats, and identify environmental constraints early—helping projects advance efficiently while minimizing impacts to ecosystems and communities.',
        image: '/images/coastal-port.jpg',
      },
      {
        title: 'Using the ocean to sequester carbon',
        body: 'Many companies are investigating marine carbon dioxide removal (mCDR), such as injecting carbon into geological formations or sinking materials to mitigate atmospheric emissions. These initiatives present design and permitting challenges related to benthic communities and fisheries. Our scientists lead the way, advising developers on environmentally responsible solutions to these challenges.',
        image: '/images/coastal-carbon.jpg',
      },
    ],
    relatedServices: [
      'Nature-Based Design Advisory and Support',
      'Habitat Creation and Restoration',
      'Benthic Resource Assessments',
      'Marine Growth Services',
      'Geospatial Science and Mapping',
      'ROVs, High Resolution Video & 3D Photogrammetry',
    ],
    projects: [
      {
        title: 'Baseline Benthic Survey in Support of a Bluff Stabilization Project',
        excerpt: 'INSPIRE conducted a benthic baseline survey along a 2,400-foot stretch of coastline in support of a Shoreline Restoration Project off Massachusetts.',
        slug: 'baseline-benthic-survey-in-support-of-a-bluff-stabilization-project',
        image: '/images/sector-coastal.jpg',
      },
      {
        title: 'Biological Assessment and Nature-Inclusive Design at Pier 39',
        excerpt: 'INSPIRE provided biological assessment support to assist a possible change in remediation requirements at Pier 39.',
        slug: 'biological-assessment-and-nature-inclusive-design-at-pier-39',
        image: '/images/project-pier39.jpg',
      },
    ],
    resources: [
      { title: 'Environmentally Conscious Projects', type: 'Publication' },
      { title: '3D Digital Twins', type: 'Brochure', excerpt: 'A dynamic virtual model of real-world subsea conditions that enables ongoing visualization, analysis, and decision-making without repeated site visits.' },
      { title: 'Turbine Reef Report – Nature-Based Designs Offshore Wind Structures', type: 'Publication' },
    ],
  },
  {
    slug: 'aquaculture',
    title: 'Aquaculture',
    excerpt:
      'Services in site selection, environmental impact assessments, and sustainable practices to support responsible and environmentally-friendly aquaculture operations.',
    intro:
      'INSPIRE is committed to promoting sustainable practices within the aquaculture industry. We collaborate with clients to develop and implement strategies that prioritize resource efficiency, minimize waste, and enhance environmental performance. Our aim is to foster responsible aquaculture practices that ensure the long-term sustainability of both industry and the surrounding ecosystems.',
    image: '/images/sector-aquaculture.jpg',
    overview:
      'Our SPI/PV camera is the ideal tool for supporting aquaculture operations throughout the project lifecycle, from site selection to the studies needed for environmental impact assessment and permitting, to designing and implementing mitigation and monitoring programs.',
    sections: [
      {
        title: 'Supporting Sustainable Aquaculture Operations',
        body: 'Our team offers world-class benthic and fisheries science to the aquaculture sector, developing practical solutions that align with industry best practices and facilitate the long-term success of aquaculture ventures. We assist clients in identifying suitable locations for aquaculture operations, considering factors such as water quality, habitat suitability, and regulatory requirements.',
        image: '/images/aquaculture-farm.jpg',
      },
    ],
    relatedServices: [
      'Benthic Resource Assessments',
      'Nature-Based Design Advisory and Support',
      'Submerged Aquatic Vegetation Surveys',
      'Sediment Grab Sampling',
      'Sediment Profile and Plan View Imaging (SPI/PV) Surveys',
      'Regulatory Support Services',
    ],
    resources: [
      { title: "INSPIRE's Statement of Qualifications (SOQ)", type: 'Brochure' },
      { title: 'Venterra Group launches new Marine Acoustics services', type: 'News' },
      { title: 'The Wind, Wings, Fins, and Shells: Innovations to Support Biodiversity in Offshore Wind', type: 'Publication' },
    ],
  },
]

export const sectorBySlug = Object.fromEntries(sectors.map((s) => [s.slug, s]))
