export type FeaturedFitout = {
  slug: string;
  name: string;
  category: string;
  img: string;
  intro: string;
  description: string;
  gallery: string[];
  subcategory?: string;
  location?: string;
  executionTime?: string;
  scopeOfWork?: string[];
  projectScale?: string;
};

export const featuredFitouts: FeaturedFitout[] = [
  {
    slug: "safari-bags",
    name: "SAFARI BAGS",
    category: "RETAIL",
    subcategory: "LUGGAGES",
    location: "Pacific Mall, Tagore Garden, New Delhi",
    img: "/images/safari-bags.avif",
    intro: "Flagship retail showroom fit-out with bespoke modular luggage gondolas, custom backlit display fixtures, and perimeter bag wall displays.",
    description: "An exclusive retail fit-out for Safari Bags showcasing end-to-end turnkey manufacturing and fit-out execution. Features precision laser-cut metal shelving, powder-coated display racks, premium wooden center island fixtures, anti-glare recessed ceiling spotlights, and seamless customer circulation designed specifically for luggage and travel bag collections.",
    gallery: [
      "https://content.jdmagicbox.com/v2/comp/delhi/h4/011pxx11.xx11.160407112847.c9h4/catalogue/safari-luggage-lajpat-nagar-2-delhi-luggage-dealers-4fmnsl1.jpg",
      "https://images.jdmagicbox.com/v2/comp/delhi/t6/011pxx11.xx11.240620123446.h1t6/catalogue/safari-bag-exclusive-store-karol-bagh-delhi-luggage-bag-dealers-0frpegntic.jpg",
      "https://content3.jdmagicbox.com/v2/comp/bangalore/i8/080pxx80.xx80.171125133940.a8i8/catalogue/safari-jayanagar-bangalore-yovqe.jpg",
      "https://images.jdmagicbox.com/v2/comp/noida/l2/011pxx11.xx11.240926052310.w5l2/catalogue/safari-bag-exclusive-store-noida-bag-dealers-q905mq9pmh.jpg",
      "https://content3.jdmagicbox.com/v2/comp/delhi/m3/011pxx11.xx11.150701130443.e9m3/catalogue/safari-industries-pvt-ltd-city-centre-mall--rohini-sector-10-delhi-travelling-bag-dealers-4bpkw0b.jpg"
    ],
    executionTime: "25 Days",
    projectScale: "1,850 Sq.Ft",
    scopeOfWork: [
      "Modular Powder-Coated Metal Luggage Racks",
      "Bespoke Wooden Center Island Gondolas",
      "Perimeter Wall Bag Display Shelving with Concealed LED",
      "High-Lux 4000K Retail Track & Spot Lighting",
      "Heavy-Duty Cash Counter & POS Joinery",
      "Illuminated 3D Acrylic Brand Signage Frontage"
    ]
  },
  {
    slug: "world-of-titan-flagship",
    name: "WORLD OF TITAN FLAGSHIP STORE",
    category: "RETAIL",
    subcategory: "WATCHES",
    location: "Select CITYWALK, Saket, New Delhi",
    img: "/images/titan-world-store.jpg",
    intro: "Iconic flagship timepiece showroom featuring solid mahogany watch display counters, leather strap discovery bars, and precision optical spotlighting.",
    description: "An authentic Indian heritage watch showroom combining rich dark mahogany woodwork, anti-reflective optical glass showcases, dedicated Titan Edge & automatic watch presentation islands, and integrated after-sales service counter.",
    gallery: [
      "/images/titan-world-store.jpg",
      "https://content3.jdmagicbox.com/v2/comp/delhi/i5/011pxx11.xx11.110809125631.b6i5/catalogue/world-of-titan-connaught-place-delhi-wrist-watch-dealers-r4t6m1s9pg.jpg",
      "https://content3.jdmagicbox.com/v2/comp/bangalore/j6/080pxx80.xx80.230905201811.v4j6/catalogue/titan-world-whitefield-bangalore-wrist-watch-dealers-5TfTXynfC6.jpg",
      "https://content.jdmagicbox.com/v2/comp/delhi/g9/011pxx11.xx11.150502110100.t8g9/catalogue/world-of-titan-kamla-nagar-delhi-wrist-watch-dealers-1qyavem.jpg",
      "https://content3.jdmagicbox.com/v2/comp/mumbai/m9/022pxx22.xx22.100123024054.f6m9/catalogue/world-of-titan-ghatkopar-west-mumbai-wrist-watch-dealers-1mfow48u87.jpg",
      "https://images.jdmagicbox.com/v2/comp/ranchi/r1/0651px651.x651.240209220827.n9r1/catalogue/world-of-titan-store-bariatu-ranchi-wrist-watch-dealers-titan-vl0wx6anaf.jpg"
    ],
    executionTime: "30 Days",
    projectScale: "2,800 Sq.Ft",
    scopeOfWork: [
      "Bespoke Dark Mahogany Watch Vitrine Joinery",
      "Extra-Clear Optical Museum Glass Counter Displays",
      "Anti-Glare 4000K Focused Timepiece Spotlighting",
      "Technical Service & Watch Strap Adjustment Counter",
      "High-Traffic Commercial Polished Marble Flooring",
      "Illuminated Dimensional 3D Brand Signage Canopy"
    ]
  },
  {
    slug: "zen-residence",
    name: "ZEN RESIDENCE",
    category: "RESIDENTIAL",
    subcategory: "FAMILY LOUNGE / MAJLIS",
    location: "New Delhi, India",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    intro: "Warm residential makeover shaped for quiet luxury and practical daily comfort.",
    description: "A premium home interior with layered lighting, custom storage, calm material palettes, and carefully finished living zones.",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "60 Days",
    projectScale: "5,400 Sq.Ft",
    scopeOfWork: [
      "Custom Majlis Seating Carpentry",
      "Double-Height Ceiling Civil Work",
      "Ambient Lighting Controls",
      "Handmade Wooden Partition Walls",
      "Premium Marble Flooring",
      "Full HVAC Distribution Modifications"
    ]
  },
  {
    slug: "metro-headquarters",
    name: "METRO HEADQUARTERS",
    category: "OFFICE",
    subcategory: "OFFICES",
    location: "Noida Sector 62, India",
    img: "/images/metro-headquarters-fitout.jpg",
    intro: "Corporate workspace fitout built for focus, meetings, and brand clarity.",
    description: "A high-performance office environment combining executive rooms, open workspaces, acoustic planning, and polished reception areas.",
    gallery: [
      "/images/metro-headquarters-fitout.jpg",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "75 Days",
    projectScale: "12,000 Sq.Ft",
    scopeOfWork: [
      "High-Acoustic Glass Partitions",
      "Structural Server Racks & Data Cabling",
      "Integrated Linear Ceiling Lighting",
      "Bespoke Executive Boardroom Carpentry",
      "Multi-Zone HVAC Engineering",
      "Fire Detection & Suppression Systems"
    ]
  },
  {
    slug: "apple-innovation",
    name: "APPLE INNOVATION FLAGSHIP STORE",
    category: "RETAIL",
    subcategory: "ELECTRONICS",
    location: "Cyber Hub, Gurugram",
    img: "/images/apple-innovation-store.jpg",
    intro: "Modern Apple flagship experience center featuring solid Canadian maple demonstration tables, terrazzo flooring, and frameless glass facade.",
    description: "Turnkey Apple retail experience space with concealed beneath-floor data/power cabling, acoustic wood ceiling baffles, laser-cut metallic security fixtures, and seamless point-of-sale mobility.",
    gallery: [
      "/images/apple-innovation-store.jpg",
      "https://9to5mac.com/wp-content/uploads/sites/6/2023/04/Apple-BKC-preview.jpg"
    ],
    executionTime: "40 Days",
    projectScale: "3,200 Sq.Ft",
    scopeOfWork: [
      "Ultra-White Solid Wood & Corian Display Desks",
      "Concealed Under-Floor Smart Power & Data Grids",
      "Seamless Terrazzo Micro-Topping Flooring",
      "High-Lux 4500K True-CRI Architectural Lighting",
      "Acoustic Wood Slat Ceiling Baffles",
      "High-Security Gadget Alarm Tethering Systems"
    ]
  },
  {
    slug: "aurora-penthouse",
    name: "AURORA PENTHOUSE",
    category: "RESIDENTIAL",
    subcategory: "LIVING & DINING",
    location: "Noida Sector 18, India",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070&auto=format&fit=crop",
    intro: "Penthouse makeover with refined living spaces and custom residential detailing.",
    description: "A residential transformation balancing premium materials, custom millwork, scenic openness, and quiet everyday function.",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "70 Days",
    projectScale: "6,200 Sq.Ft",
    scopeOfWork: [
      "Custom Backlit TV Wall Console",
      "Imported Greek Marble Floors",
      "Automated Curtain Civil Niches",
      "Luxury False Ceiling Installation",
      "HVAC Diffuser Redirection",
      "Handmade Wooden Wardrobes"
    ]
  },
  {
    slug: "nexus-boardroom",
    name: "NEXUS BOARDROOM",
    category: "OFFICE",
    subcategory: "OFFICES",
    location: "South Delhi, India",
    img: "/images/nexus-boardroom-fitout.jpg",
    intro: "Executive boardroom and meeting suite with clean commercial detailing.",
    description: "A focused corporate setting with high-quality tables, lighting, acoustic control, and a polished presentation-ready atmosphere.",
    gallery: [
      "/images/nexus-boardroom-fitout.jpg",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "30 Days",
    projectScale: "1,500 Sq.Ft",
    scopeOfWork: [
      "Custom 16-Seat Mahogany Board Table",
      "Double-Glazed Soundproof Glass Walls",
      "Acoustic Fabric Wall Panels",
      "Under-Floor Cable Routing System",
      "Smart Projection AV Integration",
      "Dimmable Architectural Spotlights"
    ]
  },
  {
    slug: "nova-clinic",
    name: "NOVA SKINCARE CLINIC",
    category: "OFFICE",
    subcategory: "CLINICS",
    location: "South-East Delhi, India",
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2074&auto=format&fit=crop",
    intro: "A luxurious aesthetic and clinical sanctuary built with seamless sanitary surfaces.",
    description: "A premier dermatological center featuring custom curved carpentry, premium marble details, and calming indirect ambient lighting zones.",
    gallery: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "55 Days",
    projectScale: "3,800 Sq.Ft",
    scopeOfWork: [
      "Sanitary Grade Solid Countertops",
      "Curved Gypsum Partition Walls",
      "Clinical Water Supply Plumbing",
      "HEPA Air Filtration MEP Setup",
      "Bespoke Backlit Vanity Mirrors",
      "Healthcare Authority Approvals Support"
    ]
  },
  {
    slug: "aura-dental-wellness-clinic",
    name: "AURA DENTAL & WELLNESS CLINIC",
    category: "OFFICE",
    subcategory: "CLINICS",
    location: "Defence Colony, New Delhi",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop",
    intro: "State-of-the-art dental and wellness center featuring seamless Corian surfaces, hygienic curved partitions, and private treatment suites.",
    description: "A modern medical clinic interior prioritizing patient comfort, sterile cleanliness, and intuitive workflow. Equipped with custom Corian floating cabinetry, concealed medical gas and suction pipelines, acoustic glass consultation cabins, and calming indirect biodynamic lighting.",
    gallery: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "40 Days",
    projectScale: "2,900 Sq.Ft",
    scopeOfWork: [
      "Seamless Anti-Microbial Corian Countertops",
      "Concealed Medical Grade Air & Suction Piping",
      "Acoustic Double-Glazed Doctor Consultation Pods",
      "Medical Grade Negative-Pressure HVAC Ducting",
      "Touchless Sensor Handwash Vanity Units",
      "Radiation-Shielded X-Ray & Imaging Enclosures"
    ]
  },
  {
    slug: "zenith-aesthetic-dermatology",
    name: "ZENITH AESTHETIC & DERMATOLOGY",
    category: "OFFICE",
    subcategory: "CLINICS",
    location: "South Point Mall, Golf Course Road, Gurugram",
    img: "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=2070&auto=format&fit=crop",
    intro: "Luxury aesthetic dermatology clinic combining warm organic oak finishes, fluted reception architecture, and private laser therapy suites.",
    description: "An elevated aesthetic medicine clinic designed to feel like a high-end luxury sanctuary rather than a cold clinical environment. Features fluted oak wood paneling, Calacatta marble reception desk, indirect circadian lighting, specialized laser room HVAC ventilation, and hermetic treatment room doors.",
    gallery: [
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "48 Days",
    projectScale: "3,400 Sq.Ft",
    scopeOfWork: [
      "Bespoke Fluted Oak & Marble Reception Desk",
      "Laser & Treatment Room Specialized Cooling Systems",
      "Sound-Isolated Privacy Treatment Cabins",
      "Integrated Dimmable Soft Ambiance LED Strips",
      "Sanitary Solid Surface Treatment Workstations",
      "HEPA Filtration & High-Capacity Odor Extraction"
    ]
  },
  {
    slug: "apex-specialist-consultation-suites",
    name: "APEX SPECIALIST CLINIC & DIAGNOSTICS",
    category: "OFFICE",
    subcategory: "CLINICS",
    location: "Greater Kailash 1, New Delhi",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2070&auto=format&fit=crop",
    intro: "Multi-specialty outpatient diagnostic and consultation center with streamlined patient flow and ergonomic doctor suites.",
    description: "A comprehensive turnkey clinical interior including private consultation rooms, blood collection laboratory, ultra-hygienic waiting lounge, and back-office administrative hubs. Built with non-porous vinyl flooring, custom nurse stations, and integrated emergency nurse-call systems.",
    gallery: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "50 Days",
    projectScale: "4,500 Sq.Ft",
    scopeOfWork: [
      "Modular Nurse Station & Triage Joinery",
      "Anti-Bacterial Seamless Commercial Vinyl Flooring",
      "Full MEP Plumbing & Drainage for Sinks in Every Suite",
      "Centralized Emergency Nurse Call & Power Backup",
      "Durable Laminated Doctor Desk & Exam Table Joinery",
      "Acoustic Gypsum Partitions with Mineral Wool Infill"
    ]
  },
  {
    slug: "iron-gym",
    name: "IRON & CO. GYM",
    category: "OFFICE",
    subcategory: "GYMS",
    location: "North Delhi, India",
    img: "/images/iron-gym-fitout.jpg",
    intro: "Premium athletic environment with custom soundproof partitions.",
    description: "An elite gym facility combining heavy-duty flooring compounds, dynamic overhead steel racks, and masterfully tuned training areas.",
    gallery: [
      "/images/iron-gym-fitout.jpg",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "45 Days",
    projectScale: "7,500 Sq.Ft",
    scopeOfWork: [
      "Acoustic Rubber Underlayment Flooring",
      "Overhead Heavy-Duty Steel Joists",
      "High-Volume Air Extraction Ducts",
      "Locker Room Showers & Plumbing",
      "Unbreakable Glass Mirror Walls",
      "Sound-Isolated Spinning Studios"
    ]
  },
  {
    slug: "equinox-elite-performance-club",
    name: "EQUINOX ELITE FITNESS CLUB",
    category: "OFFICE",
    subcategory: "GYMS",
    location: "Golf Course Road, Gurugram",
    img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    intro: "Luxury commercial fitness club fitted with acoustic rubber shock-absorbing flooring, custom lighting grids, and strength training zones.",
    description: "A high-performance athletic fitness club featuring specialized heavy-duty vibration-dampening flooring, custom black powder-coated steel storage gantries, acoustic baffle ceiling installations, high-volume air exchanges, and premium wellness recovery zones.",
    gallery: [
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "50 Days",
    projectScale: "9,200 Sq.Ft",
    scopeOfWork: [
      "High-Density Shock-Absorbent Rubber Flooring",
      "Overhead Linear Architectural LED Grids",
      "Custom Powder-Coated Metal Rig Joists & Racks",
      "High-Capacity Variable-Speed Air Extraction Ducts",
      "Shatter-Resistant Floor-to-Ceiling Mirrors",
      "Luxury Spa-Grade Locker Rooms & Wet Areas"
    ]
  },
  {
    slug: "pulse-boutique-athletic-studio",
    name: "PULSE BOUTIQUE ATHLETIC STUDIO",
    category: "OFFICE",
    subcategory: "GYMS",
    location: "Chanakyapuri, New Delhi",
    img: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070&auto=format&fit=crop",
    intro: "Boutique functional conditioning facility featuring artificial turf sprint tracks, custom steel rigs, and immersive soundscapes.",
    description: "An intimate, boutique performance studio engineered for high-intensity functional training and personal coaching. Incorporates high-impact sprint turf lanes, sound-isolated acoustic wall panels, custom timber locker joinery, and scenographic low-glare training lighting.",
    gallery: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "38 Days",
    projectScale: "5,800 Sq.Ft",
    scopeOfWork: [
      "High-Traffic Synthetic Sled Turf Installation",
      "Acoustic Wall Paneling with Sub-Bass Isolation",
      "Bespoke Oak Wood Locker Room Joinery",
      "Integrated Dimmable RGB & 3000K Lighting Automation",
      "Structural Ceiling Anchors for Suspension Rigs",
      "Touchless Sensor Sanitary & Shower Plumbing"
    ]
  },
  {
    slug: "sleek-salon",
    name: "SLEEK & CO. SALON",
    category: "OFFICE",
    subcategory: "SALONS",
    location: "Noida Sector 52, India",
    img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2074&auto=format&fit=crop",
    intro: "Boutique hair styling lounge with premium mirrors and rosewood paneling.",
    description: "A premium cosmetology suite with integrated floor-to-ceiling mirror islands, comfortable hydraulic seating, and modern hair wash columns.",
    gallery: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "25 Days",
    projectScale: "1,200 Sq.Ft",
    scopeOfWork: [
      "Rosewood Feature Wall Veneers",
      "Integrated Hair Basin Plumbing Grids",
      "Custom Hydraulic Vanity Stations",
      "Specialized Task Spotlighting",
      "Ventilation & Odor Mitigation Fans",
      "Premium Tile Backsplash Civil Work"
    ]
  },
  {
    slug: "velvet-atelier-beauty-spa",
    name: "THE VELVET ATELIER & BEAUTY SPA",
    category: "OFFICE",
    subcategory: "SALONS",
    location: "Khan Market, New Delhi",
    img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop",
    intro: "Haute cosmetology and hair styling salon featuring arched backlit mirrors, fluted marble styling counters, and private VIP treatment suites.",
    description: "A serene luxury beauty lounge designed with acoustic ceiling baffles, bespoke brass-trimmed styling stations, ergonomic hydraulic reclining chairs, anti-glare high-CRI color-true lighting, and an isolated shampoo lounge with reclining head-spa basins.",
    gallery: [
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "32 Days",
    projectScale: "2,400 Sq.Ft",
    scopeOfWork: [
      "Backlit Arched Vanity Mirror Fabrication",
      "High-CRI 95+ Color-True Architectural Lighting",
      "Multi-Station Head-Spa Drainage & Hot Water Loop",
      "Custom Fluted Wood & Quartz Styling Consoles",
      "Chemical Fume Extraction & Fresh Air Ventilation",
      "Seamless Microcement Flooring with Anti-Stain Sealant"
    ]
  },
  {
    slug: "heritage-grooming-club-barbershop",
    name: "HERITAGE GROOMING CLUB",
    category: "OFFICE",
    subcategory: "SALONS",
    location: "Horizon Centre, Golf Course Road, Gurugram",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
    intro: "Bespoke gentleman's grooming lounge and barber club featuring smoked walnut cabinetry, leather barber stations, and hot towel bars.",
    description: "A distinguished traditional-meets-modern grooming studio finished with dark smoked walnut wood paneling, antiqued brass plumbing hardware, custom integrated barber mirrors, tufted leather waiting banquettes, and an espresso/cocktail bar for waiting clients.",
    gallery: [
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "28 Days",
    projectScale: "1,800 Sq.Ft",
    scopeOfWork: [
      "Dark Smoked Walnut Wall Paneling & Joinery",
      "Integrated Barber Station Water & Power Modules",
      "Custom Tufted Leather Banquette Seating",
      "Brass Sanitary Fixtures & Hot Towel Warmer Plumbing",
      "Scenographic Dimmable Warm 2700K Sconce Lighting",
      "Engineered Herringbone Hardwood Floor Installation"
    ]
  },
  {
    slug: "culinary-kitchen",
    name: "CULINARY KITCHEN",
    category: "RESIDENTIAL",
    subcategory: "KITCHENS",
    location: "North-East Delhi, India",
    img: "/images/culinary-kitchen.webp",
    intro: "A highly-functional designer kitchen utilizing solid oak cabinet frames.",
    description: "Our signature residential kitchen layout featuring custom timber millwork, high-end marble islands, and integrated modular storage systems.",
    gallery: [
      "/images/culinary-kitchen.webp",
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "20 Days",
    projectScale: "650 Sq.Ft",
    scopeOfWork: [
      "Solid Oak Furniture Carpentry",
      "Heavy Marble Island Leveling",
      "Concealed Gas & Induction Circuits",
      "Task-Specific Led Cabinet Strips",
      "Water Supply & Waste Line Plumbing",
      "Anti-Fingerprint Veneer Finishing"
    ]
  },
  {
    slug: "marble-bathroom",
    name: "MARBLE BATHROOM",
    category: "RESIDENTIAL",
    subcategory: "BATHROOMS",
    location: "Dwarka Sector 21, India",
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2074&auto=format&fit=crop",
    intro: "A serene private spa featuring a custom marble floating vanity.",
    description: "Premium bathroom fit-out delivering integrated marble slab walls, custom wooden floating cabinets, and modern premium chrome fixtures.",
    gallery: [
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "18 Days",
    projectScale: "400 Sq.Ft",
    scopeOfWork: [
      "Bookmatched Marble Wall Cladding",
      "Waterproof Epoxy Grouting",
      "Concealed Shower Valve Piping",
      "Floating Vanity Framing Carpentry",
      "Thermostatic Under-Floor Heating",
      "Anti-Fog Heated Mirror Controls"
    ]
  },
  {
    slug: "walkin-wardrobe",
    name: "WALK-IN WARDROBE",
    category: "RESIDENTIAL",
    subcategory: "WALK-IN WARDROBES",
    location: "Dwarka Sector 12, India",
    img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=2074&auto=format&fit=crop",
    intro: "A wardrobe suite structured around customized high-capacity dressing cabinets.",
    description: "An elegant dressing wardrobe room featuring solid wood cabinetry panels, smart warm sensor LED grids, and custom vanity islands.",
    gallery: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "22 Days",
    projectScale: "900 Sq.Ft",
    scopeOfWork: [
      "Bespoke Wardrobe Internal Carpentry",
      "Integrated Sensor LED Strips",
      "Premium Velvet Drawer Lining",
      "Glass-Front Cabinet Fabrication",
      "Central Island Console Carpentry",
      "Acoustic Suede Wall Panels"
    ]
  },
  {
    slug: "bathroom-vanities",
    name: "BATHROOM VANITIES",
    category: "RESIDENTIAL",
    subcategory: "VANITIES",
    location: "New Delhi, India",
    img: "/images/bathroom-vanities-fitout.jpg",
    intro: "Perfect vanity installations combining polished timber veneers.",
    description: "Premium bathroom styling setups featuring hand-carved floating oak wood cabinets, solid black granite details, and mirror backlighting.",
    gallery: [
      "/images/bathroom-vanities-fitout.jpg",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
    ],
    executionTime: "12 Days",
    projectScale: "250 Sq.Ft",
    scopeOfWork: [
      "Floating Oak Cabinet Carpentry",
      "Absolute Black Granite Fabrication",
      "Concealed Waste Drainage Plumbing",
      "Warm Metro Retail Solutions Mirror Backlighting",
      "Rust-Proof Structural Wall Hangs",
      "Premium Hardware Installation"
    ]
  },
  {
    slug: "grand-master-suite",
    name: "THE GRAND MASTER SUITE",
    category: "RESIDENTIAL",
    subcategory: "BEDROOMS",
    location: "Golf Links, New Delhi",
    img: "/images/grand-master-suite.webp",
    intro: "Warm luxury master bedroom with bespoke fluted oak wood headboard and warm ambient cove lighting.",
    description: "A bespoke residential master bedroom fitout featuring customized fluted oak timber wall paneling, integrated floating bedside tables, layered linen upholstery, architectural lighting control, and concealed storage joinery.",
    gallery: [
      "/images/grand-master-suite.webp",
      "/images/the-grand-master-suite-fitout.jpg",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "35 Days",
    projectScale: "1,200 Sq.Ft",
    scopeOfWork: [
      "Custom Fluted Oak Headboard Joinery",
      "Concealed LED Cove Lighting Integration",
      "Low-Profile Oak Bed Fabrication",
      "Acoustic Wall Paneling & Texturing",
      "Motorized Sheer Drapery Setup",
      "Engineered Hardwood Parquet Flooring"
    ]
  },
  {
    slug: "skyline-executive-bedroom",
    name: "SKYLINE EXECUTIVE BEDROOM",
    category: "RESIDENTIAL",
    subcategory: "BEDROOMS",
    location: "DLF Magnolias, Gurugram",
    img: "/images/skyline-executive-bedroom.jpg",
    intro: "Contemporary luxury bedroom suite with dark walnut wall cladding and acoustic fabric paneling.",
    description: "An executive master suite combining dark American walnut joinery, charcoal upholstered wall modules, suspended bronze pendant lighting, and floor-to-ceiling panoramic glass frontage.",
    gallery: [
      "/images/skyline-executive-bedroom.jpg",
      "/images/skyline-executive-bedroom-fitout.jpg",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "40 Days",
    projectScale: "1,450 Sq.Ft",
    scopeOfWork: [
      "American Walnut Acoustic Wall Cladding",
      "Custom Floating Bedside Joinery",
      "Suspended Brushed Bronze Pendant Systems",
      "Herringbone Parquet Floor Laying",
      "Integrated Wardrobe Dressing Division",
      "Smart Dimmable Scene Automation"
    ]
  },
  {
    slug: "onyx-lounge-bar",
    name: "THE ONYX LOUNGE BAR",
    category: "RESIDENTIAL",
    subcategory: "BAR UNITS",
    location: "Vasant Vihar, New Delhi",
    img: "/images/onyx-lounge-bar-fitout.jpg",
    intro: "Bespoke home bar lounge with backlit golden onyx marble waterfall island and American walnut cabinetry.",
    description: "A luxury residential bar and lounge unit designed with an illuminated golden onyx stone waterfall counter, custom walnut storage joinery with bronze reveals, smoky glass display shelving, and smart ambiance lighting.",
    gallery: [
      "/images/onyx-lounge-bar-fitout.jpg",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "25 Days",
    projectScale: "650 Sq.Ft",
    scopeOfWork: [
      "Translucent Backlit Onyx Counter Fabrication",
      "Custom American Walnut Joinery & Storage",
      "Integrated Temperature-Controlled Wine Chiller",
      "Smoky Float Glass Back-Bar Shelving",
      "Dimmable Ambient Linear LED Strips",
      "Solid Timber Parquet Floor Protection"
    ]
  },
  {
    slug: "curved-oak-bar-unit",
    name: "CURVED FLUTED OAK BAR",
    category: "RESIDENTIAL",
    subcategory: "BAR UNITS",
    location: "Golf Course Road, Gurugram",
    img: "/images/curved-oak-bar-fitout.jpg",
    intro: "Organic modern home bar featuring curved fluted natural oak joinery and Nero Marquina marble countertop.",
    description: "An architectural private cocktail bar crafted with curved vertical oak slats, polished Nero Marquina marble worktop, custom brushed brass footrest railing, and warm recessed back-bar liquor niches.",
    gallery: [
      "/images/curved-oak-bar-fitout.jpg",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "28 Days",
    projectScale: "550 Sq.Ft",
    scopeOfWork: [
      "Curved Fluted Solid Oak Island Fabrication",
      "Nero Marquina Marble Countertop CNC Edge",
      "Brushed Brass Footrail & Hardware Assembly",
      "Venetian Plaster Backdrop Wall Treatment",
      "Concealed LED Under-Counter Lighting",
      "Integrated Cocktail Station & Sink Plumbing"
    ]
  },
  {
    slug: "penthouse-wine-cellar-bar",
    name: "PENTHOUSE WINE & COCKTAIL BAR",
    category: "RESIDENTIAL",
    subcategory: "BAR UNITS",
    location: "The Camellias, Gurugram",
    img: "/images/penthouse-wine-cellar-bar-fitout.jpg",
    intro: "Ultra-luxury penthouse cocktail bar with floor-to-ceiling glass-encased climate-controlled wine cellar.",
    description: "A bespoke entertainment bar featuring a floor-to-ceiling architectural glass wine showcase with bronze thermal profiles, black marble waterfall island, natural oak joinery, and sommelier presentation counter.",
    gallery: [
      "/images/penthouse-wine-cellar-bar-fitout.jpg",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "35 Days",
    projectScale: "800 Sq.Ft",
    scopeOfWork: [
      "Hermetic Glass Wine Cellar Enclosure",
      "Specialized Precision Climate-Control System",
      "Black Marquina Waterfall Countertop Island",
      "Custom Oak Sommelier Bar Cabinetry",
      "Brushed Bronze Hardware & Glass Racks",
      "Integrated Prep Sink & Ice Maker Setup"
    ]
  },
  {
    slug: "executive-home-office-suite",
    name: "EXECUTIVE HOME OFFICE SUITE",
    category: "RESIDENTIAL",
    subcategory: "HOME OFFICE",
    location: "DLF Golf Links, Gurugram",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop",
    intro: "Bespoke executive study with tailored walnut millwork, acoustic slatted wall paneling, and integrated ambient task lighting.",
    description: "An elevated residential executive workspace designed for uninterrupted productivity and executive presence. Features custom American walnut joinery, concealed cable management channels, integrated linear warm LED shelving, acoustic slatted wall panels, and ergonomic layout zoning.",
    gallery: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "22 Days",
    projectScale: "550 Sq.Ft",
    scopeOfWork: [
      "Custom Fluted American Walnut Millwork",
      "Acoustic Slatted Wall Panels & Soundproofing",
      "Concealed Data, Power & Wire Management Hubs",
      "Recessed Dimmable 3000K Architectural LED Strips",
      "Built-in Bookshelf Display Joinery with Bronze Hardware",
      "Precision Ergonomic Workstation Layout & HVAC Balancing"
    ]
  },
  {
    slug: "nordic-minimalist-study",
    name: "NORDIC MINIMALIST STUDY",
    category: "RESIDENTIAL",
    subcategory: "HOME OFFICE",
    location: "Jor Bagh, New Delhi",
    img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=2070&auto=format&fit=crop",
    intro: "Clean Scandinavian-inspired residential workspace featuring light oak joinery, floating desktop, and calm neutral finishes.",
    description: "A minimalist home studio crafted around natural light, clean lines, and uncluttered ergonomics. Features a cantilevered solid white oak workstation, concealed push-to-open storage cabinets, textured plaster wall finishes, and integrated soft perimeter illumination.",
    gallery: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "18 Days",
    projectScale: "420 Sq.Ft",
    scopeOfWork: [
      "Solid White Oak Floating Desk Fabrication",
      "Concealed Push-to-Open Storage Units",
      "Textured Microcement & Plaster Wall Detailing",
      "Integrated Anti-Glare Task Lighting Setup",
      "Low-Decibel Air Duct Refinement",
      "Engineered Matte Hardwood Floor Installation"
    ]
  },
  {
    slug: "luxury-private-study-library",
    name: "LUXURY PRIVATE STUDY & LIBRARY",
    category: "RESIDENTIAL",
    subcategory: "HOME OFFICE",
    location: "Panchsheel Park, New Delhi",
    img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=2076&auto=format&fit=crop",
    intro: "Sophisticated residential library and private study fitted with floor-to-ceiling dark oak cabinetry and marble desk accents.",
    description: "An authentic quiet luxury private office and library sanctuary. Designed with custom floor-to-ceiling book shelving, dark smoked oak finishes, leather-wrapped desk insets, brushed brass hardware, and dedicated reading seating nook.",
    gallery: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "28 Days",
    projectScale: "720 Sq.Ft",
    scopeOfWork: [
      "Floor-to-Ceiling Smoked Oak Bookshelf Joinery",
      "Leather-Inlaid Executive Workstation Desk",
      "Brushed Brass Library Ladder & Track System",
      "Smart Multi-Scene Dimmable Lighting Controls",
      "Acoustic Fabric Lined Door & Wall Assemblies",
      "Concealed Safe & Document Security Compartments"
    ]
  },
  {
    slug: "nordic-kids-suite-study",
    name: "NORDIC KIDS SUITE & STUDY",
    category: "RESIDENTIAL",
    subcategory: "KIDS ROOMS",
    location: "Vasant Kunj, New Delhi",
    img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
    intro: "Modern Scandinavian children's bedroom suite with integrated study desk and modular storage joinery.",
    description: "A bright, playful, and functional children's bedroom featuring custom rounded timber joinery, integrated study desks, modular toy shelving, and non-toxic durable finishes.",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "20 Days",
    projectScale: "480 Sq.Ft",
    scopeOfWork: [
      "Custom Rounded Edge Birch Plywood Joinery",
      "Integrated Ergonomic Study Desk & Shelving",
      "Low-VOC Eco-Friendly Wall Coatings",
      "Concealed Soft-Close Toy Wardrobes",
      "Warm LED Dimmable Night Lighting System",
      "Anti-Slip Natural Oak Flooring"
    ]
  },
  {
    slug: "luxury-rooftop-pergola-deck",
    name: "LUXURY ROOFTOP PERGOLA & DECK",
    category: "RESIDENTIAL",
    subcategory: "OUTDOOR LIVING",
    location: "Golf Course Extension, Gurugram",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    intro: "Ultra-luxury rooftop outdoor living space with bioclimatic motorized pergola and outdoor kitchen bar.",
    description: "An exceptional outdoor living environment designed with weather-resistant teak decking, motorized louvred pergola, built-in outdoor teppanyaki grill island, ambient landscape lighting, and biophilic planter integrations.",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "30 Days",
    projectScale: "1,200 Sq.Ft",
    scopeOfWork: [
      "Motorized Bioclimatic Aluminum Pergola",
      "Weatherproof Brazilian Ipe Wood Decking",
      "Integrated Outdoor Kitchen & Granite Countertops",
      "Automated Drip Irrigation & Planters",
      "Low-Voltage Weatherproof Architectural Lighting",
      "Tempered Glass Windbreak Balustrades"
    ]
  },
  {
    slug: "van-heusen-flagship-atelier",
    name: "VAN HEUSEN FLAGSHIP ATELIER",
    category: "RETAIL",
    subcategory: "CLOTHING AND FASHION",
    location: "Ambience Mall, Vasant Kunj, New Delhi",
    img: "/images/van-heusen-store.jpg",
    intro: "High-end luxury formalwear & apparel showroom with custom brass hanging rails, solid timber fitting suites, and architectural accent illumination.",
    description: "An expansive apparel retail experience built with precision joinery, concealed LED lighting coves, velvet-upholstered fitting suites, bespoke marble cash counters, and modular powder-coated steel display hanging fixtures.",
    gallery: [
      "/images/van-heusen-store.jpg",
      "https://content3.jdmagicbox.com/v2/comp/bangalore/y3/080p1227077135e3k3y3/catalogue/van-heusen-exclusive-showroom-indiranagar-bangalore-readymade-garment-retailers-3o9xi7r.jpg",
      "https://content3.jdmagicbox.com/v2/comp/gurgaon/s2/011pxx11.xx11.230324123041.l9s2/catalogue/van-heusen-store-ardee-city-gurgaon-readymade-garment-retailers-van-heusen-ole60rtzvx.jpg",
      "https://content.jdmagicbox.com/comp/ahmedabad/01/079pf013401/catalogue/van-heusen-c-g-road-ahmedabad-readymade-garment-retailers-mdptqwvmwh.jpg",
      "https://www.4dimensions.co.in/wp-content/uploads/2023/08/VH-01.jpg",
      "https://restore-design.com/wp-content/uploads/2019/06/2-7.jpg"
    ],
    executionTime: "30 Days",
    projectScale: "2,800 Sq.Ft",
    scopeOfWork: [
      "Bespoke Brass & Black Matte Hanging Systems",
      "Custom Smoked Oak Cash Counter & POS Joinery",
      "Velvet-Upholstered VIP Fitting Lounges",
      "High-CRI 95+ Directional Garment Spotlights",
      "Frameless Glass Storefront & Backlit Signage",
      "Concealed Anti-Theft RF Security Gates"
    ]
  },
  {
    slug: "raymond-bespoke-suiting-studio",
    name: "RAYMOND BESPOKE SUITING STUDIO",
    category: "RETAIL",
    subcategory: "CLOTHING AND FASHION",
    location: "Connaught Place, New Delhi",
    img: "/images/raymond-store.jpg",
    intro: "Heritage suiting atelier and bespoke tailoring studio with dark walnut cabinetry, fine fabric roll displays, and master tailor stations.",
    description: "An aristocratic menswear tailoring showroom featuring floor-to-ceiling dark walnut fabric roll storage, brass-trimmed consultation tables, dedicated measurement suites, and ambient 3000K warm spotlighting.",
    gallery: [
      "/images/raymond-store.jpg",
      "https://content3.jdmagicbox.com/v2/comp/delhi/v3/011pxx11.xx11.111031075209.n1v3/catalogue/the-raymond-shop-connaught-place-delhi-men-readymade-garment-retailers-fvbbssekdm.jpg",
      "https://content.jdmagicbox.com/v2/comp/bangalore/k1/080pxx80.xx80.130228135445.y3k1/catalogue/the-raymond-shop-jayanagar-4th-block-bangalore-readymade-garment-retailers-zofkh.jpg",
      "https://images.jdmagicbox.com/v2/comp/delhi/r3/011pxx11.xx11.200630184011.h2r3/catalogue/the-raymond-shop-gurgaon-sector-83-gurgaon-fabric-retailers-833uh1xcoy.jpg",
      "https://content3.jdmagicbox.com/v2/comp/hyderabad/s1/040pxx40.xx40.161117150808.b5s1/catalogue/the-raymond-shop-kukatpally-hyderabad-readymade-garment-retailers-zou2o.jpg",
      "https://content3.jdmagicbox.com/comp/jaipur/90/0141p141std23090/catalogue/the-raymond-shop-m-i-road-jaipur-readymade-garment-retailers-raymond-2j8zmf9.jpg"
    ],
    executionTime: "38 Days",
    projectScale: "3,200 Sq.Ft",
    scopeOfWork: [
      "Solid Walnut Fabric Roll Display & Shelving Units",
      "Private Master Tailor Measurement & Fitting Lounges",
      "Brushed Gold Architectural Trim & Wall Cladding",
      "Integrated Accessory & Tie Display Islands",
      "True-Color High-Definition Color-Matching Illumination",
      "Custom Laser-Engraved Wood Storefront Signage"
    ]
  },
  {
    slug: "biba-ethnic-couture-flagship",
    name: "BIBA ETHNIC COUTURE FLAGSHIP",
    category: "RETAIL",
    subcategory: "CLOTHING AND FASHION",
    location: "South Extension Part 2, New Delhi",
    img: "/images/biba-flagship.jpg",
    intro: "Luxury Indian ethnic wear & bridal couture boutique featuring fluted brass hanging racks, arches, and grand bridal trial mirrors.",
    description: "A royal ethnic fashion destination designed with contemporary Mughal-inspired architectural arches, brushed champagne-gold garment gondolas, plush silk-carpeted bridal suites, and diffuse shadowless lighting.",
    gallery: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "32 Days",
    projectScale: "2,950 Sq.Ft",
    scopeOfWork: [
      "Champagne Gold Architectural Arch Partitions",
      "Heavy-Duty Bridal Lehenga & Saree Display Carousels",
      "Full-Length 360-Degree Illuminated Bridal Mirrors",
      "Italian Botticino Marble Flooring with Brass Inlays",
      "Multi-Tier Ducted Central Air-Conditioning",
      "Custom Acrylic Backlit Brand Signage Canopy"
    ]
  },
  {
    slug: "zara-high-street-boutique",
    name: "ZARA HIGH STREET FLAGSHIP",
    category: "RETAIL",
    subcategory: "CLOTHING AND FASHION",
    location: "Select CITYWALK, Saket, New Delhi",
    img: "/images/zara-store.jpg",
    intro: "Minimalist high-fashion retail boutique with microcement flooring, floating apparel racks, and backlit wall niches.",
    description: "Turnkey high-fashion boutique fit-out featuring floor-to-ceiling glass frontage, seamless microcement surfaces, brushed steel garment displays, automated energy-efficient HVAC, and acoustic ceiling baffles.",
    gallery: [
      "/images/zara-store.jpg"
    ],
    executionTime: "35 Days",
    projectScale: "3,400 Sq.Ft",
    scopeOfWork: [
      "Microcement Floor & Wall Texturing",
      "Ceiling-Suspended Brushed Steel Racks",
      "Integrated Linear Diffuser HVAC Systems",
      "Full-Length Illuminated Trial Mirrors",
      "Central Island Accessory Display Plinths",
      "Smart Energy Management Sensor Controls"
    ]
  },
  {
    slug: "puma-performance-athleisure-store",
    name: "PUMA SPORTSWEAR & ATHLEISURE STORE",
    category: "RETAIL",
    subcategory: "CLOTHING AND FASHION",
    location: "DLF Mall of India, Noida",
    img: "/images/puma-store.jpg",
    intro: "Dynamic athletic performance apparel & sportswear flagship featuring modular sports wall racks and interactive trial zones.",
    description: "Modern commercial sportswear store engineered with modular laser-cut metal athletic gear displays, high-impact rubberized floor zones, illuminated footwear/activewear plinths, and bold brand lighting.",
    gallery: [
      "/images/puma-store.jpg",
      "https://content.jdmagicbox.com/comp/coimbatore/y8/0422px422.x422.150526171326.e6y8/catalogue/puma-store-coimbatore-15y3v3onon.jpg",
      "https://content3.jdmagicbox.com/v2/comp/hyderabad/95/040p5503695/catalogue/puma-sports-india-pvt-ltd-banjara-hills-hyderabad-sportswear-retailers-puma-mrdr9.jpg",
      "https://content3.jdmagicbox.com/comp/jaipur/z1/0141px141.x141.140301180221.b5z1/catalogue/puma-store-m-i-road-jaipur-sportswear-retailers-puma-2adjn6h.jpg",
      "https://content3.jdmagicbox.com/comp/pune/e1/020pxx20.xx20.230401040901.w7e1/catalogue/puma-store-katraj-pune-sportswear-retailers-t9vWzgyxfv.jpg",
      "https://content3.jdmagicbox.com/v2/comp/bangalore/21/080p11721/catalogue/puma-stores-brigade-road-bangalore-shoe-dealers-2xnpj3n.jpg"
    ],
    executionTime: "24 Days",
    projectScale: "2,500 Sq.Ft",
    scopeOfWork: [
      "Modular Heavy-Load Athletic Apparel Slatwalls",
      "Custom Powder-Coated Metal Tracksuit & Jersey Podiums",
      "High-Impact Resilient Sport Performance Flooring",
      "Dynamic Multi-Zone Linear Architectural LED Systems",
      "Ergonomic Cash Counter Joinery with Digital Display Mounts",
      "Illuminated Dimensional 3D Athletic Brand Signage"
    ]
  },
  {
    slug: "united-colors-of-benetton",
    name: "UNITED COLORS OF BENETTON",
    category: "RETAIL",
    subcategory: "CLOTHING AND FASHION",
    location: "Pacific Mall, Tagore Garden, New Delhi",
    img: "/images/benetton-store.jpg",
    intro: "Vibrant casualwear retail store with modular color-blocked shelving, flexible garment islands, and open circulation.",
    description: "An energetic, bright apparel retail environment designed for high footfall. Features modular magnetic shelving fixtures, lightweight aluminum hanging fixtures, high-efficiency LED ceiling washes, and scratch-resistant finishes.",
    gallery: [
      "/images/benetton-store.jpg",
      "https://www.benettongroup.com/site/assets/files/8800/mall_of_india_02.1024x0.jpg",
      "https://content3.jdmagicbox.com/v2/comp/delhi/19/011pf005719/catalogue/united-colors-of-benetton-lajpat-nagar-2-delhi-readymade-garment-retailers-benetton-13gckse.jpg",
      "https://images.jdmagicbox.com/v2/comp/delhi/a1/011p1225518755n7w8a1/catalogue/united-colors-of-benetton-connaught-place-delhi-readymade-garment-retailers-benetton-1mmr95a.jpg",
      "https://images.jdmagicbox.com/comp/jamshedpur/79/0657p657std50279/catalogue/united-colors-of-benetton-bistupur-jamshedpur-readymade-garment-retailers-1fcxqd9.jpg",
      "https://images.jdmagicbox.com/v2/comp/surat/m8/0261px261.x261.120105121033.r6m8/catalogue/united-colors-of-benetton-ghoddod-road-surat-readymade-garment-retailers-4bkyji5.jpg"
    ],
    executionTime: "25 Days",
    projectScale: "2,400 Sq.Ft",
    scopeOfWork: [
      "Modular Powder-Coated Metal Slatwall Grid Systems",
      "High-Traffic Commercial Vinyl Plank Flooring",
      "Multi-Color Tunable Ambient LED Wash Lights",
      "Free-Standing Central Island Apparel Gondolas",
      "Heavy-Duty Acoustic Fitting Room Curtain Hardware",
      "Illuminated Brand Identity Store Entrance Portal"
    ]
  },
  {
    slug: "it-luggage-flagship-store",
    name: "IT LUGGAGE FLAGSHIP SHOWROOM",
    category: "RETAIL",
    subcategory: "LUGGAGES",
    location: "Select CITYWALK, Saket, New Delhi",
    img: "/images/it-luggage-store.jpg",
    intro: "Contemporary lightweight luggage and travel backpack showroom with structured display shelves and anti-glare downlights.",
    description: "An innovative luggage retail space featuring custom laser-cut display racks, lightweight travel suitcase demo podiums, integrated backpack hanging walls, and seamless POS circulation.",
    gallery: [
      "/images/it-luggage-store.jpg",
      "https://content.jdmagicbox.com/v2/comp/thane/c6/022pxx22.xx22.220916145528.z3c6/catalogue/it-luggage-store-viviana-mall-thane-west-thane-bag-dealers-r1mkgjgmip.jpg",
      "https://images.jdmagicbox.com/v2/comp/bangalore/d4/080pxx80.xx80.220916140802.a1d4/catalogue/it-luggage-phoenix-market-city-mahadevapura-bangalore-bag-dealers-nnk5532m51.jpg",
      "https://content.jdmagicbox.com/v2/comp/bangalore/c6/080pxx80.xx80.231103101929.l9c6/catalogue/it-luggage-phoenix-mall-of-asia--byataranyanapura-bangalore-luggage-bag-dealers-oyoix5oxmc.jpg",
      "https://www.linusfurniture.com/img/project/commercial-turn-key-interior-projects/IT-luggage.jpg"
    ],
    executionTime: "22 Days",
    projectScale: "1,750 Sq.Ft",
    scopeOfWork: [
      "Modular Metallic Hard-Shell Luggage Gondolas",
      "Backlit Timber Backpack Display Wall Panels",
      "Reinforced Floor Podiums for Heavy Luggage Sets",
      "High-CRI 4000K Perimeter Track Lighting",
      "Custom Smoked Oak Cash Counter & POS Joinery",
      "Illuminated Dimensional 3D Frontage Signage"
    ]
  },
  {
    slug: "samsonite-luxury-travel-boutique",
    name: "SAMSONITE LUXURY TRAVEL BOUTIQUE",
    category: "RETAIL",
    subcategory: "LUGGAGES",
    location: "Ambience Mall, Gurugram",
    img: "/images/samsonite-store.webp",
    intro: "Ultra-premium polycarbonate & aluminium luggage boutique featuring custom brass-accented podiums and VIP consultation zones.",
    description: "A prestigious luxury travel store built with curved walnut veneer island showcases, brushed champagne brass display trims, recessed perimeter illumination, and heavy-duty load-tested shelving.",
    gallery: [
      "/images/samsonite-store.webp",
      "https://content3.jdmagicbox.com/v2/comp/delhi/e5/011pxx11.xx11.000832311110.o7e5/catalogue/samsonite-showroom-connaught-place-delhi-luggage-bag-dealers-american-tourister-2uwqsr7.jpg",
      "https://content.jdmagicbox.com/v2/comp/delhi/l1/011pxx11.xx11.150512125910.r7l1/catalogue/samsonite-store-south-extension-delhi-bag-dealers-vcnerroucz.jpg",
      "https://content.jdmagicbox.com/v2/comp/bangalore/b5/080pxx80.xx80.120519154612.s8b5/catalogue/samsonite-showroom-infantry-road-bangalore-suitcase-dealers-samsonite-4bdrg6g.jpg",
      "https://content.jdmagicbox.com/v2/comp/mumbai/f6/022pxx22.xx22.220906130851.d3f6/catalogue/samsonite-store-gio-mall--bandra-kurla-complex-bandra-east-mumbai-bag-dealers-samsonite-jeheerix8w.jpg",
      "https://www.samsonite.in/on/demandware.static/-/Sites/default/dwb76976f1/store-images/711x618pix_Desktop_WPO001299.jpg"
    ],
    executionTime: "28 Days",
    projectScale: "2,100 Sq.Ft",
    scopeOfWork: [
      "Curved Walnut Veneer Suitcase Islands",
      "Brushed Champagne Brass Fixture Accents",
      "Anti-Static Vitrified High-Gloss Floor Tiling",
      "Narrow-Beam Optical Precision Spotlights",
      "Concealed Storage Cabinets with Push-to-Open Hardware",
      "Mall-Approved Tempered Glass Facade"
    ]
  },
  {
    slug: "mokobara-modern-travel-studio",
    name: "MOKOBARA MODERN TRAVEL STUDIO",
    category: "RETAIL",
    subcategory: "LUGGAGES",
    location: "DLF Promenade, Vasant Kunj, New Delhi",
    img: "/images/mokobara-store.jpg",
    intro: "Minimalist pastel & modern travel luggage experience studio with illuminated display niches and tactile product discovery tables.",
    description: "An experiential luggage concept store featuring seamless microcement wall texturing, floating bag shelving, custom rounded island counters, and high-efficiency concealed LED lighting.",
    gallery: [
      "/images/mokobara-store.jpg"
    ],
    executionTime: "20 Days",
    projectScale: "1,550 Sq.Ft",
    scopeOfWork: [
      "Seamless Warm Beige Microcement Walls",
      "Rounded Edge Timber Travel Bag Plinths",
      "Integrated Floating Wall Shelving with Concealed LED",
      "Tactile Fabric & Zippers Demonstration Table",
      "Acoustic Plaster Ceiling & Low-Noise HVAC Diffusers",
      "Minimalist Backlit Brand Entrance Archway"
    ]
  },
  {
    slug: "uppercase-travel-store",
    name: "UPPERCASE SUSTAINABLE TRAVEL STORE",
    category: "RETAIL",
    subcategory: "LUGGAGES",
    location: "DLF Mall of India, Noida",
    img: "/images/uppercase-store.jpg",
    intro: "Modern eco-conscious travel luggage & backpack store featuring recycled timber displays, modular racks, and illuminated bag plinths.",
    description: "Specialized retail environment engineered for luggage and travel accessories. Features reinforced heavy-load display shelving, tactile material demonstration stations, interactive travel gear displays, and high-CRI lighting.",
    gallery: [
      "/images/uppercase-store.jpg"
    ],
    executionTime: "24 Days",
    projectScale: "1,650 Sq.Ft",
    scopeOfWork: [
      "Heavy-Duty Powder-Coated Metal Trolley Podiums",
      "Bespoke Backpack Slotted Wall Panel Systems",
      "High-Lumen Perimeter Warm White Track Fixtures",
      "Durable Polished Vitrified Tile Flooring",
      "Integrated Illuminated Brand Feature Wall",
      "Modular Drop-in Joinery Fixtures"
    ]
  },
  {
    slug: "vip-lounge-travel-store",
    name: "VIP LOUNGE & TRAVEL EXPERIENCE",
    category: "RETAIL",
    subcategory: "LUGGAGES",
    location: "South Extension Part 1, New Delhi",
    img: "/images/vip-lounge-store.jpg",
    intro: "Heritage travel luggage showroom featuring tiered trolley podiums, duffle racks, and executive bag displays.",
    description: "A comprehensive travel luggage showroom designed for maximum catalog display, incorporating multi-tiered wooden islands, high-durability floor coating, security alarms, and dedicated luggage service counter.",
    gallery: [
      "/images/vip-lounge-store.jpg"
    ],
    executionTime: "25 Days",
    projectScale: "1,900 Sq.Ft",
    scopeOfWork: [
      "Multi-Tiered Staged Travel Trolley Island Platforms",
      "Heavy-Duty Powder-Coated Metal Perimeter Display Racks",
      "Concealed Under-Shelf High-Efficiency LED Lighting",
      "Sturdy Cash Counter with Built-in Warranty Support Node",
      "High-Traffic Commercial Grade Vitrified Flooring",
      "Illuminated 3D Signage Frontage Portal"
    ]
  },
  {
    slug: "nykaa-luxe-beauty-store",
    name: "NYKAA LUXE BEAUTY & COSMETICS STORE",
    category: "RETAIL",
    subcategory: "BEAUTY AND PERSONAL CARE",
    location: "Select CITYWALK, Saket, New Delhi",
    img: "/images/nykaa-luxe-store.jpg",
    intro: "Luxury multi-brand beauty & cosmetics destination with illuminated vanity consultation bars, bespoke skincare islands, and fragrance pedestals.",
    description: "A flagship beauty boutique designed with rose-gold metallic trims, shadow-free daylight makeup testing mirrors, custom acrylic lipstick carousels, and high-lumen ceiling wash lighting.",
    gallery: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1400&auto=format&fit=crop"
    ],
    executionTime: "26 Days",
    projectScale: "2,400 Sq.Ft",
    scopeOfWork: [
      "Rose-Gold & Matte White Display Joinery",
      "High-CRI 5000K Illuminated Makeup Vanity Bars",
      "Multi-Brand Modular Skincare Testing Podiums",
      "Custom Laser-Cut Acrylic Lipstick Drawers & Carousels",
      "Acoustic Ceiling Treatments & Integrated Fragrance Ventilation",
      "Backlit 3D Brand Logo Entrance Canopy"
    ]
  },
  {
    slug: "croma-mega-electronics-store",
    name: "CROMA MEGA ELECTRONICS STORE",
    category: "RETAIL",
    subcategory: "ELECTRONICS",
    location: "DLF Mall of India, Noida",
    img: "/images/croma-store.webp",
    intro: "Comprehensive multi-category consumer electronics megastore with grand smart TV gallery, laptop discovery bays, and audio pods.",
    description: "An extensive multi-zone technology megastore showcasing heavy-duty structural TV display wall racks, modular laptop and desktop islands with under-floor cable conduits, gaming demo stations, and sound-dampened audio testing rooms.",
    gallery: [
      "/images/croma-store.webp"
    ],
    executionTime: "45 Days",
    projectScale: "5,800 Sq.Ft",
    scopeOfWork: [
      "Heavy-Duty Multi-Tier Structural Smart TV Wall Mounts",
      "Modular Powder-Coated Laptop & PC Island Benches",
      "Acoustic Fabric Lined Audio & Soundbar Testing Suite",
      "Multi-Circuit High-Load 3-Phase Commercial Electrical Distribution",
      "High-Traffic Vinyl Plank & Polished Concrete Flooring",
      "Large-Format Illuminated Storefront Facade & Signage"
    ]
  },
  {
    slug: "bluestone-fine-jewellery-store",
    name: "BLUESTONE FINE JEWELLERY FLAGSHIP",
    category: "RETAIL",
    subcategory: "JEWELLERY",
    location: "Select CITYWALK, Saket, New Delhi",
    img: "/images/bluestone-store.webp",
    intro: "Contemporary gold, solitaire diamond & precious gemstone jewellery flagship with signature midnight blue display vitrines and optical spotlighting.",
    description: "An exquisite modern jewellery boutique fit-out featuring midnight-blue velvet display vitrines, ultra-clear laminated security glass showcases, bespoke diamond try-on islands, high-CRI 4500K diamond illumination, and private VIP bridal consultation suites.",
    gallery: [
      "/images/bluestone-store.webp"
    ],
    executionTime: "35 Days",
    projectScale: "2,600 Sq.Ft",
    scopeOfWork: [
      "Signature Midnight Blue Velvet Display Showcase Joinery",
      "Ultra-Clear Laminated Anti-Burglary Glass Vitrines",
      "True-CRI 4500K Optical Diamond Micro-Spotlights",
      "Private VIP Bridal Suite Joinery & Silk Paneling",
      "High-Security Concealed Safes & Biometric Access Controls",
      "Bespoke Brass Laser-Cut Storefront Portal Architecture"
    ]
  },
  {
    slug: "mia-by-tanishq-contemporary-boutique",
    name: "MIA BY TANISHQ CONTEMPORARY BOUTIQUE",
    category: "RETAIL",
    subcategory: "JEWELLERY",
    location: "DLF Mall of India, Noida",
    img: "/images/mia-tanishq-store.jpg",
    intro: "Vibrant workwear & modern 14kt/18kt gold fine jewellery boutique featuring champagne brass vitrines, geometric trial stations, and warm cove lighting.",
    description: "A fresh and modern fine jewellery boutique crafted for working women and contemporary fine jewellery enthusiasts. Features modular geometric display towers, brushed champagne-brass trims, interactive styling mirrors, and security-rated glass cases.",
    gallery: [
      "/images/mia-tanishq-store.jpg"
    ],
    executionTime: "28 Days",
    projectScale: "1,950 Sq.Ft",
    scopeOfWork: [
      "Brushed Champagne Brass & Natural Oak Vitrines",
      "Modular Geometric Workwear Jewellery Showcase Towers",
      "High-CRI 95+ Color-Accurate Garment & Jewelry Mirrors",
      "Integrated Security Sensor Grid & Safe Compartments",
      "Italian Terrazzo Micro-Topping Floor Finish",
      "Illuminated Rose-Gold 3D Store Entrance Portal"
    ]
  },
  {
    slug: "hamleys-wonderland-toy-store",
    name: "HAMLEYS WONDERLAND FLAGSHIP STORE",
    category: "RETAIL",
    subcategory: "KIDS TOYS",
    location: "Ambience Mall, Gurugram",
    img: "/images/hamleys-store.jpg",
    intro: "World-famous British heritage toy wonderland featuring giant plush teddy bear castles, magic demonstration islands, and interactive play tracks.",
    description: "A magical, grand retail fit-out capturing the iconic Hamleys royal red-and-white theme. Features bespoke rounded birch plywood toy gondolas, live demonstration play tables, impact-absorbing commercial vinyl flooring, illuminated carousel display plinths, and dynamic color-tunable ambient illumination.",
    gallery: [
      "/images/hamleys-store.jpg"
    ],
    executionTime: "32 Days",
    projectScale: "4,200 Sq.Ft",
    scopeOfWork: [
      "Signature Hamleys Royal Red Theme Archways & Portals",
      "Child-Safe Curved Baltic Birch Toy Gondola Units",
      "Interactive Live Magic & Toy Demonstration Play Islands",
      "High-Traffic Shock-Absorbent Cushioned Floor Laying",
      "Heavy-Duty Adjustable Powder-Coated Wall Racking",
      "Illuminated Dimensional 3D Brand Facade Signage Canopy"
    ]
  },
  {
    slug: "fossil-heritage-watch-store",
    name: "FOSSIL VINTAGE & HERITAGE WATCH STORE",
    category: "RETAIL",
    subcategory: "WATCHES",
    location: "DLF Promenade, Vasant Kunj, New Delhi",
    img: "/images/fossil-store.avif",
    intro: "American vintage aesthetic store with reclaimed brick walls, industrial steel watch fixtures, and genuine leather strap customization bar.",
    description: "A signature Fossil lifestyle store embracing authentic vintage industrial design. Outfitted with exposed red brick walls, matte black steel watch display towers, solid oak watch tables, and a dedicated leather strap embossing station.",
    gallery: [
      "/images/fossil-store.avif"
    ],
    executionTime: "25 Days",
    projectScale: "1,900 Sq.Ft",
    scopeOfWork: [
      "Matte Black Powder-Coated Industrial Watch Gondolas",
      "Solid Aged Oak Central Discovery Tables",
      "Bespoke Leather Strap Embossing & Personalization Station",
      "Exposed Brick Feature Wall with Warm Filament Accent Lights",
      "Lockable Tempered Glass Wall Display Cubes with Diffused Lighting",
      "Vintage Bronze Framed Storefront with Custom Neon Brand Sign"
    ]
  },
  {
    slug: "casio-g-shock-edifice-flagship",
    name: "CASIO G-SHOCK & EDIFICE FLAGSHIP STORE",
    category: "RETAIL",
    subcategory: "WATCHES",
    location: "Connaught Place, Inner Circle, New Delhi",
    img: "/images/casio-store.jpg",
    intro: "High-octane rugged retail studio featuring shock-resistant test chambers, matte black steel modular wall cages, and illuminated Edifice motorsport showcases.",
    description: "A flagship concept space engineered for Casio G-Shock and Edifice chronographs. Built with industrial steel mesh wall cages, drop-test display canisters, automotive-inspired carbon fiber textured counters, and dramatic icy blue linear lighting.",
    gallery: [
      "/images/casio-store.jpg"
    ],
    executionTime: "27 Days",
    projectScale: "2,300 Sq.Ft",
    scopeOfWork: [
      "Heavy-Duty Matte Black Steel Mesh Wall Fixtures",
      "Interactive Water-Resistance & Shock-Absorption Demo Stations",
      "Carbon Fiber Patterned Joinery with Edifice Red Accent Trim",
      "Dynamic RGBW Programmable Linear Edge Illumination",
      "Industrial Epoxy Screed Seamless Heavy-Traffic Flooring",
      "Backlit G-SHOCK Master Brand 3D Dimensional Storefront Fascia"
    ]
  }
];

export const getFeaturedFitoutBySlug = (slug: string) =>
  featuredFitouts.find((project) => project.slug === slug);

export const getSuggestedFitouts = (slug: string, limit = 6) =>
  featuredFitouts.filter((project) => project.slug !== slug).slice(0, limit);
