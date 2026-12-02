export type SceneVariant =
  | "hero-grid"
  | "transformer"
  | "switchgear"
  | "substation"
  | "busduct"
  | "cable-tray"
  | "utility-substation"
  | "epc-grid"
  | "industrial-plant"
  | "renewable-solar"
  | "urban-infrastructure"
  | "coil-winding";

export interface SubProduct {
  id: string;
  name: string;
  summary: string;
  ratingRange: string;
  voltageClass: string;
  coolingOrEnclosure: string;
  standards: string;
  image?: string;
}

export interface ProductCategory {
  slug: string;
  name: string;
  shortDesc: string;
  heroDesc: string;
  scene: SceneVariant;
  featuredImage?: string;
  secondaryImage?: string;
  keyHighlights: string[];
  subProducts: SubProduct[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  shortDesc: string;
  overview: string;
  scene: SceneVariant;
  challenges: string[];
  recommendedEquipment: { label: string; href: string }[];
  metrics: { label: string; value: string }[];
}

export interface SolutionItem {
  slug: string;
  icon: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  scope: string[];
  scene: SceneVariant;
}

export interface ProjectItem {
  slug: string;
  title: string;
  application: string;
  equipmentSupplied: string;
  location: string;
  capacity: string;
  scene: SceneVariant;
  summary: string;
  technicalHighlights: string[];
  deliverables: string[];
}

export interface ResourceItem {
  id: string;
  category: "catalogues" | "datasheets" | "specifications" | "articles";
  icon: string;
  title: string;
  shortDesc: string;
  badge: string;
  actionLabel: string;
  documentCode: string;
  details: string;
  specs: { parameter: string; value: string }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const productCategories: ProductCategory[] = [
  {
    slug: "transformers",
    name: "Transformers",
    shortDesc:
      "Power, distribution, oil-filled, dry-type, ester oil, and solar/wind inverter-duty transformers engineered for low losses and long service life.",
    heroDesc:
      "High-efficiency CRGO core and electrolytic copper/aluminum winding transformers manufactured to IS 1180, IS 2026, and IEC 60076 standards for utilities, EPCs, industrial plants, and renewable energy parks.",
    scene: "transformer",
    featuredImage: "/images/power-transformer.jpg",
    secondaryImage: "/images/dry-type-transformer.jpg",
    keyHighlights: [
      "Low no-load and load losses with step-lap mitered CRGO silicon steel cores",
      "In-house oil filtration, vacuum drying, and impulse/routine test bay",
      "Available with ONAN / ONAF / KNAN cooling and OLTC / OCTC tap changers",
      "Custom vector groups, multi-winding inverter-duty configurations, and low-noise builds",
    ],
    subProducts: [
      {
        id: "power-transformers",
        name: "Power Transformers",
        summary:
          "Heavy-duty transmission and primary substation transformers built for continuous grid loading, high short-circuit withstand, and thermal stability.",
        ratingRange: "5 MVA to 50 MVA",
        voltageClass: "Up to 132 kV",
        coolingOrEnclosure: "ONAN / ONAF / OFAF",
        standards: "IS 2026 / IEC 60076",
        image: "/images/power-transformer.jpg",
      },
      {
        id: "distribution-transformers",
        name: "Distribution Transformers",
        summary:
          "Hermetically sealed and conservator-type distribution units engineered for utility feeders, commercial complexes, and industrial sub-networks.",
        ratingRange: "25 kVA to 3150 kVA",
        voltageClass: "11 kV / 22 kV / 33 kV to 433 V",
        coolingOrEnclosure: "ONAN (Corrugated / Pressed Radiator)",
        standards: "IS 1180 Part 1 / BEE Star Rated",
        image: "/images/power-transformer.jpg",
      },
      {
        id: "dry-type-transformers",
        name: "Dry-Type Transformers",
        summary:
          "Cast resin and VPI dry-type transformers offering fire-retardant, oil-free operation for indoor substations, hospitals, metros, and high-rise plants.",
        ratingRange: "100 kVA to 5000 kVA",
        voltageClass: "Up to 33 kV",
        coolingOrEnclosure: "AN / AF (IP20 to IP43 Enclosure)",
        standards: "IS 11171 / IEC 60076-11",
        image: "/images/dry-type-transformer.jpg",
      },
      {
        id: "ester-oil-transformers",
        name: "Ester Oil Transformers",
        summary:
          "High flash-point natural and synthetic ester fluid transformers delivering superior fire safety and biodegradable environmental compliance.",
        ratingRange: "100 kVA to 25 MVA",
        voltageClass: "11 kV to 66 kV",
        coolingOrEnclosure: "KNAN / KNAF",
        standards: "IEC 60076-14 / IEEE C57.147",
        image: "/images/power-transformer.jpg",
      },
      {
        id: "solar-wind-inverter-duty",
        name: "Solar & Wind Inverter-Duty Transformers",
        summary:
          "Multi-winding step-up transformers with electrostatic shielding and harmonic K-factor tolerance designed specifically for solar PV inverters and wind turbines.",
        ratingRange: "1.25 MVA to 12.5 MVA",
        voltageClass: "Dual/Quad LV to 33 kV",
        coolingOrEnclosure: "ONAN / ONAF / KNAN",
        standards: "IEC 60076 / IEEE C57.159",
        image: "/images/dry-type-transformer.jpg",
      },
    ],
  },
  {
    slug: "switchgear-panels",
    name: "Switchgear & Panels",
    shortDesc:
      "HT and LT electrical panels, VCB panels, APFC power factor correction units, and custom relay & control assemblies.",
    heroDesc:
      "Type-tested medium-voltage and low-voltage switchgear assemblies engineered for fault containment, operator safety, and reliable protection coordination.",
    scene: "switchgear",
    keyHighlights: [
      "Compartmentalized metal-clad construction with IP42 / IP54 ingress protection",
      "Internal arc tested enclosures and mechanical interlocks for personnel safety",
      "Pre-wired numerical protection relays, SCADA readiness, and copper/aluminum busbars",
      "Modular draw-out and fixed-type feeder configurations",
    ],
    subProducts: [
      {
        id: "ht-electrical-panels",
        name: "HT Electrical Panels",
        summary:
          "Metal-clad indoor switchgear assemblies for primary distribution up to 33 kV with insulated busbar chambers and automatic safety shutters.",
        ratingRange: "630 A to 3150 A",
        voltageClass: "11 kV / 22 kV / 33 kV",
        coolingOrEnclosure: "IP4X / IP5X Metal-Clad",
        standards: "IEC 62271-200 / IS 3427",
      },
      {
        id: "lt-electrical-panels",
        name: "LT Electrical Panels",
        summary:
          "PCC, MCC, and modular compartmentalized low-voltage distribution boards supporting high fault currents up to 65 kA.",
        ratingRange: "Up to 6300 A",
        voltageClass: "415 V / 690 V",
        coolingOrEnclosure: "IP42 / IP54 Form 3b / Form 4b",
        standards: "IEC 61439-1 & 2 / IS 8623",
      },
      {
        id: "vcb-panels",
        name: "VCB Panels",
        summary:
          "Draw-out Vacuum Circuit Breaker switchgear panels offering high electrical endurance, rapid arc quenching, and minimal maintenance.",
        ratingRange: "800 A to 2500 A (up to 40 kA)",
        voltageClass: "11 kV / 33 kV",
        coolingOrEnclosure: "IP4X Indoor / IP55 Outdoor Kiosk",
        standards: "IEC 62271-100",
      },
      {
        id: "apfc-panels",
        name: "APFC Panels",
        summary:
          "Microprocessor-controlled Automatic Power Factor Correction and detuned harmonic filter banks to maintain unity power factor.",
        ratingRange: "25 kVAr to 1500 kVAr",
        voltageClass: "415 V / 440 V",
        coolingOrEnclosure: "Forced Air Cooled IP42",
        standards: "IS 13340 / IEC 61921",
      },
      {
        id: "control-relay-panels",
        name: "Control & Relay Panels",
        summary:
          "Simplex and duplex substation protection panels integrating numerical distance, differential, and overcurrent relays with mimic diagrams.",
        ratingRange: "110 V DC / 220 V DC Aux",
        voltageClass: "33 kV to 132 kV Substations",
        coolingOrEnclosure: "IP42 Dust-Proof CRCA Cabinet",
        standards: "IEC 60255 / IS 3231",
      },
    ],
  },
  {
    slug: "substations",
    name: "Substations",
    shortDesc:
      "Factory-integrated compact, package, and skid-mounted substations designed for rapid deployment and space-constrained sites.",
    heroDesc:
      "Pre-wired, factory-tested unitized substations combining HV switchgear, power/distribution transformer, and LV distribution boards into a single transportable footprint.",
    scene: "substation",
    keyHighlights: [
      "Plug-and-play site installation reducing civil work and commissioning time by up to 60%",
      "Partitioned HV, transformer, and LV compartments with forced/natural ventilation",
      "Weatherproof galvanized steel or GRP outer housings rated for harsh outdoor climates",
      "Complete internal interconnecting busbars, earthing bus, and lighting included",
    ],
    subProducts: [
      {
        id: "compact-substations",
        name: "Compact Substations",
        summary:
          "Integrated unitized secondary substations combining RMU, transformer, and LT feeder pillar in an urban-friendly compact footprint.",
        ratingRange: "160 kVA to 2500 kVA",
        voltageClass: "11 kV / 22 kV / 33 kV",
        coolingOrEnclosure: "IP54 (Outer) / IP23 (Transformer Bay)",
        standards: "IEC 62271-202",
      },
      {
        id: "package-substations",
        name: "Package Substations",
        summary:
          "Walk-in or non-walk-in modular substations engineered for industrial campuses, commercial towers, and utility distribution upgrades.",
        ratingRange: "500 kVA to 5000 kVA",
        voltageClass: "11 kV to 33 kV",
        coolingOrEnclosure: "IP54 Weatherproof CRCA / GI",
        standards: "IEC 62271-202 / IS 16700",
      },
      {
        id: "skid-mounted-substations",
        name: "Skid-Mounted Substations",
        summary:
          "Heavy structural steel skid substations tailored for solar parks, wind farms, mining sites, and mobile power distribution.",
        ratingRange: "1.25 MVA to 10 MVA",
        voltageClass: "Dual LV to 33 kV",
        coolingOrEnclosure: "Hot-Dip Galvanized Skid / IP55 Cabinets",
        standards: "IEC 60076 / IEC 62271",
      },
    ],
  },
  {
    slug: "busduct-systems",
    name: "Busduct Systems",
    shortDesc:
      "High-current busbar trunking and enclosed busduct systems engineered for safe, low-impedance power transfer between transformers and switchgear.",
    heroDesc:
      "Precision-fabricated aluminum and electrolytic copper busduct runs built to handle high short-circuit forces, thermal expansion, and compact plant routing.",
    scene: "busduct",
    keyHighlights: [
      "High conductivity ETP copper and EC grade aluminum conductors with tin/silver plating",
      "Flexible copper braided expansion joints at transformer and panel terminations",
      "Low voltage drop, reduced magnetic stray fields, and fire-barrier wall seals",
      "Factory-assembled straight lengths, elbows, tees, and phase-transposition units",
    ],
    subProducts: [
      {
        id: "sandwiched-busduct",
        name: "Sandwiched Busduct",
        summary:
          "Compact, epoxy-insulated sandwiched busbar trunking for vertical risers and high-density indoor industrial power distribution.",
        ratingRange: "800 A to 6300 A",
        voltageClass: "415 V / 690 V (1000 V Insulation)",
        coolingOrEnclosure: "IP54 / IP65 Aluminum Alloy Housing",
        standards: "IEC 61439-6",
      },
      {
        id: "segregated-phase-busduct",
        name: "Segregated Phase Busduct",
        summary:
          "Phase-to-phase metallic barrier enclosed medium-voltage busduct eliminating phase-to-phase faults between generator/transformer and switchgear.",
        ratingRange: "1250 A to 5000 A",
        voltageClass: "11 kV / 22 kV / 33 kV",
        coolingOrEnclosure: "IP55 Outdoor / IP42 Indoor",
        standards: "IEEE C37.23 / IS 8084",
      },
      {
        id: "non-segregated-busduct",
        name: "Non-Segregated Busduct",
        summary:
          "Air-insulated three-phase busduct in a common grounded metal enclosure for reliable transformer-to-PCC interconnection.",
        ratingRange: "630 A to 5000 A",
        voltageClass: "415 V to 33 kV",
        coolingOrEnclosure: "IP54 / IP55 CRCA or Aluminum",
        standards: "IS 8084 / IEEE C37.23",
      },
    ],
  },
  {
    slug: "cable-trays",
    name: "Cable Trays",
    shortDesc:
      "Heavy-duty ladder, perforated, and raceway cable management systems built for structured routing in industrial plants and substations.",
    heroDesc:
      "Hot-dip galvanized, pre-galvanized, and powder-coated structural cable management systems fabricated for high span load capacity and corrosion resistance.",
    scene: "cable-tray",
    keyHighlights: [
      "Uniform zinc coating thickness (up to 85+ microns for HDG outdoor installations)",
      "Complete line of bends, tees, crosses, reducers, coupler plates, and support brackets",
      "Smooth rolled edges preventing cable jacket abrasion during pulling",
      "Available in mild steel (HDG/powder coated), stainless steel 304/316, and aluminum",
    ],
    subProducts: [
      {
        id: "ladder-cable-trays",
        name: "Ladder Cable Trays",
        summary:
          "High-strength side rail and rung ladder trays engineered for heavy HV/LT power cables over long support spans.",
        ratingRange: "Width 150 mm to 1200 mm",
        voltageClass: "HT & LT Power Cable Routing",
        coolingOrEnclosure: "HDG / Pre-GI / Aluminum",
        standards: "NEMA VE 1 / IEC 61537",
      },
      {
        id: "perforated-cable-trays",
        name: "Perforated Cable Trays",
        summary:
          "Ventilated slotted trays ideal for control, instrumentation, and light power cables with easy tie-down access.",
        ratingRange: "Width 50 mm to 900 mm",
        voltageClass: "Control & Instrumentation Cables",
        coolingOrEnclosure: "Pre-GI / HDG / Powder Coated",
        standards: "IEC 61537 / IS 2629",
      },
      {
        id: "cable-management-systems",
        name: "Cable Management Systems",
        summary:
          "Enclosed floor trunking, raceways, strut channels, and earthing clamps for clean, segregated electrical pathways.",
        ratingRange: "Custom Modular Profiles",
        voltageClass: "Plant & Substation Infrastructure",
        coolingOrEnclosure: "IP4X Raceway / Strut Framing",
        standards: "IEC 61537 / BS EN 50085",
      },
    ],
  },
];

export const industriesList: IndustryItem[] = [
  {
    slug: "power-utilities",
    name: "Power Utilities",
    shortDesc:
      "Reliable grid-grade transformers and switchgear supporting government power utilities and DISCOM networks.",
    overview:
      "State transmission utilities and distribution companies require ultra-low loss transformers, fault-tolerant VCB panels, and rugged substation equipment capable of withstanding fluctuating grid harmonics and peak summer loads.",
    scene: "utility-substation",
    challenges: [
      "Minimizing technical distribution losses across rural and urban feeders",
      "High short-circuit withstand during grid switching and fault transients",
      "Compliance with utility tender specifications, BIS/BEE efficiency, and type test mandates",
    ],
    recommendedEquipment: [
      { label: "Power Transformers (up to 50 MVA)", href: "/products/transformers#power-transformers" },
      { label: "Distribution Transformers", href: "/products/transformers#distribution-transformers" },
      { label: "33 kV / 11 kV VCB Panels", href: "/products/switchgear-panels#vcb-panels" },
      { label: "Control & Relay Panels", href: "/products/switchgear-panels#control-relay-panels" },
    ],
    metrics: [
      { label: "Voltage Class", value: "Up to 132 kV" },
      { label: "Compliance", value: "IS 1180 / IEC 60076" },
      { label: "Testing", value: "100% Routine Tested" },
    ],
  },
  {
    slug: "epc-contractors",
    name: "EPC Contractors",
    shortDesc:
      "Coordinated multi-product packages, technical documentation, and schedule-aligned delivery for turnkey electrical projects.",
    overview:
      "EPC contractors need a single engineering partner who delivers coordinated GA drawings, synchronized FAT schedules, and integrated BOQ supply covering transformers, switchgear, busducts, and cable management.",
    scene: "epc-grid",
    challenges: [
      "Eliminating interface mismatches between transformers, busducts, and PCC panels",
      "Fast-track consultant drawing approval with complete 2D/3D GA and schematic packages",
      "Phased dispatch aligned to civil readiness and site erection milestones",
    ],
    recommendedEquipment: [
      { label: "Package & Compact Substations", href: "/products/substations#package-substations" },
      { label: "HT & LT Switchgear Lineups", href: "/products/switchgear-panels#ht-electrical-panels" },
      { label: "Non-Segregated & Sandwiched Busducts", href: "/products/busduct-systems#sandwiched-busduct" },
      { label: "Ladder & Perforated Cable Trays", href: "/products/cable-trays#ladder-cable-trays" },
    ],
    metrics: [
      { label: "Single-Source BOQ", value: "5 Product Lines" },
      { label: "Drawing Turnaround", value: "48–72 Hours" },
      { label: "Commissioning", value: "Factory Pre-Tested" },
    ],
  },
  {
    slug: "industrial-manufacturing",
    name: "Industrial Manufacturing",
    shortDesc:
      "Continuous-duty transformers, LT/HT panels, and busduct systems built for heavy process and manufacturing plants.",
    overview:
      "Steel, cement, chemical, automotive, and pharmaceutical plants depend on uninterrupted 24/7 power distribution with robust harmonic tolerance, power factor optimization, and safe arc-mitigated switchgear.",
    scene: "industrial-plant",
    challenges: [
      "Handling non-linear VFD/rectifier loads and high motor starting currents",
      "Maintaining power factor > 0.99 to avoid utility penalties",
      "Dust-tight IP54/IP55 enclosures for harsh process plant atmospheres",
    ],
    recommendedEquipment: [
      { label: "Dry-Type & Ester Oil Transformers", href: "/products/transformers#dry-type-transformers" },
      { label: "LT PCC & MCC Panels", href: "/products/switchgear-panels#lt-electrical-panels" },
      { label: "Detuned APFC Panels", href: "/products/switchgear-panels#apfc-panels" },
      { label: "Sandwiched Busduct Systems", href: "/products/busduct-systems#sandwiched-busduct" },
    ],
    metrics: [
      { label: "Duty Cycle", value: "24/7 Continuous" },
      { label: "Fault Level", value: "Up to 65 kA" },
      { label: "Enclosure Rating", value: "Up to IP55" },
    ],
  },
  {
    slug: "renewable-energy",
    name: "Renewable Energy",
    shortDesc:
      "Inverter-duty transformers and skid-mounted substations engineered for utility-scale solar and wind power generation.",
    overview:
      "Solar PV parks and wind energy farms demand specialized multi-winding inverter-duty transformers with electrostatic copper shielding, harmonic resilience, and rapid-deploy skid-mounted pooling stations.",
    scene: "renewable-solar",
    challenges: [
      "Managing DC offset and high-frequency inverter switching harmonics",
      "High ambient desert/coastal temperatures up to 50°C without derating",
      "Fast field deployment across expansive solar and wind project footprints",
    ],
    recommendedEquipment: [
      { label: "Solar & Wind Inverter-Duty Transformers", href: "/products/transformers#solar-wind-inverter-duty" },
      { label: "Skid-Mounted Substations", href: "/products/substations#skid-mounted-substations" },
      { label: "33 kV Pooling VCB Panels", href: "/products/switchgear-panels#vcb-panels" },
      { label: "HDG Outdoor Cable Trays", href: "/products/cable-trays#ladder-cable-trays" },
    ],
    metrics: [
      { label: "Inverter Windings", value: "2 to 4 LV Windings" },
      { label: "Ambient Design", value: "Up to 50°C" },
      { label: "Fluid Options", value: "Mineral / Ester Oil" },
    ],
  },
  {
    slug: "infrastructure",
    name: "Infrastructure",
    shortDesc:
      "Safe, low-maintenance dry-type and ester oil equipment for transit corridors, data facilities, and civic infrastructure.",
    overview:
      "Metro rail corridors, airports, hospitals, and hyperscale data centers prioritize fire safety, low acoustic footprint, compact substation geometry, and zero oil-leakage risk.",
    scene: "urban-infrastructure",
    challenges: [
      "Strict indoor fire-safety codes requiring F1/E2/C2 dry-type or high-flash-point ester units",
      "Tight basement and utility shaft footprints requiring compact substations & sandwiched risers",
      "High reliability and N+1 redundancy for mission-critical data and transit loads",
    ],
    recommendedEquipment: [
      { label: "Cast Resin Dry-Type Transformers", href: "/products/transformers#dry-type-transformers" },
      { label: "Ester Oil Transformers", href: "/products/transformers#ester-oil-transformers" },
      { label: "Compact Unitized Substations", href: "/products/substations#compact-substations" },
      { label: "Vertical Sandwiched Busduct", href: "/products/busduct-systems#sandwiched-busduct" },
    ],
    metrics: [
      { label: "Fire Class", value: "F1 Self-Extinguishing" },
      { label: "Noise Level", value: "Low dB NEMA/IEC" },
      { label: "Footprint", value: "Up to 40% Smaller" },
    ],
  },
];

export const solutionsList: SolutionItem[] = [
  {
    slug: "industrial-power-distribution",
    icon: "factory",
    title: "Industrial Power Distribution",
    shortDesc:
      "Step-down transformers, LT/HT switchgear, and busduct runs for manufacturing plants.",
    detailedDesc:
      "End-to-end plant electrical distribution from incoming 33 kV/11 kV utility bay through main PCC, APFC harmonic correction, sandwiched busduct risers, and shop-floor MCCs.",
    scope: [
      "Load study coordination & fault-level calculation",
      "Transformer + Segregated/Sandwiched Busduct interface matching",
      "PCC, MCC & Detuned APFC Panel integration",
      "Plant-wide ladder & perforated cable tray BOQ",
    ],
    scene: "industrial-plant",
  },
  {
    slug: "utility-power-infrastructure",
    icon: "electrical_services",
    title: "Utility Power Infrastructure",
    shortDesc:
      "Distribution and power transformers built for utility substations and feeder networks.",
    detailedDesc:
      "High-reliability grid infrastructure engineered for state DISCOMs and transmission utilities, meeting strict no-load loss caps and automated OLTC voltage regulation.",
    scope: [
      "Power transformers up to 50 MVA, 132 kV class",
      "BEE star-rated & IS 1180 distribution transformers",
      "33 kV / 11 kV VCB switchboards & Control Relay Panels",
      "Pre-dispatch witness testing and complete type test documentation",
    ],
    scene: "utility-substation",
  },
  {
    slug: "solar-power-distribution",
    icon: "solar_power",
    title: "Solar Power Distribution",
    shortDesc:
      "Multi-winding inverter-duty transformers and pooling switchgear for solar plants.",
    detailedDesc:
      "Purpose-engineered inverter-duty step-up blocks and 33 kV pooling switchgear optimized for central/string solar inverters and harsh high-ambient solar park sites.",
    scope: [
      "Dual and quad LV winding inverter-duty transformers",
      "Electrostatic shield between HV & LV windings",
      "Pre-integrated skid-mounted inverter transformer stations",
      "33 kV pooling VCB panels & SCADA relay integration",
    ],
    scene: "renewable-solar",
  },
  {
    slug: "substation-solutions",
    icon: "bolt",
    title: "Substation Solutions",
    shortDesc:
      "Compact, package, and skid-mounted substations for rapid site commissioning.",
    detailedDesc:
      "Factory-built, pre-wired substation enclosures that eliminate on-site assembly bottlenecks and reduce civil plinth requirements for urban, industrial, and remote sites.",
    scope: [
      "HV RMU / VCB + Transformer + LT Panel in single enclosure",
      "Internal copper/aluminum busbar interconnection",
      "Thermal modeling for natural or forced ventilation",
      "Single-lift crane handling and plug-and-play site termination",
    ],
    scene: "substation",
  },
  {
    slug: "epc-projects",
    icon: "engineering",
    title: "Electrical Equipment for EPC Projects",
    shortDesc:
      "Integrated BOQ supply of transformers, panels, busducts, and cable trays.",
    detailedDesc:
      "Streamlined project execution for EPC contractors with unified engineering submittals, synchronized production milestones, and coordinated site logistics.",
    scope: [
      "Dedicated project engineering & GA drawing coordination",
      "Multi-equipment factory acceptance testing (FAT)",
      "Synchronized dispatch sequencing to match site erection",
      "As-built documentation, O&M manuals, and commissioning support",
    ],
    scene: "epc-grid",
  },
];

export const projectsList: ProjectItem[] = [
  {
    slug: "regional-utility-substation",
    title: "Regional Utility Substation Upgrade",
    application: "Power Utility & DISCOM",
    equipmentSupplied: "Power Transformers & VCB Panels",
    location: "Western Grid Corridor",
    capacity: "2 x 20 MVA, 132/33 kV",
    scene: "utility-substation",
    summary:
      "Complete transformer and 33 kV indoor VCB switchboard augmentation for a regional utility substation serving industrial and agricultural feeders.",
    technicalHighlights: [
      "OLTC-equipped 20 MVA ONAN/ONAF power transformers with remote RTCC panels",
      "12-panel 33 kV draw-out VCB switchgear rated at 31.5 kA for 3 seconds",
      "Simplex control & relay panels with numerical differential and overcurrent protection",
    ],
    deliverables: [
      "2 x 20 MVA Power Transformers",
      "33 kV Indoor VCB Switchboard Lineup",
      "Control, Relay & RTCC Panels",
      "Pre-dispatch routine & temperature-rise witness testing",
    ],
  },
  {
    slug: "utility-scale-solar-pooling",
    title: "Utility-Scale Solar Pooling Station",
    application: "Renewable Energy",
    equipmentSupplied: "Inverter-Duty Transformers & Skid Substations",
    location: "Solar Park Zone",
    capacity: "75 MWac Solar Array Block",
    scene: "renewable-solar",
    summary:
      "Multi-block inverter-duty transformer and skid-mounted substation supply designed for continuous 50°C ambient operation in an arid solar park.",
    technicalHighlights: [
      "15 x 5 MVA dual-LV winding inverter-duty transformers with K-factor harmonic rating",
      "Hot-dip galvanized structural skids integrating 33 kV RMU and auxiliary supply",
      "Electrostatic copper shields protecting inverter electronics from HV switching surges",
    ],
    deliverables: [
      "15 x 5 MVA Inverter-Duty Skid Substations",
      "33 kV Main Pooling VCB Switchgear",
      "HDG Ladder Cable Trays for DC/AC trenches",
    ],
  },
  {
    slug: "process-manufacturing-distribution",
    title: "Process Manufacturing Plant Distribution",
    application: "Industrial Manufacturing",
    equipmentSupplied: "Dry-Type Transformers, Busduct & Cable Trays",
    location: "Industrial Manufacturing Hub",
    capacity: "12.5 MVA Plant Load",
    scene: "industrial-plant",
    summary:
      "Indoor fire-safe dry-type transformer stations interconnected via sandwiched busducts to compartmentalized PCC and detuned APFC assemblies.",
    technicalHighlights: [
      "5 x 2.5 MVA Cast Resin Dry-Type Transformers inside IP33 indoor enclosures",
      "4000 A copper sandwiched busduct runs with flexible expansion links",
      "Form 4b LT PCC panels with 65 kA fault withstand and 7% detuned APFC banks",
    ],
    deliverables: [
      "5 x 2500 kVA Cast Resin Dry-Type Transformers",
      "4000 A Sandwiched Busduct System",
      "Form 4b LT PCC & Detuned APFC Panels",
      "Plant-wide Perforated & Ladder Cable Trays",
    ],
  },
];

export const resourcesList: ResourceItem[] = [
  {
    id: "product-catalogues",
    category: "catalogues",
    icon: "menu_book",
    title: "Product Catalogues",
    shortDesc: "Complete T&D equipment range overview.",
    badge: "PDF Catalogue",
    actionLabel: "Download",
    documentCode: "NK-CAT-2026-R4",
    details:
      "Comprehensive 44-page overview covering Power & Distribution Transformers, HT/LT Switchgear, Compact Substations, Busduct Systems, and Cable Trays.",
    specs: [
      { parameter: "Document ID", value: "NK-CAT-2026-R4" },
      { parameter: "Coverage", value: "All 5 Product Divisions" },
      { parameter: "Standards Referenced", value: "IS / IEC / IEEE / NEMA" },
    ],
  },
  {
    id: "technical-datasheets",
    category: "datasheets",
    icon: "description",
    title: "Technical Datasheets",
    shortDesc: "Detailed ratings and dimensional sheets.",
    badge: "Datasheet",
    actionLabel: "Download",
    documentCode: "NK-DS-TD-019",
    details:
      "Guaranteed technical particulars (GTP), overall dimensions, oil/copper weights, plinth loading, and terminal clearance tables for consultant review.",
    specs: [
      { parameter: "Document ID", value: "NK-DS-TD-019" },
      { parameter: "Transformer Ratings", value: "25 kVA – 50 MVA (up to 132 kV)" },
      { parameter: "Switchgear Ratings", value: "415 V – 33 kV (up to 65 kA)" },
    ],
  },
  {
    id: "product-specifications",
    category: "specifications",
    icon: "tune",
    title: "Product Specifications",
    shortDesc: "Standard technical schedules for tender BOQs.",
    badge: "Tender Spec",
    actionLabel: "Download",
    documentCode: "NK-SPEC-BOQ-08",
    details:
      "Ready-to-use tender specification clauses, guaranteed loss tables, paint/galvanizing specs, and routine test schedules for EPC & utility RFQs.",
    specs: [
      { parameter: "Document ID", value: "NK-SPEC-BOQ-08" },
      { parameter: "Format", value: "Technical Schedule & GTP" },
      { parameter: "Inspection", value: "Routine & Type Test Matrix" },
    ],
  },
  {
    id: "technical-articles",
    category: "articles",
    icon: "article",
    title: "Technical Articles",
    shortDesc: "Engineering notes on ester oil and inverter-duty design.",
    badge: "Engineering Note",
    actionLabel: "Read",
    documentCode: "NK-EN-2026-03",
    details:
      "Application engineering papers examining thermal aging in natural ester fluids, harmonic mitigation in multi-winding solar transformers, and sandwiched vs. air-insulated busducts.",
    specs: [
      { parameter: "Note #1", value: "Ester Fluid Fire Safety & Life Extension" },
      { parameter: "Note #2", value: "Inverter-Duty Electrostatic Shielding" },
      { parameter: "Note #3", value: "Short-Circuit Bracing in Sandwiched Busducts" },
    ],
  },
];

export const faqsList: FaqItem[] = [
  {
    id: "faq-1",
    category: "Engineering & Customization",
    question: "Can NAKSHATRA customize transformer dimensions, terminal positions, and vector groups for retrofit sites?",
    answer:
      "Yes. Our engineering team provides custom GA drawings within 48–72 hours of receiving site constraints, including flange-to-busduct throat interfaces, cable box orientations, and non-standard vector groups or tap ranges.",
  },
  {
    id: "faq-2",
    category: "Testing & Quality",
    question: "What routine and type tests are performed prior to dispatch?",
    answer:
      "Every unit undergoes 100% in-house routine testing per IS/IEC standards—including winding resistance, voltage ratio, vector group, impedance, no-load & load losses, separate source HV withstand, induced overvoltage, and oil BDV/DGA checks. Witness testing by client/third-party inspectors is welcomed.",
  },
  {
    id: "faq-3",
    category: "Delivery & Lead Times",
    question: "What are typical manufacturing lead times for distribution transformers, panels, and compact substations?",
    answer:
      "Standard distribution transformers and LT/HT panels ship in 4–6 weeks depending on quantity. Custom power transformers (5–50 MVA) and skid-mounted substations typically range from 8–14 weeks with stage-wise inspection milestones.",
  },
  {
    id: "faq-4",
    category: "Renewable & Industrial",
    question: "Do you supply multi-winding inverter-duty transformers for utility-scale solar and wind projects?",
    answer:
      "Yes. We manufacture dual, triple, and quad LV winding inverter-duty transformers from 1.25 MVA to 12.5 MVA up to 33 kV, incorporating electrostatic copper shields and K-factor harmonic thermal margin.",
  },
  {
    id: "faq-5",
    category: "RFQ Process",
    question: "What technical details should we include when submitting an RFQ?",
    answer:
      "Please share kVA/MVA or Ampere rating, primary/secondary voltages, frequency, cooling/enclosure IP rating, applicable standards (IS/IEC), quantity, and target delivery schedule via our RFQ builder.",
  },
];
