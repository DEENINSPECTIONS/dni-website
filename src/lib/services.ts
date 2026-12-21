export type Service = {
  slug: string;
  name: string;
  short?: string;
  summary: string;
  body: string[];
  listTitle?: string;
  list?: string[];
  image?: { src: string; alt: string };
};

export type Group = {
  slug: "inspection" | "audit" | "it-solutions";
  name: string;
  title: string;
  description: string;
  intro: string[];
  image: { src: string; alt: string };
  services: Service[];
};

const img = (file: string, alt: string) => ({ src: `/images/stock/${file}`, alt });

export const groups: Group[] = [
  {
    slug: "inspection",
    name: "Inspection",
    title: "Inspection services",
    description:
      "Third-party product inspection in India and Asia: pre-production, during production, pre-shipment, container loading, testing, sorting and rework.",
    intro: [
      "Quality expectations and safety requirements become more complex every day. When your product fails to meet your specifications, the result can be lost goodwill, lost revenue, delayed shipments, wasted material and the risk of a product recall.",
      "Deen Inspections Pvt. Ltd. has the systems, processes and procedures to help you meet those requirements and deliver quality products on time.",
    ],
    image: img("inspection.jpg", "Inspector in a safety helmet checking stacked shipping containers"),
    services: [
      {
        slug: "pre-production-inspection",
        name: "Pre-production inspection",
        short: "PPI",
        summary: "Raw materials and components checked before production starts.",
        body: [
          "A pre-production inspection is a quality control check carried out before production begins. It assesses the quantity and quality of raw materials and components, and whether they conform to your product specifications.",
          "Our inspector arrives at the factory before production, checks the raw materials and components required, and issues a report that documents the findings with pictures.",
        ],
        image: img("pre-production.jpg", "Electronic components lined up on a production tray"),
      },
      {
        slug: "during-production-inspection",
        name: "During production inspection",
        short: "DPI",
        summary: "Quality checked while your goods are being made.",
        body: [
          "A during production inspection, also known as DUPRO, is carried out while production is underway. It suits products in continuous production, orders with strict on-time shipment requirements, and follow-ups when issues were found during pre-production inspection.",
          "At each stage of production our inspectors produce a full, detailed report with supporting pictures. Errors are detected before production is completed, and quality engineers verify that manufacturing processes are reliable and consistent.",
        ],
        image: img("during-production.jpg", "Racks of assembled heat guns on a factory floor"),
      },
      {
        slug: "pre-shipment-inspection",
        name: "Pre-shipment inspection",
        short: "PSI",
        summary: "Finished goods checked before they ship and before you pay.",
        body: [
          "A pre-shipment inspection checks the quality of goods before they are shipped. It ensures that production complies with your specifications and the terms of your purchase order or letter of credit.",
          "The inspection is carried out on finished products when at least 80% of the order has been packed, according to standard acceptable quality limits (AQL) for the product.",
        ],
        image: img("pre-shipment.jpg", "A team checking stacked cartons in a warehouse"),
      },
      {
        slug: "container-loading-supervision",
        name: "Container loading supervision",
        short: "CLS",
        summary: "Loading watched at the factory or port, through to closure.",
        body: [
          "At the end of the supply chain we supervise container loading at the factory or major ports, so your goods are transported and delivered safely.",
          "Supervision covers the loading process, the quantity of packed goods, the condition of the container before and after closure, and whether goods are correctly handled and placed.",
        ],
        image: img("container-loading.jpg", "Forklift operator loading goods at a warehouse dock"),
      },
      {
        slug: "product-testing",
        name: "Product testing",
        short: "PT",
        summary: "Safety and performance testing through associated laboratories.",
        body: [
          "Whatever the scope of your project, you can count on accurate and reliable testing with competitive pricing, fast delivery times and a single point of contact for all your testing projects.",
          "Through our associated consumer product testing laboratories we test for compliance with the standards below, among others.",
        ],
        listTitle: "Compliance testing",
        list: ["RoHS", "REACH", "ASTM", "Safety as per IEC Standard", "EN 71"],
        image: img("testing.jpg", "Engineer testing electronics with an oscilloscope"),
      },
      {
        slug: "sorting-and-rework",
        name: "Sorting and rework",
        short: "S&R",
        summary: "Faulty goods separated and put right, at your supplier or your site.",
        body: [
          "Our network of quality professionals assists with short-term sorting and rework projects of any complexity, deployed directly at your supplier's site or at your location.",
          "Inspectors use our standard report forms or yours. Service reports with detailed photos are available online within 24 hours of completion.",
        ],
        image: img("sorting.jpg", "Worker sealing a carton with packing tape"),
      },
    ],
  },
  {
    slug: "audit",
    name: "Audit & ISO/IEC",
    title: "Audit and ISO/IEC consultancy",
    description:
      "Factory and supplier audits, ISO 9001, ISO 14001, ISO 45001, SA 8000 audits and certification preparation by Deen Inspections Pvt. Ltd.",
    intro: [
      "International sourcing comes with risk. Our quality control and quality assurance work helps reduce or remove disruption across your supply chain, and gives current and future buyers a way to assess and reduce that risk.",
      "Our team of Six Sigma certified experts and ISO certified auditors can audit your suppliers against your own or international standards, and help them resolve quality issues through corrective action.",
    ],
    image: img("audit.jpg", "Auditor in a suit writing on a clipboard"),
    services: [
      {
        slug: "factory-and-supplier-audits",
        name: "Factory and supplier audits",
        summary: "Strengths, weaknesses and improvement areas of your supplier.",
        body: [
          "A detailed analysis of the condition, strengths and weaknesses of your supplier. It also helps the factory see where it needs to improve to meet your needs.",
          "Use it when you select new vendors, reduce your vendor list to a manageable level, or want to improve overall performance at a lower cost to you.",
        ],
        listTitle: "What the evaluation report covers",
        list: [
          "Order and product review", "Purchasing", "Storage", "Incoming inspection",
          "Manufacturing process", "Finished goods", "Calibration and maintenance",
          "Training, complaints and internal audit", "Continuous improvement",
          "Social responsibility", "Environmental responsibility",
        ],
      },
      {
        slug: "reduced-audit",
        name: "Reduced audit",
        short: "RA",
        summary: "An economical first look at a factory and its capacity.",
        body: [
          "A minimum understanding of your associated factory: production process, production capacity, incoming and outgoing warehousing, worker efficiency, training and more.",
          "A reduced audit is an economical option for budget purchases from small-scale industries.",
        ],
      },
      {
        slug: "technical-audits",
        name: "Technical audits",
        short: "TA",
        summary: "Testing, verification and calibration to certification body rules.",
        body: [
          "Technical audits focus on inspection, product testing, safety specification testing, product verification testing, instrument calibration checks, customer complaint verification, sample selection, product rating and certification marks, as each certification body requires.",
          "Verification follows the certification body's regulations and standards, based on the factory, production process, capacity, warehousing, worker efficiency and training.",
        ],
      },
      {
        slug: "iso-and-international-standard-audits",
        name: "ISO and international standard audits",
        summary: "Routine verification against ISO, SA and industry standards.",
        body: ["We carry out routine verification and audits against international quality, safety and social accountability standards."],
        listTitle: "Standards",
        list: [
          "ISO 9001:2015 quality management", "ISO 45001:2018 occupational health and safety",
          "SA 8000 social accountability", "ISO 14001 environmental management",
          "ISO 13485, ISO 11137, ISO 17025 and FDA 21 CFR 820 for medical devices and protective equipment",
          "ISO 22716 good manufacturing practice for cosmetics", "Good distribution practices (GDP)",
          "Social compliance: ETI, SMETA, WRAP, ICS, RBA, BSCI", "Manufacturing process audits (MPA)",
        ],
      },
      {
        slug: "manufacturing-capability-audit",
        name: "Manufacturing capability audit",
        summary: "On-site check of workshop, line, machinery and skills.",
        body: ["Our inspectors audit the factory on site, including the actual conditions of the workshop, production line, machinery, worker skill, raw material, production technique and quality control system, then issue the audit report."],
      },
      {
        slug: "manufacturing-schedule-control",
        name: "Manufacturing schedule control",
        summary: "On-site supervision so your delivery date is kept.",
        body: ["According to your delivery requirements, we supervise the factory's manufacturing performance on site to protect the delivery schedule, and issue an audit report."],
      },
      {
        slug: "safety-policy-audit",
        name: "Safety policy audit",
        summary: "Environment, health, safety and labour compliance.",
        body: ["Following your requirements or current standards such as OHSAS 18000 and SA 8000, we audit the factory's environment, occupational health, safety and social obligations, check compliance with local labour law, and issue the audit report."],
      },
      {
        slug: "quality-control-capability-audit",
        name: "Quality control capability audit",
        summary: "Your supplier's quality management system, audited on site.",
        body: ["Following your requirements or the current ISO 9000 standard, our inspectors audit the factory's quality management system on site and issue the audit report."],
      },
      {
        slug: "environmental-management-audit",
        name: "Environmental management audit",
        summary: "ISO 14000 audit with suggestions for improvement.",
        body: ["Following your requirements or the current ISO 14000 standard, we audit the factory's environmental management system, evaluate how products and processes affect the environment, suggest improvements and issue the audit report."],
      },
      {
        slug: "iso-iec-assessment",
        name: "ISO/IEC assessment",
        summary: "What needs fixing before ISO or IEC certification.",
        body: [
          "We find what needs to be fixed before you apply for certification, pinpointing inconsistencies, weaknesses and risks as well as your strengths.",
          "We help suppliers comply with international standards before final third-party audits, including technical audits to IEC standards, ISO 9001 and corporate social responsibility requirements.",
        ],
      },
      {
        slug: "iso-documentation",
        name: "ISO documentation",
        summary: "The manuals and records your certification needs.",
        body: ["We prepare the manuals and records that ISO certification needs."],
      },
      {
        slug: "iso-training",
        name: "ISO training",
        summary: "Training for your staff and internal auditors.",
        body: ["We train your staff and internal auditors so your management system keeps working after the audit."],
      },
      {
        slug: "certification-support",
        name: "Certification support",
        summary: "Guidance until your company is certified.",
        body: [
          "We guide your company until it is certified, including lab testing and product certification with our associates.",
          "If you are struggling to get ready for an external audit, our experienced auditors can carry out the internal audits for you. They review each department and evaluate whether your management system still conforms to the standard.",
          "Our quality engineers have helped many suppliers meet the supply chain requirements of major retailers such as Walmart, Home Depot, Lowe's and Dick's Sporting Goods.",
        ],
      },
    ],
  },
  {
    slug: "it-solutions",
    name: "IT Solutions",
    title: "IT solutions",
    description: "Custom software, ERP implementation, websites, IT advisory and technical support from DNI.",
    intro: ["Software, ERP and IT support for businesses that want one accountable team."],
    image: img("it-team.jpg", "Engineers reviewing work together on a laptop"),
    services: [
      { slug: "software-development", name: "Software development", summary: "Custom software and mobile apps.", body: ["We build custom software and mobile apps around the way your business works. Instead of changing your process to suit a ready-made product, you get screens, reports and approvals that match how your team already operates.", "We start by understanding your daily tasks, then design, build and test in stages so you can see progress and give feedback early. After launch we train your team and keep the software maintained as your needs change."], image: img("software.jpg", "Hands typing code on a laptop") },
      { slug: "erp-implementation", name: "ERP implementation", summary: "Accounts, stock, sales and staff in one system.", body: ["We set up business software that brings accounts, stock, sales and staff into one system. Information is entered once and shared across departments, which cuts duplicate work and the errors that come with it.", "We study your current processes, configure the modules you need, move your existing data across and train your staff. You get up to date reports to make decisions with, and support once the system is live."], image: img("erp.jpg", "Business charts on a desk beside a laptop and notebook") },
      { slug: "digital-platforms", name: "Digital platforms", summary: "Websites, online portals and online stores.", body: ["We build websites, online portals and online stores that work well on phones and computers. Whether you want to present your company, give customers and suppliers their own login, or sell products online, we design it around what your visitors need to do.", "We agree the pages and features with you, design and build them, and review each stage together. You can manage your own content, and we help with launch, updates and ongoing maintenance."], image: img("platforms.jpg", "Two monitors showing website designs on a desk") },
      { slug: "it-advisory", name: "IT advisory", summary: "Advice on choosing the right technology.", body: ["We advise you on choosing the right technology before you spend on it. A clear view of your needs, budget and current systems helps you avoid buying tools that do not fit or paying for features you will never use.", "We compare the suitable options, explain the trade-offs in plain language and recommend a practical order of work. If you wish, we stay with you through vendor selection and setup."], image: img("advisory.jpg", "Team discussing printed charts around a table") },
      { slug: "technical-support", name: "Technical support", summary: "Ongoing help and maintenance.", body: ["We provide ongoing help and maintenance for your systems, so problems do not hold up your daily work. You have one contact for questions, faults and changes.", "We get to know your software and setup, fix issues as they are reported and carry out routine updates and checks. We also point out small problems and improvements before they become bigger ones."], image: img("support.jpg", "Support team wearing headsets") },
    ],
  },
];

export const getGroup = (slug: string) => groups.find((g) => g.slug === slug);
