const newImage = (file) => `/new%20images/${file}`;
const productImage = (file) => `/media/products/product-page-images/${file}`;
const profileProductImage = (file) => `/media/pdf-profile-products/${file}`;
const brochurePdf = (file) => `/brochures/${file}`;

export const quoteButtonLabel = "Get a Quote";

const brochureFiles = {
  electronicEcoToilet: brochurePdf("smart-buddy-electronic-eco-toilet.pdf"),
  bioDigester: brochurePdf("smart-buddy-bio-digester.pdf"),
  organicWasteComposter: brochurePdf("smart-buddy-organic-waste-composter.pdf"),
  petBottleShredder: brochurePdf("smart-buddy-pet-bottle-shredder-rvm.pdf"),
  ticketKiosk: brochurePdf("ticket-kiosk.pdf"),
  healthKiosk: brochurePdf("health-kiosk.pdf"),
  waterAtmKiosk: brochurePdf("water-atm-kiosk.pdf"),
  printingKiosk: brochurePdf("printing-kiosk.pdf"),
  foodKiosk: brochurePdf("food-kiosk.pdf"),
  computerKiosk: brochurePdf("computer-kiosk.pdf"),
  sanitaryVendingMachine: brochurePdf("sanitary-vending-machine.pdf"),
  foodVendingMachine: brochurePdf("food-vending-machine.pdf"),
  steelPortaCabin: brochurePdf("steel-porta-cabin.pdf"),
  trafficPoliceBooths: brochurePdf("traffic-police-booths.pdf"),
  portableToilet: brochurePdf("smart-buddy-portable-frp-toilet.pdf"),
  modularToilet: brochurePdf("modular-toilet.pdf"),
  solidWasteComposter: brochurePdf("composter-solid-waste.pdf"),
  platformTrolley: brochurePdf("platform-trolley.pdf"),
  stainlessSteelShelfRack: brochurePdf("ss-shelf-rack.pdf"),
  kitchenStorageRacks: brochurePdf("kitchen-storage-racks.pdf"),
  heavyDutyStorageRacks: brochurePdf("heavy-duty-storage-racks.pdf"),
  doughKneader: brochurePdf("dough-kneader.pdf"),
  attaChakki: brochurePdf("atta-chakki.pdf"),
  vegetableCutter: brochurePdf("vegetable-cutter.pdf"),
  pulverizer: brochurePdf("pulverizer.pdf"),
};

const electronicEcoToilet = {
  slug: "electronic-eco-toilet",
  title: "Smart Buddy E2T Electronic Eco Toilet",
  searchTitle: "Electronic Eco Toilet Manufacturer in Nashik",
  searchDescription: "Explore Smart Buddy E2T public toilet automation, entry controls, IoT monitoring and SMS alerts. Compare models for municipal sites across Maharashtra.",
  navLabel: "Electronic ECO Toilet",
  subtitle: "Maintainable public toilet with automatic cleaning",
  summary:
    "Aarya Innovtech builds Smart Buddy E2T electronic eco toilets in Nashik, Maharashtra. A park can offer push-button entry, while a transport terminal can use tokens. Both can automate routine cleaning.",
  image: "/imagesss/toilet 1.jpeg",
  imageAlt: "Electronic ECO Toilet",
  galleryImages: [
    { src: "/imagesss/toilet 1.jpeg", alt: "Electronic ECO Toilet - Image 1" },
    { src: "/imagesss/toilet 2.jpeg", alt: "Electronic ECO Toilet - Image 2" },
    { src: "/imagesss/toilet 4.jpeg", alt: "Electronic ECO Toilet - Image 4" },
    { src: "/imagesss/toilet 5.jpeg", alt: "Electronic ECO Toilet - Image 5" },
    { src: "/imagesss/toilet 6.jpeg", alt: "Electronic ECO Toilet - Image 6" },
  ],
  heroPoints: [
    "Automatic flushing and pre-flush",
    "Floor and wall pressurized cleaning",
    "Power and water backup options",
    "Coin, smart-card, or push-button entry",
    "Women-friendly vending and incinerator options",
  ],
  infoCards: [
    {
      type: "features",
      title: "How public toilet automation works",
      text: "Visitors enter using the access method you select. The toilet handles pre-flushing and automatic flushing. Pressurised jets clean the floor and walls. Water and power backup options help site managers plan for interruptions.",
    },
    {
      type: "applications",
      title: "Smart toilet technology in Maharashtra",
      text: "An IoT smart toilet can send SMS alerts to the team responsible for the site. Before choosing a model, check which events it can report and what connection it needs. For a group of sites, assign someone to receive each alert and arrange a visit.",
    },
    {
      type: "benefits",
      title: "Smart toilets for Smart City projects in Maharashtra",
      text: "A municipal team planning several sites can specify a different entry method for each location. List the expected peak use, water availability and power supply for each location. If two sites share a maintenance crew, decide which person will respond to alerts during each shift.",
    },
    {
      type: "customization",
      title: "Choosing smart sanitation technology in Nashik",
      text: [
        "When planning an eco-smart sanitation system in Nashik, check the water needed for each cleaning cycle and where wastewater will go. Ask for model-specific figures and discuss ",
        { slug: "bio-digester", label: "on-site wastewater treatment" },
        " where a sewer connection is unavailable.",
      ],
    },
  ],
  specifications: [
    { label: "Toilet Model", value: "SB-E2T-MDL1 - Push button" },
    { label: "Toilet Model", value: "SB-E2T-MDL2/3 - Token/Coin" },
    { label: "Toilet Model", value: "SB-E2T-MDL4/5 - Smart Card & Coin" },
    { label: "Urinal Model", value: "SB-CU-M - Male Community Urinals" },
    { label: "Urinal Model", value: "SB-CU-F - Female Community Urinals" },
    { label: "Interior", value: "Stainless steel interiors 304" },
    { label: "Exterior", value: "ACP panel exterior" },
    { label: "Wall Construction", value: "3 layer wall construction" },
    { label: "Water Tank", value: "Overhead water tank for 500 liter daily need" },
    { label: "Backup", value: "UPS battery backup for almost a week" },
    { label: "Monitoring", value: "GSM / GPRS technology through web-enabled platform" },
  ],
  technicalDetails: [
    "Self-cleaning mechanism flushes automatically even if the user forgets.",
    "Floor and wall cleaner functions automatically after four to ten visits.",
    "Fans and lights operate only when the toilet is in use.",
    "Toilet disables new entry when backup power or water gets depleted.",
    "Tamper-proof, corrosion-free, rugged and long-lasting structure.",
    "24X7 surveillance with voice assistance and anti-theft alarm.",
    "Supports integration of renewable energy and revenue generation model.",
  ],
  brochureUrl: brochureFiles.electronicEcoToilet,
  brochureFilename: "Smart_Buddy_Electronic_ECO_Toilet.pdf",
  downloads: [
    {
      label: "Electronic ECO Toilet brochure",
      url: brochureFiles.electronicEcoToilet,
      filename: "Smart_Buddy_Electronic_ECO_Toilet.pdf",
    },
  ],
  quoteText: "Share your installation location and access type for the right E2T model.",
};

const bioDigester = {
  slug: "bio-digester",
  title: "Bio-Digester",
  searchTitle: "Bio-Digester Tank Manufacturer in Nashik",
  searchDescription: "Explore an anaerobic bio-digester system for toilet wastewater. Compare tank locations and share your site details with Aarya Innovtech in Nashik.",
  navLabel: "Bio-Digester",
  subtitle: "On-site treatment for sites without a sewer connection",
  summary:
    "Aarya Innovtech supplies bio-digester tanks for public toilets and modular sanitation blocks. For a site without a sewer connection, the tank provides a way to treat toilet wastewater close to where it is generated.",
  image: profileProductImage("bio-digester-tank.jpg"),
  imageAlt: "Bio-Digester tank system",
  galleryImages: [
    { src: profileProductImage("bio-digester-tank.jpg"), alt: "Bio-Digester tank from company profile" },
  ],
  heroPoints: [
    "Anaerobic treatment close to the toilet block",
    "Above-ground or below-ground tank",
    "Tank sizing based on daily visits and peak use",
    "Access for inspection",
    "Outlet planning based on water quality and local requirements",
  ],
  infoCards: [
    {
      type: "features",
      title: "How a bio-digester treats toilet wastewater",
      text: "The toilet outlet connects to a tank where microorganisms break down organic matter in the absence of oxygen. This process is called anaerobic digestion. The site plan must also account for what happens to the liquid leaving the tank.",
    },
    {
      type: "applications",
      title: "Above-ground or below-ground installation?",
      text: "The tank can sit above or below ground. The position of the toilet outlet, available space and access for inspection all affect the choice. A drawing that shows the cubicles, pipe route and proposed tank position helps the project team assess both options.",
    },
    {
      type: "benefits",
      title: "What size tank does a public toilet need?",
      text: [
        "Two toilet blocks with the same number of cubicles can have different daily loads. Send the estimated number of visits per day, peak usage and flushing arrangement with your enquiry for a ",
        { slug: "modular-toilet", label: "modular toilet block" },
        " or ",
        { slug: "electronic-eco-toilet", label: "electronic public toilet" },
        ".",
      ],
    },
    {
      type: "customization",
      title: "Can the treated water be reused?",
      text: "Any proposed reuse depends on water quality, test results and local requirements. Ask for the relevant treatment data before specifying an outlet or reuse arrangement.",
    },
  ],
  specifications: [
    { label: "Technology", value: "Anaerobic bio-digestion" },
    { label: "Bacteria Formulation", value: "Anaerobic Microbial Inoculum (AMI or DRDO bacteria)" },
    { label: "Tank", value: "Bio-Digester Tank (BDT)" },
    { label: "Installation", value: "Above ground or below ground" },
  ],
  technicalDetails: [
    "Microorganisms break down organic matter in the absence of oxygen.",
    "Assess the outlet arrangement against water quality, test results and local requirements.",
  ],
  brochureUrl: brochureFiles.bioDigester,
  brochureFilename: "Smart_Buddy_Bio-Digester.pdf",
  downloads: [
    {
      label: "Bio-Digester brochure",
      url: brochureFiles.bioDigester,
      filename: "Smart_Buddy_Bio-Digester.pdf",
    },
  ],
  quoteText: "Share the toilet count and site condition for the right Bio-Digester setup.",
};

const organicWasteComposter = {
  slug: "organic-waste-composter",
  title: "Automatic Organic Waste Composter",
  searchTitle: "Organic Waste Composter Manufacturer in Nashik",
  searchDescription: "Compare industrial composting equipment in Nashik for canteens and food waste. See Smart Buddy models from 25 to 2,000 kg per day and request a quote.",
  navLabel: "Organic Waste Composter",
  subtitle: "Smart Buddy Green Waste Reprocessor",
  summary:
    "Aarya Innovtech manufactures the Smart Buddy Green Waste Reprocessor in Nashik, Maharashtra. This automatic organic waste composter helps factories, hotels and institutional kitchens process food waste where they generate it.",
  image: profileProductImage("organic-waste-composter.jpg"),
  imageAlt: "Green Waste Reprocessor machine",
  galleryImages: [
    { src: profileProductImage("organic-waste-composter.jpg"), alt: "Green Waste Reprocessor machine from company profile" },
  ],
  heroPoints: [
    "Automatic shredding and mixing",
    "In-built temperature management",
    "Stainless steel or epoxy-coated mild steel construction",
    "Compact design for on-site processing",
    "Models from 25 to 2,000 kg per day",
  ],
  infoCards: [
    {
      type: "features",
      title: "Industrial composting equipment in Nashik",
      text: "A factory canteen may serve several shifts, with most food waste arriving after lunch. Record the weight after each shift and the total for the day. The daily total helps you compare capacities, while the delivery schedule helps you plan loading and storage.",
    },
    {
      type: "applications",
      title: "How do I compare models?",
      text: "The range runs from 25 to 2,000 kg per day. For a canteen generating 80 kg of food waste on an ordinary day, the AI-50 is below the daily requirement. The AI-100 is a starting point for comparison. If peak days regularly exceed 100 kg, include the AI-150 in your review.",
    },
    {
      type: "benefits",
      title: "What should I include in a factory enquiry?",
      text: "Send the average and peak daily weights, food waste types, available floor space and power supply. Ask for the proposed model’s dimensions, connected electrical load and cleaning schedule. Stainless steel and coated mild steel options are available.",
    },
    {
      type: "customization",
      title: "Does the same equipment suit a mixed collection site?",
      text: [
        "For a housing society or ward handling several waste streams, start with our ",
        { slug: "solid-waste-composter", label: "guide to segregated wet waste" },
        " and identify the organic fraction before comparing capacities.",
      ],
    },
  ],
  modelCapacities: [
    { model: "AI-25", capacity: 25 },
    { model: "AI-50", capacity: 50 },
    { model: "AI-100", capacity: 100 },
    { model: "AI-150", capacity: 150 },
    { model: "AI-250", capacity: 250 },
    { model: "AI-350", capacity: 350 },
    { model: "AI-500", capacity: 500 },
    { model: "AI-750", capacity: 750 },
    { model: "AI-1000", capacity: 1000 },
    { model: "AI-1500", capacity: 1500 },
    { model: "AI-2000", capacity: 2000 },
  ],
  technicalDetails: [
    "Geared motor supports mixing and churning.",
    "High-speed motor crushes waste material.",
    "Converts biodegradable waste into compost.",
    "Stainless steel or mild steel with epoxy coating fabrication.",
    "Compact, safe and easy to operate.",
  ],
  brochureUrl: brochureFiles.organicWasteComposter,
  brochureFilename: "Smart_Buddy_Green_Waste_Reprocessor.pdf",
  downloads: [
    {
      label: "Green Waste Reprocessor brochure",
      url: brochureFiles.organicWasteComposter,
      filename: "Smart_Buddy_Green_Waste_Reprocessor.pdf",
    },
  ],
  quoteText: "Share your daily organic waste quantity to select the right AOWC model.",
};

const petBottleShredder = {
  slug: "pet-bottle-shredder",
  title: "PET Bottle Shredder",
  searchTitle: "PET Bottle Shredder & Reverse Vending Machine in Nashik",
  appendBrand: false,
  searchDescription: "Compare PET bottle shredding, container checks and reward options on Aarya Innovtech’s reverse vending machine. Request a quote for your location.",
  navLabel: "PET Bottle Shredder",
  subtitle: "Container checks and optional rewards for bottle returns",
  summary:
    "Aarya Innovtech is a reverse vending machine manufacturer in Nashik, Maharashtra. Our machines combine a PET bottle shredder with a public collection point. A touchscreen guides visitors through the return process.",
  image: profileProductImage("pet-bottle-shredder-rvm.jpg"),
  imageAlt: "PET Bottle Shredder",
  galleryImages: [
    { src: profileProductImage("pet-bottle-shredder-rvm.jpg"), alt: "PET Bottle Shredder product image" },
  ],
  heroPoints: [
    "Suitable for PET bottles, aluminium cans and Tetra Pak",
    "Object verification system",
    "21 inch user interactive touch screen",
    "Optional e-wallet cashback for eligible returns",
    "IoT integration and remote tracking options",
  ],
  infoCards: [
    {
      type: "features",
      title: "How does an RVM differ from a shredder?",
      text: "A shredder cuts bottles into smaller pieces for collection. A reverse vending machine, or RVM, also manages the interaction with the person returning a container. It can check the item, record activity and offer a reward where the operator has enabled one.",
    },
    {
      type: "applications",
      title: "How does a bottle return work?",
      items: [
        "The visitor follows the touchscreen instructions and inserts an empty container.",
        "The machine checks the item against the materials it accepts.",
        "The unit shreds accepted PET bottles. Operators can offer e-wallet cashback for eligible returns.",
      ],
    },
    {
      type: "benefits",
      title: "Which containers can the machine accept?",
      text: "The range covers PET bottles, aluminium cans and beverage cartons. Confirm the container types and sizes for the proposed unit before choosing signage for your collection point.",
    },
    {
      type: "customization",
      title: "Planning a collection point",
      text: "For a bus stand, shopping centre or railway station, share the expected number of returns per day, the collection schedule and whether your team needs remote tracking. Ask about the space and power needed for the selected configuration.",
      detail: {
        title: "Shredder Build",
        text: "Two counter rotating shafts, mild steel body, and hardened special alloy steel cutter.",
      },
    },
  ],
  specifications: [
    { label: "Waste Type", value: "PET bottle, aluminium cans and Tetra Pak" },
    { label: "Body Material", value: "Mild Steel" },
    { label: "Cutter Material", value: "Hardened Special Alloy Steel" },
    { label: "Touch Screen", value: "21 inch user interactive touch screen" },
    { label: "Controls", value: "App based / cloud controlling" },
    { label: "Tracking", value: "24X7 live machine tracking" },
  ],
  technicalDetails: [
    "Material is grabbed between two counter rotating shafts.",
    "Door-open cut off switch is included as a safety feature.",
    "Motor trips off if the waste loading lid is open.",
    "Short circuit protection is included.",
    "Reverse vending can return money or other incentives to the recycler.",
  ],
  brochureUrl: brochureFiles.petBottleShredder,
  brochureFilename: "Smart_Buddy_PET_Bottle_Shredder_RVM.pdf",
  downloads: [
    {
      label: "PET Bottle Shredder brochure",
      url: brochureFiles.petBottleShredder,
      filename: "Smart_Buddy_PET_Bottle_Shredder_RVM.pdf",
    },
  ],
  quoteText: "Share the installation location and expected bottle collection volume.",
};

const ticketKiosk = {
  slug: "ticket-kiosk",
  searchTitle: "Ticket Kiosk for Self-Service Ticketing",
  searchDescription: "Let visitors buy and print tickets at a Smart Buddy kiosk. Compare thermal printer sizes, QR validation and UPI or card payment options for your venue.",
  title: "Ticket Kiosk",
  navLabel: "Ticket Kiosk",
  subtitle: "Automated self-service ticketing and transit pass dispensing station",
  summary:
    "Visitors can select a ticket on the Smart Buddy touchscreen, pay by UPI or card and collect a printed ticket. At stations, monuments and amusement parks, the kiosk can also scan a QR code or barcode from an existing booking.",
  image: "/imagesss/ticket kisok.jpeg",
  imageAlt: "Ticket Kiosk",
  galleryImages: [{ src: "/imagesss/ticket kisok.jpeg", alt: "Ticket Kiosk" }],
  heroPoints: [
    "High-speed 80mm/112mm thermal ticket printer with auto-cutter",
    "19\" / 21.5\" Full HD industrial touchscreen with toughened glass",
    "Multi-mode payments: UPI QR code, card POS, and cash/coin options",
    "1D/2D Barcode & QR scanner for ticket validation and mobile passes",
    "Vandal-resistant CRCA steel cabinet with epoxy powder coating",
  ],
  infoCards: [
    { type: "features", title: "Ticket printing or visitor check-in?", text: ["Choose an 80 mm or 112 mm thermal printer to match your ticket format. For visitor registration, see the ", { slug: "computer-kiosk", label: "self-service computer kiosk" }, "."] },
    { type: "applications", title: "Applications", text: "Metro stations, bus terminals, railway stations, monuments, and theme parks." },
    { type: "benefits", title: "Payment Flexibility", text: "Accepts UPI Dynamic QR, debit/credit cards, and optional cash/coin acceptors." },
    { type: "customization", title: "Cloud Telemetry", text: "Live remote monitoring of machine health, ticket stock, and revenue analytics." },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-TK-200 / SB-TK-400" },
    { label: "Enclosure", value: "1.6mm - 2.0mm Heavy Duty CRCA Steel with Epoxy Powder Coating" },
    { label: "Display", value: "19\" / 21.5\" Full HD IPS (1920x1080) 10-Point PCAP Multi-Touch" },
    { label: "Computing Unit", value: "Intel Core i3/i5 Industrial PC / ARM Quad-Core Android Motherboard" },
    { label: "Operating System", value: "Windows 10/11 IoT Enterprise or Android 11+ Embedded" },
    { label: "Printer", value: "High-Speed 80mm/112mm Direct Thermal Printer with Auto-Cutter" },
    { label: "Scanner", value: "Omnidirectional 2D QR / Barcode Optical Scanner" },
    { label: "Payment Modes", value: "Dynamic UPI QR Display, EMV Certified POS Terminal, Cash Acceptor" },
    { label: "Connectivity", value: "Gigabit Ethernet, Dual-Band Wi-Fi 802.11ac, 4G LTE Modem" },
    { label: "Power & Backup", value: "220-240V AC, 50Hz with In-Built UPS Power Backup (2-4 hours)" },
  ],
  technicalDetails: [
    "Industrial-grade thermal paper roll mechanism holds large rolls up to 200mm diameter for 2000+ tickets.",
    "Vandal-resistant toughened safety glass with IK08 impact resistance protects the touch display.",
    "Optically isolated industrial I/O controller prevents electrical surges from affecting internal logic.",
    "Integrated cooling fan system with dust filtration ensures 24/7 operating stability.",
    "REST API and Webhook integration capabilities for seamless connectivity with central ticketing databases.",
  ],
  brochureUrl: brochureFiles.ticketKiosk,
  brochureFilename: "ticket-kiosk.pdf",
  downloads: [
    {
      label: "Ticket Kiosk brochure",
      url: brochureFiles.ticketKiosk,
      filename: "ticket-kiosk.pdf",
    },
  ],
  quoteText: "Share your ticketing requirements and site details for the right Ticket Kiosk model.",
};

const healthKiosk = {
  slug: "health-kiosk",
  searchTitle: "Health Kiosk for Screening and Telemedicine",
  searchDescription: "Explore the Smart Buddy health kiosk for clinics and public facilities. Review the screening equipment, video consultation setup and digital report options.",
  title: "Health Kiosk",
  navLabel: "Health Kiosk",
  subtitle: "Automated public health screening, vital signs and telemedicine station",
  summary:
    "The Smart Buddy Health Kiosk guides visitors through a series of measurements and provides a printed or digital report. Clinics and primary health centres can also use the camera and microphone for video consultations.",
  image: "/imagesss/health kiosk.jpeg",
  imageAlt: "Health Kiosk",
  galleryImages: [
    { src: "/imagesss/health kiosk.jpeg", alt: "Health Kiosk" },
    { src: "/imagesss/health kiosk 2.jpeg", alt: "Health Kiosk 2" },
  ],
  heroPoints: [
    "Automated checkup for Blood Pressure, SpO2, Pulse, BMI & Body Temperature",
    "Digital sensors and a built-in printer for a paper record of the readings",
    "Integrated Telemedicine consultation kit with HD camera and microphone",
    "Digital reports delivered instantly via WhatsApp, SMS, and secure cloud link",
    "Multilingual voice guidance for each step of the checkup",
  ],
  infoCards: [
    { type: "features", title: "What does the kiosk measure?", text: "The station records blood pressure, pulse, oxygen saturation and temperature. It also calculates body mass index from height and weight." },
    { type: "applications", title: "Where It Can Be Installed", text: "Corporate campuses, primary healthcare centers (PHC), clinics, transit hubs, and gyms." },
    { type: "benefits", title: "Tele-Consultation Ready", text: "Connects patients directly to doctors via live video call with real-time vitals transmission." },
    { type: "customization", title: "Planning your installation", text: "For video consultations, choose a spot where visitors can speak privately. Confirm connectivity and how visitors will receive their reports." },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-HK-500 Telehealth Diagnostic Station" },
    { label: "Enclosure", value: "Ergonomic CRCA Steel with Medical-Grade Antibacterial Coating" },
    { label: "Display", value: "21.5\" / 32\" Full HD IPS Capacitive Touchscreen with Audio Guidance" },
    { label: "Standard Vitals", value: "NIBP (Blood Pressure), Pulse Oximetry (SpO2), Infrared Temp, Digital BMI" },
    { label: "Advanced Sensors", value: "Optional 6/12-Lead ECG, Blood Glucose, Lipid Profile, Rapid Urine Analyzer" },
    { label: "Report Delivery", value: "In-Built Thermal Printer + WhatsApp/SMS Cloud Link + Email" },
    { label: "Telehealth Hardware", value: "1080p HD Wide-Angle Camera, Noise-Cancelling Mic, Stereo Speakers" },
    { label: "Computing Unit", value: "Intel Core i5 Industrial Motherboard, 16GB RAM, 256GB SSD, Windows 11" },
    { label: "Security & Cloud", value: "HIPAA Compliant Architecture, 256-bit AES Encryption, Biometric / OTP Login" },
    { label: "Power & Backup", value: "230V AC, 50Hz with 4-Hour In-Built Online UPS Backup" },
  ],
  technicalDetails: [
    "Self-guided interactive UI walks users through arm-cuff placement and sensor touch with multi-lingual audio cues.",
    "Non-invasive infrared temporal temperature sensor delivers accurate core temperature in under 2 seconds.",
    "Integrated ultrasonic height sensor and multi-point load-cell scale compute Body Mass Index (BMI) automatically.",
    "Secure doctor-portal integration allows physicians to view live patient telemetry and write digital prescriptions.",
    "All diagnostic data is encrypted end-to-end conforming to ISO 27001 data security guidelines.",
  ],
  brochureUrl: brochureFiles.healthKiosk,
  brochureFilename: "health-kiosk.pdf",
  downloads: [
    {
      label: "Health Kiosk brochure",
      url: brochureFiles.healthKiosk,
      filename: "health-kiosk.pdf",
    },
  ],
  quoteText: "Share your healthcare screening requirements to customize the Health Kiosk diagnostic package.",
};

const waterAtmKiosk = {
  slug: "water-atm-kiosk",
  searchTitle: "Water ATM Kiosk for Drinking Water",
  searchDescription: "Compare Smart Buddy drinking water kiosks for bus depots, stations and parks. Choose water capacity, refill sizes and coin, smart card or UPI payments.",
  title: "Water ATM Kiosk",
  navLabel: "Water ATM Kiosk",
  subtitle: "Automated 24/7 safe drinking water dispenser with multi-stage RO & smart payments",
  summary:
    "The Smart Buddy Water ATM is a drinking water kiosk for stations, bus depots and public parks. Visitors can pay by coin, smart card or UPI to fill a cup, bottle or jar. The kiosk uses reverse osmosis and UV treatment and measures the volume of each refill.",
  image: "/imagesss/Water Atm kiosk.png",
  imageAlt: "Water ATM Kiosk",
  galleryImages: [{ src: "/imagesss/Water Atm kiosk.png", alt: "Water ATM Kiosk" }],
  heroPoints: [
    "Multi-stage industrial purification: Sand filter, Carbon, RO Membrane & UV Chamber",
    "Smart multi-payment support: Multi-coin acceptor, RFID Smart Card tap & UPI QR code",
    "Food-grade Stainless Steel (SS 304) dispensing chamber and anti-bacterial nozzles",
    "Programmable dispensing: 250ml cup, 1L bottle, 5L can, and 20L jar filling options",
    "GSM/GPRS IoT cloud controller reporting real-time TDS, water volume, and daily revenue",
  ],
  infoCards: [
    { type: "features", title: "How much water does your site need?", text: "Estimate how many cups, bottles and jars visitors fill in your busiest hour. Use the total in litres to compare the 250, 500 and 1,000 litre-per-hour models." },
    { type: "applications", title: "Where It Can Be Installed", text: "Railway stations, bus depots, rural gram panchayats, pilgrimage centers, and public parks." },
    { type: "benefits", title: "Cashless & Coin Options", text: "Users can dispense water using coins (Rs. 1, 2, 5, 10), prepaid smart cards, or UPI QR." },
    { type: "customization", title: "Live GSM Telemetry", text: "Monitors TDS, total dispensing volume, filter replacement schedules, and revenue remotely." },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-WATM-250 (250 LPH) / SB-WATM-500 (500 LPH) / SB-WATM-1000" },
    { label: "Purification Tech", value: "Multi-Stage RO + UV Sterilization + TDS Controller + Active Mineral Cartridge" },
    { label: "Dispensing Capacity", value: "250 to 1,000 Litres Per Hour (Customizable up to 5,000 LPH plants)" },
    { label: "Dispensing Modes", value: "Dual Nozzle (Simultaneous bottle & 20L jar filling) with Optical Sensor" },
    { label: "Payment Options", value: "Multi-Coin Validator (Rs. 1, 2, 5, 10), RFID Smart Card Reader, Dynamic UPI QR Code" },
    { label: "Cabinet Build", value: "Exterior: 1.6mm Powder Coated GI / Wet Area: Food-Grade Stainless Steel 304" },
    { label: "Storage Tank", value: "250L to 1000L Insulated Food-Grade SS 304 Tank with High/Low Float Sensors" },
    { label: "IoT Controller", value: "Industrial Microcontroller with GSM/4G Telemetry, Live TDS & Flow Meter Sensors" },
    { label: "Power Rating", value: "220V AC, 50Hz / Solar Hybrid Inverter Compatibility for complete off-grid use" },
  ],
  technicalDetails: [
    "High-precision magnetic turbine flow meter ensures exact calibrated volumetric dispensing without water loss.",
    "Automated auto-flush valve periodically cleans the RO membrane surface to prolong membrane life in high-TDS water.",
    "In-built low-water cutoff switch automatically de-energizes the high-pressure pump when raw water supply is depleted.",
    "Solar hybrid MPPT charge controller support allows complete off-grid deployment in remote villages and highway spots.",
    "Tamper-proof coin box and heavy-duty steel lock protection prevent unauthorized access to cash collections.",
  ],
  brochureUrl: brochureFiles.waterAtmKiosk,
  brochureFilename: "water-atm-kiosk.pdf",
  downloads: [
    {
      label: "Water ATM Kiosk brochure",
      url: brochureFiles.waterAtmKiosk,
      filename: "water-atm-kiosk.pdf",
    },
  ],
  quoteText: "Share your daily dispensing volume and site conditions to select the right Water ATM capacity.",
};

const printingKiosk = {
  slug: "printing-kiosk",
  path: "/products/sale-of-point",
  title: "Point of Sale (POS) Kiosk",
  searchTitle: "Self-Service Printing Kiosk in Nashik",
  searchDescription: "Explore self-service printing, scanning and copying for colleges, libraries and public service centres. Ask about file uploads, payment options and paper sizes.",
  navLabel: "POS Kiosk",
  subtitle: "Automated 24/7 self-service document printing, scanning & photocopying station",
  summary:
    "The Smart Buddy Printing Kiosk provides a seamless, automated self-service document solution. Users can upload documents via WhatsApp, Cloud storage, USB drives, or email and complete secure, high-speed laser printing, scanning, or copying with instant digital UPI payments.",
  image: "/images/product-catalog/pos-kiosk.png",
  imageAlt: "Point of Sale (POS) Kiosk",
  galleryImages: [
    { src: "/images/product-catalog/pos-kiosk.png", alt: "Point of Sale (POS) Kiosk" },
  ],
  heroPoints: [
    "High-speed commercial Laser printing: A4/Legal in crisp Black & White and Full Color",
    "Omnichannel document upload: WhatsApp chatbot, Web URL, Google Drive, and USB",
    "Instant contactless payment: Integrated Dynamic UPI QR code, Cards, and RFID smart card",
    "600 DPI Optical Flatbed & 50-sheet ADF scanner for instant copying and scanning",
    "100% Data Privacy: Automatic cryptographic session wiping immediately after printing",
  ],
  infoCards: [
    {
      type: "features",
      title: "How do users print a document?",
      text: "A visitor sends a file through a supported upload channel, selects the print settings and pays at the kiosk. Upload options include WhatsApp, a web link and USB. The kiosk also supports copying and scanning from paper originals.",
    },
    {
      type: "applications",
      title: "Which print options are available?",
      text: "Compare A4 and Legal paper, black-and-white and colour output, and the available payment methods. A campus library may need frequent A4 printing, while a service centre may also need a document feeder for multi-page forms.",
    },
    {
      type: "benefits",
      title: "What should we check before installation?",
      text: "Estimate pages per day and peak demand. Plan who will replenish paper, replace consumables and help visitors when a print job stops. Ask for a demonstration of the file deletion process if users will print personal records.",
    },
    {
      type: "customization",
      title: "Looking for an ordering terminal?",
      text: [
        "For menu selection, billing and kitchen orders, visit the ",
        { slug: "food-kiosk", label: "food ordering POS kiosk" },
        " page.",
      ],
    },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-PK-300 Smart Document Printing Kiosk" },
    { label: "Print Engine", value: "Heavy-Duty Commercial Laser Printing Engine (Monochrome & Color options)" },
    { label: "Print Speed", value: "Up to 35 - 45 Pages Per Minute (PPM) with Automatic Duplex (Double-Sided) Printing" },
    { label: "Print Resolution", value: "1200 x 1200 DPI High-Definition Text and Graphic Clarity" },
    { label: "Paper Capacity", value: "Dual 500-sheet lockable cassette trays (Total 1000 - 2500 sheets A4 / Legal capacity)" },
    { label: "Scanner & Copier", value: "600 DPI Optical Flatbed Scanner with 50-Sheet Auto Document Feeder (ADF)" },
    { label: "Display & Touch", value: "19\" / 21.5\" Full HD Industrial Touchscreen with Anti-Glare Protective Glass" },
    { label: "Payment Gateway", value: "UPI Dynamic QR Screen, Credit/Debit POS Terminal & RFID Smart Card Reader" },
    { label: "Cabinet Build", value: "1.6mm Heavy Duty CRCA Mild Steel with Anti-Theft Lockable Access Doors" },
    { label: "Power & Backup", value: "230V AC, 50Hz with In-Built UPS Power Backup" },
  ],
  technicalDetails: [
    "Custom proprietary print spooler driver prevents print job freezing and supports PDF, DOCX, PPTX, JPG, and PNG.",
    "End-to-end TLS 1.3 encrypted data channel between cloud upload portal and physical kiosk endpoint.",
    "Automated optical sensors detect paper jams, low toner levels, and empty paper trays, triggering cloud notifications.",
    "Supports student RFID card authentication allowing universities to allocate monthly subsidized print quotas.",
    "Heavy-duty cooling fans with washable dust filters protect internal optical laser components from ambient dust.",
  ],
  brochureUrl: brochureFiles.printingKiosk,
  brochureFilename: "printing-kiosk.pdf",
  downloads: [
    {
      label: "Printing Kiosk brochure",
      url: brochureFiles.printingKiosk,
      filename: "printing-kiosk.pdf",
    },
  ],
  quoteText: "Share your expected campus or office printing volume to configure the right Printing Kiosk model.",
};

const foodKiosk = {
  slug: "food-kiosk",
  title: "Food Kiosk",
  searchTitle: "Food Ordering POS Kiosk Machine in Nashik",
  searchDescription: "Let customers order, pay and collect a token at a Smart Buddy food kiosk. Check UPI, card payments and POS software compatibility for your Nashik outlet.",
  navLabel: "Food Kiosk",
  subtitle: "Interactive self-ordering, menu browsing & contactless payment kiosk",
  summary:
    "Aarya Innovtech’s Smart Buddy food kiosk lets customers browse a menu, customise an order and pay at the same touchscreen. It suits quick-service restaurants, food courts and canteens where the order counter and pickup point are separate.",
  image: "/imagesss/food kiosk.jpeg",
  imageAlt: "Food Kiosk",
  galleryImages: [{ src: "/imagesss/food kiosk.jpeg", alt: "Food Kiosk" }],
  heroPoints: [
    "21.5\", 27\" or 32\" Full HD portrait touchscreen",
    "80 mm thermal receipt and token printer with automatic cutter",
    "Dynamic UPI QR code, EMV card and NFC contactless payment options",
    "Integration with compatible POS billing and kitchen display systems",
    "Menu choices and order review before payment",
  ],
  infoCards: [
    {
      type: "features",
      title: "From menu selection to kitchen order",
      text: "A customer selects a dish, reviews the choices and confirms the total. After payment, the thermal printer issues a receipt or token. With a compatible kitchen display system, the kitchen team can see the order without entering it again.",
    },
    {
      type: "applications",
      title: "Which payments can the kiosk accept?",
      text: "Payment options include a dynamic UPI QR code, card payments and contactless transactions. Tell us which payment provider your outlet uses so we can check the required terminal and software connections.",
    },
    {
      type: "benefits",
      title: "Will it work with our current POS?",
      text: "Share your billing software, kitchen display system and a sample menu. Before rollout, test a complete order, including an item change, a payment and a printed token. Check that the kitchen receives the same items the customer selected.",
    },
    {
      type: "customization",
      title: "Choosing a screen for your outlet",
      text: [
        "Compare 21.5-inch, 27-inch and 32-inch displays against the space available and the number of items on each menu screen. For other applications, explore our ",
        { slug: "computer-kiosk", label: "self-service kiosks" },
        ".",
      ],
    },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-FK-100 (Wall/Counter) / SB-FK-200 (Single/Dual Sided Pedestal)" },
    { label: "Screen Size & Type", value: "21.5\" / 27\" / 32\" Full HD IPS Display (1080x1920 Portrait), 10-Point PCAP Touch" },
    { label: "Computing Hardware", value: "Quad-Core Android Industrial Controller / Intel Core i3 Industrial PC, 8GB RAM" },
    { label: "Operating System", value: "Android 11/12 Enterprise OS or Windows 10/11 IoT" },
    { label: "Receipt / Token Printer", value: "80mm High-Speed Direct Thermal Printer (200 mm/s, Auto-Cutter, Drop-in Loading)" },
    { label: "Payment Bracket", value: "Universal Mount for PineLabs, Pax, Verifone, Ingenico POS & Dynamic UPI QR Screen" },
    { label: "Barcode/QR Scanner", value: "Built-in 2D Scanner for discount coupons, membership loyalty QR, and gift vouchers" },
    { label: "Enclosure Build", value: "Ultra-Slim Heavy Duty CRCA Steel with Scratch-Resistant Automotive Finish" },
    { label: "Connectivity", value: "Wi-Fi 6, Gigabit Ethernet LAN, Bluetooth, Optional 4G LTE Modem" },
  ],
  technicalDetails: [
    "Supports dual-screen back-to-back configuration on a single pedestal to maximize floor-space efficiency in food courts.",
    "Industrial thermal printer features easy drop-in paper loading with optical low-paper and cover-open sensors.",
    "Integrated Wi-Fi 6, Gigabit Ethernet, and optional 4G LTE modem ensure non-stop network connectivity for payments.",
    "Modular hardware layout enables tool-free maintenance and quick replacement of printer and payment modules.",
    "Customizable exterior vinyl branding and LED illuminated logo halo lighting available for restaurant chains.",
  ],
  brochureUrl: brochureFiles.foodKiosk,
  brochureFilename: "food-kiosk.pdf",
  downloads: [
    {
      label: "Food Kiosk brochure",
      url: brochureFiles.foodKiosk,
      filename: "food-kiosk.pdf",
    },
  ],
  quoteText: "Share your restaurant layout and POS requirements to configure the optimal Food Kiosk setup.",
};

const computerKiosk = {
  slug: "computer-kiosk",
  title: "Smart Buddy Self-Service Computer Kiosk",
  searchTitle: "Self-Service Kiosk Manufacturer in Nashik",
  searchDescription: "Compare Smart Buddy kiosk models for registration, public services and ticketing. Choose a touchscreen, printer or card reader with Aarya Innovtech in Nashik.",
  navLabel: "Kiosk",
  subItems: [
    { title: "Computer Kiosk", slug: "computer-kiosk" },
    { title: "Ticket Kiosk", slug: "ticket-kiosk" },
    { title: "Health Kiosk", slug: "health-kiosk" },
    { title: "Water ATM Kiosk", slug: "water-atm-kiosk" },
    { title: printingKiosk.title, slug: printingKiosk.slug },
    { title: foodKiosk.title, slug: foodKiosk.slug },
  ],
  subtitle: "Touchscreen kiosk for visitor registration and public services",
  summary:
    "Aarya Innovtech manufactures Smart Buddy self-service kiosks in Nashik. A visitor can register at reception, look up public information or complete a service request on a touchscreen. The task determines which devices the kiosk needs.",
  image: productImage("computer-kiosk-product-1000x600.webp"),
  imageAlt: "Smart Buddy self-service computer kiosk",
  galleryImages: [
    { src: productImage("computer-kiosk-product-1000x600.webp"), alt: "Smart Buddy self-service computer kiosk" },
  ],
  heroPoints: [
    "Industrial-grade All-in-One computing engine rated for 24/7 continuous operation",
    "High-durability Capacitive Touchscreen with IP65 front splash and dust proofing",
    "Heavy-duty 1.6mm - 2.0mm mild steel enclosure with high-security tamper locks",
    "Custom peripheral bays for a fingerprint scanner, HD webcam, barcode scanner, printer, smart card reader or metal keyboard",
    "Centralized Remote Device Management (RDM) supporting over-the-air software updates",
  ],
  infoCards: [
    { type: "features", title: "24/7 Industrial Grade", text: "Built with commercial grade motherboards, solid-state storage, and silent heat dissipation." },
    {
      type: "applications",
      title: "Planning a kiosk installation in Nashik",
      text: "Check where users will stand, how they will reach the screen and where staff can open the enclosure. A printer needs room for paper changes. A check-in terminal may need space for a reader and a camera.",
    },
    { type: "benefits", title: "Vandal-Resistant Body", text: "Heavy gauge steel body with tamper locks protects all computing hardware in unmonitored areas." },
    {
      type: "customization",
      title: "Can I use my existing software?",
      text: [
        "Share the application name, operating system and required connections. Our ",
        { href: "/oem-manufacturing", label: "OEM team in Nashik" },
        " can review the hardware you need before you order multiple units.",
      ],
    },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-CK-100 (19\"-21.5\") / SB-CK-300 (32\"-55\" Large Format)" },
    { label: "Display Options", value: "19\", 21.5\", 27\", 32\", 43\", 55\" High-Brightness Full HD / 4K IPS Displays" },
    { label: "Touch Panel", value: "10-Point Projected Capacitive (PCAP) Touch with 4mm Toughened Glass" },
    { label: "Processor Options", value: "Intel Celeron / Core i3 / Core i5 / Core i7 or ARM Octa-Core SoC" },
    { label: "Memory & Storage", value: "8GB to 32GB DDR4 RAM | 128GB to 1TB NVMe Industrial SSD" },
    { label: "Operating System", value: "Windows 10/11 Pro, Windows IoT Enterprise, Linux (Ubuntu), Android 11+" },
    { label: "Optional Add-ons", value: "A4 Laser Document Printer, Biometric Fingerprint Scanner, HD Camera, Metal Keypad" },
    { label: "Enclosure Material", value: "1.6mm - 2.0mm Heavy Gauge Cold Rolled Steel with Epoxy Powder Coating" },
    { label: "Network & Comms", value: "Gigabit Ethernet LAN, Dual-Band Wi-Fi 802.11ac, Bluetooth 5.2, 4G LTE" },
    { label: "Operating Voltage", value: "180V - 240V AC, 50Hz with In-Built Surge Suppressor & EMI Filter" },
  ],
  technicalDetails: [
    "Fanless industrial motherboard cooling architecture prevents dust intake and enhances component longevity.",
    "Cable-management channels ensure all power and signal wires are internally routed and inaccessible from exterior.",
    "Front bezel sealed with industrial gasket achieving IP65 water and dust ingress resistance.",
    "Supports auto-power-on after power failure (AC Power Recovery) for completely autonomous public operation.",
    "Custom OEM enclosure modifications available for client-specified internal hardware, logo branding, and paint colors.",
  ],
  brochureUrl: brochureFiles.computerKiosk,
  brochureFilename: "computer-kiosk.pdf",
  downloads: [
    {
      label: "Computer Kiosk brochure",
      url: brochureFiles.computerKiosk,
      filename: "computer-kiosk.pdf",
    },
  ],
  quoteText: "Share the kiosk application, screen size, and peripheral requirements for a tailored OEM proposal.",
};

const sanitaryVendingMachine = {
  slug: "sanitary-vending-machine",
  searchTitle: "Sanitary Pad Vending Machine for Washrooms",
  searchDescription: "Choose a wall-mounted sanitary pad vending machine for a school or public toilet. Compare pad capacity, payment options and how staff can check stock.",
  title: "Sanitary Vending Machine",
  navLabel: "Sanitary Vending Machine",
  subtitle: "Automated wall-mounted sanitary napkin dispenser for public, school & corporate restrooms",
  summary:
    "The Smart Buddy Sanitary Vending Machine is an automated wall-mountable dispensing unit designed to provide women with immediate, dignified, and 24/7 access to sanitary napkins. Ideal for public restrooms, schools, colleges, hostels, corporate offices, and transit stations, it integrates smoothly into Smart Buddy Electronic ECO Toilets and modern washrooms.",
  image: "/imagesss/sanitary vending machine.jpeg",
  imageAlt: "Sanitary Vending Machine",
  galleryImages: [{ src: "/imagesss/sanitary vending machine.jpeg", alt: "Sanitary Vending Machine" }],
  heroPoints: [
    "Multiple payment modes: Multi-coin validator (Rs. 5, 10), token, push-button, or UPI QR",
    "Robust 1.2mm - 1.6mm cold-rolled mild steel cabinet with anti-corrosion powder coating",
    "High-visibility stock inspection window with Low-Stock / Empty LED warning indicator",
    "Precision motorized anti-theft dispensing spiral ensuring exactly one napkin per transaction",
    "Storage capacity models: 25, 50, 75, and 100+ sanitary pads (multi-brand support)",
  ],
  infoCards: [
    { type: "features", title: "24/7 Restroom Access", text: "Provides immediate, discreet access to quality sanitary pads without reliance on staff." },
    { type: "applications", title: "Where It Can Be Installed", text: "Electronic ECO Toilets, schools, colleges, universities, corporate offices, and transit hubs." },
    { type: "benefits", title: "Anti-Theft Drop Gate", text: "Secure internal mechanical interlock guarantees only one napkin dispenses per valid token/coin." },
    { type: "customization", title: "Battery & Solar Ready", text: "Equipped with internal battery backup ensuring uninterrupted dispensing during power cuts." },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-SVM-25 (25 pads) / SB-SVM-50 (50 pads) / SB-SVM-100 (100 pads)" },
    { label: "Storage Capacity", value: "25 / 50 / 75 / 100 Napkins (Adjustable spiral spacing for various pad sizes)" },
    { label: "Dispensing Mode", value: "Motorized Spiral Drive / Mechanical Push-Pull (Zero-Electricity model available)" },
    { label: "Payment Acceptance", value: "Electronic Multi-Coin Validator (Rs. 5 & Rs. 10), Token Acceptor, Push-Button or UPI QR" },
    { label: "Cabinet Material", value: "1.2mm - 1.6mm Heavy Duty CRCA Mild Steel with Anti-Bacterial Powder Coating" },
    { label: "Status Display", value: "16x2 Backlit LCD Screen showing Instructions, Coin Value, and Stock Status" },
    { label: "Low Stock Indicator", value: "High-Brightness Red LED Indicator & Audible Buzzer when stock drops below 5 units" },
    { label: "Power Supply", value: "220V AC, 50Hz with In-Built Rechargeable SMF/Lithium Battery Backup (72+ hours)" },
    { label: "Security & Locking", value: "Heavy Duty Tamper-Proof Cam Lock with 2 Master Keys & Reinforced Hinges" },
    { label: "Companion Option", value: "Pairs with Smart Buddy Electric Sanitary Napkin Incinerator for safe waste disposal" },
  ],
  technicalDetails: [
    "Microcontroller-controlled stepper motor delivers smooth, jam-free dispensing for standard and winged napkin packs.",
    "Low power consumption design consumes negligible standby power (< 5W) and operates for days on internal battery.",
    "Transparent acrylic level gauge allows sanitation staff to check refill requirements at a single glance.",
    "Optional GSM module sends automatic SMS alerts to facilities management when napkin inventory is running low.",
    "Built according to Ministry of Drinking Water & Sanitation menstrual hygiene management (MHM) national guidelines.",
  ],
  brochureUrl: brochureFiles.sanitaryVendingMachine,
  brochureFilename: "sanitary-vending-machine.pdf",
  downloads: [
    {
      label: "Sanitary Vending Machine brochure",
      url: brochureFiles.sanitaryVendingMachine,
      filename: "sanitary-vending-machine.pdf",
    },
  ],
  quoteText: "Share your pad capacity requirements and installation sites for the right Sanitary Vending Machine configuration.",
};

const foodVendingMachine = {
  slug: "food-vending-machine",
  searchTitle: "Food Vending Machine for Snacks and Drinks",
  searchDescription: "Compare refrigerated food vending machines for packaged snacks and drinks. Plan tray sizes, payment options and stock monitoring for your site.",
  title: "Food Vending Machine",
  navLabel: "Food Vending Machine",
  subtitle: "Automated 24/7 refrigerated snacks, beverages & packaged foods dispenser",
  summary:
    "The Smart Buddy Food & Beverage Vending Machine is a high-capacity, climate-controlled automated vending station. It delivers cold canned drinks, bottled water, snacks, sandwiches, and packaged foods around the clock with seamless cashless payments, smart drop sensors, and real-time cloud telemetry.",
  image: "/imagesss/food vending machines.png",
  imageAlt: "Food Vending Machine",
  galleryImages: [{ src: "/imagesss/food vending machines.png", alt: "Food Vending Machine" }],
  heroPoints: [
    "Dual-zone precision refrigeration keeping drinks at 3-6°C and snacks at 12-18°C",
    "Cashless digital payments: Dynamic UPI QR code, Bharat QR, Credit/Debit Cards & RFID",
    "Infrared drop-sensor detection guarantees 100% successful product dispense or instant refund",
    "Cloud-based IoT telemetry providing real-time inventory counts, temperature & sales analytics",
    "Modular adjustable dual-spiral & conveyor trays accommodating cans, bottles, chips & snacks",
  ],
  infoCards: [
    { type: "features", title: "Dual-Zone Cooling", text: "Precision eco-friendly refrigeration keeps drinks ice-cold and snacks fresh in independent temperature zones." },
    { type: "applications", title: "Where It Can Be Installed", text: "Hospitals, IT parks, airports, educational campuses, transit hubs, and commercial complexes." },
    { type: "benefits", title: "100% Guaranteed Dispense", text: "Optical drop sensor monitors product fall; if an item fails to drop, the user is never charged." },
    { type: "customization", title: "Cloud Inventory Alerts", text: "Receive automated smartphone alerts for restocking, temperature fluctuations, and daily sales." },
  ],
  specifications: [
    { label: "Model Series", value: "Smart Buddy SB-FVM-300 (30 Selections) / SB-FVM-500 (60 Selections)" },
    { label: "Capacity & Selections", value: "300 to 600 items across 6 adjustable shelves (30 to 60 distinct product slots)" },
    { label: "Temperature Range", value: "Dual Zone: Lower Zone 3°C - 8°C (Cold Drinks) | Upper Zone 12°C - 18°C (Snacks)" },
    { label: "Refrigeration System", value: "Energy-Efficient Inverter Compressor with Eco-Friendly R134a / R290 Refrigerant" },
    { label: "Payment Options", value: "UPI Dynamic QR Screen, Bharat QR, Credit/Debit POS Terminal, Cash/Coin Acceptor" },
    { label: "Dispensing Mechanism", value: "Dual-Direction Spiral Coils / Conveyor Belt with High-Torque DC Motors" },
    { label: "Drop Sensor System", value: "Multi-Beam Infrared Drop Sensor Array for 100% Guaranteed Delivery" },
    { label: "Display Screen", value: "7\" Touchscreen / Optional 21.5\" Full HD Digital Signage & Selection Screen" },
    { label: "Cabinet Construction", value: "Galvanized Steel with High-Density CFC-Free Polyurethane Foam Insulation" },
    { label: "Front Glass Door", value: "Double-Layer Low-E Heated Tempered Vacuum Glass (Anti-Fog / Anti-Condensation)" },
  ],
  technicalDetails: [
    "High-efficiency polyurethane foam cabinet insulation ensures minimal thermal loss and low electricity consumption.",
    "Adjustable shelf pitch and motor spacing allow custom configuration for various can sizes, PET bottles, and snack packs.",
    "Microcontroller-driven anti-tamper door lock and steel anti-theft baffle prevent reaching into the dispensing bin.",
    "Integrated GSM/4G SIM modem connects to central web portal for remote price updates, stock monitoring, and diagnostics.",
    "Power-loss memory protection stores all transaction logs, ensuring no data or payment discrepancy during power cuts.",
  ],
  brochureUrl: brochureFiles.foodVendingMachine,
  brochureFilename: "food-vending-machine.pdf",
  downloads: [
    {
      label: "Food Vending Machine brochure",
      url: brochureFiles.foodVendingMachine,
      filename: "food-vending-machine.pdf",
    },
  ],
  quoteText: "Share your location, expected daily customer footfall, and product selection requirements.",
};

const vendingMachines = {
  slug: "vending-machines",
  searchTitle: "Vending Machines for Food and Sanitary Pads",
  searchDescription: "Explore Smart Buddy vending machines for public facilities, schools and workplaces. Choose a sanitary pad dispenser or a refrigerated snack and beverage unit.",
  title: "Vending Machines",
  navLabel: "Vending Machines",
  subItems: [
    { title: "Sanitary Vending Machine", slug: "sanitary-vending-machine" },
    { title: "Food Vending Machine", slug: "food-vending-machine" },
  ],
  subtitle: "Automated hygiene & refreshment vending machine range",
  summary:
    "Aarya Innovtech manufactures a versatile range of automated vending machines, including wall-mounted Sanitary Napkin Vending Machines for women-friendly public washrooms, and climate-controlled Food & Beverage Vending Machines for high-footfall civic and corporate venues.",
  image: "/imagesss/food vending machines.png",
  imageAlt: "Food vending machine",
  galleryImages: [
    { src: "/imagesss/food vending machines.png", alt: "Food Vending Machine" },
    { src: "/imagesss/sanitary vending machine.jpeg", alt: "Sanitary Vending Machine" },
  ],
  heroPoints: [
    "Sanitary pad vending for women-friendly restrooms & schools",
    "24/7 Climate-controlled food and cold beverage vending",
    "Cashless digital payments: UPI QR code, smart cards & POS",
    "Heavy-duty vandal-resistant steel construction with anti-theft drop sensors",
    "IoT telemetry for remote inventory tracking and temperature alerts",
  ],
  infoCards: [
    { type: "features", title: "Hygiene & Refreshments", text: "Specialized vending solutions covering menstrual hygiene access to 24/7 food & beverages." },
    { type: "applications", title: "Where They Can Be Installed", text: "Electronic ECO Toilets, IT parks, airports, hospitals, universities, and railway stations." },
    { type: "benefits", title: "Public Convenience", text: "Provides 24/7 automated access to essential hygiene supplies and refreshments without staffing." },
    { type: "customization", title: "Custom Configurations", text: "Custom spiral trays, payment options, and dimensions available as per site enquiry." },
  ],
  specifications: [
    { label: "Product Category", value: "Smart Buddy Automated Vending Machine Series" },
    { label: "Sub-Categories", value: "Sanitary Pad Vending Machines & Food/Beverage Vending Machines" },
    { label: "Capacity Range", value: "Sanitary: 25-100 pads | Food/Drinks: 300-600 items" },
    { label: "Payment Systems", value: "Dynamic UPI QR, Debit/Credit Card POS, Coin/Token Acceptors" },
    { label: "Enclosure Build", value: "Heavy Duty Cold Rolled Steel with Epoxy Powder Coating" },
    { label: "Telemetry", value: "GSM / 4G IoT Live Stock & Revenue Tracking" },
  ],
  technicalDetails: [
    "Sanitary Pad Vending Machines feature motorized anti-theft spirals with battery backup.",
    "Food & Beverage Vending Machines feature dual-zone refrigeration with infrared drop sensors.",
    "Model, capacity, and payment gateway can be customized during enquiry.",
  ],
  brochureUrl: brochureFiles.foodVendingMachine,
  brochureFilename: "food-vending-machine.pdf",
  downloads: [
    {
      label: "Food Vending Machine brochure",
      url: brochureFiles.foodVendingMachine,
      filename: "food-vending-machine.pdf",
    },
    {
      label: "Sanitary Vending Machine brochure",
      url: brochureFiles.sanitaryVendingMachine,
      filename: "sanitary-vending-machine.pdf",
    },
  ],
  quoteText: "Share your vending application and site details so our engineering team can confirm the right machine model.",
};

const steelPortaCabin = {
  slug: "steel-porta-cabin",
  searchTitle: "Steel Porta Cabin for Site Offices and Guards",
  searchDescription: "Plan a prefabricated steel porta cabin for a site office or guard room. Check insulation, electrical fittings, interior layout and access for unloading.",
  title: "Steel Porta Cabin",
  navLabel: "Steel Porta Cabin",
  subtitle: "Heavy-duty prefabricated portable cabins for site offices, security & commercial shelters",
  summary:
    "Aarya Innovtech Steel Porta Cabins are rugged, thermally insulated, and weather-proof prefabricated structures. Designed for quick deployment, durability, and low maintenance across construction sites, security checkpoints, remote industrial projects, and commercial hubs.",
  image: "/images/product-catalog/steel-porta-cabin.jpeg",
  imageAlt: "Steel Porta Cabin",
  galleryImages: [
    { src: "/images/product-catalog/steel-porta-cabin.jpeg", alt: "Steel Porta Cabin" },
  ],
  heroPoints: [
    "High-grade structural steel frame with anti-corrosive epoxy coating",
    "Double-wall insulated panels for superior thermal and acoustic comfort",
    "Pre-fitted electrical wiring, LED lighting, power sockets & MCB board",
    "Quick crane lifting hooks & forklift base pockets for rapid relocation",
    "Customizable interior layouts: site office, guard room, store or living quarters",
  ],
  infoCards: [
    { type: "features", title: "Heavy-Duty Construction", text: "Constructed with robust steel framing, fire-retardant wall insulation, and weather-proof exterior finish." },
    { type: "applications", title: "Where It Can Be Installed", text: "Construction sites, industrial toll plazas, factory premises, mining areas, and event venues." },
    { type: "benefits", title: "Zero Civil Delay", text: "Delivered 100% pre-fabricated and ready to use immediately upon delivery with zero civil construction." },
    { type: "customization", title: "Tailored Sizes & Layouts", text: "Available in standard 10x10, 20x10, 40x10 ft dimensions with options for attached washrooms and HVAC." },
  ],
  specifications: [
    { label: "Product Category", value: "Smart Buddy Prefabricated Porta Cabin Series" },
    { label: "Frame Structure", value: "Heavy-duty MS tubular & channel structural steel framework" },
    { label: "Wall & Ceiling", value: "Insulated sandwich panels (PUF / Rockwool) with pre-coated sheet" },
    { label: "Flooring", value: "Marine plywood base finished with heavy-duty PVC vinyl / aluminum checker plate" },
    { label: "Doors & Windows", value: "Insulated flush door with heavy lock; aluminum powder-coated sliding windows" },
    { label: "Electricals", value: "Concealed copper wiring, modular switches, LED batten lights, and MCB protection" },
    { label: "Lifting / Transit", value: "Integrated high-tensile top lifting lugs for crane loading & unloading" },
  ],
  technicalDetails: [
    "Corrosion-resistant epoxy primer and two coats of polyurethane enamel paint withstand harsh industrial weather.",
    "Engineered with leak-proof sloped ceiling and concealed water drainage channels.",
    "Pre-wired with provision for split or window air-conditioner installation.",
  ],
  brochureUrl: brochureFiles.steelPortaCabin,
  brochureFilename: "Smart_Buddy_Steel_Porta_Cabin.pdf",
  downloads: [
    {
      label: "Steel Porta Cabin brochure",
      url: brochureFiles.steelPortaCabin,
      filename: "Smart_Buddy_Steel_Porta_Cabin.pdf",
    },
  ],
  quoteText: "Share your required dimensions, layout, and site location for a quick Steel Porta Cabin quote.",
};

const trafficPoliceBooths = {
  slug: "traffic-police-booths",
  searchTitle: "Traffic Police Booths for Road Junctions",
  searchDescription: "Choose a traffic police booth for a junction, toll plaza or checkpoint. Compare window visibility, canopy coverage, desk space and optional CCTV mounts.",
  title: "Traffic Police Booths",
  navLabel: "Traffic Police Booths",
  subtitle: "Ergonomic, high-visibility all-weather traffic control and surveillance kiosks",
  summary:
    "Aarya Innovtech builds steel traffic police booths for road junctions, toll plazas and checkpoints. Windows on all sides give officers a view of approaching traffic. An insulated canopy shades the desk, which has lockable storage and charging points.",
  image: "/images/product-catalog/traffic-police-booths.png",
  imageAlt: "Traffic Police Booths",
  galleryImages: [
    { src: "/images/product-catalog/traffic-police-booths.png", alt: "Traffic Police Booths" },
  ],
  heroPoints: [
    "360-degree all-round panoramic viewing windows for optimal traffic surveillance",
    "Heavy-duty insulated canopy for protection against extreme sun, rain, and winds",
    "Integrated ergonomic operator desk with lockable storage and charging points",
    "Solar panel mounting ready for continuous off-grid illumination and beacon lights",
    "Compact footprint ideal for busy road intersections, checkpoints, and toll lanes",
  ],
  infoCards: [
    { type: "features", title: "High Visibility", text: "Bright reflective exterior styling with tinted safety glass for maximum road safety." },
    { type: "applications", title: "Where It Can Be Installed", text: "City road junctions, highway toll plazas, checkpoint barriers, VIP transit corridors, and parking zones." },
    { type: "benefits", title: "How much space is available?", text: ["Measure the space for the booth and canopy, then check the view from the desk towards each lane. For a larger guard room or site office, compare the ", { slug: "steel-porta-cabin", label: "steel porta cabin" }, "."] },
    { type: "customization", title: "Smart Upgrades", text: "Options for PA speaker system, roof beacon light, solar inverter, and CCTV camera mounts." },
  ],
  specifications: [
    { label: "Structure", value: "Galvanized mild steel chassis with anti-rust polyurethane coating" },
    { label: "Glazing", value: "Toughened safety glass / Polycarbonate scratch-resistant sliding panes" },
    { label: "Roofing", value: "Double insulated weather-canopy with extended overhang sunshades" },
    { label: "Internal Amenities", value: "Built-in writing desk, ergonomic swivel stool, LED lights & fan" },
    { label: "Power Supply", value: "230V AC mains connection with solar hybrid battery backup provision" },
  ],
  technicalDetails: [
    "Raised platform floor with anti-skid aluminum tread plate keeps the booth dry during road waterlogging.",
    "Fitted with high-intensity amber LED flasher light on the canopy for nighttime roadside visibility.",
    "Vandal-resistant lockable door and internal emergency alarm switch.",
  ],
  brochureUrl: brochureFiles.trafficPoliceBooths,
  brochureFilename: "Smart_Buddy_Traffic_Police_Booth.pdf",
  downloads: [
    {
      label: "Traffic Police Booth brochure",
      url: brochureFiles.trafficPoliceBooths,
      filename: "Smart_Buddy_Traffic_Police_Booth.pdf",
    },
  ],
  quoteText: "Contact us for municipality and traffic police department booth procurement and custom branding.",
};

const portableToilet = {
  slug: "portable-toilet",
  title: "Portable Toilet",
  searchTitle: "Portable Public Toilets for Events and Worksites",
  searchDescription: "Plan temporary sanitation for an event or construction site. Compare portable toilet cabins with a holding tank, sewer connection or bio-digester.",
  navLabel: "Portable Toilet",
  subtitle: "Compact, relocatable hygienic public toilet units for events, construction & outdoor sites",
  summary:
    "Portable public toilets can move between event venues or construction sites. Choose a holding tank where a sewer connection is unavailable, or ask about connecting the toilet to a bio-digester. The cabin has corrosion-resistant panels and ventilation openings.",
  image: "/images/product-catalog/portable-toilet.jpeg",
  imageAlt: "Portable Toilet",
  galleryImages: [
    { src: "/images/product-catalog/portable-toilet.jpeg", alt: "Portable Toilet" },
  ],
  heroPoints: [
    "Instant deployment without permanent foundation or complicated plumbing",
    "Corrosion-resistant FRP / Polyethylene / Galvanized steel cabin construction",
    "Integrated freshwater supply tank and effluent holding / bio-digester tank",
    "Hands-free foot-pump / gravity flush for superior contact-free hygiene",
    "Natural daylight translucent roof and cross-ventilation louvers for fresh airflow",
  ],
  infoCards: [
    { type: "features", title: "Ready-to-Use Mobility", text: "Can be easily loaded, relocated, and set up in minutes for immediate sanitary service." },
    { type: "applications", title: "Where It Can Be Installed", text: "Construction projects, outdoor weddings, sports events, pilgrimage gatherings, and disaster relief camps." },
    { type: "benefits", title: "Zero Civil Work", text: "Eliminates civil masonry costs and water drainage infrastructure delays." },
    { type: "customization", title: "Pan & Tank Variants", text: "Available with Indian squat pan or Western commode, plus optional Bio-Digester tank integration." },
  ],
  specifications: [
    { label: "Cabin Type", value: "Single Cubicle Heavy Duty Portable Toilet Unit" },
    { label: "Material", value: "UV-stabilized FRP / Food-grade Polyethylene / Pre-coated GI" },
    { label: "Water Tank", value: "Overhead freshwater tank (100L - 250L capacity)" },
    { label: "Waste Disposal", value: "Integrated bottom containment tank or direct connection to Bio-Digester / sewer" },
    { label: "Fittings", value: "Mirror, coat hook, soap dispenser, washbasin, and foot-operated water tap" },
  ],
  technicalDetails: [
    "Non-absorbent smooth interior surfaces allow fast, pressure-wash cleaning.",
    "Integrated odor-extraction ventilation pipe discharges gases above roof level.",
    "Self-closing door mechanism with occupancy indicator latch.",
  ],
  brochureUrl: brochureFiles.portableToilet,
  brochureFilename: "Smart_Buddy_Portable_FRP_Toilet.pdf",
  downloads: [
    {
      label: "Portable Toilet brochure",
      url: brochureFiles.portableToilet,
      filename: "Smart_Buddy_Portable_FRP_Toilet.pdf",
    },
  ],
  quoteText: "Reach out for bulk portable toilet orders, event rentals, or custom civic project specifications.",
};

const modularToilet = {
  slug: "modular-toilet",
  title: "Modular Toilet",
  searchTitle: "Modular Public Toilet Blocks for Schools and Parks",
  searchDescription: "Compare modular public toilets with 2 to 10 cubicles, accessible layouts and water-saving fittings for schools, municipal parks and bus terminals.",
  navLabel: "Modular Toilet",
  subtitle: "Pre-engineered modular toilet blocks with scalable cubicles and modern sanitation fittings",
  summary:
    "A modular toilet block lets several people use the facilities at once. For public toilets at a school, park or bus terminal, choose the number of cubicles based on peak demand. Layouts can include accessible cubicles, water-saving taps and stainless steel fittings.",
  image: "/images/product-catalog/modular-toilet.jpeg",
  imageAlt: "Modular Toilet",
  galleryImages: [
    { src: "/images/product-catalog/modular-toilet.jpeg", alt: "Modular Toilet" },
  ],
  heroPoints: [
    "Modular multi-cubicle layout for separate male, female, and accessible (Divyangjan) users",
    "High-durability stainless steel (SS 304) sanitary wares for tamper-proof public use",
    "Factory precision pre-engineered panels ensure rapid on-site assembly within days",
    "Water-saving push taps and dual-flush mechanisms drastically reduce water wastage",
    "Eco-friendly waste treatment integration with on-site Smart Buddy Bio-Digester tanks",
  ],
  infoCards: [
    { type: "features", title: "Modular Scalability", text: "Expand from 2-cubicle units to 10+ cubicle public sanitary complexes effortlessly." },
    { type: "applications", title: "Where It Can Be Installed", text: "Smart city projects, municipal parks, highway transit amenities, bus terminals, and rural schools." },
    { type: "benefits", title: "Durable & Vandal-Proof", text: "Engineered with anti-corrosive stainless steel partitions, heavy locks, and impact-resistant walls." },
    { type: "customization", title: "Solar & IoT Enabled", text: "Optional solar rooftop panels, automated cleaning cycles, and smart occupancy monitoring." },
  ],
  specifications: [
    { label: "Configuration", value: "2 / 4 / 6 / 8 / 10 Seater Community Modular Toilet Blocks" },
    { label: "Superstructure", value: "Galvanized steel framework with ACP / PUF insulated composite wall panels" },
    { label: "Interior Finishes", value: "Anti-graffiti SS 304 / HPL compact laminate cubicle partitions" },
    { label: "Sanitary Wares", value: "Stainless Steel 304 European commodes, Indian pans, and multi-user urinals" },
    { label: "Water Storage", value: "Integrated high-capacity overhead tanks with level float sensors" },
  ],
  technicalDetails: [
    "Modular structural engineering allows relocation or capacity expansion as site footfall grows.",
    "Integrated concealed plumbing lines with isolation valves for quick maintenance without shutting down the block.",
    "Natural ridge-vent roof architecture maximizes passive airflow and ambient daylighting.",
  ],
  brochureUrl: brochureFiles.modularToilet,
  brochureFilename: "Smart_Buddy_Modular_Toilet.pdf",
  downloads: [
    {
      label: "Modular Toilet brochure",
      url: brochureFiles.modularToilet,
      filename: "Smart_Buddy_Modular_Toilet.pdf",
    },
  ],
  quoteText: "Submit your community sanitation requirements to get a customized modular toilet layout design.",
};

const solidWasteComposter = {
  slug: "solid-waste-composter",
  title: "Composter for Solid Waste Management",
  searchTitle: "Solid Waste Composting Machine for Wet Waste",
  searchDescription: "Plan on-site composting for segregated food and garden waste. Compare solid waste composting machines from 50 to 2,000 kg per day for your site.",
  navLabel: "Solid Waste Composter",
  subtitle: "On-site processing for sorted food and garden waste",
  summary:
    "Aarya Innovtech’s solid waste composting machine processes the biodegradable portion of waste at housing societies, campuses, vegetable markets and municipal collection points. The first step is to separate wet organic material at the source.",
  image: "/images/product-catalog/composter-solid-waste.jpeg",
  imageAlt: "Composter for Solid Waste Management",
  galleryImages: [
    { src: "/images/product-catalog/composter-solid-waste.jpeg", alt: "Composter for Solid Waste Management" },
  ],
  heroPoints: [
    "Segregated food and garden waste",
    "Heavy-duty internal shredder and dual-shaft mixing paddles",
    "Exhaust air management with a bio-filter",
    "Automatic heating and moisture control",
    "Stainless steel 304 processing chambers",
  ],
  infoCards: [
    {
      type: "features",
      title: "What can go into the composter?",
      text: "Food scraps, vegetable trimmings and suitable garden waste can form part of the daily input. Keep plastic packaging, glass, metal and other non-compostable items out of the collection bins. Confirm the mix of materials before selecting a machine.",
    },
    {
      type: "applications",
      title: "How the machine processes wet waste",
      text: "An internal shredder breaks down the input. Mixing paddles distribute the material inside the chamber, while the controls manage heat and moisture. Ask about the processing cycle and any curing needed before the output is used.",
    },
    {
      type: "benefits",
      title: "What capacity does a collection point need?",
      text: "The solid waste range covers 50 to 2,000 kg per day. Weigh the segregated organic material separately from dry recyclables and general refuse. For example, a site collecting 300 kg of total waste with 100 kg of suitable organic material should use the 100 kg figure as its starting point.",
    },
    {
      type: "customization",
      title: "Comparing equipment for an industrial canteen?",
      text: [
        "See the ",
        { slug: "organic-waste-composter", label: "organic waste composter model list" },
        " for daily capacities. For a shared collection site, include the number of collection points and pickup times in your enquiry.",
      ],
    },
  ],
  specifications: [
    { label: "Model Capacities", value: "50 kg, 100 kg, 250 kg, 500 kg, 1000 kg up to 2000 kg/day" },
    { label: "Processing Chamber", value: "Stainless Steel SS 304 interior with thermal insulation jacket" },
    { label: "Motor & Drive", value: "Heavy-duty helical geared motor with overload reverse protection" },
    { label: "Heating Mechanism", value: "Smart ceramic heating jackets with automated thermostatic cut-off" },
    { label: "PLC Control", value: "Microcontroller / PLC automated panel with digital temperature & cycle display" },
  ],
  technicalDetails: [
    "An exhaust blower and activated carbon filter manage exhaust air.",
    "Emergency safety limit switch stops mixing paddles immediately upon opening the top feeding door.",
  ],
  brochureUrl: brochureFiles.solidWasteComposter,
  brochureFilename: "Smart_Buddy_Solid_Waste_Composter.pdf",
  downloads: [
    {
      label: "Solid Waste Composter brochure",
      url: brochureFiles.solidWasteComposter,
      filename: "Smart_Buddy_Solid_Waste_Composter.pdf",
    },
  ],
  quoteText: "Let us know your daily organic waste generation to calculate the ideal composter sizing.",
};

const platformTrolley = {
  slug: "platform-trolley",
  searchTitle: "Industrial Platform Trolley, 250 to 1,500 kg",
  searchDescription: "Choose a platform trolley by load, deck size and wheel type. Compare mild steel and stainless steel options for warehouses, workshops and stockrooms.",
  title: "Platform Trolley",
  navLabel: "Platform Trolley",
  subtitle: "Heavy-duty material handling industrial platform trolleys for warehouses & workshops",
  summary:
    "Industrial-grade Platform Trolleys designed for heavy material handling, ergonomic maneuverability, and high load-bearing strength. Manufactured with high-strength steel chassis and wear-resistant industrial caster wheels.",
  image: "/images/product-catalog/platform-trolley.png",
  imageAlt: "Platform Trolley",
  galleryImages: [
    { src: "/images/product-catalog/platform-trolley.png", alt: "Platform Trolley" },
  ],
  heroPoints: [
    "High load-bearing capacity from 250 kg up to 1,500 kg heavy industrial loads",
    "Reinforced mild steel / stainless steel platform bed with anti-skid ribbed surface",
    "Heavy-duty PU / rubber caster wheels with 360-degree precision ball bearing swivel",
    "Ergonomic tubular push-handle engineered to reduce operator strain and fatigue",
    "Durable epoxy powder coat finish resists scratches, chemicals, and industrial oil spills",
  ],
  infoCards: [
    { type: "features", title: "Heavy Duty Capacity", text: "Handles heavy goods, machinery parts, cartons, and raw materials smoothly." },
    { type: "applications", title: "Where It Can Be Installed", text: "Warehouses, manufacturing assembly lines, retail stockrooms, airports, and transport godowns." },
    { type: "benefits", title: "Smooth & Silent Transit", text: "Double-bearing caster wheels roll silently across concrete, tile, and epoxy factory floors." },
    { type: "customization", title: "Deck Customization", text: "Options for foldable handles, side mesh railings, and stainless steel food-grade decks." },
  ],
  specifications: [
    { label: "Load Capacity", value: "250 kg, 500 kg, 750 kg, 1,000 kg and 1,500 kg models" },
    { label: "Platform Deck", value: "Heavy-gauge CRCA mild steel plate with anti-skid embossed pattern / SS 304" },
    { label: "Wheel Diameter", value: "6\" - 8\" Heavy Duty Polyurethane (PU) / Solid Rubber Castors" },
    { label: "Wheel Configuration", value: "2 Fixed Wheels + 2 Swivel Casters with integrated foot brake" },
    { label: "Handle Style", value: "Rigid welded or collapsible folding tubular push-handle" },
  ],
  technicalDetails: [
    "Under-deck channel cross-ribbing prevents platform sagging or warping under heavy centralized loads.",
    "Foot-activated brake pedal on swivel wheels ensures stable holding on ramps and loading docks.",
    "All steel edges are laser deburred and rounded for safe material handling.",
  ],
  brochureUrl: brochureFiles.platformTrolley,
  brochureFilename: "Smart_Buddy_Platform_Trolley.pdf",
  downloads: [
    {
      label: "Platform Trolley brochure",
      url: brochureFiles.platformTrolley,
      filename: "Smart_Buddy_Platform_Trolley.pdf",
    },
  ],
  quoteText: "Share your platform dimensions and weight carrying requirement for a custom trolley quote.",
};

const stainlessSteelShelfRack = {
  slug: "stainless-steel-shelf-rack",
  searchTitle: "Stainless Steel Shelf Racks for Storage",
  searchDescription: "Compare stainless steel shelf racks for commercial kitchens and cleanrooms. Choose the number of tiers, shelf style and load per shelf.",
  title: "Stainless Steel Shelf Rack",
  navLabel: "SS Shelf Rack",
  subtitle: "Rust-proof commercial grade SS 304 tiered storage shelving systems",
  summary:
    "Precision-crafted Stainless Steel (SS 304) multi-tier storage shelving systems. Ideal for pharmaceutical units, commercial kitchens, cleanrooms, and food storage facilities requiring strict hygiene, anti-corrosive properties, and high weight stability.",
  image: "/images/product-catalog/ss-shelf-rack.jpeg",
  imageAlt: "Stainless Steel Shelf Rack",
  galleryImages: [
    { src: "/images/product-catalog/ss-shelf-rack.jpeg", alt: "Stainless Steel Shelf Rack" },
  ],
  heroPoints: [
    "100% Food-grade Stainless Steel 304 / 316 construction for zero rust and chemical resistance",
    "Multi-tier heavy load shelves (3 to 6 tiers) with solid or perforated airflow options",
    "Adjustable bullet leveling feet to ensure rock-solid stability on uneven floor surfaces",
    "Crevice-free hygienic sanitary welds designed for effortless sanitation and washing",
    "High per-tier weight carrying capacity engineered for heavy containers, vessels & spares",
  ],
  infoCards: [
    { type: "features", title: "100% Rust-Proof SS 304", text: "Provides complete resistance to moisture, steam, sanitizing agents, and mild acids." },
    { type: "applications", title: "Where It Can Be Installed", text: "Commercial kitchens, cold storage rooms, pharma labs, hospitals, and food processing plants." },
    { type: "benefits", title: "Hygienic Sanitation", text: "Smooth satin polish prevents bacterial harboring and supports direct pressure jet washing." },
    { type: "customization", title: "Modular Heights", text: "Available in custom tier numbers, solid sheet, louvered, or tubular rack designs." },
  ],
  specifications: [
    { label: "Material Grade", value: "Food-Grade Stainless Steel AISI 304 (AISI 316 available on request)" },
    { label: "Number of Tiers", value: "3, 4, 5, or 6 Tier configurations" },
    { label: "Load Capacity", value: "Up to 150 - 250 kg uniformly distributed load (UDL) per tier" },
    { label: "Leg Construction", value: "38mm heavy-wall round / square SS pipes with adjustable nylon/SS feet" },
    { label: "Surface Finish", value: "240 Grit satin brush finish for anti-glare scratch resistance" },
  ],
  technicalDetails: [
    "Reinforced under-shelf hat-channel stiffeners eliminate shelf bending under concentrated point loads.",
    "Smooth TIG welded joints argon purged to eliminate blackening and corrosion points.",
    "Adjustable leveling studs compensate for floor slopes up to 25mm.",
  ],
  brochureUrl: brochureFiles.stainlessSteelShelfRack,
  brochureFilename: "Smart_Buddy_Stainless_Steel_Shelf_Rack.pdf",
  downloads: [
    {
      label: "Stainless Steel Shelf Rack brochure",
      url: brochureFiles.stainlessSteelShelfRack,
      filename: "Smart_Buddy_Stainless_Steel_Shelf_Rack.pdf",
    },
  ],
  quoteText: "Contact us with your room dimensions and tier requirements for customized SS storage racks.",
};

const kitchenStorageRacks = {
  slug: "kitchen-storage-racks",
  searchTitle: "Commercial Kitchen Equipment and Storage Racks",
  searchDescription: "Plan storage for pots, trays and utensils with stainless steel kitchen racks. Explore dough kneaders, flour mills and vegetable cutters for food preparation.",
  title: "Kitchen Equipment",
  navLabel: "Kitchen Equipment",
  subItems: [
    { title: "Kitchen Storage Racks", slug: "kitchen-storage-racks" },
    { title: "Dough Kneader", slug: "dough-kneader" },
    { title: "Atta Chakki", slug: "atta-chakki" },
    { title: "Vegetable Cutter", slug: "vegetable-cutter" },
    { title: "Pulverizer", slug: "pulverizer" },
  ],
  subtitle: "Commercial kitchen organizer racks, food preparation & storage systems",
  summary:
    "Heavy-duty commercial kitchen racks built for organized, hygienic, and accessible utensil and ingredient storage. Built with easy-to-clean stainless steel surfaces, high load tolerance, and ventilated shelving grids.",
  image: "/images/product-catalog/kitchen-storage-racks.png",
  imageAlt: "Kitchen Equipment",
  galleryImages: [
    { src: "/images/product-catalog/kitchen-storage-racks.png", alt: "Kitchen Storage Racks" },
  ],
  heroPoints: [
    "Specifically optimized for commercial cookware, pots, pans, GN containers, and bulk dry supplies",
    "Ventilated grid shelving allows natural air circulation and rapid drainage of washed items",
    "Heavy-gauge stainless steel build resists grease, cooking oils, high humidity, and heat",
    "Compact vertical storage design maximizes usable prep and cooking floor area",
    "Rounded safety edges prevent accidental scratches and tears to staff and aprons",
  ],
  infoCards: [
    { type: "features", title: "Food-Safe Storage", text: "Compliant with commercial food hygiene and restaurant kitchen safety standards." },
    { type: "applications", title: "Where It Can Be Installed", text: "Hotel kitchens, restaurant back-of-house, industrial canteens, cloud kitchens, and bakeries." },
    { type: "benefits", title: "Fast Utensil Drying", text: "Ventilated pipe and wire shelf profiles accelerate drying of washed kitchenware." },
    { type: "customization", title: "Tailored Sizes", text: "Custom length, depth, and tier spacing designed to fit pot wash and pantry areas." },
  ],
  specifications: [
    { label: "Material", value: "Commercial Grade Stainless Steel (SS 202 / SS 304 options)" },
    { label: "Shelf Styles", value: "Tubular pipe shelf, perforated sheet, or solid sheet tiers" },
    { label: "Tier Options", value: "3 to 5 Tiers with generous 350mm - 450mm vertical clearance" },
    { label: "Feet / Mobility", value: "Heavy-duty leveling bullet feet or optional locking swivel casters" },
    { label: "Weight Rating", value: "100 - 180 kg per shelf capacity" },
  ],
  technicalDetails: [
    "Open tubular design prevents grease and dust trap corners, simplifying daily kitchen sanitation.",
    "All welding points are fully ground and polished to match the parent brushed stainless finish.",
    "Can be paired with wall-mounting brackets for extreme load stability in bustling kitchens.",
  ],
  brochureUrl: brochureFiles.kitchenStorageRacks,
  brochureFilename: "Smart_Buddy_Kitchen_Storage_Rack.pdf",
  downloads: [
    {
      label: "Kitchen Storage Rack brochure",
      url: brochureFiles.kitchenStorageRacks,
      filename: "Smart_Buddy_Kitchen_Storage_Rack.pdf",
    },
  ],
  quoteText: "Tell us about your kitchen layout and storage needs for a tailored commercial rack quote.",
};

const heavyDutyStorageRacks = {
  slug: "heavy-duty-storage-racks",
  searchTitle: "Heavy Duty Storage Racks for Warehouses",
  searchDescription: "Compare steel storage racks for pallets and warehouse stock. Plan bay dimensions, shelf spacing and load capacity around the goods you handle.",
  title: "Heavy Duty Storage Racks",
  navLabel: "Heavy Duty Racks",
  subtitle: "High-capacity warehouse industrial pallet and cargo racking systems",
  summary:
    "Engineered for warehouses, manufacturing facilities, and distribution hubs. Built with high-tensile structural steel, powder-coated scratch protection, and modular expansion capabilities for maximum vertical space utilization.",
  image: "/images/product-catalog/heavy-duty-storage-racks.png",
  imageAlt: "Heavy Duty Storage Racks",
  galleryImages: [
    { src: "/images/product-catalog/heavy-duty-storage-racks.png", alt: "Heavy Duty Storage Racks" },
  ],
  heroPoints: [
    "High-tonnage load capacity from 500 kg up to 3,000 kg per storage beam level",
    "Cold-rolled high-tensile steel upright frames with precision teardrop / slot pitch",
    "Adjustable beam levels with safety locking pins to prevent accidental dislodgement",
    "Durable electrostatic epoxy powder coating for scratch and rust resistance",
    "Modular architecture enables easy expansion, re-configuration, and bay additions",
  ],
  infoCards: [
    { type: "features", title: "Maximum Vertical Space", text: "Transforms unused warehouse ceiling height into high-density organized storage." },
    { type: "applications", title: "Where It Can Be Installed", text: "Logistics warehouses, raw material yards, e-commerce fulfillment hubs, and heavy auto engineering plants." },
    { type: "benefits", title: "Forklift & Manual Access", text: "Suitable for direct pallet handling by forklifts, reach trucks, or manual picking." },
    { type: "customization", title: "Rack Layouts", text: "Selective pallet racking, drive-in racks, cantilever racks, or heavy-duty shelving." },
  ],
  specifications: [
    { label: "Load Capacity", value: "500 kg to 3,000 kg per beam level (Customizable for higher tonnages)" },
    { label: "Upright Frame", value: "Roll-formed high-strength structural steel columns (80x60mm to 100x70mm)" },
    { label: "Beams", value: "Double C-section box beams with multi-claw heavy connector brackets" },
    { label: "Height Options", value: "Heights from 2 meters up to 10 meters multi-tier structures" },
    { label: "Deck Options", value: "Wire mesh decking, heavy steel panel decks, or wooden battens" },
  ],
  technicalDetails: [
    "Includes floor anchoring base plates and high-tensile expansion anchor bolts for seismic and wind safety.",
    "Integrated column guard protectors absorb impact from accidental forklift collisions.",
    "Safety locking pins on each beam connector ensure fail-safe engagement under heavy dynamic loading.",
  ],
  brochureUrl: brochureFiles.heavyDutyStorageRacks,
  brochureFilename: "Smart_Buddy_Heavy_Duty_Storage_Rack.pdf",
  downloads: [
    {
      label: "Heavy Duty Storage Rack brochure",
      url: brochureFiles.heavyDutyStorageRacks,
      filename: "Smart_Buddy_Heavy_Duty_Storage_Rack.pdf",
    },
  ],
  quoteText: "Share your warehouse floor area, ceiling height, and pallet load specs for a custom racking layout.",
};

const doughKneader = {
  slug: "dough-kneader",
  searchTitle: "Commercial Dough Kneader for Bakeries",
  searchDescription: "Choose a commercial dough kneader for a bakery or canteen. Compare batch sizes, bowl material, motor options and controls for mixing flour and water.",
  title: "Dough Kneader",
  navLabel: "Dough Kneader",
  subtitle: "Commercial high-torque flour dough kneading machines for bakeries, mess & food units",
  summary:
    "High-performance commercial Dough Kneaders engineered for uniform, effortless flour kneading. Built with heavy-duty gearboxes, food-grade stainless steel bowls, and protective safety lids for bulk commercial kitchens, hotels, and bakeries.",
  image: "/images/product-catalog/dough-kneader.png",
  imageAlt: "Dough Kneader",
  galleryImages: [
    { src: "/images/product-catalog/dough-kneader.png", alt: "Dough Kneader" },
  ],
  heroPoints: [
    "Rapid, uniform dough kneading in under 5 to 8 minutes per batch",
    "Food-contact bowl, spiral arm, and breaker bar made of certified Food Grade SS 304",
    "Heavy-duty copper-wound motor with oil-lubricated silent reduction gearbox",
    "Safety interlock grill stops the motor instantly when opened during operation",
    "Forward and reverse rotation control for effortless dough discharge and cleaning",
  ],
  infoCards: [
    { type: "features", title: "Fast & Consistent Mixing", text: "Kneads soft, pliable, and perfectly aerated dough for rotis, chapatis, bread, and pizzas." },
    { type: "applications", title: "Where It Can Be Installed", text: "Commercial bakeries, hotel kitchens, temple trust canteens, student hostels, and catering companies." },
    { type: "benefits", title: "Eliminates Manual Labor", text: "Replaces hours of strenuous physical kneading with consistent automated push-button batches." },
    { type: "customization", title: "Capacity Range", text: "Available from compact 5 kg models up to bulk 50 kg and 100 kg per batch machines." },
  ],
  specifications: [
    { label: "Batch Capacity", value: "5 kg, 10 kg, 20 kg, 40 kg, 50 kg, and 100 kg dough per batch" },
    { label: "Bowl & Arm Material", value: "Food-Grade Stainless Steel AISI 304 mirror finish" },
    { label: "Motor Power", value: "1 HP to 5 HP Heavy-duty 3-Phase / 1-Phase Copper Motor" },
    { label: "Drive System", value: "Heavy-duty helical reduction gearbox with V-belt transmission" },
    { label: "Kneading Time", value: "Approx. 5 - 10 minutes per batch depending on flour consistency" },
  ],
  technicalDetails: [
    "Heavy cast iron base chassis absorbs all rotational vibration during thick dough mixing.",
    "Integrated emergency stop button and thermal overload circuit breaker protect the motor.",
    "Smooth bowl interior design leaves minimal residue, saving flour and speeding cleanup.",
  ],
  brochureUrl: brochureFiles.doughKneader,
  brochureFilename: "Smart_Buddy_Dough_Kneader.pdf",
  downloads: [
    {
      label: "Dough Kneader brochure",
      url: brochureFiles.doughKneader,
      filename: "Smart_Buddy_Dough_Kneader.pdf",
    },
  ],
  quoteText: "Specify your required dough batch size in kilograms for immediate pricing and model recommendations.",
};

const attaChakki = {
  slug: "atta-chakki",
  searchTitle: "Commercial Atta Chakki and Flour Mill",
  searchDescription: "Compare commercial atta chakki models for wheat, maize and millet. Choose a flour mill by hourly output, grinding mechanism and available power supply.",
  title: "Atta Chakki",
  navLabel: "Atta Chakki",
  subtitle: "Commercial and industrial grain pulverizing flour mill machines",
  summary:
    "A commercial atta chakki mills wheat, maize, millet and other grains into flour. To choose a flour mill for a shop or canteen, start with the kilograms of flour you need each hour, the fineness you want and the power supply at your site.",
  image: "/images/product-catalog/atta-chakki.png",
  imageAlt: "Atta Chakki",
  galleryImages: [
    { src: "/images/product-catalog/atta-chakki.png", alt: "Atta Chakki" },
  ],
  heroPoints: [
    "Cool-grinding technology maintains grain nutrients, taste, and dietary fiber",
    "Suitable for wheat, besan (gram flour), maize, millet, rice, and dry spices",
    "Heavy-duty cast stone / steel emery disc with micro-adjustment regulator",
    "Energy-efficient high-efficiency motor engineered for continuous commercial milling",
    "Dust-free collection chamber with heavy-duty air filter bag system",
  ],
  infoCards: [
    { type: "features", title: "High Grinding Output", text: "Continuously produces fine, uniform flour with adjustable fineness settings." },
    { type: "applications", title: "Where It Can Be Installed", text: "Commercial flour mills, grocery store kiosks, institutional canteens, and agro-processing units." },
    { type: "benefits", title: "Flour or spice powder?", text: ["For flour, compare stone discs and steel cutters. To grind dry spices to a specific mesh size, see the ", { slug: "pulverizer", label: "industrial pulverizer" }, "."] },
    { type: "customization", title: "Motor and power supply", text: "Check whether the site has single-phase or three-phase power before selecting a motor for your required hourly output." },
  ],
  specifications: [
    { label: "Grinding Capacity", value: "30 kg/hr, 50 kg/hr, 100 kg/hr up to 300 kg/hr" },
    { label: "Motor Rating", value: "3 HP, 5 HP, 7.5 HP, 10 HP (Single Phase / Three Phase options)" },
    { label: "Grinding Mechanism", value: "Heavy-duty emery stone discs / Stainless steel high-speed beater cutters" },
    { label: "Hopper Capacity", value: "15 kg to 50 kg food-grade stainless steel hopper with slide regulator" },
    { label: "Body Construction", value: "Heavy-gauge fabricated steel chassis with powder coat / SS enclosure" },
  ],
  technicalDetails: [
    "Equipped with dynamic balancing on the main rotor shaft for quiet, low-vibration operation.",
    "Micrometer gap adjustment knob allows instant switching from coarse rava to ultra-fine flour.",
    "Integrated magnetic separator in the hopper catches stray metal particles before grinding.",
  ],
  brochureUrl: brochureFiles.attaChakki,
  brochureFilename: "Smart_Buddy_Atta_Chakki.pdf",
  downloads: [
    {
      label: "Atta Chakki brochure",
      url: brochureFiles.attaChakki,
      filename: "Smart_Buddy_Atta_Chakki.pdf",
    },
  ],
  quoteText: "Inquire today with your hourly production target for the right Atta Chakki configuration.",
};

const vegetableCutter = {
  slug: "vegetable-cutter",
  searchTitle: "Commercial Vegetable Cutter and Slicer",
  searchDescription: "Compare vegetable cutters for canteens and commercial kitchens. Match the blades and feed hopper to the vegetables, cut size and hourly output you need.",
  title: "Vegetable Cutter",
  navLabel: "Vegetable Cutter",
  subtitle: "High-speed multi-function commercial vegetable cutting and slicing machines",
  summary:
    "Versatile industrial Vegetable Cutters equipped with interchangeable stainless steel blades for slicing, dicing, shredding, and julienne cuts. Dramatically cuts prep time in hotel kitchens, catering operations, and food processing plants.",
  image: "/images/product-catalog/vegetable-cutter.png",
  imageAlt: "Vegetable Cutter",
  galleryImages: [
    { src: "/images/product-catalog/vegetable-cutter.png", alt: "Vegetable Cutter" },
  ],
  heroPoints: [
    "High processing speed capable of slicing and chopping 100 kg to 500 kg vegetables per hour",
    "Complete set of interchangeable SS blades: Slicing, Dicing, Shredding, Grating & French Fry",
    "Dual feed hopper: Wide hopper for round vegetables and cylindrical tube for long veggies",
    "Food-grade aluminum alloy and Stainless Steel 304 construction for complete hygiene",
    "Magnetic safety cut-off switch prevents blade rotation when the hopper cover is lifted",
  ],
  infoCards: [
    { type: "features", title: "Multi-Blade Versatility", text: "Prepares onions, potatoes, cabbage, carrots, tomatoes, and leafy greens in seconds." },
    { type: "applications", title: "Where It Can Be Installed", text: "Hotel kitchens, catering setups, cloud kitchens, school canteens, and food packaging factories." },
    { type: "benefits", title: "Saves 80% Prep Time", text: "Drastically minimizes kitchen prep hours and labor costs while maintaining uniform cut size." },
    { type: "customization", title: "Blade Variations", text: "Blade thickness adjustments from 1mm wafer slices to 10mm hearty dices." },
  ],
  specifications: [
    { label: "Output Capacity", value: "100 kg/hr, 200 kg/hr, 300 kg/hr up to 500 kg/hr" },
    { label: "Blades Included", value: "Stainless Steel Slicer (2mm, 4mm), Dicer (8mm, 10mm), Shredder (3mm, 5mm)" },
    { label: "Motor", value: "0.75 HP to 2 HP Pure Copper Motor with high-torque gear drive" },
    { label: "Body Build", value: "Anodized aluminum alloy body with food-grade SS 304 contact parts" },
    { label: "Safety Controls", value: "No-volt release switch, thermal overload protection, and magnetic lid interlock" },
  ],
  technicalDetails: [
    "Tool-less blade changing mechanism enables chefs to switch blade discs in under 30 seconds.",
    "Angled discharge chute feeds cut produce cleanly into standard gastronorm (GN) pans.",
    "Waterproof IP55 push buttons ensure operator safety even with wet hands in busy prep areas.",
  ],
  brochureUrl: brochureFiles.vegetableCutter,
  brochureFilename: "Smart_Buddy_Vegetable_Cutter.pdf",
  downloads: [
    {
      label: "Vegetable Cutter brochure",
      url: brochureFiles.vegetableCutter,
      filename: "Smart_Buddy_Vegetable_Cutter.pdf",
    },
  ],
  quoteText: "Contact our team to explore blade configurations and commercial vegetable cutter models.",
};

const pulverizer = {
  slug: "pulverizer",
  searchTitle: "Industrial Pulverizer for Spices and Grains",
  searchDescription: "Compare pulverizers for grinding dry spices, pulses and grains. Select the screen size, motor and hourly output for your food processing unit.",
  title: "Pulverizer",
  navLabel: "Pulverizer",
  subtitle: "Heavy-duty commercial & industrial impact grinding pulverizer machines",
  summary:
    "Industrial-grade Pulverizers engineered for high-throughput, ultra-fine grinding of grains, spices, pulses, herbs, and dry ingredients. Built with dynamic high-speed hammer beaters, interchangeable mesh sieves, cyclone collection, and vibration-damped heavy steel construction.",
  image: "/images/product-catalog/pulverizer.png",
  imageAlt: "Pulverizer",
  galleryImages: [
    { src: "/images/product-catalog/pulverizer.png", alt: "Pulverizer" },
  ],
  heroPoints: [
    "High-speed impact grinding suitable for wheat, spices, chilli, turmeric, pulses, and dry food ingredients",
    "Heavy-duty manganese steel / hardened alloy hammer beaters for long operational life",
    "Interchangeable sizing screens (sieves) from 20 mesh to 100+ mesh for custom powder fineness",
    "Cyclone separator and dust collection bag system ensure clean, loss-free discharge",
    "Heavy-duty copper-wound motor with balanced rotor shaft minimizing operational vibration",
  ],
  infoCards: [
    { type: "features", title: "Impact Micro-Grinding", text: "Delivers uniform, fine powder consistency with minimal heat buildup to protect natural color and aroma." },
    { type: "applications", title: "Where It Can Be Installed", text: "Commercial spice processing units, food manufacturing plants, grain flour mills, ayurvedic medicine production, and bulk commercial kitchens." },
    { type: "benefits", title: "Choosing a screen", text: ["Specify the ingredient and the mesh size you need for the finished powder. For a mill dedicated to wheat flour, compare the ", { slug: "atta-chakki", label: "commercial atta chakki" }, "."] },
    { type: "customization", title: "Capacity Options", text: "Available in 2 HP, 3 HP, 5 HP, 7.5 HP, 10 HP up to 25+ HP industrial processing capacities." },
  ],
  specifications: [
    { label: "Production Output", value: "30 kg/hr, 50 kg/hr, 100 kg/hr up to 500 kg/hr" },
    { label: "Motor Power", value: "2 HP to 25 HP Heavy-duty 3-Phase / 1-Phase Copper Motor" },
    { label: "Grinding Mechanism", value: "High-Speed Dynamic Rotor with Hardened Steel Beaters / Cutters" },
    { label: "Screen Sizes", value: "Interchangeable Stainless Steel Sieves (20, 40, 60, 80, 100 mesh)" },
    { label: "Contact Parts", value: "Stainless Steel AISI 304 / Hardened Alloy Steel" },
    { label: "Discharge System", value: "Bottom gravity discharge / Cyclone dust collection collector" },
  ],
  technicalDetails: [
    "Precision dynamically balanced rotor shaft prevents machine vibrations and extends bearing life.",
    "Dual-hopper feed control with magnetic trap prevents foreign metal contaminants from entering the chamber.",
    "Water-cooled or air-cooled chamber options available for heat-sensitive spice and chemical grinding.",
  ],
  brochureUrl: brochureFiles.pulverizer,
  brochureFilename: "Smart_Buddy_Pulverizer.pdf",
  downloads: [
    {
      label: "Pulverizer brochure",
      url: brochureFiles.pulverizer,
      filename: "Smart_Buddy_Pulverizer.pdf",
    },
  ],
  quoteText: "Contact our engineering team with your raw material type and hourly output target for custom pulverizer recommendations.",
};

export const productPages = {
  "electronic-eco-toilet": electronicEcoToilet,

  "bio-digester": bioDigester,
  "organic-waste-composter": organicWasteComposter,
  "pet-bottle-shredder": petBottleShredder,
  "computer-kiosk": computerKiosk,
  "ticket-kiosk": ticketKiosk,
  "health-kiosk": healthKiosk,
  "water-atm-kiosk": waterAtmKiosk,
  "printing-kiosk": printingKiosk,
  "food-kiosk": foodKiosk,
  "vending-machines": vendingMachines,
  "sanitary-vending-machine": sanitaryVendingMachine,
  "food-vending-machine": foodVendingMachine,
  "steel-porta-cabin": steelPortaCabin,
  "traffic-police-booths": trafficPoliceBooths,
  "portable-toilet": portableToilet,
  "modular-toilet": modularToilet,
  "solid-waste-composter": solidWasteComposter,
  "platform-trolley": platformTrolley,
  "stainless-steel-shelf-rack": stainlessSteelShelfRack,
  "kitchen-storage-racks": kitchenStorageRacks,
  "heavy-duty-storage-racks": heavyDutyStorageRacks,
  "dough-kneader": doughKneader,
  "atta-chakki": attaChakki,
  "vegetable-cutter": vegetableCutter,
  "pulverizer": pulverizer,
};

export const productPageList = [
  electronicEcoToilet,
  organicWasteComposter,
  bioDigester,
  petBottleShredder,
  computerKiosk,
  vendingMachines,
  steelPortaCabin,
  trafficPoliceBooths,
  portableToilet,
  modularToilet,
  solidWasteComposter,
  platformTrolley,
  stainlessSteelShelfRack,
  kitchenStorageRacks,
  heavyDutyStorageRacks,
];
