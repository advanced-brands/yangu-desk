const WHATSAPP_NUMBER = "256752566630";

// Edit service prices, durations, or descriptions below anytime
const SERVICES = [
  {
    id: "website-design",
    category: "web",
    icon: "💻",
    badge: "Website & Hosting",
    badgeClass: "badge-popular",
    title: "Website Design, Rebuild & Hosting",
    shortDesc: "Build a new website, refresh an existing one, or renew your domain and hosting—with full access to your site files and accounts.",
    fullDesc: "We build new websites, redesign existing sites, and help renew domain and hosting subscriptions. After delivery, you receive the complete project files and owner/admin access to the site and related accounts, so you can manage or move it as you choose.",
    cost: "Custom Quote",
    duration: "Based on project scope",
    requirements: [
      "Your business name and a brief of the website or changes you need",
      "Existing website URL and domain/hosting renewal date, if applicable",
      "Content, branding, and preferred features"
    ]
  },
  {
    id: "ecommerce-platform",
    category: "web",
    icon: "🛒",
    badge: "E-Commerce",
    badgeClass: "badge-popular",
    title: "E-Commerce & Business Management Platform",
    shortDesc: "Online stores with easy product browsing, stock and inventory control, order management, and financial tracking.",
    fullDesc: "We create e-commerce platforms that make it easy for customers to browse products while giving your team tools for business management, stock and inventory control, order handling, and sales and financial tracking.",
    cost: "Custom Quote",
    duration: "Based on project scope",
    requirements: [
      "Business details and the products you plan to sell",
      "Stock, inventory, and order-management needs",
      "Payment, delivery, and financial reporting requirements"
    ]
  },
  {
    id: "portal-forms",
    comingSoon: true,
    category: "daily",
    icon: "🏛️",
    badge: "Most Requested",
    badgeClass: "badge-popular",
    title: "Online Portal & Official Form Assistance",
    shortDesc: "Passport applications, URA TIN registration, Interpol clearance, university portals, and visa/DV forms filled cleanly without errors.",
    fullDesc: "Stop stressing over crashing government websites, rejected uploads, or confusing online forms. Send us your details on WhatsApp and we complete the entire application accurately and send back your official PDF confirmation slip.",
    cost: "UGX 15,000 – 30,000",
    duration: "1 – 3 Hours",
    requirements: [
      "Clear photo of your National ID or current passport bio-page",
      "Your active email address and phone number",
      "Specific portal or application type you need completed"
    ]
  },
  {
    id: "photo-pdf",
    comingSoon: true,
    category: "daily",
    icon: "🖼️",
    badge: "Fast Turnaround",
    badgeClass: "badge-popular",
    title: "Official Photo & PDF Document Formatting",
    shortDesc: "Passport & DV Lottery photo resizing to exact pixel/KB limits, merging multiple PDFs, and compressing heavy files for portals.",
    fullDesc: "Portals reject uploads when photos are the wrong pixel size or files exceed KB limits. We crop, adjust dimensions to exact official specs, and merge or compress your PDF documents cleanly.",
    cost: "UGX 5,000 – 10,000",
    duration: "15 – 45 Minutes",
    requirements: [
      "Original clear photo taken against a plain wall (for passport/visa photos)",
      "The documents or photos you need merged or compressed",
      "Portal requirement (e.g., Passport, DV Lottery, University upload)"
    ]
  },
  {
    id: "cv-makeover",
    comingSoon: true,
    category: "daily",
    icon: "📄",
    badge: "Career Boost",
    badgeClass: "badge-popular",
    title: "Professional CV & Application Letter Makeover",
    shortDesc: "Turn rough WhatsApp text notes or an outdated CV into a clean, modern, job-ready PDF and editable Word document.",
    fullDesc: "No laptop? No problem. Send us your education, work experience, and the job you are targeting via text or voice note. We structure, proofread, and format a sharp CV and tailored cover letter ready to email or print.",
    cost: "UGX 15,000 – 25,000",
    duration: "2 – 6 Hours",
    requirements: [
      "Your full name, contact info, education history, and past roles",
      "Any skills, certificates, or referees to include",
      "The job title or advert you are applying for"
    ]
  },
  {
    id: "house-caretaker",
    comingSoon: true,
    category: "daily",
    icon: "🏠",
    badge: "Zero Broker Fees",
    badgeClass: "badge-popular",
    title: "Direct-to-Caretaker House Finder Request",
    shortDesc: "Skip expensive broker inspection fees. Tell us your preferred Kampala neighborhood and budget to get verified direct caretaker contacts.",
    fullDesc: "Stop paying UGX 30,000+ just to view rooms that are already taken. Tell us your target area (e.g., Ntinda, Nakawa, Najjera, Bukoto) and rent range, and we source verified direct caretaker contacts and location pins.",
    cost: "UGX 10,000",
    duration: "2 – 12 Hours",
    requirements: [
      "Preferred neighborhood(s) in Kampala",
      "Room size (Single, Bedsitter, 1-Bedroom, 2-Bedroom)",
      "Monthly rent budget range"
    ]
  },
  {
    id: "receipt-verifier",
    comingSoon: true,
    category: "safety",
    icon: "🛡️",
    badge: "Fraud Protection",
    badgeClass: "badge-safety",
    title: "Fake MoMo & Bank Screenshot Verification",
    shortDesc: "Before releasing goods or cash, let us check suspicious Mobile Money or bank transfer screenshots for editing and tampering.",
    fullDesc: "Scammers use edited MTN MoMo, Airtel Money, and bank transfer slips to steal phones and goods. Forward the screenshot to us before handing over anything—we inspect file metadata, pixel layers, and formatting and issue a verification check.",
    cost: "UGX 5,000 per check",
    duration: "10 – 20 Minutes",
    requirements: [
      "The exact screenshot or PDF receipt sent to you (do not crop it)",
      "Approximate time the sender claims they paid",
      "Network or bank name shown on the slip"
    ]
  },
  {
    id: "safe-deal",
    comingSoon: true,
    category: "safety",
    icon: "🤝",
    badge: "Safe Buying",
    badgeClass: "badge-safety",
    title: "Safe-Deal Escrow for Online Purchases",
    shortDesc: "Buying or selling a phone, laptop, or item online? We hold payment safely until the buyer inspects and confirms the item.",
    fullDesc: "Eliminate the fear of paying strangers online or dealing with fake payment alerts. Both buyer and seller log the deal with Yangu Desk; funds are only released once the item is inspected and approved.",
    cost: "4% of Deal Value (Min UGX 5,000)",
    duration: "Instant Setup • Same-Day Release",
    requirements: [
      "Buyer and seller names and WhatsApp numbers",
      "Description and agreed price of the item",
      "Delivery or meetup inspection plan"
    ]
  },
  {
    id: "lost-id",
    category: "safety",
    icon: "🪪",
    badge: "Recovery Desk",
    badgeClass: "badge-safety",
    title: "Lost & Found ID / Document Recovery Desk",
    shortDesc: "Lost your National ID, driving permit, or academic card—or found someone else's? Log it with us to connect owner and finder safely.",
    fullDesc: "Avoid months of replacement queues. Report a lost document so we cross-check our found registry, or submit a found ID/card to earn a finder's reward once matched with its owner.",
    cost: "UGX 25,000 on Recovery (Free to Report Found)",
    duration: "24/7 Active Matching",
    requirements: [
      "Full name printed on the lost or found document",
      "Document type (National ID, Permit, Transcript, Passport)",
      "Area where it was lost or found"
    ]
  },
  {
    id: "trap-link",
    category: "safety",
    icon: "📍",
    badge: "Investigation",
    badgeClass: "badge-safety",
    title: "Lost Gadget & Scammer Trace-Link Report",
    shortDesc: "Device stolen or being targeted by an online scammer? We generate a custom forensic trace link to capture device & network details.",
    fullDesc: "When you need concrete technical leads for a police report on a stolen phone or active scammer, we create a custom tracking link for your case and compile a clean device, IP, and network provider report.",
    cost: "UGX 30,000",
    duration: "30 Mins Setup + Live Monitoring",
    requirements: [
      "Brief summary of the theft or scam incident",
      "Active WhatsApp/SMS contact where the target can receive a link",
      "Police reference number (recommended for stolen devices)"
    ]
  }
];

const grid = document.getElementById("servicesGrid");
const modal = document.getElementById("serviceModal");
const closeModalBtn = document.getElementById("closeModal");
const tabBtns = document.querySelectorAll(".tab-btn");

function renderServices(filter = "all") {
  grid.innerHTML = "";
  const filtered = (filter === "all"
    ? SERVICES
    : SERVICES.filter(s => s.category === filter))
    .slice()
    .sort((a, b) => Number(Boolean(a.comingSoon)) - Number(Boolean(b.comingSoon)));

  filtered.forEach(service => {
    const card = document.createElement("article");
    card.className = service.comingSoon ? "card coming-soon" : "card";

    if (service.comingSoon) {
      card.setAttribute("aria-disabled", "true");
    } else {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View details for ${service.title}`);
    }

    card.innerHTML = `
      <div>
        <div class="card-top">
          <div class="card-icon">${service.icon}</div>
          <span class="badge-tag ${service.badgeClass}">${service.badge}</span>
        </div>
        <h3>${service.title}</h3>
        <p>${service.shortDesc}</p>
      </div>
      <div class="card-footer">
        <span class="price-preview">${service.cost}</span>
        <span class="tap-hint">Tap for details →</span>
      </div>
      ${service.comingSoon ? '<span class="coming-soon-label">Coming Soon</span>' : ""}
    `;

    if (!service.comingSoon) {
      card.addEventListener("click", () => openModal(service));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(service);
        }
      });
    }

    grid.appendChild(card);
  });
}

function openModal(service) {
  document.getElementById("modalIcon").textContent = service.icon;
  document.getElementById("modalTitle").textContent = service.title;
  document.getElementById("modalDesc").textContent = service.fullDesc;
  document.getElementById("modalCost").textContent = service.cost;
  document.getElementById("modalDuration").textContent = service.duration;

  const reqList = document.getElementById("modalRequirements");
  reqList.innerHTML = "";
  service.requirements.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    reqList.appendChild(li);
  });

  const message = encodeURIComponent(
    `Hello Yangu Desk, I would like to request:\n*Service:* ${service.title}\n*Listed Cost:* ${service.cost}\n*Est. Duration:* ${service.duration}\n\nHere are my details:`
  );
  document.getElementById("modalWaLink").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderServices(btn.dataset.filter);
});
});
renderServices("all");