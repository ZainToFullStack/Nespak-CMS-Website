require('./src/config/env');
const mongoose = require('mongoose');
const { env } = require('./src/config/env');
const Content = require('./src/models/content.model');

const defaults = [
  {
    key: 'home_hero',
    data: {
      title: "Building Pakistan's Future",
      subtitle: 'Delivering innovative engineering solutions for a better tomorrow.',
      buttonText: 'Explore Services',
      imageUrl: 'https://images.unsplash.com/photo-1581094480465-4e6c25fb4a52?q=80&w=2070&auto=format&fit=crop',
      heroBadgeText: 'Engineering Consultancy',
      locationText: 'Karachi, Sindh',
      statText: '45 km 6-Lane Corridor',
    },
  },
  {
    key: 'contact_info',
    data: {
      phone: '+92 42 99090000',
      email: 'info@nespak.com.pk',
      address: 'Lahore',
      contactTag: 'Initiate Consultation',
      title: 'Connect With NESPAK',
      subtitle: "Partner with Pakistan's premier engineering consultancy for your upcoming infrastructure, energy, or urban development initiatives.",
      sendMessage: 'Submit Project Inquiry',
      formSubtitle: 'Our engineering directorate reviews all inquiries and responds within 24 business hours.',
      fullName: 'Full Name & Designation',
      namePlaceholder: 'e.g. Engr. Tariq Mehmood, Project Director',
      emailAddress: 'Professional Email',
      emailPlaceholder: 'name@organization.gov.pk',
      department: 'Engineering Sector',
      subject: 'Project Scope / Topic',
      subjectPlaceholder: 'e.g. Feasibility study for regional solar farm',
      message: 'Detailed Technical Inquiry',
      messagePlaceholder: 'Outline your project location, scope, estimated timeline, and consultancy requirements...',
      sendMessageBtn: 'Submit Technical Request',
      messageSent: 'Inquiry Submitted Successfully!',
      messageSentDesc: 'Your request has been logged. An engineering lead from the designated division will connect with you within 24 hours.',
      visitUs: 'Headquarters',
      callUs: 'Central Telephone',
      emailUs: 'Official Correspondence',
      workingHours: 'Mon - Fri: 9:00 AM - 5:00 PM (PKT)',
      followUs: 'Connect via Professional Networks',
      responseTime: 'Official Response Standard:',
      within24Hours: 'Guaranteed within 24 Hours',
      confidentialityNote: '* All fields handled confidentially',
      submittingText: 'Transmitting...',
    },
  },
  {
    key: 'about_section',
    data: {
      title: 'About NESPAK',
      headline: 'Engineering excellence for a better future',
      paragraph: 'NESPAK is a leading engineering consultancy delivering innovative solutions that support sustainable development in Pakistan and around the world.',
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtw8woCgZtLQWj2Oo6JzUdYtao2R6zLI2J9kijwRSirA&s=10',
      since1973: 'ESTD. 1973',
      headquarters: 'Corporate Headquarters',
      headquartersLocation: 'NESPAK House, 1-C Block-N, Model Town Ext., Lahore, Pakistan',
      established: '1973',
      employees: '3,000+',
      turnover: '$352B+',
      countriesServed: '38+',
      pillars: [
        { title: 'Indigenous Engineering Self-Reliance', description: 'Founded to replace dependence on foreign consultants and create a world-class national reservoir of engineering talent.' },
        { title: 'International Quality & FIDIC Standards', description: 'Strict adherence to global engineering codes, AASHTO guidelines, and ISO 9001:2015 quality management benchmarks.' },
        { title: 'Multidisciplinary Engineering Depth', description: 'Over 40 specialized divisions spanning structural analysis, hydrology, digital twin simulation, and environmental sustainability.' },
      ],
    },
  },
  {
    key: 'services_section',
    data: {
      title: 'Multidisciplinary Services',
      subtitle: 'Integrated expertise for complex projects, from planning through delivery.',
      items: [
        {
          id: 1,
          title: 'Engineering Consultancy',
          description: 'Comprehensive feasibility, structural engineering, and design verification.',
          category: 'infrastructure',
          image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop',
          tags: ['Feasibility', 'BIM 3D', 'Seismic Review'],
          metrics: 'Over 1,200 audits completed',
        },
        {
          id: 2,
          title: 'Project & Construction Management',
          description: 'Ensuring on-time, budget-compliant execution with quality assurance.',
          category: 'infrastructure',
          image: 'https://images.unsplash.com/photo-1527335988388-b40ee248d80c?q=80&w=1000&auto=format&fit=crop',
          tags: ['Primavera P6', 'EPC Supervision', 'FIDIC QA'],
          metrics: '99.4% On-time delivery rate',
        },
        { id: 3, title: 'Transportation & Highways', description: 'Expressways, mountain tunnels, rail bridges, and rapid transit BRT.', category: 'infrastructure', image: 'https://images.unsplash.com/photo-1536099629323-44806c1ea264?q=80&w=1000&auto=format&fit=crop', tags: ['Motorways', 'Bridges', 'Automated Rail'], metrics: '10,000+ km highways surveyed' },
        { id: 4, title: 'Water & Wastewater Management', description: 'Dams, barrage hydraulics, irrigation canals, and wastewater treatment.', category: 'energy', image: 'https://images.unsplash.com/photo-1538300342682-cf57afb97285?q=80&w=1000&auto=format&fit=crop', tags: ['Dams & Barrages', 'Irrigation', 'Canal Hydraulics'], metrics: '12M+ acre-ft storage planned' },
        { id: 5, title: 'Energy & Power Systems', description: 'Thermal, solar, hydropower, and high-voltage transmission networks.', category: 'energy', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop', tags: ['500kV Grids', 'Hydroelectric', 'Solar Farms'], metrics: '8,500+ MW power engineered' },
        { id: 6, title: 'Urban Planning & Smart Cities', description: 'Master planning resilient, green urban ecosystems and smart transport.', category: 'urban', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop', tags: ['Smart Cities', 'GIS Zoning', 'Transit Hubs'], metrics: '35+ Urban Masterplans' },
        { id: 7, title: 'Sustainable & Green Engineering', description: 'Renewable energy integration, LEED certification, and low-carbon design.', category: 'urban', image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=1000&auto=format&fit=crop', tags: ['LEED Design', 'Net-Zero Carbon', 'Microgrids'], metrics: '40% Energy optimization' },
        { id: 8, title: 'Environmental & Disaster Management', description: 'EIA assessments, social impact audits, and seismic resilience.', category: 'compliance', image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=1000&auto=format&fit=crop', tags: ['EIA Audits', 'World Bank Standards', 'OHS Protocols'], metrics: '100% Regulatory compliance' },
      ],
    },
  },
  {
    key: 'projects_section',
    data: {
      title: 'Landmark Projects',
      subtitle: 'Selected projects contributing to Pakistan’s infrastructure and development.',
      items: [
        {
          id: 1,
          name: 'Karachi Coastal Highway & Port Link',
          location: 'Karachi, Sindh',
          year: '2022',
          description: '45km 6-lane high-speed marine highway linking port terminals to transit hubs.',
          category: 'Infrastructure',
          image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Makran_Coastal_Highway%2C_Balochistan.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
          metric: '45 km 6-Lane Marine Link',
        },
        { id: 2, name: 'Quaid-e-Azam 1,000 MW Solar Complex', location: 'Bahawalpur, Punjab', year: '2021', description: "One of the world's largest desert solar facilities generating clean renewable energy.", category: 'Energy', image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1000&auto=format&fit=crop', metric: '1,000 MW Photovoltaic' },
        { id: 3, name: 'Lahore Metro Bus Rapid Transit (BRT)', location: 'Lahore, Punjab', year: '2020', description: '27km high-capacity dedicated transit corridor serving 250,000 daily commuters.', category: 'Urban', image: 'https://i.tribune.com.pk/media/images/16022-metrobus-1360495244/16022-metrobus-1360495244.jpg', metric: '250,000 Daily Commuters' },
        { id: 4, name: 'Diamer-Bhasha Hydropower Dam', location: 'Indus River, Gilgit', year: 'Ongoing', description: '272m roller-compacted concrete dam generating 4,500 MW with 8.1 MAF storage.', category: 'Water', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1000&auto=format&fit=crop', metric: '4,500 MW Hydropower' },
        { id: 5, name: 'Lahore Orange Line Automated Metro', location: 'Lahore, Punjab', year: '2020', description: '27.1km automated electrified metro railway with 26 architectural stations.', category: 'Urban', image: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Lahore_Subway_Train.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original', metric: '27.1 km Automated Metro' },
        { id: 6, name: 'Sahiwal Supercritical Power Plant', location: 'Sahiwal, Punjab', year: '2019', description: '1,320 MW high-efficiency thermal power station with flue-gas desulfurization.', category: 'Energy', image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop', metric: '1,320 MW Supercritical' },
        { id: 7, name: 'Kachhi Irrigation Canal Project', location: 'Dera Bugti, Balochistan', year: '2023', description: '399km water transmission canal greening 713,000 acres of arid land.', category: 'Water', image: 'https://www.ndcpak.com/images/products/dbfbc2a501f9f70b0dfb48af47d45f571.png', metric: '713,000 Acres Irrigated' },
        { id: 8, name: 'Peshawar BRT TransPeshawar System', location: 'Peshawar, KP', year: '2022', description: '27km multimodal transit network with dedicated bike lanes and hybrid fleet.', category: 'Urban', image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1000&auto=format&fit=crop', metric: '300,000 Daily Passengers' },
        { id: 9, name: 'Gwadar Deep-Sea Port Infrastructure', location: 'Gwadar, Balochistan', year: '2021', description: 'Strategic deep-sea port infrastructure and a CPEC maritime trade hub.', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1000&auto=format&fit=crop', metric: 'Deep-Sea Terminal & CPEC Hub' },
      ],
      metrics: [
        { id: 1, value: '5,820 MW', label: 'Clean Power Capacity' },
        { id: 2, value: '850,000+', label: 'Daily Transit Commuters' },
        { id: 3, value: '8.1 MAF', label: 'Storage Reservoirs' },
        { id: 4, value: 'US $352B', label: 'Active Portfolio Value' },
      ],
    },
  },
  {
    key: 'advanced_services_section',
    data: {
      headerTitle: 'Engineering Excellence Across Every Discipline',
      headerParagraph: 'NESPAK delivers a comprehensive portfolio of advanced specialized services — from surveys and feasibility studies to construction supervision, project management, digital engineering, and dam safety — backed by over five decades of engineering leadership across Pakistan and beyond.',
      slides: [
        { eyebrow: 'Advanced Specialized Services', title: 'Surveys & Investigations', bullets: ['Traffic Surveys', 'Socio-economic Surveys', 'Topographic Surveys and Mapping', 'Geographical Information System (GIS)', 'Contract Documents', 'Cost Estimates and Schedules', 'Evaluation of Tenders and Recommendations'], image: 'https://nespak.com.pk/img/Mainpage/services/post-construction.jpeg' },
        { eyebrow: 'Advanced Specialized Services', title: 'Appraisals, Pre-feasibility & Feasibility Studies', bullets: ['Measurements', 'Contract Administration', 'Works Supervision and Quality Control', 'Certification of Periodic Payments to Contractors', 'Project Management', 'Progress Monitoring and Control', 'Equipment Inspection and Commissioning'], image: 'https://nespak.com.pk/img/Mainpage/services/appraisal-pre-feasibility.jpeg' },
        { eyebrow: 'Advanced Specialized Services', title: 'Construction Design', bullets: ['Resident Engineer Site Supervision', 'Quality Assurance and Material Testing', 'FIDIC Contract Administration', 'Progress Monitoring and Primavera P6 Scheduling', 'Contractor Performance Oversight', 'Safety, Health, and Environmental Compliance', 'Commissioning and Handover Support'], image: 'https://nespak.com.pk/img/Mainpage/services/design.jpeg' },
        { eyebrow: 'Advanced Specialized Services', title: 'Project Management', bullets: ['Project Planning and Scheduling', 'Cost Control and Budget Management', 'Procurement and Contract Management', 'Risk Assessment and Mitigation', 'Stakeholder Coordination and Reporting', 'Monitoring, Evaluation, and Audits', 'Post-Completion Performance Review'], image: 'https://nespak.com.pk/img/Mainpage/services/tender-and-contract.jpeg' },
        { eyebrow: 'Advanced Specialized Services', title: 'Construction Supervision & Contract Management', bullets: ['Measurements', 'Contract Admininstration', 'Drone-Based Topographic Surveys', 'AI-Assisted Hydrology Monitoring', 'BIM 4D / 5D Construction Scheduling', 'Enterprise CAD & BIM Workstations', 'Cybersecurity and Cloud Collaboration'], image: 'https://nespak.com.pk/img/ProjectGallery/Full/Mangla%20Dam%20Raising%20Project.jpg' },
        { eyebrow: 'Advanced Specialized Services', title: ' Dams and Barrages Services', bullets: ['Asset Valuation', 'evelopment of Building', 'Drone-Based Topographic Surveys', 'Disaster Risk Reduction and Management', 'Inspection of Dams and Barrages', 'Enterprised Workstations', 'Public-Private Partnership and BOT Projects'], image: 'https://nespak.com.pk/img/Mainpage/services/specialized-services.jpeg' },
      ],
    },
  },
  {
    key: 'sectors_section',
    data: {
      title: 'NESPAK Sectors',
      items: [
        { slug: 'architecture-planning', title: 'Architecture & Planning', description: 'Urban master plans, landmark public buildings, and smart city infrastructure.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/architecture-sector-800.jpg' },
        { slug: 'agriculture', title: 'Agriculture', description: 'Irrigation systems, land development, and modern farming infrastructure.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/agriculture-sector-800.jpg' },
        { slug: 'building-services', title: 'Building Services', description: 'HVAC, MEP, fire safety, and integrated smart building systems.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/building-services-sector-800.jpg' },
        { slug: 'communication', title: 'Communication', description: 'Transport corridors, highways, bridges, airports, rail, and communication infrastructure planning.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/transportation-sector-800.jpg' },
        { slug: 'energy', title: 'Energy', description: 'Thermal, hydropower, nuclear, transmission lines, and grid modernization.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/energy-sector-800.jpg' },
        { slug: 'environment', title: 'Environment', description: 'Environmental impact assessments, sustainability, and climate resilience.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/environment-sector-800.jpg' },
        { slug: 'gis', title: 'Geographical Information System', description: 'GIS mapping, spatial analysis, and digital geography portals.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/geographical-information-system-sector-800.jpg' },
        { slug: 'industry', title: 'Industry', description: 'Industrial estates, manufacturing facilities, and process engineering.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/industrial-sector-800.jpg' },
        { slug: 'information-technology', title: 'Information Technology', description: 'Enterprise IT, digital platforms, and engineering software systems.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/it-gis-sector-800.jpg' },
        { slug: 'oil-gas-petrochemical', title: 'Oil, Gas & Petrochemical', description: 'Refineries, pipelines, storage terminals, and petrochemical plants.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/oil-gas-petrochemical-sector-800.jpg' },
        { slug: 'public-health-engineering', title: 'Public Health Engineering', description: 'Water supply, sanitation, wastewater treatment, and solid waste management.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/public-health-engineering-sector-800.jpg' },
        { slug: 'water-resources-dam-engineering', title: 'Water Resources Development & Dam Engineering', description: 'Dams, barrages, canals, and flood management infrastructure.', image: 'https://nespak.com.pk/img/Overview/modern/optimized/water-resources-dam-engineering-sector-800.jpg' },
      ],
    },
  },
  {
    key: 'sector_detail_architecture-planning',
    data: {
      slug: 'architecture-planning', bannerTitle: 'Architecture & Planning', bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/architecture-sector-800.jpg', introTitle: 'Introduction',
      introParagraphs: ['NESPAK’s Architecture and Planning Sector delivers integrated architectural, urban planning, and design consultancy for public and private clients.', 'The multidisciplinary team brings together architects, planners, structural engineers, MEP specialists, and BIM modelers to create practical, climate responsive built environments.'],
      stats: [{ value: '235', label: 'Ongoing Projects' }, { value: '1,320', label: 'Completed Projects' }, { value: '365', label: 'Staff' }, { value: '1975', label: 'Total Projects' }],
    },
  },
  {
    key: 'sector_detail_energy',
    data: {
      slug: 'energy', bannerTitle: 'Energy', bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/energy-sector-800.jpg', introTitle: 'Introduction',
      introParagraphs: ['NESPAK’s Energy Sector provides engineering consultancy for thermal, hydropower, nuclear, solar, and wind generation projects.', 'The sector plans transmission and grid modernization infrastructure that helps deliver reliable power to communities and businesses.'],
      stats: [{ value: '73', label: 'Ongoing Projects' }, { value: '607', label: 'Completed Projects' }, { value: '315', label: 'Staff' }, { value: '680', label: 'Total Projects' }],
    },
  },
  {
    key: 'sector_detail_environment',
    data: {
      slug: 'environment', bannerTitle: 'Environment', bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/environment-sector-800.jpg', introTitle: 'Introduction',
      introParagraphs: ['NESPAK’s Environment Sector supports infrastructure projects through impact assessments, compliance reporting, and environmental management plans.', 'Its specialists support climate resilience, sustainable water infrastructure, and occupational health and safety across public and private sector projects.'],
      stats: [{ value: '26', label: 'Ongoing Projects' }, { value: '97', label: 'Completed Projects' }, { value: '25', label: 'Staff' }, { value: '123', label: 'Total Projects' }],
    },
  },
  {
    key: 'subpage_about_who-we-are',
    data: {
      slug: 'about/who-we-are', parent: 'about', parentLabel: 'About', eyebrow: 'ABOUT NESPAK', title: 'Who We Are',
      subtitle: "Pakistan's premier engineering consultancy.",
      heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
      paragraphs: ['NESPAK (National Engineering Services Pakistan) is a leading engineering consultancy established in 1973 by the Government of Pakistan.', 'Our multidisciplinary teams deliver infrastructure, energy, water, transportation, and building projects across Pakistan and internationally.'],
      cards: [
        { title: 'Engineering Heritage', description: 'More than five decades of engineering services and project delivery.', icon: 'building' },
        { title: 'Multidisciplinary Teams', description: 'Engineers, architects, planners, and specialists working together.', icon: 'users' },
      ],
      gallery: [{ type: 'photo', src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop', caption: 'Engineering Excellence', description: 'Engineering expertise supporting national development.' }],
      metrics: [{ value: '1973', label: 'Year Founded' }, { value: '38+', label: 'Countries Served' }],
      closing: 'NESPAK continues to support Pakistan’s future through trusted engineering and consultancy services.',
    },
  },
  {
    key: 'subpage_services_construction-management',
    data: {
      slug: 'services/construction-management', parent: 'services', parentLabel: 'Services', eyebrow: 'OUR SERVICES', title: 'Construction Management',
      subtitle: 'End-to-end supervision of complex construction projects.',
      heroImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop',
      paragraphs: ['NESPAK’s Construction Management teams supervise, monitor, and manage projects across Pakistan.', 'Our services include project scheduling, quality assurance, contract administration, site supervision, and commissioning support.'],
      cards: [
        { title: 'Project Scheduling', description: 'Planning and progress monitoring across project milestones.', icon: 'clock' },
        { title: 'Quality Assurance', description: 'Site inspections and material testing against project requirements.', icon: 'shield' },
      ],
      gallery: [{ type: 'photo', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop', caption: 'Construction Supervision', description: 'NESPAK teams provide technical oversight throughout construction.' }],
      metrics: [{ value: '420+', label: 'Projects Managed' }, { value: '99.4%', label: 'On-Time Delivery' }],
      closing: 'Our construction management services help clients deliver safe, high-quality infrastructure that serves communities for generations.',
    },
  },
  {
    key: 'endorsements_section',
    data: {
      items: [
        { quote: 'NESPAK has demonstrated unmatched technical rigor and dependable delivery across critical water and power infrastructure programmes.', name: 'WAPDA', role: 'Strategic Partner', tag: 'Water & Power', verified: 'Key National Partner', icon: 'building' },
        { quote: 'NESPAK’s engineering expertise has helped deliver vital highway and motorway infrastructure connecting communities across Pakistan.', name: 'National Highway Authority', role: 'Infrastructure Client', tag: 'Highways & Motorways', verified: 'Apex Infrastructure Client', icon: 'building' },
        { quote: 'NESPAK has brought strong multidisciplinary expertise to complex urban transit planning and delivery.', name: 'Punjab Mass Transit Authority', role: 'Urban Transit Partner', tag: 'Mass Urban Transit', verified: 'Rapid Metro Partner', icon: 'building' },
      ],
    },
  },
  {
    key: 'client_logos_section',
    data: {
      items: [
        'https://nespak.com.pk/img/clients/01.jpg',
        'https://nespak.com.pk/img/clients/02.jpg',
        'https://nespak.com.pk/img/clients/04.jpg',
        'https://nespak.com.pk/img/clients/05.jpg',
        'https://nespak.com.pk/img/clients/06.jpg',
        'https://nespak.com.pk/img/clients/10.jpg',
        'https://nespak.com.pk/img/clients/13.JPG',
        'https://nespak.com.pk/img/clients/19.jpg',
        'https://nespak.com.pk/img/clients/23.jpg',
        'https://nespak.com.pk/img/clients/31.jpg',
      ],
    },
  },
  {
    key: 'project_stats_section',
    data: {
      headerTitle: 'A Legacy of Delivery Across 38+ Countries',
      headerParagraph: 'Since 1973, NESPAK has delivered more than 5,000 engineering projects across Pakistan and 38+ countries — from the deep-sea Gwadar Port and Karachi Coastal Highway to the Diamer-Bhasha Dam, the Lahore Orange Line Metro, and the Sahiwal Supercritical Power Plant. Our portfolio spans every province of Pakistan and major infrastructure corridors across the Middle East, Africa, and Central Asia.',
      items: [
        { value: '4,513', label: 'Completed Projects', subtitle: '28 Local and 585 Overseas projects' },
        { value: '5,081', label: 'Total Projects', subtitle: 'Total Ongoing and Completed' },
        { value: '568', label: 'Ongoing Projects', subtitle: '543 Local and 25 Overseas projects' },
      ],
    },
  },
  {
    key: 'careers_section',
    data: {
      title: 'Careers & GET 2026',
      subtitle: 'Build your career while contributing to meaningful engineering projects.',
      bannerText: 'Join NESPAK and help shape the future of engineering.',
      pecBadge: 'PEC #001',
      pecSub: 'Apex Consultant',
      meritBadge: '100% Merit',
      meritSub: 'Transparent Hiring',
      portalText: 'Official Application Portal',
      successTitle: 'Application Successfully Registered!',
      successDesc: 'Thank you. Your profile has been logged into the NESPAK HR candidate database.',
    },
  },
  {
    key: 'footer_section',
    data: {
      aboutText: 'NESPAK provides multidisciplinary engineering consultancy for projects that support communities and national development.',
      address: 'NESPAK House, Lahore, Pakistan',
      phone: '+92 42 99090000',
      email: 'info@nespak.com.pk',
      certPec: 'PEC Certified Apex Corporate Consultant (#001)',
      certFidic: 'FIDIC Member | ISO 9001:2015 & ISO 14001 Certified',
      certGlobal: 'Active Footprint Across 38+ Nations Worldwide',
      rightsText: 'All rights reserved.',
      stateEnterprise: 'A premier autonomous State-Owned Engineering Enterprise of the Government of Pakistan.',
    },
  },
];

async function seedContent() {
  try {
    await mongoose.connect(env.MONGODB_URI);
    for (const item of defaults) {
      const isCardSection = item.key === 'services_section' || item.key === 'projects_section';
      const isSectorSection = item.key === 'sectors_section';
      const isClientItemsSection = ['endorsements_section', 'client_logos_section', 'project_stats_section'].includes(item.key);
      const isMergeableSection = isCardSection || isSectorSection || isClientItemsSection || item.key.startsWith('sector_detail_') || item.key.startsWith('subpage_') || ['home_hero', 'about_section', 'advanced_services_section', 'careers_section', 'footer_section', 'contact_info'].includes(item.key);
      const existing = isMergeableSection ? await Content.findOne({ key: item.key }).lean() : null;

      if (existing) {
        if (isSectorSection) {
          const currentItems = Array.isArray(existing.data?.items) ? existing.data.items : [];
          const mergedItems = item.data.items.map((defaultItem) => {
            const currentItem = currentItems.find((entry) => entry.slug === defaultItem.slug);
            return currentItem ? { ...defaultItem, ...currentItem } : defaultItem;
          });
          mergedItems.push(...currentItems.filter((entry) => !item.data.items.some((defaultItem) => defaultItem.slug === entry.slug)));
          await Content.updateOne({ key: item.key }, { $set: { data: { ...item.data, ...existing.data, items: mergedItems } } });
        } else if (isClientItemsSection) {
          const currentItems = Array.isArray(existing.data?.items) ? existing.data.items : [];
          const defaultItems = item.data.items;
          const mergedItems = item.key === 'client_logos_section'
            ? (currentItems.length ? currentItems : defaultItems)
            : [
                ...defaultItems.map((defaultItem, index) => ({ ...defaultItem, ...(currentItems[index] || {}) })),
                ...currentItems.slice(defaultItems.length),
              ];
          await Content.updateOne({ key: item.key }, {
            $set: { data: { ...item.data, ...existing.data, items: mergedItems } },
          });
        } else if (isCardSection) {
          const currentItems = Array.isArray(existing.data?.items) ? existing.data.items : [];
          const defaultItems = item.data.items;
          const mergedItems = [
            ...defaultItems.map((defaultItem) => {
              const currentItem = currentItems.find((entry) => Number(entry.id) === Number(defaultItem.id));
              return currentItem ? { ...defaultItem, ...currentItem } : defaultItem;
            }),
            ...currentItems.filter((entry) => !defaultItems.some((defaultItem) => Number(defaultItem.id) === Number(entry.id))),
          ];

          await Content.updateOne({ key: item.key }, {
            $set: { data: { ...item.data, ...existing.data, items: mergedItems } },
          });
        } else {
          await Content.updateOne({ key: item.key }, {
            $set: { data: { ...item.data, ...existing.data } },
          });
        }
      } else {
        await Content.updateOne({ key: item.key }, { $setOnInsert: { data: item.data } }, { upsert: true });
      }
    }
    console.log('Default content seeded (existing edits were preserved and missing defaults were backfilled).');
  } catch (error) {
    console.error('Failed to seed content:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedContent();
