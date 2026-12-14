// Extra copy for each service page: when to use it, how it runs, and what the client gets.
export type Detail = { when: string[]; steps: string[]; receive: string[] };

export const details: Record<string, Detail> = {
  "pre-production-inspection": {
    when: ["You are placing a first order with a supplier", "Your product depends on specific materials or components", "An earlier order had material or component problems"],
    steps: ["Share your purchase order, specifications and approved sample", "We agree the checklist and visit date with you and the factory", "The inspector checks materials, components and production readiness", "We send the report so you can decide whether production should start"],
    receive: ["Findings on raw materials and components", "Photos from the factory floor", "Points to correct before production begins"],
  },
  "during-production-inspection": {
    when: ["Production runs over a long period", "Your shipment date is strict", "Pre-production checks found issues to follow up"],
    steps: ["Share your specifications and production schedule", "We visit while production is underway", "The inspector checks semi-finished and finished units and the line itself", "We report defects early so the factory can correct them"],
    receive: ["Defects found, with photos", "Production progress against schedule", "Corrective actions for the factory"],
  },
  "pre-shipment-inspection": {
    when: ["Before paying the balance to your supplier", "Before goods leave the factory", "Your letter of credit or purchase order requires an inspection"],
    steps: ["Book once production is nearly complete", "At least 80% of the order is packed when we visit", "Cartons are picked at random and samples checked to AQL limits", "You approve shipment, or ask for rework, based on the report"],
    receive: ["Quantity and packing check", "Workmanship, function and measurement findings", "Labelling and marking check", "Overall result with photos"],
  },
  "container-loading-supervision": {
    when: ["You need proof that the full quantity was loaded", "Your goods are fragile or easily damaged", "You have had short shipments or transit damage before"],
    steps: ["Share the packing list and loading date", "The inspector checks the empty container", "Cartons are counted and handling is watched during loading", "The container is closed and the seal number recorded"],
    receive: ["Container condition before and after closure", "Loaded carton count", "Seal number and loading photos"],
  },
  "product-testing": {
    when: ["Your market requires proof of safety or compliance", "You are changing material or supplier", "A retailer or buyer asks for a test report"],
    steps: ["Tell us the product and the market you sell into", "We confirm the applicable standards and the samples needed", "Samples are tested at an associated laboratory", "We send the results and explain any failures"],
    receive: ["Laboratory test report", "Pass or fail against each requirement tested", "A single point of contact for follow-up"],
  },
  "sorting-and-rework": {
    when: ["An inspection has failed", "Defective goods reached your warehouse", "A shipment must be recovered without missing your deadline"],
    steps: ["Describe the defect and the quantity affected", "We agree the sorting criteria and the site", "Our team separates good units from faulty ones and reworks where possible", "We report the outcome with photos"],
    receive: ["Counts of good, reworked and rejected units", "Service report with detailed photos", "Report on our form or yours"],
  },
  "factory-and-supplier-audits": {
    when: ["You are selecting a new vendor", "You want to shorten your vendor list", "A current supplier has repeated quality or delivery problems", "A large order needs confidence in the factory first"],
    steps: ["Tell us the supplier, your product and what worries you", "We agree the audit scope and date with you and the factory", "Our auditor visits, reviews records and walks the production floor", "We report strengths, weaknesses and the improvements needed", "We can follow up to confirm corrective actions"],
    receive: ["Factory profile and capacity overview", "Findings for each area of the evaluation", "Photos taken on site", "A list of improvement actions"],
  },
  "reduced-audit": {
    when: ["You need a quick first look at a factory", "The order is small or budget is limited", "You are screening several suppliers"],
    steps: ["Share the supplier details and your product", "The auditor visits the factory", "Core areas such as process, capacity, warehousing and training are reviewed", "You decide whether to proceed or order a full audit"],
    receive: ["Summary of the factory and its capacity", "Main observations with photos", "Advice on whether deeper checks are needed"],
  },
  "technical-audits": {
    when: ["A certification body requires verification", "Safety or performance claims need checking", "A customer complaint needs to be verified"],
    steps: ["Identify the certification scheme and its rules", "Agree the tests, samples and instruments to be checked", "The auditor verifies on site against those rules", "We report results and any non-conformities"],
    receive: ["Test and verification findings", "Instrument calibration check results", "Non-conformities to correct"],
  },
  "iso-and-international-standard-audits": {
    when: ["Your buyer asks for standard or social compliance", "A surveillance or renewal audit is coming", "You want to confirm a supplier still conforms"],
    steps: ["Choose the standards that apply", "We plan the audit and request documents in advance", "The auditor checks records, interviews staff and observes work", "Findings are reviewed with site management and reported"],
    receive: ["Conformity findings clause by clause", "Non-conformities with evidence", "Corrective action recommendations"],
  },
  "manufacturing-capability-audit": {
    when: ["Your product needs particular machinery or skills", "You plan to raise order volume", "You are moving production to a new factory"],
    steps: ["Share your product specification and expected volume", "The auditor visits the workshop and production line", "Machinery, skills, materials and techniques are assessed", "We report whether the factory can make your product"],
    receive: ["Line and machinery overview", "Capacity and skill observations", "Risks to quality or delivery"],
  },
  "manufacturing-schedule-control": {
    when: ["Delivery dates cannot slip", "A supplier has been late before", "Your order is large or made in stages"],
    steps: ["Share your delivery requirements and the factory's plan", "We supervise progress on site", "Delays and bottlenecks are flagged as they appear", "Recovery actions are followed up with the factory"],
    receive: ["Progress against plan", "Delay risks and their causes", "Audit report with photos"],
  },
  "safety-policy-audit": {
    when: ["Your brand or retailer requires social compliance", "You want to reduce reputation and legal risk", "Workplace safety at a supplier is in doubt"],
    steps: ["Agree the standard and your own requirements", "The auditor inspects the premises and reviews policies and records", "Workers and management are interviewed", "Findings and priority actions are reported"],
    receive: ["Health, safety and environment findings", "Labour law compliance observations", "Prioritised corrective actions"],
  },
  "quality-control-capability-audit": {
    when: ["Defects keep recurring", "You rely on the supplier's own quality checks", "You are qualifying a supplier for a long-term contract"],
    steps: ["Agree your requirements or the ISO 9000 standard as the basis", "The auditor reviews quality documents and records", "Incoming, in-process and final checks are observed", "Gaps and improvements are reported"],
    receive: ["Assessment of the quality management system", "Weak control points", "Recommended improvements"],
  },
  "environmental-management-audit": {
    when: ["Your buyers ask about environmental performance", "You are preparing for ISO 14001", "Waste or emissions at a supplier are a concern"],
    steps: ["Agree the scope and requirements", "The auditor reviews processes, permits and records", "Environmental effects of products and processes are evaluated", "We suggest improvements and issue the report"],
    receive: ["Environmental findings", "Conformity gaps", "Improvement suggestions"],
  },
  "iso-iec-assessment": {
    when: ["You are planning to apply for certification", "You do not know how far your system is from the standard", "A customer asks for a certification roadmap"],
    steps: ["Choose the target ISO or IEC standard", "We review your documents and current practice", "Gaps, risks and strengths are identified", "We agree the actions needed before certification"],
    receive: ["Gap analysis", "Priority action list", "Suggested route to certification"],
  },
  "iso-documentation": {
    when: ["You are building a management system for the first time", "Your manuals are outdated or unused", "An audit found documentation gaps"],
    steps: ["We learn how your business actually works", "Manuals, procedures and record formats are drafted", "Your team reviews them", "We revise and hand over for use"],
    receive: ["Quality or system manual", "Procedures and work instructions", "Record and form templates"],
  },
  "iso-training": {
    when: ["Staff are new to the standard", "You need your own internal auditors", "A certification audit is approaching"],
    steps: ["Agree the standard and who will attend", "Training is planned around your processes", "Sessions cover requirements and internal audit practice", "Teams apply it to their own departments"],
    receive: ["Training on the standard's requirements", "Internal audit practice", "Staff ready to maintain the system"],
  },
  "certification-support": {
    when: ["You want guidance from gap to certificate", "Your team has limited time or experience", "Retailers require certification before ordering"],
    steps: ["Assess where you stand", "Prepare documents and train your staff", "Carry out internal audits and close findings", "Support you through the certification body's audit"],
    receive: ["A clear plan with responsibilities", "Internal audit reports", "Guidance on closing non-conformities"],
  },
  "software-development": {
    when: ["Off-the-shelf software does not fit your process", "Work is tracked in spreadsheets and messages", "Your staff or customers need a mobile app"],
    steps: ["We learn your process and goals", "We agree features and priorities", "We design, build and test in stages with your feedback", "We launch, train your team and support it"],
    receive: ["Software built around your workflow", "User guidance for your team", "Maintenance after launch"],
  },
  "erp-implementation": {
    when: ["Accounts, stock and sales live in separate tools", "Reports take too long to prepare", "Your business has outgrown manual records"],
    steps: ["Map your current processes", "Choose and configure the modules you need", "Move your data and test it", "Train staff and go live"],
    receive: ["A configured system", "Your data moved across", "Staff training and support"],
  },
  "digital-platforms": {
    when: ["You need a new or better website", "Customers or suppliers need an online portal", "You want to sell online"],
    steps: ["Understand your audience and goals", "Agree pages, features and design", "Build and review with you", "Launch and maintain"],
    receive: ["A site that works on phones and computers", "A way to manage your content", "Ongoing support"],
  },
  "it-advisory": {
    when: ["You are about to invest in new systems", "Vendors give conflicting advice", "Current technology is holding you back"],
    steps: ["Review your needs, budget and current setup", "Compare suitable options", "Recommend an approach and order of work", "Help you carry it out if you wish"],
    receive: ["A plain-language recommendation", "Options with trade-offs", "A practical roadmap"],
  },
  "technical-support": {
    when: ["You have no in-house IT person", "Problems interrupt daily work", "Systems need regular updates and care"],
    steps: ["We learn your systems", "Agree how you report problems", "We fix issues and carry out maintenance", "We suggest improvements over time"],
    receive: ["One contact for IT problems", "Maintenance of your systems", "Advice before small faults grow"],
  },
};
