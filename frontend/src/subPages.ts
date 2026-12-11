// src/subPages.ts
// Data for all 22 nested sub-pages on the NESPAK site.

export interface SubPageImage {
  type: 'photo';
  src: string;
  caption: string;
  description: string;
}

export interface SubPageCard {
  title: string;
  description: string;
  icon: 'building' | 'users' | 'globe' | 'target' | 'clock' | 'shield' | 'zap' | 'leaf' | 'droplet' | 'train' | 'compass' | 'award' | 'hardhat' | 'wrench' | 'road';
}

export interface SubPageMetric {
  value: string;
  label: string;
}

export interface SubPage {
  slug: string;
  parent: string;
  parentLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  paragraphs: string[];
  cards: SubPageCard[];
  gallery: SubPageImage[];
  metrics: SubPageMetric[];
  closing: string;
}

export const SUB_PAGES: SubPage[] = [
  // ═══════════════════════ ABOUT ═══════════════════════
  {
    slug: 'about/who-we-are',
    parent: 'about',
    parentLabel: 'About',
    eyebrow: 'ABOUT NESPAK',
    title: 'Who We Are',
    subtitle: "Pakistan's premier multidisciplinary engineering consultancy (since 1973).",
    heroImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvsrHhhum33NyCngTs_nJTKJaqjQO7dRzjSYaUR1kEjw&s=10',
    paragraphs: [
      "NESPAK (National Engineering Services Pakistan) is the country's oldest and largest engineering consultancy, established in (1973) by the Government of Pakistan. For over (five decades), we have designed, supervised, and delivered some of the most strategic infrastructure projects in Pakistan and overseas — from deep-sea ports and motorways to hydropower dams and metropolitan mass transit systems. Our work touches nearly every facet of national development: the roads that move commerce, the dams that store water, the grids that power industry, and the buildings that house public services.",
      "Our multidisciplinary teams span civil, structural, hydraulic, geotechnical, electrical, mechanical, architectural, environmental, and digital engineering. With over (3,000 specialists), (45+ specialized divisions), and a presence in (38+ countries), we bring together world-class expertise under one institutional roof. This diversity of skills allows NESPAK to serve as a single point of responsibility for projects that would otherwise require dozens of separate firms.",
      "We are a (Category-A Apex Consultant) registered with the (Pakistan Engineering Council), an (ISO 9001:2015 certified) organization, and a member of (FIDIC) — the International Federation of Consulting Engineers. Our work is measured not just in completed structures, but in decades of sustained national impact. Every motorway, dam, bridge, and transit system we deliver carries the engineering integrity of five decades, and reflects our commitment to the highest international standards of quality, safety, and environmental responsibility.",
      "Our headquarters are located in (Lahore), with regional offices in (Islamabad, Karachi, Peshawar, and Quetta), and overseas offices in (Riyadh, Muscat, Doha, and Kabul). This network enables us to serve clients across Pakistan and internationally, drawing on a deep reserve of indigenous talent while remaining aligned with global best practices.",
    ],
    cards: [
      { title: '(50+ Years of Excellence)', description: 'Serving Pakistan and the world (since 1973) with an unbroken engineering heritage.', icon: 'clock' },
      { title: '(3,000+ Specialists)', description: 'A multidisciplinary pool of (engineers, architects, planners, and scientists).', icon: 'users' },
      { title: '(38+ Countries Served)', description: 'Active footprint across (Asia, the Middle East, and Africa).', icon: 'globe' },
      { title: '(Category-A Apex Consultant)', description: '(Highest PEC registration) for any engineering consultancy in Pakistan.', icon: 'award' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1769149068959-b11392164add?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(GIS-Based National Mapping)', description: 'Every NESPAK project begins with spatial analysis — (GIS layers, contour maps, and geographic data) informing decisions.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop', caption: '(Engineering Excellence)', description: 'From dams to motorways, our work shapes the (backbone of Pakistan\u2019s economy).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop', caption: '(Design & Analysis)', description: 'Advanced (structural modeling, seismic analysis, and digital twin engineering).' },
    ],
    metrics: [
      { value: '1973', label: 'Year Founded' },
      { value: '1,500+', label: 'Projects Delivered' },
      { value: '45+', label: 'Specialized Divisions' },
    ],
    closing: "NESPAK is more than a consultancy — we are (an institution trusted with the engineering of Pakistan's future). Every motorway, dam, port, and transit system we deliver reflects (five decades of accumulated expertise, discipline, and national service).",
  },
  {
    slug: 'about/our-history',
    parent: 'about',
    parentLabel: 'About',
    eyebrow: 'ABOUT NESPAK',
    title: 'Our History',
    subtitle: '(Five decades) of nation-building and engineering breakthroughs.',
    heroImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "When NESPAK was founded on (14 July 1973), Pakistan relied heavily on foreign consultants for major infrastructure. Every large dam, highway, and industrial facility required foreign expertise, which was expensive, slow, and did not build domestic capability. The country needed its own engineering institution — one capable of designing, supervising, and inspecting critical infrastructure without external dependency. NESPAK was created to fill that gap, and to become (the engine of Pakistan's engineering self-reliance).",
      "Over the following decades, NESPAK became an incubator for (thousands of Pakistani engineers, architects, hydrologists, and environmental scientists). Our early years focused on dams, canals, and highway networks — the foundational infrastructure on which agricultural and industrial growth depends. By the (1990s), we expanded into power generation, mass transit, urban planning, and environmental engineering. Today, our portfolio spans over (1,500 completed projects) and active operations in more than (38 countries) across Asia, the Middle East, and Africa.",
      "Our growth has always followed the nation's needs. When Pakistan needed hydropower, we designed the dams. When cities needed mass transit, we engineered the metros. When the country needed climate-resilient infrastructure, we led the way with (green engineering and digital twin modeling). Every stage of our evolution reflects our commitment to staying ahead of the country's development challenges — and to building the technical capability to solve them from within.",
      "Today, NESPAK is recognized internationally as one of the (leading engineering consultancies in the region). Our history is not just a record of completed projects — it is (the story of how Pakistan built itself, one engineering discipline at a time).",
    ],
    cards: [
      { title: '(1973 — Foundation)', description: 'Established under Government of Pakistan initiative for (engineering self-reliance).', icon: 'building' },
      { title: '(1,500+ Projects Delivered)', description: 'Across (infrastructure, energy, water, and urban sectors) over five decades.', icon: 'target' },
      { title: '(Global Expansion)', description: 'Overseas offices in (Riyadh, Muscat, Doha, and Kabul).', icon: 'globe' },
      { title: '(Digital Transformation)', description: '(BIM, digital twins, and AI-assisted hydrology monitoring).', icon: 'zap' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop', caption: '(Historic Survey Archives)', description: 'Decades of (topographic surveys and elevation studies) documenting Pakistan\u2019s terrain.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1487491424367-7571f9afbb30?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(1970s — Foundational Era)', description: '(Dams, barrages, and national highways) that built the foundation of modern Pakistan.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1764740109279-c7a8abd78821?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(2020s — Digital Future)', description: '(Climate-resilient design) and next-generation digital engineering.' },
    ],
    metrics: [
      { value: '50+', label: 'Years of Heritage' },
      { value: '1,500+', label: 'Mega-Projects' },
      { value: '38+', label: 'Countries Reached' },
    ],
    closing: "NESPAK's history is intertwined with Pakistan's own development. Every decade brought new challenges, and every decade we answered with (innovation, integrity, and engineering excellence).",
  },
  {
    slug: 'about/leadership-team',
    parent: 'about',
    parentLabel: 'About',
    eyebrow: 'ABOUT NESPAK',
    title: 'Leadership Team',
    subtitle: '(Experienced engineers and managers) guiding NESPAK forward.',
    heroImage: 'https://images.unsplash.com/photo-1581094482523-8555833e6aba?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "NESPAK is led by a (Managing Director appointed by the Government of Pakistan), supported by a directorate of chief engineers and senior specialists, each heading a specialized division. Our leadership combines (decades of field engineering experience) with modern management practices and international certifications. Together, they are responsible for steering the organization's strategy, overseeing major project delivery, and maintaining the technical standards that define NESPAK's reputation.",
      "The senior directorate sets the strategic direction for every project — ensuring that quality, safety, and international standards are upheld across the entire portfolio. They also mentor the next generation of NESPAK engineers through our (Graduate Engineer Trainee and Women in Engineering programs), ensuring that institutional knowledge is passed on and that young engineers receive direct guidance from the country's most experienced professionals.",
      "Our regional directors manage operations in (Islamabad, Karachi, Peshawar, and Quetta), while overseas directors oversee our offices in (Riyadh, Muscat, Doha, and Kabul). Together, they form a leadership team that is both (deeply technical and globally minded) — capable of managing complex project logistics, coordinating multi-discipline teams, and representing NESPAK in international joint ventures.",
      "In addition to their technical responsibilities, our leadership is accountable for upholding NESPAK's core values of (integrity, innovation, excellence, and national dedication). Every major design decision, project review, and client engagement is measured against these principles, ensuring that NESPAK's institutional character remains consistent from one generation of leadership to the next.",
    ],
    cards: [
      { title: '(Managing Director)', description: 'Appointed by the (Government of Pakistan) to lead corporate strategy.', icon: 'award' },
      { title: '(Chief Engineers)', description: 'Division heads for (water, energy, transport, urban, and environment).', icon: 'users' },
      { title: '(Regional Directors)', description: 'Leading offices in (Islamabad, Karachi, Peshawar, and Quetta).', icon: 'building' },
      { title: '(Overseas Directors)', description: 'Managing international operations in (Riyadh, Muscat, Doha, Kabul).', icon: 'globe' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop', caption: '(Strategic Leadership)', description: 'The directorate sets NESPAK\u2019s (technical and business strategy) every quarter.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Design Review Oversight)', description: 'Every major design passes through the directorate\u2019s (CAD blueprint review).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop', caption: '(Mentorship Culture)', description: 'Senior leadership personally mentors (GETs and young engineers).' },
    ],
    metrics: [
      { value: '9', label: 'Regional Divisions' },
      { value: '4', label: 'Overseas Offices' },
      { value: '50+', label: 'Chief Engineers' },
    ],
    closing: "The strength of NESPAK lies in the depth of its leadership. Every chief engineer, director, and regional head brings (decades of technical experience) — and a shared commitment to national service.",
  },
  {
    slug: 'about/vision-mission',
    parent: 'about',
    parentLabel: 'About',
    eyebrow: 'ABOUT NESPAK',
    title: 'Vision & Mission',
    subtitle: 'Building (climate-resilient, world-class infrastructure) for generations.',
    heroImage: 'https://plus.unsplash.com/premium_photo-1733317293579-dad7acba809b?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "Our vision is to be a (globally trusted engineering consultancy) that delivers sustainable, innovative, and safe infrastructure for the societies we serve. We aim to be the (reference point for engineering excellence in Pakistan) and a respected voice in the international consultancy community. This vision drives every decision we make — from the projects we take on, to the technologies we invest in, to the engineers we train and the clients we serve.",
      "Our mission is to provide (integrated engineering solutions) that uplift communities, secure natural resources, and support Pakistan's economic prosperity — while upholding the highest standards of ethics, transparency, and professional integrity. We commit to delivering every project on time, on budget, and to the highest international standards of quality and safety, regardless of the scale or complexity involved.",
      "These guiding principles are rooted in four core values: (Integrity, Innovation, Excellence, and National Dedication). Integrity means uncompromising professional ethics and accountability. Innovation means investing in (digital engineering, BIM, and climate-resilient design). Excellence means strict adherence to (FIDIC, AASHTO, and ISO benchmarks). National Dedication means prioritizing public welfare and Pakistan's long-term prosperity in every project we undertake.",
      "Every project we deliver reflects these values — from the smallest feasibility study to the largest dam or motorway. Our vision and mission are not slogans. They are (the operating principles against which every project review, site inspection, and design decision is measured).",
    ],
    cards: [
      { title: '(Vision)', description: '(Global engineering excellence) with local self-reliance.', icon: 'compass' },
      { title: '(Mission)', description: 'Sustainable infrastructure that (serves generations).', icon: 'target' },
      { title: '(Integrity)', description: 'Uncompromising (ethics, transparency, and accountability).', icon: 'shield' },
      { title: '(National Dedication)', description: 'Uplifting public welfare and (Pakistan\u2019s industrial prosperity).', icon: 'award' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1744627049721-73c27008ad28?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Data-Driven Decision Making)', description: 'Every strategic decision is backed by (GIS and spatial analysis).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1581094488379-6a10d04c0f04?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Sustainability)', description: '(Green engineering, LEED certification, and low-carbon design).' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1661906789703-a25a1e53180e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Client Trust)', description: 'Trusted by (federal ministries, development banks, and global partners).' },
    ],
    metrics: [
      { value: '38+', label: 'Countries Impacted' },
      { value: '100%', label: 'Ethical Compliance' },
      { value: '5', label: 'Core Values' },
    ],
    closing: "Our vision and mission are not slogans — they are (daily operating principles). Every project review, site inspection, and design decision is measured against them.",
  },

  // ═══════════════════════ SERVICES ═══════════════════════
  {
    slug: 'services/construction-management',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Construction Management',
    subtitle: '(End-to-end supervision) of mega-construction projects nationwide.',
    heroImage: 'https://plus.unsplash.com/premium_photo-1681989486976-9ec9d2eac57a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "NESPAK's Construction Management Division is (the backbone of our on-site engineering) — responsible for supervising, monitoring, and controlling the construction of Pakistan's most critical infrastructure. Since (1976), the division has handled over (420 projects) spanning buildings, bridges, flood protection structures, irrigation systems, industrial facilities, and urban infrastructure. The division employs (hundreds of resident engineers, inspectors, and QA/QC specialists) who work directly on construction sites across the country.",
      "Our construction managers deploy (Primavera P6 scheduling, automated telemetry, and rigorous quality assurance protocols) to keep projects on-time and budget-compliant. We enforce (FIDIC contract standards), oversee contractor performance, conduct material testing, and ensure every milestone meets international safety benchmarks. Our approach combines technical rigor with practical site management — ensuring that design intent is preserved through every stage of construction.",
      "The division recently achieved a business acquisition of over (Rs. 3.5 billion) — reflecting the trust that federal and provincial governments place in NESPAK's on-site oversight capability. This growth reflects both the scale of Pakistan's infrastructure pipeline and the confidence that clients have in our ability to deliver complex projects safely and efficiently.",
      "Beyond traditional construction supervision, our division also provides (independent verification, commissioning support, and post-construction performance monitoring). We ensure that every asset we supervise is delivered to the client in fully functional condition, ready to serve the public for decades to come.",
    ],
    cards: [
      { title: '(Project Scheduling)', description: '(Primavera P6-based scheduling) and progress monitoring for every milestone.', icon: 'clock' },
      { title: '(Quality Assurance)', description: '(Material testing, concrete batching QA, and site inspection protocols).', icon: 'shield' },
      { title: '(FIDIC Compliance)', description: 'International contract management under (FIDIC red/yellow book standards).', icon: 'award' },
      { title: '(Contractor Oversight)', description: '(Independent engineer supervision) across all project phases.', icon: 'hardhat' },
    ],
    gallery: [
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1681823100546-0541b5880f14?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(On-Site Supervision)', description: 'NESPAK engineers supervise (hundreds of active construction sites) across Pakistan.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1587582423116-ec07293f0395?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Structural Load Analysis)', description: 'Every constructed member is verified against (AASHTO LRFD load cases).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTIW67qEKNpeFwKkP2LxcNvSbKJiK_nBKCvG-dWUJh3Q&s=10', caption: '(Field Survey & Setting Out)', description: '(Total stations and GPS equipment) ensure construction matches design within millimeters.' },
    ],
    metrics: [
      { value: '420+', label: 'Projects Managed' },
      { value: '99.4%', label: 'On-Time Delivery' },
      { value: 'Rs. 3.5B', label: 'Recent Acquisition' },
    ],
    closing: "Our Construction Management Division doesn't just supervise projects — it (safeguards billions of rupees of public investment) and ensures that infrastructure built today will serve Pakistan for generations.",
  },
  {
    slug: 'services/highways-transportation',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Highways & Transportation',
    subtitle: '(Motorways, bridges, tunnels, and mass transit) engineering.',
    heroImage: 'https://images.unsplash.com/photo-1543996991-8e851c2dc841?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "NESPAK's Highways & Transportation Division has engineered over (10,000 km of motorways, expressways, interchanges, and bridge viaducts) across Pakistan. We handle the full spectrum — from route alignment and feasibility studies through to detailed structural design and construction supervision. Our transportation portfolio is (one of the largest in the region), covering every type of road infrastructure from rural highways to urban expressways.",
      "Our portfolio includes landmark projects such as the (Karachi Coastal Highway), the (Makran Coastal Highway), the (Lahore Orange Line Metro), the (Peshawar BRT), and the (Faisalabad Metro Bus Project). We also design mountain tunnels, rail bridges, flyovers, and airport runways. Many of these projects were (first-of-their-kind in Pakistan), requiring new engineering approaches and international collaboration.",
      "The division combines (traffic modeling, seismic analysis, and FIDIC-compliant design protocols) to deliver safe, durable, high-capacity transport infrastructure that meets international standards. Our design teams use (AASHTO LRFD, Eurocode, and NHA standards) to ensure that every road, bridge, and interchange performs reliably under Pakistan's demanding traffic and climate conditions.",
      "Beyond design, our transportation engineers provide construction supervision, traffic management planning, and post-completion performance audits. We ensure that every transport asset we deliver meets the mobility needs of the communities it serves — today and for decades to come.",
    ],
    cards: [
      { title: '(Motorways & Expressways)', description: '(Grade-separated highways, interchanges, and service roads) nationwide.', icon: 'road' },
      { title: '(Bridges & Viaducts)', description: '(Long-span bridges, cable-stayed structures, and elevated expressways).', icon: 'building' },
      { title: '(Mass Rapid Transit)', description: '(BRT, metro rail, and urban transit corridors) for major cities.', icon: 'train' },
      { title: '(Tunnels & Geotech)', description: '(Mountain tunnels, underground sections, and geotechnical investigations).', icon: 'compass' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1682063631532-b865521538fa?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Route Alignment Survey)', description: '(Total stations and GPS) set the horizontal and vertical alignment for every highway.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1682693240722-c189a296d5ac?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Bridge Design Blueprint)', description: '(Detailed CAD drawings) define every pier, span, and structural member.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1661963542752-9a8a1d72fb28?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Urban Mass Transit)', description: 'Modern BRT and metro systems serving (hundreds of thousands daily).' },
    ],
    metrics: [
      { value: '10,000+ km', label: 'Highways Engineered' },
      { value: '250,000+', label: 'Daily Commuters' },
      { value: '100+', label: 'Major Bridges' },
    ],
    closing: "From the coast of Karachi to the mountains of Gilgit-Baltistan, NESPAK's transport engineers have (connected Pakistan) — reducing travel time, boosting trade, and delivering world-class mobility.",
  },
  {
    slug: 'services/water-agriculture',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Water & Agriculture',
    subtitle: '(Dams, barrages, irrigation canals, and flood management).',
    heroImage: 'https://images.unsplash.com/photo-1743742566156-f1745850281a?q=80&w=925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "Water security is central to Pakistan's future. NESPAK's Water & Agriculture Division has engineered (dams, barrages, irrigation canals, and drainage systems) that sustain millions of acres of farmland — securing food and water for the nation. Our work supports the agricultural economy that employs nearly (40% of Pakistan's workforce), and underpins the country's food security.",
      "Our flagship projects include the (Diamer-Bhasha Dam (8.1 MAF storage, 4,500 MW)), the (Kachhi Canal (713,000 acres irrigated)), the (Tarbela and Mangla dam extensions), and the (Mohmand Dam Hydropower Project (800 MW)). We also engineer flood mitigation systems, canal linings, and urban stormwater drainage. These projects protect communities from flooding, secure irrigation water for farming, and generate clean hydroelectric power.",
      "Our hydrologists deploy (advanced hydraulic modeling, reservoir sedimentation studies, and spillway aeration analysis) to ensure that every water structure is resilient, safe, and efficient. We use (HEC-RAS, FLOW-3D, and other international-standard software) to simulate water behavior under all conditions — from normal operation to extreme flood events.",
      "The division's work is not limited to new construction. We also provide rehabilitation and upgrade services for Pakistan's aging water infrastructure, helping to (extend the life of existing dams, canals, and barrages) while improving their efficiency and safety.",
    ],
    cards: [
      { title: '(Dams & Barrages)', description: '(Concrete, RCC, and earth-fill dams) with hydro-mechanical design.', icon: 'droplet' },
      { title: '(Irrigation Canals)', description: '(Concrete-lined canal systems, aqueducts, and cross-drainage works).', icon: 'leaf' },
      { title: '(Flood Management)', description: '(Flood routing, embankments, and urban stormwater infrastructure).', icon: 'shield' },
      { title: '(Hydraulic Modeling)', description: '(HEC-RAS, FLOW-3D, and sediment transport simulation).', icon: 'compass' },
    ],
    gallery: [
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1694475446818-b0e07dbff684?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Catchment Area Topography)', description: '(Elevation contour maps) define dam reservoir boundaries and canal gradients.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1661824244216-de3ef89de37d?q=80&w=771&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Canal Maintainance)', description: '(399 km of canal greening 713,000 acres) of arid land in Punjab.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1694475419624-66aca42ad40b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FuYWwlMjBhcmVhJTIwbW9kZWx8ZW58MHx8MHx8fDA%3D', caption: '(Canal Command Area Model)', description: '(GIS-based hydraulic network) tracking water distribution across thousands of acres.' },
    ],
    metrics: [
      { value: '8.1 MAF', label: 'Water Storage' },
      { value: '713,000', label: 'Acres Irrigated' },
      { value: '4,500 MW', label: 'Hydropower Capacity' },
    ],
    closing: "Water is life. Every dam, canal, and barrage NESPAK engineers is a guarantee that (Pakistan's farmers, cities, and industries will have the water they need) for decades to come.",
  },
  {
    slug: 'services/power-mechanical',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Power & Mechanical',
    subtitle: '(Thermal, hydropower, nuclear, transmission, and grid modernization).',
    heroImage: 'https://images.unsplash.com/photo-1509390484649-e8f3d1bb0b6d?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "NESPAK's Power & Mechanical Division delivers (the complete spectrum of energy infrastructure) — from thermal and hydropower plants to nuclear facilities, transmission networks, and grid modernization. We have engineered over (5,800 MW of clean and efficient power capacity) across Pakistan, contributing directly to the country's energy security and economic growth.",
      "Our flagship projects include the (Diamer-Bhasha and Mohmand hydropower stations), the (Sahiwal Supercritical Power Plant (1,320 MW)), the (Quaid-e-Azam Solar Park (1,000 MW)), and the (500kV transmission interconnection for the K-2 and K-3 Nuclear Power Plants). We also design SCADA systems, oil & gas facilities, and industrial mechanical works. These projects span the full range of generation technologies — from traditional thermal to advanced nuclear, and from large-scale hydro to distributed solar.",
      "The division integrates (transmission line design, substation automation, load-dispatch simulation, and renewable grid integration) — ensuring Pakistan has a robust, future-proof energy backbone. Our power engineers work closely with the (National Transmission & Despatch Company (NTDC)) and other grid operators to ensure reliable, safe, and efficient power delivery across the country.",
      "As Pakistan continues its transition to renewable energy, our division is at the forefront — designing (solar parks, wind farms, and micro-grid systems) that integrate clean generation with the national grid. We also provide energy audits, efficiency studies, and grid modernization advisory services.",
    ],
    cards: [
      { title: '(Hydropower Plants)', description: '(Turbines, generators, and hydro-mechanical equipment) for dams.', icon: 'droplet' },
      { title: '(Thermal & Nuclear)', description: '(Supercritical thermal and nuclear power infrastructure).', icon: 'zap' },
      { title: '(Transmission & Grid)', description: '(500kV substations, transmission lines, and SCADA automation).', icon: 'building' },
      { title: '(Solar & Renewables)', description: '(Photovoltaic parks, wind farms, and micro-grid systems).', icon: 'leaf' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1000&auto=format&fit=crop', caption: '(Sahiwal Power Plant)', description: '(1,320 MW supercritical thermal facility) engineered to World Bank emissions standards.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1784223854193-b93d6f30197c?q=80&w=812&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Turbine Hall Layout)', description: '(CAD drawings) define the mechanical layout of turbines, generators, and auxiliaries.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1764695583104-31194eb933ac?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Transmission Tower Design)', description: '(500kV lattice tower structural analysis) for high-voltage transmission.' },
    ],
    metrics: [
      { value: '5,820 MW', label: 'Clean Power Capacity' },
      { value: '500 kV', label: 'Highest Transmission Voltage' },
      { value: '8,500+ MW', label: 'Total Power Engineered' },
    ],
    closing: "Energy is the engine of economic growth. NESPAK's power engineers are (the architects of Pakistan's energy security) — from hydropower dams to nuclear interconnections and renewable grids.",
  },
  {
    slug: 'services/architecture-planning',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Architecture & Planning',
    subtitle: '(Urban master planning, high-rise design, and smart cities).',
    heroImage: 'https://plus.unsplash.com/premium_photo-1661335283480-4ec3eae8d313?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    paragraphs: [
      "NESPAK's Architecture & Planning Division is responsible for (the master planning of urban ecosystems), the design of landmark public buildings, and the creation of smart city infrastructure across Pakistan. Our architects and planners combine (aesthetic vision with engineering rigor) to deliver built environments that are beautiful, functional, and durable.",
      "Our architects and planners have designed (hospitals, universities, airports, stadiums, government complexes, and mixed-use high-rise developments). We specialize in (GIS-based spatial modeling, climate-resilient urban planning, and integrated public transit design) for metropolitan regions. Our work spans the full range of building types — from small community facilities to large civic complexes.",
      "The division blends aesthetic sensibility with engineering rigor — ensuring every building we design is not just beautiful, but (structurally sound, environmentally responsible, and built to serve for generations). Our architects work alongside our structural, MEP, and environmental engineers to ensure that every design is fully integrated.",
      "As Pakistan's cities continue to grow rapidly, our planners are helping to (shape the future of urban development). We develop master plans that balance economic growth with environmental sustainability, ensuring that cities remain (livable, resilient, and inclusive) for all their residents.",
    ],
    cards: [
      { title: '(Urban Master Planning)', description: '(Comprehensive city-level master plans and zoning frameworks).', icon: 'building' },
      { title: '(High-Rise Architecture)', description: '(Landmark towers, civic buildings, and smart complexes).', icon: 'compass' },
      { title: '(Healthcare & Education)', description: '(Hospitals, universities, and specialized institutional buildings).', icon: 'award' },
      { title: '(Smart Cities & GIS)', description: '(Digital urban planning with GIS mapping and BIM integration).', icon: 'globe' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1742415105589-c403b5e6691c?q=80&w=492&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Urban Zoning GIS Map)', description: '(Digital zoning layers) define land use, utility corridors, and growth boundaries.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1721244654394-36a7bc2da288?q=80&w=717&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Building Floor Plans)', description: '(CAD drawings) translate architectural concepts into constructible blueprints.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1758630737900-a28682c5aa69?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Smart Civic Spaces)', description: 'Integrated urban spaces with (sustainability and accessibility at their core).' },
    ],
    metrics: [
      { value: '35+', label: 'Urban Master Plans' },
      { value: '250+', label: 'Buildings Designed' },
      { value: '12', label: 'Major Cities Planned' },
    ],
    closing: "Cities are living organisms. NESPAK's planners and architects design them with a vision — ensuring that (growth, sustainability, and human dignity coexist) in every urban square.",
  },
  {
    slug: 'services/environmental-public-health',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Environmental & Public Health',
    subtitle: '(Water supply, sanitation, EIA, and urban environmental systems).',
    heroImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "NESPAK's Environmental & Public Health Division is dedicated to ensuring that every infrastructure project we deliver is (environmentally sustainable and socially responsible). We conduct (Environmental Impact Assessments (EIAs)), design water supply and sanitation systems, and lead solid waste and wastewater treatment projects across Pakistan. Our work protects both communities and ecosystems.",
      "Our environmental engineers prepare (hazardous vulnerability maps, occupational health and safety (OHS) audits, and environmental safeguard compliance reports) aligned with World Bank and Asian Development Bank standards. These rigorous assessments ensure that every project we deliver meets international environmental and social standards.",
      "We have delivered (water supply schemes, sewerage networks, stormwater drainage, landfill design, and wastewater treatment plants) for municipalities and industrial clients. Our work protects public health and preserves natural ecosystems — ensuring that economic development does not come at the cost of environmental degradation.",
      "As climate change intensifies water scarcity and flood risks across Pakistan, our division is playing an increasingly critical role. We design (climate-resilient water infrastructure, flood early-warning systems, and sustainable sanitation solutions) for communities across the country.",
    ],
    cards: [
      { title: '(Environmental Impact (EIA))', description: '(Comprehensive EIA studies and social impact assessments).', icon: 'leaf' },
      { title: '(Water Supply & Sanitation)', description: '(Municipal water supply, sewerage, and drainage infrastructure).', icon: 'droplet' },
      { title: '(Wastewater Treatment)', description: '(Advanced treatment plants and industrial effluent management).', icon: 'shield' },
      { title: '(Solid Waste Management)', description: '(Landfill design, recycling systems, and collection networks).', icon: 'target' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1601925692119-f510075905e7?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Water & Sanitation)', description: '(Urban water supply and sanitation schemes) for municipalities across Pakistan.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1713025519099-16e80951b88f?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Environmental Sensitivity Mapping)', description: '(GIS-based hazard maps) identify zones requiring environmental protection.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1682144316397-21c647d59d71?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Public Health Protection)', description: '(Wastewater treatment and OHS protocols) protecting communities.' },
    ],
    metrics: [
      { value: '100%', label: 'Regulatory Compliance' },
      { value: '500+', label: 'EIA Audits Completed' },
      { value: '24', label: 'Major Sanitation Projects' },
    ],
    closing: "Infrastructure should never cost the environment or public health. NESPAK's environmental engineers ensure that (every project we deliver leaves Pakistan's communities and ecosystems better off).",
  },
  {
    slug: 'services/geotechnical-engineering',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'Geotechnical Engineering',
    subtitle: '(Site investigation, seismic analysis, and foundation design).',
    heroImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRGdBIJGdL8enRI98WYzEa9WuGg6Ty9lrnsTHBykK6dm2DpDA16362eKQ&s=10',
    paragraphs: [
      "Every safe structure starts with the ground beneath it. NESPAK's Geotechnical Division conducts comprehensive (site investigations, soil and rock testing, seismic hazard assessments, and foundation design) for all types of infrastructure — from low-rise buildings to mega dams. Our geotechnical engineers are the first technical team on most projects, and their work informs every subsequent design decision.",
      "Our geotechnical engineers deploy (advanced drilling rigs, in-situ testing equipment, and numerical modeling software (PLAXIS, GeoStudio, and FLAC)) to characterize soil behavior under static and dynamic loads. We design shallow and deep foundations, retaining walls, slope stability systems, and ground improvement schemes. Our work ensures that every structure we design stands safely on the ground it occupies.",
      "The division has conducted (thousands of geotechnical investigations) across Pakistan's diverse terrain — from the alluvial plains of the Indus to the seismic zones of Gilgit-Baltistan. Our engineers understand the unique challenges of each region, from soft clays to expansive soils to high seismic hazard zones.",
      "In addition to traditional geotechnical services, our division provides (seismic hazard assessments, liquefaction potential studies, and slope stability analyses). These services are essential for infrastructure in Pakistan's most seismically active regions, and are carried out to international standards such as those of the (U.S. Geological Survey and the Building Code of Pakistan).",
    ],
    cards: [
      { title: '(Site Investigation)', description: '(Borehole drilling, SPT, CPT, and in-situ soil testing).', icon: 'compass' },
      { title: '(Seismic Hazard Analysis)', description: '(Dynamic soil response and liquefaction potential studies).', icon: 'shield' },
      { title: '(Foundation Design)', description: '(Shallow, pile, and raft foundation engineering) for all structures.', icon: 'building' },
      { title: '(Slope Stability)', description: '(Landslide analysis, slope reinforcement, and retaining structures).', icon: 'target' },
    ],
    gallery: [
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1713084032263-1f6492fd2c6e?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Site Topographic Analysis)', description: '(Contour mapping) identifies slope stability and terrain constraints.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1711652435019-be9dea4130a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fHNvaWwlMjB0ZXN0aW5nJTIwZW5naW5lZXJpbmd8ZW58MHx8MHx8fDA%3D', caption: '(Field Investigation Setup)', description: '(Total stations and borehole rigs) characterize subsurface soil behavior.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1581922825649-3bc05286d7d7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8R0lTJTIwbGF5ZXJzKSUyMG1hcCUyMHNlaXNtaWMlMjByaXNrJTIwem9uZXMlMjBkaXZlcnNlJTIwZ2VvbG9neS58ZW58MHx8MHx8fDA%3D', caption: '(Seismic Hazard Zoning)', description: '(GIS layers) map seismic risk zones across Pakistan\u2019s diverse geology.' },
    ],
    metrics: [
      { value: '5,000+', label: 'Site Investigations' },
      { value: '100%', label: 'Seismic Code Compliance' },
      { value: '200+', label: 'Major Foundation Projects' },
    ],
    closing: "Safe engineering begins underground. Every foundation we design rests on (decades of geotechnical data, rigorous analysis, and an unwavering commitment to structural safety).",
  },
  {
    slug: 'services/nespak-it',
    parent: 'services',
    parentLabel: 'Services',
    eyebrow: 'OUR SERVICES',
    title: 'NESPAK IT & Digital Solutions',
    subtitle: '(Digital engineering, GIS portals, and enterprise IT support).',
    heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "NESPAK's IT & Digital Solutions Division — operating under the company's (New Ventures initiative) — brings modern digital engineering into the heart of infrastructure consultancy. We design (GIS web portals, project management dashboards, and engineering collaboration platforms) that serve our clients and internal teams. Our division represents NESPAK's commitment to staying at the forefront of engineering technology.",
      "Our digital team supports every other NESPAK division with (high-performance CAD and BIM workstations, secure enterprise networks, cloud-based collaboration tools, and cybersecurity infrastructure). We also develop public-facing web platforms for tender announcements, project tracking, and client correspondence. Our work enables thousands of NESPAK engineers to design, collaborate, and deliver projects more efficiently.",
      "The division is actively expanding into (digital twin engineering, AI-assisted hydrology monitoring, and BIM 4D/5D scheduling) — reflecting NESPAK's commitment to staying at the frontier of engineering technology. These advanced digital tools help our engineers visualize infrastructure before it is built, detect design conflicts early, and simulate real-world performance with a level of accuracy that was impossible a decade ago.",
      "As the engineering industry moves toward fully digital workflows, our division is preparing NESPAK for the future. We are building (the digital infrastructure — from secure networks to cloud platforms) — that will power the next generation of engineering consultancy at NESPAK.",
    ],
    cards: [
      { title: '(GIS Web Portals)', description: '(Spatial data visualization) for highways, dams, and urban projects.', icon: 'globe' },
      { title: '(Project Dashboards)', description: '(Real-time monitoring) of milestones, budgets, and site progress.', icon: 'target' },
      { title: '(BIM & Digital Twin)', description: '(Level-2 BIM models and 4D/5D construction simulation).', icon: 'compass' },
      { title: '(Enterprise IT Support)', description: '(CAD workstations, network security, and cloud collaboration).', icon: 'shield' },
    ],
    gallery: [
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1726743809701-67e8600f7670?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Digital Engineering)', description: '(BIM and digital twin models) visualizing infrastructure before construction begins.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1588511986632-592db3d6c81f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2ViJTIwcG9ydGFsfGVufDB8fDB8fHww', caption: '(GIS Project Portal)', description: '(Spatial dashboards) tracking projects across Pakistan in real time.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1783973436318-e1e4c460e512?q=80&w=950&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(BIM Coordination Model)', description: '(Multi-discipline BIM models) detect clashes before they reach the site.' },
    ],
    metrics: [
      { value: '50+', label: 'Digital Platforms' },
      { value: '3,000+', label: 'IT Users Supported' },
      { value: '24/7', label: 'Infrastructure Uptime' },
    ],
    closing: "NESPAK is an engineering company at its core — but (digital technology now powers every design, every schedule, and every client interaction). Our IT division ensures that the future of engineering stays firmly in our hands.",
  },

  // ═══════════════════════ PROJECTS ═══════════════════════
  {
    slug: 'projects/infrastructure',
    parent: 'projects',
    parentLabel: 'Projects',
    eyebrow: 'LANDMARK PROJECTS',
    title: 'Infrastructure',
    subtitle: '(Highways, ports, marine corridors, and strategic civil works).',
    heroImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWH4DAm5eVMBuaCiNAd2c8UT2_KWpGllg7Npx-Zgxc4w&s=10',
    paragraphs: [
      "NESPAK has engineered some of Pakistan's most strategic infrastructure — from the (Karachi Coastal Highway) and (Gwadar Deep-Sea Port) to motorway networks, bridge viaducts, and industrial free zones. Our infrastructure division delivers (multi-disciplinary design, construction supervision, and FIDIC-compliant contract management). Every project we deliver is designed to serve the nation for generations.",
      "Our projects connect Pakistan's ports, cities, and industrial hubs — reducing logistics costs, enabling trade, and unlocking economic growth. We handle everything from route alignment and land acquisition through to final commissioning. Our work helps Pakistan compete in global markets by ensuring that goods and people can move efficiently across the country.",
      "Our infrastructure portfolio spans the full range of civil works: (motorways, expressways, coastal highways, deep-sea ports, industrial free zones, water supply networks, and urban infrastructure). We bring together structural, geotechnical, hydraulic, transportation, and environmental engineers to deliver these complex, multi-disciplinary projects.",
      "Each infrastructure project is overseen by a dedicated NESPAK team that stays involved from the earliest feasibility studies through to commissioning. This continuity ensures that design intent is preserved, quality standards are upheld, and the final asset performs as promised — for decades of service.",
    ],
    cards: [
      { title: '(Coastal Highways)', description: '(45 km Karachi marine corridor) linking ports to transit hubs.', icon: 'road' },
      { title: '(Deep-Sea Ports)', description: '(Gwadar Port) — strategic CPEC maritime gateway and free zone.', icon: 'building' },
      { title: '(Motorway Network)', description: '(10,000+ km of nationwide highways, interchanges, and viaducts).', icon: 'target' },
      { title: '(Industrial Zones)', description: '(Free zones, special economic zones, and logistics hubs).', icon: 'compass' },
    ],
    gallery: [
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY9UA0BjuFzfEO0YQGQNLXGk1R4G2XtVlo2sr7ohvgpg&s=10', caption: '(Lahore-Sahiwal-Bahawalnagar Motorway)', description: 'A major approximately (295-kilometer infrastructure project) in Punjab, Pakistan, designed and planned through feasibility studies and detailed engineering awarded to NESPAK (National Engineering Services Pakistan).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK23JmYsrj2hk6tj6GgoFxxnWvt-Dm6chjFjIvPkmXgA&s=10', caption: '(Allama Iqbal International Airport)', description: 'NESPAK is providing comprehensive consultancy services for the design and construction supervision of the (Expansion of Terminal Building and Allied Facilities) at Allama Iqbal International Airport (AIIAP) in Lahore.' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIfJopSD73KssUR5-i5TGkwNkVAEHXREHfGb79NrQLAg&s=10', caption: '(Ravi River Urban Development Project (RUDA))', description: 'A massive planned (smart city and river rehabilitation initiative) in Lahore, Punjab, Pakistan, overseen by the Ravi Urban Development Authority (RUDA) with engineering and project management support from NESPAK (National Engineering Services Pakistan).' },
    ],
    metrics: [
      { value: '45 km', label: 'Coastal Corridor' },
      { value: '10,000+ km', label: 'Highways Engineered' },
      { value: '$352B', label: 'Portfolio Value' },
    ],
    closing: "Infrastructure is the skeleton of the economy. NESPAK's engineers have built (the highways, ports, and industrial corridors) that move Pakistan's trade, connect its people, and unlock its potential.",
  },
  {
    slug: 'projects/energy',
    parent: 'projects',
    parentLabel: 'Projects',
    eyebrow: 'LANDMARK PROJECTS',
    title: 'Energy',
    subtitle: '(Hydropower, thermal, solar, and grid modernization) projects.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "NESPAK's energy portfolio spans (hydropower dams, supercritical thermal stations, solar parks, and nuclear interconnections) — delivering over (5,800 MW of clean and efficient power capacity) across Pakistan. These projects directly support the country's industrial growth, urban development, and rural electrification goals.",
      "From the (Diamer-Bhasha Dam (4,500 MW)) to the (Quaid-e-Azam Solar Park (1,000 MW)) and the (Sahiwal Supercritical Plant (1,320 MW)), our energy projects are reshaping Pakistan's power landscape. We also engineer (500kV transmission lines, substations, and grid modernization systems). Our engineers work across the entire energy value chain — from generation to transmission to distribution.",
      "The energy sector in Pakistan is undergoing rapid transformation. As the country moves toward greater use of renewable energy, NESPAK's engineers are designing the infrastructure that will make this transition possible — (solar parks, wind farms, micro-grids, and smart grid systems) that integrate clean generation with the national grid.",
      "Each energy project we deliver is engineered to the highest international standards for efficiency, safety, and environmental performance. We work closely with regulators, utilities, and international financing institutions to ensure that every project meets rigorous technical and financial benchmarks.",
    ],
    cards: [
      { title: '(Diamer-Bhasha Dam)', description: '(4,500 MW hydropower and 8.1 MAF water storage).', icon: 'droplet' },
      { title: '(Quaid-e-Azam Solar)', description: '(1,000 MW photovoltaic complex) in Cholistan.', icon: 'zap' },
      { title: '(Sahiwal Power Plant)', description: '(1,320 MW supercritical thermal facility).', icon: 'target' },
      { title: '(Grid Modernization)', description: '(500kV transmission and nuclear power interconnection).', icon: 'building' },
    ],
    gallery: [
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqEzuaVKJ0Tp5YThSmX8ef752KkwND8koHrCbkHSr-AQ&s=10', caption: '(Haveli Bahadur Shah Power Plant)', description: 'A (1,230 MW RLNG-based combined cycle power plant) providing high-efficiency thermal power generation to the national grid.' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZBErpiI714im6fZ2n0EmsE90pMXt6nRgccfwOjYpi7w&s=10', caption: '(Suki Kinari Transmission Line)', description: 'A critical (500 kV transmission line infrastructure) initiative designed to evacuate power from multiple large-scale hydro developments.' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIf-Kz2C4rBSaF_AI-QF-wMOjm544XNnDObSf74NN_YQ&s=10', caption: '(Iran-Pakistan Power Transmission Line)', description: 'A joint feasibility and route study for an (HVDC/HVAC interconnection to import 1,000 MW of electricity) from Iran.' },
    ],
    metrics: [
      { value: '5,820 MW', label: 'Clean Power' },
      { value: '8.1 MAF', label: 'Water Storage' },
      { value: '500 kV', label: 'Transmission Voltage' },
    ],
    closing: "Energy security is national security. NESPAK's power engineers have delivered (the dams, plants, and grids) that keep Pakistan's homes lit, factories running, and economy growing.",
  },
  {
    slug: 'projects/urban-transit',
    parent: 'projects',
    parentLabel: 'Projects',
    eyebrow: 'LANDMARK PROJECTS',
    title: 'Urban Transit',
    subtitle: '(Mass transit systems) serving hundreds of thousands every day.',
    heroImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "NESPAK has led the design and supervision of Pakistan's modern urban transit networks — from the (Lahore Orange Line Metro) to the (Peshawar BRT), the (Lahore Metro Bus), and the (Faisalabad Metro Bus Project). Our transit systems serve over (850,000 daily commuters) with safe, sustainable mobility. These projects have transformed urban mobility in Pakistan's major cities.",
      "Our transit engineers handle (route alignment, station architecture, structural design, traffic modeling, and system integration). We ensure that every system meets international standards for safety, accessibility, and environmental performance. Our work covers the full spectrum of urban transit — from bus rapid transit to light rail and metro systems.",
      "Each transit project we deliver is designed to serve not just current demand, but also future growth. We plan for (capacity expansion, integration with other modes of transport, and long-term operational efficiency). This forward-looking approach ensures that the investments we help our clients make will remain relevant for decades.",
      "Our transit expertise extends beyond design to include (construction supervision, commissioning, and operational advisory services). We work closely with transit authorities to ensure that every system we deliver performs reliably and safely from the day it opens.",
    ],
    cards: [
      { title: '(Lahore Orange Line)', description: '(27.1 km automated elevated metro with 26 stations).', icon: 'train' },
      { title: '(Peshawar BRT)', description: '(27 km multimodal system with hybrid fleet).', icon: 'target' },
      { title: '(Metro Bus Lahore)', description: '(250,000 daily commuters) on dedicated corridors.', icon: 'users' },
      { title: '(Faisalabad Metro)', description: '(Route alignment and station planning) for Faisalabad.', icon: 'compass' },
    ],
    gallery: [
      { type: 'photo', src: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Lahore_Subway_Train.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original', caption: '(Lahore Orange Line Metro Train System)', description: 'Pakistan\u2019s (first-of-its-kind 27.1 km rail mass transit line). NESPAK provided (planning, detailed design, and construction supervision). It runs from Ali Town to Dera Gujran with (26 stations (2 underground, 24 elevated)) and carries roughly (245,000 passengers daily).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiOMlJ-eQteUp7j21NGQHGU3g3_rREbTgPzuG-yNcPhB7gvsNQe7gF7nAl&s=10', caption: '(Gujranwala and Faisalabad Mass Transit Systems)', description: 'Regional urban public transport initiatives where NESPAK has delivered (planning and feasibility proposals) to integrate modern bus or transit networks to ease traffic congestion.' },
      { type: 'photo', src: 'https://i.tribune.com.pk/media/images/16022-metrobus-1360495244/16022-metrobus-1360495244.jpg', caption: '(Lahore Metro Bus Service System)', description: 'NESPAK provided (design and construction supervision) for vital building services, platform screen doors, escalators, and lifts along the corridor.' },
    ],
    metrics: [
      { value: '850,000+', label: 'Daily Commuters' },
      { value: '27.1 km', label: 'Orange Line Length' },
      { value: '26', label: 'Metro Stations' },
    ],
    closing: "Urban transit is the circulatory system of modern cities. NESPAK's engineers have given Pakistan's commuters (safe, dignified, and sustainable mobility) \u2014 every single day.",
  },
  {
    slug: 'projects/water-dams',
    parent: 'projects',
    parentLabel: 'Projects',
    eyebrow: 'LANDMARK PROJECTS',
    title: 'Water & Dams',
    subtitle: '(Irrigation canals, dams, and hydraulic engineering) at national scale.',
    heroImage: 'https://cdn.britannica.com/58/94858-050-59D40EAE/compound-life-Earth-water-molecules-structure-properties.jpg',
    paragraphs: [
      "Water security is central to Pakistan's future. NESPAK has engineered dams, barrages, and irrigation canals that irrigate (millions of acres) — including the (Kachhi Canal (713,000 acres)), the (Diamer-Bhasha reservoir), and the Himalayan hydropower structures. These projects support the agricultural economy and secure water for the country's growing population.",
      "Our water division handles everything from feasibility studies and hydraulic modeling through to construction supervision. We deploy (HEC-RAS, FLOW-3D, and numerical sediment transport simulation) to ensure that every water structure is safe, efficient, and resilient. Our work helps Pakistan manage its water resources in the face of increasing climate variability.",
      "The projects we deliver are strategic in scale and impact. The (Diamer-Bhasha Dam will store 8.1 million acre-feet of water and generate 4,500 MW of hydropower). The (Kachhi Canal irrigates 713,000 acres) of previously arid land. The (Mohmand Dam generates 800 MW) and provides critical flood protection. Each project represents years of engineering effort and billions of rupees of investment — and each one will serve Pakistan for generations.",
      "Our water engineers also work on rehabilitation and upgrade projects for Pakistan's aging water infrastructure. By (extending the life of existing dams, canals, and barrages), we help ensure that the country's water security remains robust even as new projects are developed.",
    ],
    cards: [
      { title: '(Diamer-Bhasha)', description: '(8.1 MAF storage) on the Indus River.', icon: 'droplet' },
      { title: '(Kachhi Canal)', description: '(399 km of canal greening 713,000 acres).', icon: 'leaf' },
      { title: '(Mohmand Dam)', description: '(800 MW hydropower and flood mitigation).', icon: 'zap' },
      { title: '(Canal Hydraulics)', description: '(Modern irrigation systems) across the country.', icon: 'target' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1580960062319-b904d81f8b59?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Mangla Dam Raising Project)', description: 'Raised the height of the existing Mangla Dam by (30 feet to recover storage capacity) lost to sediment deposition and boost maximum conservation levels, engineered by a (NESPAK-led joint venture).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPzhwbta7AWuP1S-bvUqdSO3Z4QMwKnmU83pPVF_Yi_w&s=10', caption: '(Kachhi Canal Project)', description: 'A (500-kilometer water infrastructure initiative) in Pakistan designed to divert water from the Indus River to irrigate hundreds of thousands of acres of arid land in Balochistan and Punjab.' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT79TdAzWqUtzZRrqSTu12_WVlt2TJWiSF8_gST_zSsjQ&s=10', caption: '(Diamer-Basha Dam Project)', description: 'A massive (4,500 MW concrete gravity dam) on the River Indus in Gilgit-Baltistan, designed for water storage, flood mitigation, and massive hydropower generation, with NESPAK acting as a (key lead consultant).' },
    ],
    metrics: [
      { value: '8.1 MAF', label: 'Storage Capacity' },
      { value: '713,000', label: 'Acres Irrigated' },
      { value: '4,500 MW', label: 'Hydropower' },
    ],
    closing: "Water is the foundation of life and agriculture. Every dam NESPAK engineers is a promise to Pakistan's farmers, cities, and future generations that (water will always be available).",
  },

  // ═══════════════════════ CAREERS ═══════════════════════
  {
    slug: 'careers/open-positions',
    parent: 'careers',
    parentLabel: 'Careers',
    eyebrow: 'CAREERS',
    title: 'Open Positions',
    subtitle: '(Explore current career opportunities) at NESPAK.',
    heroImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "NESPAK is actively recruiting (engineers, architects, planners, and specialists) across all disciplines. Whether you are an experienced professional or a fresh graduate, we offer (challenging projects, structured training, and long-term career growth) in a merit-based, transparent environment. Our hiring process is designed to identify the best technical talent in Pakistan and provide a clear path for professional development.",
      "Our hiring spans every division — from (civil and structural engineering to hydrology, environmental science, digital engineering, and project management). We hire based on (merit, integrity, and potential). Every application is reviewed by our HR directorate and technical teams, and every successful candidate is provided with structured onboarding and mentorship from day one.",
      "Working at NESPAK means contributing to some of the most important infrastructure projects in the country. Our engineers work on (dams, motorways, metros, ports, and buildings) that will serve Pakistan for generations. It is a career that combines (technical challenge, national impact, and continuous learning).",
      "We also offer (competitive compensation, comprehensive benefits, and a supportive work environment) that values work-life balance. Our engineers are encouraged to pursue professional certifications, participate in industry conferences, and contribute to the broader engineering community in Pakistan.",
    ],
    cards: [
      { title: '(Engineering Roles)', description: '(Civil, structural, electrical, mechanical, water, and environmental).', icon: 'building' },
      { title: '(Planning & Design)', description: '(Urban planners, architects, and GIS specialists).', icon: 'compass' },
      { title: '(Management Roles)', description: '(Project management, contracts, and QA/QC).', icon: 'target' },
      { title: '(Digital & IT)', description: '(BIM specialists, GIS developers, and IT infrastructure).', icon: 'globe' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1000&auto=format&fit=crop', caption: '(Multidisciplinary Teams)', description: 'Work alongside (hundreds of expert engineers) across all disciplines.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop', caption: '(Structured Growth)', description: '(Clear career paths, mentorship, and technical training) for every level.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1000&auto=format&fit=crop', caption: '(Design Office Environment)', description: '(CAD workstations and BIM collaboration tools) power every NESPAK design team.' },
    ],
    metrics: [
      { value: '3,000+', label: 'Current Specialists' },
      { value: '100%', label: 'Merit-Based Hiring' },
      { value: '8+', label: 'Open Divisions' },
    ],
    closing: "A career at NESPAK means working on Pakistan's most important infrastructure alongside its best engineers. If you are (driven, technical, and committed to national service), we want to hear from you.",
  },
  {
    slug: 'careers/graduate-program',
    parent: 'careers',
    parentLabel: 'Careers',
    eyebrow: 'CAREERS',
    title: 'Graduate Program',
    subtitle: 'The (Graduate Engineer Trainee (GET) cohort) — a 12-month foundation.',
    heroImage: 'https://images.unsplash.com/photo-1627599936744-51d288f89af4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dHJhaW5lZSUyMGludGVybnNoaXB8ZW58MHx8MHx8fDA%3D',
    paragraphs: [
      "NESPAK's Graduate Engineer Trainee (GET) program is (the most prestigious entry point for fresh engineering graduates in Pakistan). Selected GETs rotate across multiple divisions, work on real mega-projects under senior mentorship, and are groomed to become full-fledged NESPAK engineers within (12 months). It is widely regarded as one of the best engineering training programs in the country.",
      "The program combines (structured technical training with hands-on project exposure). GETs participate in design reviews, site visits, and client meetings — building the professional foundation needed for a long-term engineering career. Each GET is assigned a senior engineer as a mentor, and receives regular performance reviews to track their progress.",
      "Throughout the (12-month rotation), GETs spend time in multiple NESPAK divisions — from water resources to highways, from power to architecture. This (cross-divisional exposure) provides a comprehensive understanding of how different engineering disciplines interact, and helps GETs identify their areas of specialization.",
      "Top-performing GETs are offered permanent positions at NESPAK at the end of the program. Many of our current senior engineers and chief engineers began their careers as GETs, and the program remains (the primary pipeline for NESPAK's technical leadership). If you are a fresh engineering graduate with strong academic credentials and a passion for infrastructure, the GET program is your path to a career at the forefront of Pakistan's engineering industry.",
    ],
    cards: [
      { title: '(12-Month Rotation)', description: '(Cross-divisional exposure) to real projects.', icon: 'clock' },
      { title: '(Senior Mentorship)', description: '(Direct guidance from chief engineers).', icon: 'users' },
      { title: '(Full-Time Conversion)', description: '(Strong performers offered permanent roles).', icon: 'award' },
      { title: '(Multi-Discipline Training)', description: '(Structured technical training) across engineering domains.', icon: 'compass' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1681164315051-add1906a9b07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHRyYWluZWUlMjBpbnRlcm5zaGlwfGVufDB8fDB8fHww', caption: '(GET Induction)', description: 'Annual intake of (Pakistan\u2019s brightest fresh engineering graduates).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop', caption: '(Mentorship Culture)', description: '(Chief engineers personally guide GETs) through their first year.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Hands-On Training)', description: 'GETs learn (CAD modeling, BIM, and design verification) from day one.' },
    ],
    metrics: [
      { value: '12', label: 'Months Rotation' },
      { value: '100%', label: 'Merit Selection' },
      { value: '90%+', label: 'Conversion to Full-Time' },
    ],
    closing: "The GET program is the doorway to a lifelong engineering career at NESPAK. Every year, we invest in the brightest graduates — and every year, they become (the engineers who build Pakistan's future).",
  },
  {
    slug: 'careers/internships',
    parent: 'careers',
    parentLabel: 'Careers',
    eyebrow: 'CAREERS',
    title: 'Internships',
    subtitle: '(Summer and winter internship tracks) for university students.',
    heroImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "Our internship program gives (3rd and 4th year engineering students) hands-on experience across active project sites and design offices. Interns attend technical masterclasses, participate in site inspections, and complete guided research — building a bridge from classroom to career. It is one of the most sought-after internship programs in Pakistan.",
      "The program runs both in (summer and winter), with placements available at our Lahore headquarters, regional offices, and active field sites. Interns work directly with senior engineers and gain exposure to real mega-projects. Many of our interns go on to join NESPAK as (Graduate Engineer Trainees) after graduation.",
      "Each internship cohort participates in (a structured curriculum) that covers technical skills, professional development, and site safety. Interns learn to read design drawings, conduct field surveys, and use industry software such as (AutoCAD, Revit, and Primavera P6). They also complete a guided research project that is presented to NESPAK's senior engineers at the end of the program.",
      "For students considering a career in engineering consultancy, our internship program provides an ideal introduction. The (experience, mentorship, and professional network) that interns gain at NESPAK often shape their entire careers — and many of our best engineers began their journey as interns.",
    ],
    cards: [
      { title: '(8-Week Immersion)', description: '(Summer and winter intakes) each year.', icon: 'clock' },
      { title: '(Site Exposure)', description: '(Field visits to dams, highways, and metros).', icon: 'building' },
      { title: '(Certificate of Completion)', description: '(Official NESPAK internship certification).', icon: 'award' },
      { title: '(Masterclasses)', description: '(Weekly technical sessions by chief engineers).', icon: 'compass' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1774494168068-0f716c3aafcf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8b2ZmaWNlfGVufDB8fDB8fHww', caption: '(Summer Intake)', description: '(Hundreds of engineering students) join NESPAK every summer.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1700727448575-6f1680cd7d75?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGVuZ2luZWVyJTIwaW5zcGVjdGlvbiUyMGVxdWlwbWVudHxlbnwwfHwwfHx8MA%3D%3D', caption: '(Field Site Survey)', description: 'Interns gain hands-on experience with (surveying and site investigation equipment).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Gaining Experience)', description: 'Gains a experience outlines (a structured, learning-oriented role) where students or beginners build practical skills under mentorship rather than performing routine labor.' },
    ],
    metrics: [
      { value: '8', label: 'Weeks Duration' },
      { value: '500+', label: 'Interns Annually' },
      { value: '15+', label: 'Partner Universities' },
    ],
    closing: "An internship at NESPAK is more than a line on a CV — it is (the first real step into a professional engineering career), guided by some of the country's best engineers.",
  },
  {
    slug: 'careers/life-at-nespak',
    parent: 'careers',
    parentLabel: 'Careers',
    eyebrow: 'CAREERS',
    title: 'Life at NESPAK',
    subtitle: 'A (collaborative, merit-driven, and mission-focused) work culture.',
    heroImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "Working at NESPAK means being part of (Pakistan's engineering heritage). Our offices and field sites balance technical rigor with teamwork and mentorship. We invest in continuous learning, encourage innovation, and celebrate the engineers who build the nation's infrastructure. Every day at NESPAK is an opportunity to work on projects that matter.",
      "The culture at NESPAK is built on (merit, integrity, and national service). Whether you are designing a dam in the north, supervising a motorway in the south, or planning a smart city in the center — you are part of a team that is (shaping Pakistan's future). The diversity of projects and disciplines at NESPAK means that every engineer can find meaningful work.",
      "We invest heavily in (the professional development of our team). From in-house training programs to sponsored certifications, from mentorship by senior engineers to international conference participation — we make sure that our engineers have the tools and opportunities to grow. Many of our team members have built entire careers at NESPAK, starting as GETs or interns and rising to senior positions.",
      "Work-life balance is important to us. We offer (structured schedules, employee welfare programs, and a supportive environment) where engineers can do their best work. The sense of community at NESPAK — built on shared professional purpose and mutual respect — is one of the things that makes working here unique.",
    ],
    cards: [
      { title: '(Collaborative Teams)', description: '(Cross-disciplinary project groups).', icon: 'users' },
      { title: '(Learning & Development)', description: '(Continuous training and certifications).', icon: 'compass' },
      { title: '(National Impact)', description: '(Projects that shape Pakistan\u2019s future).', icon: 'target' },
      { title: '(Work-Life Balance)', description: '(Structured schedules and employee welfare programs).', icon: 'clock' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop', caption: '(Collaborative Culture)', description: '(Cross-disciplinary teams) working together on mega-projects.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop', caption: '(Mentorship)', description: '(Senior engineers invest in the next generation) of professionals.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop', caption: '(Modern Workplaces)', description: '(State-of-the-art offices) supporting thousands of specialists.' },
    ],
    metrics: [
      { value: '3,000+', label: 'Team Members' },
      { value: '50+', label: 'Years of Culture' },
      { value: '100%', label: 'Merit-Based Environment' },
    ],
    closing: "Life at NESPAK is defined by (the projects we build and the people we build them with). If you value (technical excellence, national service, and lifelong learning) — you will find your home here.",
  },

  // ═══════════════════════ ENDORSEMENTS ═══════════════════════
  {
    slug: 'endorsements/clients',
    parent: 'endorsements',
    parentLabel: 'Endorsements',
    eyebrow: 'ENDORSEMENTS',
    title: 'Clients',
    subtitle: '(Federal ministries, authorities, and development partners).',
    heroImage: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "NESPAK's client list reads like a directory of Pakistan's most critical infrastructure institutions: (WAPDA, NHA, the Punjab Mass Transit Authority, provincial irrigation departments, and federal ministries). We also serve international clients and development banks across the Gulf, Africa, and Central Asia. Our clients return to us because we deliver reliable, high-quality engineering services.",
      "Our long-term relationships with these institutions are built on (decades of consistent delivery, technical rigor, and institutional integrity). Many of our clients have worked with NESPAK for (over 30 years). These relationships are the foundation of our reputation and our business — and we work hard to preserve them through every project we deliver.",
      "Beyond Pakistan, we serve clients in (Saudi Arabia, the UAE, Oman, Qatar, Afghanistan, and several African nations). Our overseas work allows us to bring international best practices back to Pakistan, and to demonstrate Pakistani engineering excellence on the global stage.",
      "Whether we are working for a federal ministry on a strategic dam project or a provincial government on an urban transit system, our approach is the same: (listen carefully, design rigorously, deliver reliably). That commitment to client service is what has made NESPAK (the most trusted engineering consultancy in Pakistan).",
    ],
    cards: [
      { title: '(WAPDA)', description: '(Flagship hydropower and dam development partner).', icon: 'droplet' },
      { title: '(NHA)', description: '(Nationwide motorways and bridge networks).', icon: 'road' },
      { title: '(PMA)', description: '(Urban rapid transit across Punjab).', icon: 'train' },
      { title: '(Federal Ministries)', description: '(Planning, water, energy, and communications ministries).', icon: 'building' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=1000&auto=format&fit=crop', caption: '(Water & Power Development Authority)', description: 'Long-standing partner on (Pakistan\u2019s hydropower and dam projects).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop', caption: '(National Highway Authority)', description: 'Engineering partner for (10,000+ km of motorways and bridges).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQkfWeK9WmiaXSX4tYqUd1Xv9qvVh7ZG3nKEu28vWh1p6Zl6ZnJ4SQCM1G&s=10', caption: '(Punjab Mass Transit Authority)', description: '(Metro bus and Orange Line rail systems) across Punjab.' },
    ],
    metrics: [
      { value: '50+', label: 'Public Clients' },
      { value: '30+', label: 'Years Avg. Relationship' },
      { value: '100%', label: 'Contract Renewal Rate' },
    ],
    closing: "Our clients return to NESPAK because we deliver \u2014 (on time, on budget, and to the highest international standards). That trust is the foundation of our reputation.",
  },
  {
    slug: 'endorsements/partners',
    parent: 'endorsements',
    parentLabel: 'Endorsements',
    eyebrow: 'ENDORSEMENTS',
    title: 'Partners',
    subtitle: '(International development banks) and global engineering firms.',
    heroImage: 'https://plus.unsplash.com/premium_photo-1722945742888-b8e43241d8b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNsaWVudHMlMjBoYW5kc2hha2V8ZW58MHx8MHx8fDA%3D',
    paragraphs: [
      "We partner with the (World Bank, Asian Development Bank, Islamic Development Bank, and leading international engineering firms). These partnerships allow us to combine local expertise with global best practices, ensuring every project meets international quality and environmental safeguards. Our partners bring world-class knowledge to Pakistan, and we bring deep local understanding to every collaboration.",
      "Our joint ventures with global consultancies have delivered projects in (Saudi Arabia, the UAE, Oman, Qatar, and across Africa) — building NESPAK's international reputation as a trusted engineering partner. We are particularly proud to be (the first Pakistani firm to participate in the NEOM megaproject) in Saudi Arabia, one of the most ambitious development programs in the world.",
      "Partnering with international institutions requires adherence to (the highest standards of transparency, procurement, and project management). Our teams are experienced in working with (FIDIC contracts, World Bank procurement guidelines, and ADB environmental safeguards). This experience is one of the ways we differentiate ourselves in the market.",
      "We continue to actively seek new partnerships with leading global firms. As Pakistan's infrastructure sector grows and becomes more internationally connected, our ability to work effectively with global partners is (a key strategic advantage).",
    ],
    cards: [
      { title: '(World Bank)', description: '(Environmental and social safeguard compliance).', icon: 'globe' },
      { title: '(Asian Development Bank)', description: '(Major infrastructure financing partner).', icon: 'building' },
      { title: '(Global Consultants)', description: '(Joint ventures with leading global firms).', icon: 'users' },
      { title: '(NEOM Project)', description: '(NESPAK is the first Pakistani firm on Saudi Arabia\u2019s NEOM).', icon: 'award' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop', caption: '(International Development Banks)', description: 'Trusted partner of (World Bank, ADB, and Islamic Development Bank).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgnokqSvdVxxYdly0BzyC6Q8WkqOpS75r4md5FaN_b4Q&s=10', caption: '(NEOM Project, Saudi Arabia)', description: '(First Pakistani engineering firm) to participate in the NEOM megaproject.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1683121458040-20d474bff25e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', caption: '(Global Joint Ventures)', description: 'Collaborating with (leading international engineering consultancies).' },
    ],
    metrics: [
      { value: '5+', label: 'Development Banks' },
      { value: '20+', label: 'International Partners' },
      { value: '38+', label: 'Countries Active' },
    ],
    closing: "Global partnerships amplify our capabilities. When NESPAK partners with international institutions, we bring (world-class knowledge to Pakistan) \u2014 and Pakistani engineering excellence to the world.",
  },
  {
    slug: 'endorsements/certifications',
    parent: 'endorsements',
    parentLabel: 'Endorsements',
    eyebrow: 'ENDORSEMENTS',
    title: 'Certifications',
    subtitle: '(ISO, FIDIC, and PEC accreditations) backing every project.',
    heroImage: '',
    paragraphs: [
      "NESPAK holds (ISO 9001:2015 (Quality), ISO 14001 (Environment), and ISO 45001 (Occupational Health & Safety) certifications). We are also proud members of (FIDIC) — the International Federation of Consulting Engineers — and hold the highest (Category-A registration from the Pakistan Engineering Council). These certifications demonstrate our commitment to international standards.",
      "These certifications are not just formalities. They represent our commitment to quality, safety, and environmental responsibility in every project we deliver — from the smallest feasibility study to the largest dam or motorway. Each certification is (audited annually by independent third parties), ensuring that our management systems meet the highest standards.",
      "ISO 9001:2015 is our quality management system, ensuring that every project follows rigorous processes and delivers consistent results. ISO 14001 is our environmental management system, ensuring that our work minimizes environmental impact. ISO 45001 is our occupational health and safety system, protecting the well-being of our engineers, site workers, and surrounding communities.",
      "FIDIC membership places NESPAK in (the global community of consulting engineers), providing access to international best practices, contract frameworks, and professional networks. (PEC Category-A Apex registration) certifies our technical capability to undertake any scale of engineering consultancy work in Pakistan.",
    ],
    cards: [
      { title: '(ISO 9001:2015)', description: '(Quality management system certified).', icon: 'shield' },
      { title: '(FIDIC Member)', description: '(International federation of consulting engineers).', icon: 'award' },
      { title: '(PEC Category-A)', description: '(Highest engineering consultancy registration).', icon: 'target' },
      { title: '(ISO 14001)', description: '(Environmental management certified).', icon: 'leaf' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=1000&auto=format&fit=crop', caption: '(ISO Certifications)', description: '(Internationally recognized quality, environment, and safety standards).' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1661342487942-5088c399f03d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZG9jdW1lbnR8ZW58MHx8MHx8fDA%3D', caption: '(Quality Assurance Documentation)', description: 'Every design passes through (a documented QA/QC pipeline) with CAD drawings.' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop', caption: '(PEC Category-A Apex)', description: '(Highest engineering consultancy registration) in Pakistan.' },
    ],
    metrics: [
      { value: '3', label: 'ISO Certifications' },
      { value: '1', label: 'FIDIC Membership' },
      { value: 'A', label: 'PEC Apex Category' },
    ],
    closing: "Certifications are the guarantees we give our clients \u2014 that every NESPAK project meets (the highest global standards for quality, safety, and environmental responsibility).",
  },

  // ═══════════════════════ CONTACT ═══════════════════════
  {
    slug: 'contact/general-inquiry',
    parent: 'contact',
    parentLabel: 'Contact',
    eyebrow: 'CONTACT',
    title: 'General Inquiry',
    subtitle: '(Reach our corporate headquarters) for any non-technical query.',
    heroImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2070&auto=format&fit=crop',
    paragraphs: [
      "For general correspondence, media inquiries, or corporate information, reach our head office in (Lahore). Our administrative directorate responds to all inquiries (within 24 business hours) and routes them to the appropriate division if needed. Whether you are a journalist, partner organization, or member of the public, we are here to help.",
      "Our corporate affairs team is responsible for all external communication on behalf of NESPAK. If you are unsure which department to contact, start here — we will direct your inquiry to the right team. All inquiries are tracked and responded to promptly.",
      "For media inquiries, please include your outlet name, deadline, and the specific information you require. Our communications team will respond with the appropriate NESPAK spokesperson. We welcome opportunities to discuss our projects, our engineering capabilities, and our role in Pakistan's infrastructure development.",
      "For general public inquiries — including questions about ongoing projects, career opportunities, or our services — our administrative team will route your query to the right division. We take pride in responding to every inquiry professionally and promptly.",
    ],
    cards: [
      { title: '(Head Office (Lahore))', description: '(NESPAK House, 1-C Block-N, Model Town Ext).', icon: 'building' },
      { title: '(Phone)', description: '(+92 (42) 99090000).', icon: 'target' },
      { title: '(Email)', description: '(info@nespak.com.pk).', icon: 'compass' },
      { title: '(Working Hours)', description: '(Mon - Fri: 9:00 AM - 5:00 PM (PKT)).', icon: 'clock' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1000&auto=format&fit=crop', caption: '(Corporate Headquarters)', description: '(NESPAK House, Model Town Extension, Lahore).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop', caption: '(Professional Response)', description: 'All inquiries answered (within 24 business hours).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop', caption: '(Client Engagement)', description: '(Dedicated team) for public, media, and corporate correspondence.' },
    ],
    metrics: [
      { value: '24h', label: 'Response Time' },
      { value: '1973', label: 'Established' },
      { value: '100%', label: 'Inquiries Acknowledged' },
    ],
    closing: "Your inquiry matters to us. Reach out through any channel, and our team will respond (promptly and professionally).",
  },
  {
    slug: 'contact/careers-inquiry',
    parent: 'contact',
    parentLabel: 'Contact',
    eyebrow: 'CONTACT',
    title: 'Careers Inquiry',
    subtitle: 'For (HR, recruitment, and university partnership) inquiries.',
    heroImage: 'https://plus.unsplash.com/premium_photo-1663100543589-7e803ad4daee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FyZWVycyUyMGlucXVpcnklMjBlbmdpbmVlcmluZ3xlbnwwfHwwfHx8MA%3D%3D',
    paragraphs: [
      "Whether you are applying for a position, partnering as a university placement office, or inquiring about the (Graduate Engineer Trainee (GET) program), our HR directorate is here to help. We respond to all career-related messages (within 24 business hours). Our team is committed to a (transparent, merit-based hiring process).",
      "Our HR team also manages (campus recruitment drives, FYDP sponsorships, and industrial training partnerships) with universities across Pakistan. We work closely with engineering departments at major Pakistani universities to identify top talent and provide students with industry exposure.",
      "For university placement officers, we offer (structured partnership programs) that include campus recruitment visits, internships, and the Graduate Engineer Trainee program. If you are interested in establishing or renewing a partnership with NESPAK, please reach out to our HR directorate.",
      "For individual applicants, we recommend reviewing our current open positions before submitting an application. Every application is reviewed by both (HR and technical teams), and successful candidates are contacted (within two weeks) of the closing date.",
    ],
    cards: [
      { title: '(HR Directorate)', description: '(Dedicated recruitment and talent team).', icon: 'users' },
      { title: '(University Partnerships)', description: '(Campus recruitment and FYDP sponsorships).', icon: 'award' },
      { title: '(GET 2026 Program)', description: '(Annual graduate trainee intake).', icon: 'target' },
      { title: '(Internships)', description: '(Summer and winter internship placements).', icon: 'clock' },
    ],
    gallery: [
      { type: 'photo', src: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1000&auto=format&fit=crop', caption: '(HR Leadership)', description: 'Experienced HR team managing recruitment for (3,000+ specialists).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1640163561331-1b68a6474957?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzB8fChHRVQlMjBQcm9ncmFtKSUyMChQcmVzdGlnaW91cyUyMHRyYWluZWUlMjBwcm9ncmFtKSUyMGZvciUyMGVuZ2luZWVyc3xlbnwwfHwwfHx8MA%3D%3D', caption: '(Campus Recruitment)', description: '(Annual recruitment drives) at top Pakistani engineering universities.' },
      { type: 'photo', src: 'https://plus.unsplash.com/premium_photo-1716396590703-2e92c2524baa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fChHRVQlMjBQcm9ncmFtKSUyMChQcmVzdGlnaW91cyUyMHRyYWluZWUlMjBwcm9ncmFtKSUyMGZvciUyMGVuZ2luZWVyc3xlbnwwfHwwfHx8MA%3D%3D', caption: '(GET Program)', description: '(Prestigious graduate trainee program) for fresh engineers.' },
    ],
    metrics: [
      { value: '24h', label: 'Response Time' },
      { value: '15+', label: 'Partner Universities' },
      { value: '100%', label: 'Merit-Based Hiring' },
    ],
    closing: "Your career journey starts with a conversation. Reach out to our HR team, and we'll help you find (the right path at NESPAK).",
  },
  {
    slug: 'contact/office-locations',
    parent: 'contact',
    parentLabel: 'Contact',
    eyebrow: 'CONTACT',
    title: 'Office Locations',
    subtitle: '(Regional offices, field sites, and overseas branches).',
    heroImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZuXFzaK1J0msLkaqkUAGMfc-9uiuk8r5D3EnhCjz7q0axrQ0MxnkOvvfa&s=10',
    paragraphs: [
      "NESPAK operates from its (Lahore headquarters), with major regional offices in (Islamabad, Karachi, Peshawar, and Quetta). We also maintain overseas offices in (Riyadh, Muscat, Doha, and Kabul), allowing us to serve clients across three continents. This network enables us to (mobilize engineering teams quickly) to any project location.",
      "Our field sites span every province of Pakistan — from (Himalayan dam sites in the north to coastal ports in the south), from (desert solar parks in Cholistan to urban transit projects in Punjab's major cities). At any given time, our engineers are working on (hundreds of active sites) across the country.",
      "Each regional office is staffed with (full engineering teams — civil, structural, mechanical, electrical, and environmental) — capable of handling the full lifecycle of infrastructure projects. Our offices are equipped with (modern CAD workstations, BIM servers, and secure communication systems), enabling seamless collaboration across regions.",
      "Our overseas offices enable NESPAK to serve clients in (the Gulf, Central Asia, and Africa). These offices are managed by experienced directors who understand both international standards and local requirements. They also serve as (regional hubs for NESPAK's joint ventures and international partnerships).",
    ],
    cards: [
      { title: '(Lahore HQ)', description: '(Model Town Extension, Lahore).', icon: 'building' },
      { title: '(Regional Hubs)', description: '(Islamabad, Karachi, Peshawar, Quetta).', icon: 'globe' },
      { title: '(Overseas Offices)', description: '(Riyadh, Muscat, Doha, Kabul).', icon: 'compass' },
      { title: '(Field Sites)', description: '(Dams, highways, metros, and industrial projects).', icon: 'target' },
    ],
    gallery: [
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlOAR1Ahv5YjJp3IIjan1whQJr8cv23hbvNCa_pVTq011KkQ6gPISwRI4&s=10', caption: '(Corporate Headquarters)', description: '(NESPAK House in Model Town Extension, Lahore).' },
      { type: 'photo', src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR34i3PlD8IaM7RDYICFLCwWedF5q3gikj3XRfc1yfIZg&s=10', caption: '(National Office Network)', description: '(GIS map of NESPAK\u2019s 5 Pakistan offices, 4 overseas branches, and field sites).' },
      { type: 'photo', src: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1000&auto=format&fit=crop', caption: '(Overseas Branches)', description: '(International presence in Riyadh, Muscat, Doha, and Kabul).' },
    ],
    metrics: [
      { value: '5', label: 'Pakistan Offices' },
      { value: '4', label: 'Overseas Branches' },
      { value: '100+', label: 'Field Sites' },
    ],
    closing: "Wherever you are \u2014 in Pakistan or overseas \u2014 NESPAK has (a presence near you). Our offices and field sites are always available to serve our clients.",
  },
];

// Helper: find a sub-page by its slug
export const getSubPageBySlug = (slug: string): SubPage | undefined => {
  return SUB_PAGES.find((p) => p.slug === slug);
};