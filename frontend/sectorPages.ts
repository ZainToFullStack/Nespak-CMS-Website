// src/sectorPages.ts
// Data for all 12 NESPAK sector detail pages (routed at /sectors/<slug>)

export interface SectorStat {
  value: string;
  label: string;
}

export interface SectorPage {
  slug: string;
  bannerTitle: string;
  bannerImage: string;
  introTitle: string;
  introParagraphs: string[];
  stats: SectorStat[];
}

export const SECTOR_PAGES: SectorPage[] = [
  {
    slug: 'architecture-planning',
    bannerTitle: 'Architecture & Planning',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/architecture-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK started its operations when the word "Architect" was alien to people in Pakistan and only a few professionals were acting as architects in the field. The concept of engaging consultants in architecture was not in vogue in the country because people were not aware of the importance of architect and architectural services. The situation has now changed altogether towards an improved understanding of the profession. To give a boost to the architecture scene which had offered a little in a nascent country like Pakistan, NESPAK was established in 1973 and two years later, its architecture and planning section was set up with a number of architects who could be counted on fingers. But this small promising team was bound to do wonders and true to their worth, they made a lot of efforts to earn a good name for the Company both in Pakistan and abroad. The coming years had a lot in store for the Architectural & Planning Sector in terms of major projects like Al-Wathba Project in the UAE and Social Housing project in Iraq. The first major domestic project by NESPAK in the Architecture and Planning Sector was the Peshawar Secretariat which was launched in 1976 and accomplished in 1981.',
      'The first major domestic project by NESPAK in the Architecture and Planning Sector was the Peshawar Secretariat, launched in 1976 and accomplished in 1981. The performance of NESPAK\u2019s Architecture and Planning Sector is characterized by elegance, magnificence and splendour — and that too under the limited budgets allocated by the public sector. The work done by NESPAK in this sector is second to none in the consultancy market, and can be proudly presented to both the domestic and international markets in the public and private sectors.',
      'NESPAK believes in constant growth and consistent development. With the advent of green architecture the world over, NESPAK has not lagged behind in this particular arena either, gradually applying the principles of green architecture to the buildings it has designed in recent years. Overseas, the Company has worked in Afghanistan, Bahrain, the Federal Islamic Republic of Comoros, Guinea, Iran, Nepal, Nigeria, Oman, Qatar, Saudi Arabia, Sierra Leone, Tajikistan, Thailand, the United Arab Emirates and Yemen.',
      'The Architecture and Planning Sector today operates as a fully integrated design studio, bringing together architects, urban planners, structural engineers, MEP specialists and BIM modelers under one roof. This collaborative model has allowed NESPAK to deliver complex, multi-discipline projects \u2014 from federal secretariats and provincial assemblies to university campuses, hospitals, airports and mixed-use urban developments \u2014 without the coordination gaps that often arise when multiple consultancies are engaged separately. As Pakistan\u2019s cities expand and evolve, the sector continues to lead the transition toward climate-responsive, digitally integrated and future-ready built environments.',
    ],
    stats: [
      { value: '235', label: 'Ongoing Projects' },
      { value: '1,320', label: 'Completed Projects' },
      { value: '365', label: 'Staff' },
      { value: '1975', label: 'Total Projects' },
    ],
  },
  {
    slug: 'agriculture',
    bannerTitle: 'Agriculture',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/agriculture-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Agriculture Sector provides multidisciplinary consultancy services covering irrigation, drainage, land development, farm-to-market infrastructure, and agricultural modernisation. Since its inception, the sector has supported Pakistan\u2019s agricultural economy — the backbone of rural livelihoods — through engineering solutions that enhance productivity, conserve water, and improve rural infrastructure.',
      'The sector\u2019s services span feasibility studies, detailed design, construction supervision, and post-commissioning monitoring for irrigation systems, drainage networks, agricultural research stations, and cold-chain infrastructure. Our engineers work in close coordination with provincial agriculture departments, the federal Ministry of Food Security, and international development partners.NESPAK also offers services for the formulation of integrated development plans and guidelines for implementation of projects, development plan for horticulture & floriculture, project benefits monitoring and evaluation, and livestock and dairy development, fisheries, wildlife and forestry. The Agriculture Sector at NESPAK is handled by the highly-qualified and well-experienced agriculture development and planning experts for conducting studies and formulating and implementing development plans/projects regarding Agri. Engineering, agronomy, forestry, horticulture & floriculture, soil management &water quality, agriculture economics, pest management, on-farm water management and rural sociology projects. Special studies related to the natural resources including livestock development, fisheries, wildlife, sericulture, range/wet lands management and agriculture supporting services are also carried out by NESPAK in the Agriculture Sector. NESPAK has been providing consultancy services on various projects funded by the Punjab Government, the World Bank, the Asian Development Bank (ADB) and the United States Agency for International Development (USAID). ',
      'The Agriculture Sector continues to expand its footprint across all four provinces, with active engagements in Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan. Recent assignments include integrated water management plans for the Indus Basin, feasibility studies for cold-chain logistics hubs, and technical assistance for provincial agricultural modernisation programmes. The sector works in close coordination with provincial irrigation departments, the federal Ministry of National Food Security and Research, and international development partners including the World Bank, ADB and USAID \u2014 ensuring that every initiative is aligned with national food security and rural prosperity goals.',
    ],
    stats: [
      { value: '5', label: 'Ongoing Projects' },
      { value: '52', label: 'Completed Projects' },
      { value: '123', label: 'Staff' },
      { value: '57', label: 'Total Projects' },
    ],
  },
  {
    slug: 'building-services',
    bannerTitle: 'Building Services',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/building-services-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Building Services Sector delivers HVAC, mechanical, electrical, plumbing, fire protection, and intelligent building systems for some of the most complex building projects in Pakistan and overseas. The sector is a critical partner to the architecture and structural teams, ensuring that every building is comfortable, safe, energy-efficient, and code-compliant.',
      'From hospitals and research centres to airports, hotels, and government complexes, our building services engineers handle system design, energy modelling, value engineering, and construction supervision. The sector is at the forefront of integrating smart building technologies, renewable energy, and sustainability into modern built environments.The Communication Sector has undergone a massive change over the past few years as more cities pilot smart city initiatives with the Intelligent Transportation Systems (ITS). Conventional approaches to traffic solutions have been replaced with additional lanes, alternate routes, and modification of existing interchanges with provision of signal free corridors. With the sharp increase in population, rapid urbanisation and industrial growth, the road transport has assumed greater importance in the modern-day world. NESPAK has its share of contribution to the development and progress of Pakistan in the form of its unmatched consultancy services in the Communication Sector.',
      'Recent Building Services assignments have covered an increasingly diverse range of facilities \u2014 from smart hospitals and research laboratories to five-star hotels, airport terminals and LEED-certified government complexes. The sector is now integrating renewable energy systems, intelligent building management systems (BMS) and net-zero design principles into its core workflow, positioning NESPAK at the forefront of Pakistan\u2019s green building transition. Its engineers are also actively involved in energy audits, retrofitting studies and value engineering reviews for existing public-sector buildings across the country.',
    ],
    stats: [
      { value: '67', label: 'Ongoing Projects' },
      { value: '224', label: 'Completed Projects' },
      { value: '25', label: 'Staff' },
      { value: '291', label: 'Total Projects' },
    ],
  },
  {
    slug: 'communication',
    bannerTitle: 'Communication',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/transportation-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Communication Sector covers transport corridors, highways, motorways, bridges, interchanges, airports, rail infrastructure, and communication networks. The sector has engineered over 10,000 km of motorways and expressways across Pakistan, connecting the country\u2019s ports, cities, and industrial hubs.',
      'From the Karachi Coastal Highway and Makran Coastal Highway to the Lahore Orange Line Metro, Peshawar BRT, and Faisalabad Metro Bus Project, our transport engineers have delivered landmark mobility projects that reduce travel time, enable trade, and transform urban connectivity. The sector also handles traffic studies, tolling systems, and intelligent transport systems (ITS).At NESPAK, a vast range of services is being offered in the domains of highways and transportation, airports and seaports and harbors. NESPAK has been rendering high quality consultancy services for motorways, highways, flyovers, bridges, interchanges, roundabouts, underpasses, tunnels, farm-to-market and other paved roads. NESPAK has been contributing to the national development in different ways by offering its state-of-the-art services in the Transportation Engineering Sector. NESPAK has undertaken a total of 1,078 projects relating to the highways, airports and seaports & harbours in Pakistan and abroad. Out of these, 127 projects are in progress. The cumulative cost of these 1,078 projects stands at Rs. 61,548 billion.',
      'Taken together, NESPAK\u2019s communication portfolio now represents one of the largest single-discipline engineering archives in the region \u2014 covering motorways, expressways, coastal highways, mountain tunnels, rail bridges, interchanges, airport runways, seaports and intelligent transportation systems. The sector continues to expand into new areas such as tolling automation, EV charging infrastructure and drone-based corridor surveys, ensuring that Pakistan\u2019s transport networks remain aligned with international best practice.',
    ],
    stats: [
      { value: '127', label: 'Ongoing Projects' },
      { value: '951', label: 'Completed Projects' },
      { value: '280', label: 'Staff' },
      { value: '1,078', label: 'Total Projects' },
    ],
  },
  {
    slug: 'energy',
    bannerTitle: 'Energy',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/energy-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Energy Sector delivers the complete spectrum of power infrastructure — thermal, hydropower, nuclear, transmission, and renewable energy. With over 5,800 MW of clean and efficient power capacity engineered across Pakistan, the sector directly contributes to the country\u2019s energy security and economic growth.',
      'Our flagship projects include the Diamer-Bhasha and Mohmand hydropower stations, the Sahiwal Supercritical Power Plant (1,320 MW), the Quaid-e-Azam Solar Park (1,000 MW), and the 500kV transmission interconnection for the K-2 and K-3 Nuclear Power Plants. The sector also integrates renewable generation, micro-grids, and smart grid systems into the national grid',
      'Company clinched a total of 58 projects costing US$ 48 billion in the Energy Sector in Bahrain, Gabon, Benin, ECO States, Gambia, Iran, Nepal, Oman, Saudi Arabia, Somalia, United Arab Emirates and Uzbekistan. As many as 52 projects have been completed while 6 projects are in progress. Major energy projects undertaken by NESPAK abroad included Rabigh Power Plant Extension Project Unit Nos. 22-49, Riyadh Power Plant No. 10, Shoaiba Power Plant Project and Jeddah Power Plant, Saudi Arabia and Donga Hydroelectric Project, Benin and Sustainable Hydropower Project, Uzbekistan. NESPAK has also carried out a feasibility study in association with the SNC-Lavalin of Canada, for the National Power Expansion Plan awarded by the Government of Pakistan. The programme encompasses complete power planning up to the year 2030. The Company made recommendations to increase the electricity generation, thus ending power outages in the country.',
      'Taken as a whole, NESPAK\u2019s energy portfolio spans the full spectrum of generation technologies \u2014 hydropower, thermal, nuclear, solar and wind \u2014 alongside the transmission and grid-modernisation infrastructure needed to deliver that power reliably to end users. Recent initiatives include feasibility studies for hybrid renewable microgrids, grid-stability assessments for large-scale solar integration, and technical advisory services for provincial energy departments. The sector works closely with the National Transmission & Despatch Company (NTDC), the Private Power & Infrastructure Board (PPIB) and international financing institutions to ensure that every project meets rigorous technical, financial and environmental benchmarks.',
    ],
    stats: [
      { value: '73', label: 'Ongoing Projects' },
      { value: '607', label: 'Completed Projects' },
      { value: '315', label: 'Staff' },
      { value: '680', label: 'Total Projects' },
    ],
  },
  {
    slug: 'environment',
    bannerTitle: 'Environment',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/environment-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Environment Sector is dedicated to ensuring that every infrastructure project is environmentally sustainable and socially responsible. The sector conducts Environmental Impact Assessments (EIAs), prepares hazardous vulnerability maps, and delivers environmental safeguard compliance reports aligned with World Bank and Asian Development Bank standards.',
      'Our environmental engineers design climate-resilient water infrastructure, flood early-warning systems, and sustainable sanitation solutions for communities across Pakistan. The sector also provides OHS audits, occupational health assessments, and environmental management plans for projects in the public and private sectors.',
      'Taken together, NESPAK\u2019s environmental portfolio covers the full spectrum of environmental engineering services \u2014 from initial scoping and baseline surveys through to detailed EIA preparation, public consultation, mitigation design and post-commissioning monitoring. The sector also provides occupational health and safety (OHS) audits, hazardous materials assessments, environmental management plans (EMPs) and climate-resilience studies for clients in the public and private sectors. As climate change intensifies water scarcity, flood risk and heat stress across Pakistan, the Environment Sector\u2019s role continues to grow \u2014 helping to ensure that economic development and environmental stewardship advance together.',
    ],
    stats: [
      { value: '26', label: 'Ongoing Projects' },
      { value: '97', label: 'Completed Projects' },
      { value: '25', label: 'Staff' },
      { value: '123', label: 'Total Projects' },
    ],
  },
  {
    slug: 'gis',
    bannerTitle: 'Geographical Information System',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/geographical-information-system-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Geographical Information System (GIS) Sector brings modern digital engineering into the heart of infrastructure consultancy. The sector builds GIS web portals, project management dashboards, and spatial data platforms that serve NESPAK\u2019s clients and internal teams across Pakistan and overseas.',
      'The GIS Sector handles spatial data visualisation for highways, dams, urban projects, and disaster management. Its engineers develop digital twin models, drone-captured topographic surveys, and enterprise GIS platforms that transform raw geospatial data into decision-making tools for planners, engineers, and public agencies. The application of GIS includes urban planning, transportation planning, environmental risk analysis, climate change, flood forecasting and damage estimation, disaster management and mitigation, emergency response, hydro informatics, irrigation water management, reservoir site selection, wetlands mapping, natural resources management, wildlife management, landslide hazard zonation, soil mapping, mineral exploration, modeling renewable energy, agriculture, land information system, public health, waste management, crime analysis and utilities mapping. At NESPAK, the GIS Sector continues to grow exponentially in the engineering and environmental domains.',
      'The GIS Sector\u2019s work now spans nearly every engineering discipline \u2014 from urban planning and transportation modelling to environmental risk analysis, disaster management, hydro-informatics and utility mapping. Recent initiatives include enterprise GIS deployments for provincial planning departments, digital twin pilots for major infrastructure corridors, and drone-based topographic surveys for dam and highway projects. As Pakistan\u2019s digital infrastructure matures, the GIS Sector is positioned at the intersection of engineering and data science \u2014 transforming raw geospatial data into actionable intelligence for planners, engineers and public agencies.',
    ],
    stats: [
      { value: '8', label: 'Ongoing Projects' },
      { value: '54', label: 'Completed Projects' },
      { value: '27', label: 'Staff' },
      { value: '62', label: 'Total Projects' },
    ],
  },
  {
    slug: 'industry',
    bannerTitle: 'Industry',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/industrial-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Industry Sector provides engineering consultancy for industrial estates, manufacturing facilities, and process engineering. From feasibility studies to construction supervision, the sector delivers industrial infrastructure that drives Pakistan\u2019s economic growth — supporting textiles, cement, steel, chemicals, pharmaceuticals, and food processing industries.',
      'The sector also handles industrial mechanical works, plant layouts, utilities design, and environmental compliance for factories and special economic zones. NESPAK\u2019s industrial engineers work with public and private clients to optimise production, reduce waste, and meet international quality and safety standards.',
      'Recent industrial assignments have ranged from textile and cement plants to pharmaceutical facilities, food-processing units and industrial estates in Punjab, Sindh and Khyber Pakhtunkhwa. The sector now provides full-spectrum industrial engineering \u2014 including process design, plant layout, utilities, materials handling, pollution control and safety systems \u2014 while also supporting clients in meeting international quality management (ISO) and environmental compliance (EIA/NEQS) standards. As Pakistan expands its industrial base under CPEC and the Special Economic Zones framework, the Industry Sector is positioned to play a central role in the country\u2019s manufacturing growth.',
    ],
    stats: [
      { value: '10', label: 'Ongoing Projects' },
      { value: '303', label: 'Completed Projects' },
      { value: '69', label: 'Staff' },
      { value: '313', label: 'Total Projects' },
    ],
  },
  {
    slug: 'information-technology',
    bannerTitle: 'Information Technology',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/it-gis-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Information Technology Sector is the backbone of the company\u2019s digital transformation. It supports every NESPAK division with high-performance CAD and BIM workstations, secure enterprise networks, cloud-based collaboration tools, and cybersecurity infrastructure.',
      'The IT Sector also develops public-facing web platforms for tender announcements, project tracking, and client correspondence. Its teams are actively expanding into digital twin engineering, AI-assisted hydrology monitoring, and BIM 4D/5D scheduling — ensuring that NESPAK stays at the frontier of engineering technology.',
      'Operating as the digital backbone of the company, the IT Sector supports every NESPAK division \u2014 from CAD and BIM workstations in the design studios to field data capture systems on active construction sites. Recent initiatives include the rollout of enterprise-grade cybersecurity infrastructure, cloud-based project collaboration platforms, and pilot deployments of AI-assisted hydrology and asset-monitoring systems. The sector is also actively involved in NESPAK\u2019s new ventures, developing GIS web portals, tender-management platforms and digital twin frameworks that extend the company\u2019s engineering reach into new digital service lines.',
    ],
    stats: [
      { value: '3', label: 'Ongoing Projects' },
      { value: '34', label: 'Completed Projects' },
      { value: '47', label: 'Staff' },
      { value: '37', label: 'Total Projects' },
    ],
  },
  {
    slug: 'oil-gas-petrochemical',
    bannerTitle: 'Oil, Gas & Petrochemical',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/oil-gas-petrochemical-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Oil, Gas & Petrochemical Sector delivers engineering consultancy for refineries, pipelines, storage terminals, and petrochemical plants across Pakistan and the Middle East. The sector handles feasibility studies, FEED (Front-End Engineering Design), detailed engineering, and construction supervision for complex hydrocarbon facilities.',
      'Its engineers are experienced in process design, piping systems, pressure vessels, storage tanks, and safety instrumentation for high-hazard installations. The sector works closely with regulators, international oil companies, and state-owned enterprises to ensure that every project meets international codes and environmental standards.',
      'Recent Oil, Gas & Petrochemical assignments have included refinery upgrades, pipeline route surveys, storage terminal designs and petrochemical plant expansions \u2014 both in Pakistan and across the Gulf region. The sector\u2019s engineers are experienced in process simulation, piping stress analysis, pressure vessel design, fire-protection systems and safety instrumentation, with a strong focus on HSE (Health, Safety & Environment) compliance. As Pakistan expands its hydrocarbon infrastructure and the Middle East continues to invest in downstream processing, the sector remains a strategic partner for public and private clients across the value chain.',
    ],
    stats: [
      { value: '1', label: 'Ongoing Projects' },
      { value: '42', label: 'Completed Projects' },
      { value: '40', label: 'Staff' },
      { value: '43', label: 'Total Projects' },
    ],
  },
  {
    slug: 'public-health-engineering',
    bannerTitle: 'Public Health Engineering',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/public-health-engineering-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Public Health Engineering Sector is dedicated to protecting public health through safe water supply, sanitation, and waste management systems. The sector designs and supervises municipal water supply schemes, sewerage networks, stormwater drainage, landfill sites, and wastewater treatment plants for clients across Pakistan.',
      'Its engineers work with provincial and municipal governments, development banks, and industrial clients to deliver health-safe water and sanitation infrastructure that meets World Health Organization and national regulatory standards. The sector also provides OHS protocols, disinfection systems, and post-commissioning performance monitoring. NESPAK professionals are well versed with modern design technologies and have the capability to transform such technologies according to the socio-economic conditions of the country or area for which problems are to be addressed. The multi-disciplinary specialty groups are capable of providing consultancy services of international standard. NESPAK has secured more than 400 projects in this Sector in Pakistan and abroad costing more than US$ 8.118 billion.',
      'Taken as a whole, NESPAK\u2019s Public Health Engineering portfolio now represents one of the largest water and sanitation practices in Pakistan \u2014 covering municipal water supply schemes, sewerage networks, stormwater drainage, landfill design and wastewater treatment for communities of every size. Recent assignments have included urban water-supply upgrades in major cities, rural sanitation programmes funded by international donors, and industrial effluent treatment plants for manufacturing clients. The sector\u2019s engineers are experienced in designing systems that meet World Health Organization guidelines, National Environmental Quality Standards (NEQS) and international financing-agency safeguards.',
    ],
    stats: [
      { value: '29', label: 'Ongoing Projects' },
      { value: '392', label: 'Completed Projects' },
      { value: '400', label: 'Staff' },
      { value: '421', label: 'Total Projects' },
    ],
  },
  {
    slug: 'water-resources-dam-engineering',
    bannerTitle: 'Water Resources Development & Dam Engineering',
    bannerImage: 'https://nespak.com.pk/img/Overview/modern/optimized/water-resources-dam-engineering-sector-800.jpg',
    introTitle: 'Introduction',
    introParagraphs: [
      'NESPAK\u2019s Water Resources Development & Dam Engineering Sector is the most strategic division of the company. For over five decades, the sector has engineered dams, barrages, and irrigation canals that sustain millions of acres of farmland — securing food and water for the nation and underpinning Pakistan\u2019s agricultural economy.',
      'The services provided for the Sector cover all aspects from conceiving an idea to completion of a project, including master planning, pre-feasibility and feasibility studies, project planning, physical and simulation model studies, software development and applications, detailed designs, specifications and tender documents, construction supervision and contract management, preparation of operation & maintenance manuals, performance and benefit monitoring, periodic inspections of large projects. Institutional reforms, capacity building and participation of beneficiaries in development as well as environmental management and social development also fall within the purview of wide range of services in this Sector.Flagship projects include the Diamer-Bhasha Dam (8.1 MAF storage, 4,500 MW), the Kachhi Canal (713,000 acres irrigated), the Tarbela and Mangla dam extensions, and the Mohmand Dam Hydropower Project (800 MW). The sector\u2019s hydrologists deploy advanced hydraulic modelling, reservoir sedimentation studies, and spillway aeration analysis using HEC-RAS, FLOW-3D, and international-standard simulation software.',
      'The Water Resources sector also provides a wide range of specialised services \u2014 including river morphology studies, sediment transport modelling, spillway and stilling basin design, dam safety reviews, and reservoir operation optimisation. It works closely with WAPDA, provincial irrigation departments and international development partners to plan and deliver Pakistan\u2019s most strategic water infrastructure. As climate change increases the variability of monsoon rainfall and glacial melt, the sector\u2019s role in securing the nation\u2019s water and food security continues to grow in importance.',
    ],
    stats: [
      { value: '48', label: 'Ongoing Projects' },
      { value: '589', label: 'Completed Projects' },
      { value: '213', label: 'Staff' },
      { value: '637', label: 'Total Projects' },
    ],
  },
];

// Helper: find a sector page by its slug
export const getSectorPageBySlug = (slug: string): SectorPage | undefined => {
  return SECTOR_PAGES.find((p) => p.slug === slug);
};