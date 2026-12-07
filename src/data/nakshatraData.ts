export type SceneVariant =
  | "oil-cooled"
  | "dry-type"
  | "panel"
  | "lbs"
  | "testing-bay";

export interface SpecRow {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  tagline: string;
  shortDesc: string;
  description: string;
  scene: SceneVariant;
  images: string[];
  specialFeatures: string[];
  specifications: SpecRow[];
  enabled?: boolean;
}

export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  description: string;
  highlights: string[];
}

export const companyInfo = {
  legalName: "Nakshatra Transformers and Switchgears Pvt. Ltd.",
  shortName: "NAKSHATRA",
  tagline: "Powering Reliability",
  experienceSince: "2010",
  supportPhone: "9959324433",
  supportPhoneHref: "tel:+919959324433",
  worksAddress:
    "Sy. No 145,165, Beside Indian Oil Petrol Pump, Gagillapur, Hyderabad, Telangana, India -500 043",
  aboutParagraphs: [
    "Nakshatra Transformers and Switchgears Pvt. Ltd. were founded with the vision of manufacturing the highest quality transformers, Panels & Load Break Switches. Over the years, we have earned a reputation for excellence in the industry, driven by our commitment to innovation, quality, and customer satisfaction.",
    "Nakshatra management believes in continuous development and innovation, our team is well experienced in manufacturing of transformers since the year 2010. The facility is equipped with advanced design and testing facility, utilizing the latest instruments and technology to ensure precision and reliability in every product we deliver.",
    "With a dedicated team of experts and a customer-centric approach, we ensure the smooth and efficient delivery of tailor made solutions that meet the highest industry standards.",
  ],
  visionAndMission: [
    "To be amongst the most trusted companies in India",
    "To consistently supply reliable and quality products at competitive costs, matching international standards",
    "To achieve our objectives in honesty and integrity towards our customers, employees, and vendors",
    "To attain the best quality, efficiency, and customer satisfaction",
    "To earn the trust and confidence of customers by exceeding their expectations",
    "To be technology driven, efficient, and innovative",
    "To maintain transparency in our work and a high level of integrity",
  ],
};

export const productsList: ProductItem[] = [
  {
    slug: "oil-cooled-transformers",
    name: "Oil Cooled Transformers",
    tagline: "100 KVA to 2500 KVA • 11 KV & 33 KV Class • BIS Certified (IS:1180)",
    shortDesc:
      "CRGO Double Wound distribution transformers supplied with Mineral Oil or Ester Oil. BIS certified Level 3 tested up to 2500 KVA, 11 KV & 33 KV class as per IS:1180.",
    description:
      "Distribution Transformers made of Cold Rolled Grain Oriented (CRGO), Double Wound type can be supplied both liquid filled (Mineral Oil or Ester Oil). We have BIS certification and have tested level 3 distribution transformers up to 2500 KVA, 11 KV & 33 KV class, as per IS:1180.",
    scene: "oil-cooled",
    images: ["/images/OilCooledTransformer.webp"],
    specialFeatures: [
      "Designs to meet various national and international standards",
      "Mineral Oil, Ester Oil as per customer requirement",
      "Copper / Aluminum windings as specified",
      "High permeability core laminations",
      "Losses as per IS 1180 upto 2500 KVA",
      "Conventional type and hermetically sealed tank construction",
    ],
    specifications: [
      { label: "Range", value: "100 KVA to 2500 KVA" },
      { label: "Winding Material", value: "Copper or Aluminium" },
      { label: "Tap Changer", value: "Off Circuit or On Load Tap Changer" },
      { label: "Frequency", value: "50 Hz / 60 Hz" },
      { label: "Cooling", value: "ONAN / ONAF" },
      { label: "Applicable Standards", value: "IS 2026, IS 1180, IEC 60076" },
      { label: "Vector Group", value: "Dyn1 / Dyn5 / Dyn11 or as per specific requirement" },
      { label: "Insulating Oil / Fluid", value: "Mineral Oil / Ester Oil" },
      { label: "Voltage Class", value: "11 KV & 33 KV Class" },
      { label: "Type", value: "Outdoor / Indoor" },
    ],
  },
  {
    slug: "dry-type-transformers",
    name: "Dry Type Transformers",
    tagline: "100 KVA to 1000 KVA • 11KV & 33KV Class • IS 11171 / IEC60076",
    shortDesc:
      "Fire-safe, oil-free transformers with natural air cooling ducts eliminating fire hazards, environmental contamination, and maintenance.",
    description:
      "Dry-type Transformers are designed to meet customer specifications with various national and international standards. It is used to eliminate fire hazards, environmental contamination and maintenance. Cooling ducts in the windings allow heat to be dissipated naturally into the air.",
    scene: "dry-type",
    images: ["/images/DryTypeTransformers.webp"],
    specialFeatures: [
      "Eliminates fire hazards, environmental contamination, and oil maintenance",
      "Cooling ducts in the windings allow heat to be dissipated naturally into the air",
      "Designed to meet customer specifications and IS 11171 / IEC60076 standards",
      "Available with IP-23, IP-33, IP-43, and IP-55 enclosure protection",
      "Copper or Aluminium windings with Off Circuit or On Load Tap Changer",
    ],
    specifications: [
      { label: "Range", value: "100 KVA to 1000 KVA" },
      { label: "Winding Material", value: "Copper or Aluminium" },
      { label: "Tap Changer", value: "Off Circuit or On Load Tap Changer" },
      { label: "Frequency", value: "50 Hz / 60 Hz" },
      { label: "Cooling", value: "AN / AF" },
      { label: "Applicable Standards", value: "IS 11171, IEC60076" },
      { label: "Vector Group", value: "Dyn11 or as per specific requirement" },
      { label: "Enclosure Protection", value: "IP-23, IP-33, IP-43, IP-55" },
      { label: "Voltage Class", value: "11KV & 33KV Class" },
      { label: "Type", value: "Outdoor / Indoor" },
    ],
  },
  {
    slug: "power-distribution-panel",
    name: "Power Distribution Panel",
    tagline: "110V / 220V / 415V AC • IP 52 / 54 / 55 • As per IS Standards",
    shortDesc:
      "Custom industrial power distribution and automation panels engineered under one roof for indoor and outdoor electrical networks.",
    description:
      "Power distribution panel is used in industry to distribute power to various locations as per Customer requirement. Customers get solution under one roof for all industrial automation.",
    scene: "panel",
    images: ["/images/PowerDistributionPanel.webp"],
    specialFeatures: [
      "Rated Operational Voltage: 110 Volts, 220 Volts, 415 Volts AC",
      "IP 52 / 54 / 55 Protection",
      "Manufactured as per IS Standards",
      "Available for Indoor or Outdoor installation",
      "Reputed switchgear integrated as per customer specification",
    ],
    specifications: [
      { label: "Rated Operational Voltage", value: "110 Volts, 220 Volts, 415 Volts AC" },
      { label: "Ingress Protection", value: "IP 52 / IP 54 / IP 55" },
      { label: "Applicable Standards", value: "As per IS Standards" },
      { label: "Installation Type", value: "Indoor or Outdoor" },
      { label: "Switchgear Components", value: "Reputed switchgear as per customer specified" },
      { label: "Application", value: "Industrial power distribution & automation" },
    ],
  },
  {
    slug: "load-break-switch",
    enabled: true,
    name: "Load Break Switch",
    tagline: "630A • 26.3KA • 12/28/85 KV Insulation • IS 9920 / IEC 60265",
    shortDesc:
      "Medium & low voltage circuit load-break device rated 630A / 26.3KA with HT HRC fuses, auxiliary switch, earth/fuse trip, and tamper-proof build.",
    description:
      "LBS is an electrical device designed to safely make or break specified currents in low or medium voltage circuits.",
    scene: "lbs",
    images: ["/images/LoadBreakSwitch.png"],
    specialFeatures: [
      "630A, 26.3KA — IS 9920 / IEC 60265",
      "HT HRC Fuses of Suitable Rating",
      "Insulation Level: 12 / 28 / 85 KV",
      "Auxiliary Switch In Built",
      "Earth and Fuse Trip In Built",
      "Shunt Trip Coil In Built",
      "Tamper Proof Construction",
    ],
    specifications: [
      { label: "Rated Current", value: "630 A" },
      { label: "Short-Time Withstand", value: "26.3 KA" },
      { label: "Applicable Standards", value: "IS 9920 / IEC 60265" },
      { label: "Insulation Level", value: "12 / 28 / 85 KV" },
      { label: "Fuse Protection", value: "HT HRC Fuses of Suitable Rating" },
      { label: "Built-in Protection", value: "Auxiliary Switch, Earth & Fuse Trip, Shunt Trip Coil" },
      { label: "Safety Design", value: "Tamper Proof" },
    ],
  },
];

export const visibleProductsList = productsList.filter((p) => p.enabled !== false);

export const servicesList: ServiceItem[] = [
  {
    slug: "installation",
    icon: "construction",
    title: "Installation",
    description:
      "We have a specialized knowledge and expertise in the process of installation with the proper positioning of our products in the designated location, connecting it to the electric circuit and also ensuring the proper working of it.",
    highlights: [
      "Proper positioning and alignment at designated site location",
      "Safe electrical circuit termination and earthing verification",
      "Pre-commissioning checks to ensure proper operational performance",
    ],
  },
  {
    slug: "repairing",
    icon: "build_circle",
    title: "Repairing",
    description:
      "We offer professional repair services to help our clients. Our team of experts has the necessary knowledge, skills, and experience to diagnose and repair a wide range of faults.",
    highlights: [
      "Systematic fault diagnosis by experienced transformer & switchgear technicians",
      "Winding, core, bushing, oil, and panel fault rectification",
      "Post-repair routine electrical testing for reliable return to service",
    ],
  },
  {
    slug: "maintenance",
    icon: "verified_user",
    title: "Maintenance",
    description:
      "We offer comprehensive maintenance services to ensure that our products are operating at a good efficiency. Our maintenance process includes conducting regular inspections, cleaning and testing to detect the fault and increase its lifespan.",
    highlights: [
      "Regular scheduled inspections and equipment cleaning",
      "Oil dielectric strength (BDV), insulation & thermal testing",
      "Early fault detection to maximize efficiency and equipment lifespan",
    ],
  },
];
