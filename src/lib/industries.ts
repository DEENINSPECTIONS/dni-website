export type Industry = {
  slug: string;
  name: string;
  summary: string;
  tests: string[];
};

const t = (s: string) => s.split("; ");

export const industries: Industry[] = [
  { slug: "furniture", name: "Furniture", summary: "Evolving designs bring real quality, safety and durability challenges. We inspect furniture, its raw materials and manufacture from pre-production to loading.",
    tests: t("Carton drop; Assembly; Function; Stability; Symmetry; Endurance; Sharp edges; Wheel function; Weight; Measurement; Load; Humidity content") },
  { slug: "bicycles", name: "Bicycles and e-cycles", summary: "Safety, performance and quality are paramount for every rider. Our engineers verify specifications, functions and compliance for bicycles and electric cycles.",
    tests: t("Fork and handlebar holder set; Impact mass; Frame and fork impact; Pedal dynamic load durability; Compatibility; Chain twist; Function; Welding; Humidity content; Assembly; Fitting; Barcode scanning") },
  { slug: "machinery", name: "Machinery and parts", summary: "Visual inspection of parts and components by mechanical engineers, against your specification and the manufacturer's manual.",
    tests: t("Function; Assembly; Aging; Dimensions; Visual; Welding quality; Destructive; Speed; Material verification") },
  { slug: "household-appliances", name: "Household appliances", summary: "Kitchenware, personal care products and other appliances, checked so that only high-quality products leave the factory.",
    tests: t("Carton drop; Hi-pot; Earth continuity; Power cord pull; Stability; Motor rotation speed; Internal construction; Working current; Voltage; Dimensions; Product function; Performance; Impedance; Product parameters") },
  { slug: "consumer-electronics", name: "Consumer electronics", summary: "Analog and digital electronics, cameras, radios, laptops, printers, PCBs and more, at every stage from sourcing to final shipment.",
    tests: t("Hi-pot; Earth continuity; Power cord pull; Power consumption; Function; Current leakage; Full function; Rubbing; Frequency; Remote control range; Memory size") },
  { slug: "lighting", name: "Lighting and LED", summary: "Discharge, incandescent, halogen and LED lamps, traffic signs, tower lights, lighting chains and outdoor lamps.",
    tests: t("Carton drop; Function; Endurance; Temperature monitoring; Watts verification; Internal; Labelling compliance; Lumens; Rub; Fitting; Barcode scanning; Measurement") },
  { slug: "toys", name: "Children and baby toys", summary: "Wooden, stuffed, plastic and battery-operated toys, verified for design, safety, quality and the importing country's regulations.",
    tests: t("Carton drop; Design review; Color shading; Humidity content; Symmetry; Endurance and performance; Flammability certificate (optional); Measurement; Small components; Rub; Mechanical and physical; Safety; Labelling compliance; Broken needle detection; Sharp plastic injection; Battery compartment; Adapter high voltage; Barcode scanning") },
  { slug: "pet-toys", name: "Pet toys and accessories", summary: "Toys and accessories for dogs, cats, birds, fish and small animals, including grooming products, clothing, feeding utensils, collars, gates and pet bags.",
    tests: t("Care label; Warning label; Carton drop; Smell; Real performance; Pull; Electronic toy frequency; Wooden toy humidity; Stuffing; Metal detection; Tension and seam; Label adhesion; Drop; Abuse; Torque; Flexure; Compression; Wobbly base; Small parts; Sharp points; Sharp edges; CE and WEEE markings") },
  { slug: "footwear", name: "Footwear", summary: "Fashion, formal and sports shoes, verified against US, EU and other destination market standards.",
    tests: t("Carton drop; Slip resistance; Sole bonding; Material strength; Humidity content; Symmetry; Sharp components; Mold contamination; Size fitting; Measurement; Rub; Odor; Barcode scanning; Weight") },
  { slug: "textiles", name: "Textiles and garments", summary: "Woven and knit fabric, adult garments and children's clothing, from sourcing to final shipment.",
    tests: t("Carton drop; Needle damage; Seam slippage; Color shading; Humidity content; Symmetry; Pockets; Zippers; Buttons and snaps; Measurement; Rub; Odor; Fitting; Barcode scanning; GSM; Fabric defects; Construction and stitches; Wash and finish; Printing and embroidery; Clean lines") },
  { slug: "bags", name: "Bags and accessories", summary: "Totes, weekenders, handbags, hard cases, backpacks and trolley bags, checked for color transfer, mold, tear resistance and packing marks.",
    tests: t("Carton drop; Pull; Seam slippage; Color shading; Humidity content; Symmetry; Buckles; Zippers; Color transfer; Measurement; Rub; Odor; Dynamic loading; Static loading; Barcode scanning; Buttons and snaps; Wheels") },
  { slug: "telecom", name: "Telecommunication", summary: "Smartphones, tablets, computers, modems, routers and more.",
    tests: t("Hardware and software; Display and keypad; Accessories; Power cord pull; Function; Rubbing; Memory size; Hi-pot on adaptors; Full function; SIM and memory card slots") },
  { slug: "fibre-optic-cable", name: "Fibre optical cable", summary: "Inspection by professionals trained by a telecom regulatory authority.",
    tests: t("Attenuation; Polarisation mode dispersion (PMD); Traction resistance; Compression resistance; Impact resistance; Torsion resistance; Cyclic curvature resistance; Coverage resistance and elongation; Coverage contraction; Water tightness") },
  { slug: "electrical-tools", name: "Electrical tools", summary: "Machinery assessment, testing and certification to international standards and your specification, to keep old, new and modified machines safe.",
    tests: t("Carton drop; High voltage; Earth continuity; Power consumption; Isolation resistance; Power cord pull; Motor rotation speed; Internal parts per CB certificate; Dimensions; Product function; Performance; Product parameters") },
  { slug: "tyres", name: "Automobile tyres and accessories", summary: "Tyre checks include load and speed ratings and the DOT code, whose last four digits give the week and year of manufacture: 4517 means week 45 of 2017.",
    tests: t("Load rating; Speed rating; DOT code; Manufacture date; Inflation pressure") },
  { slug: "medical", name: "Medical devices and PPE", summary: "Factory audits for medical devices and personal protective equipment.",
    tests: t("ISO 13485; ISO 11137; ISO 17025; FDA 21 CFR 820 GMP") },
  { slug: "cosmetics", name: "Cosmetics", summary: "Factory audits for cosmetics good manufacturing practice.",
    tests: t("ISO 22716") },
];
