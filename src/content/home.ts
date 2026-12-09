import type { HeroSectionData, ServicesSectionData, WhyUsSectionData, PortfolioSectionData, EngagementSectionData, AboutSectionData, ClientsSectionData, ContactSectionData, PageData } from "@/types/sections";

const l = (en: string, bn: string) => ({ en, bn });

// Mock data in the exact shape the API will return. Replaced by a fetch in the integration step.
export const hero: HeroSectionData = {
  id: "hero-1",
  type: "hero",
  sortOrder: 1,
  isVisible: true,
  content: {
    autoplaySeconds: 7,
    primaryCta: { label: { en: "Request a quote", bn: "কোটেশন চান" }, href: "/#contact" },
    secondaryCta: { label: { en: "See our work", bn: "আমাদের কাজ দেখুন" }, href: "/#work" },
    slides: [
      {
        pillar: "corporate",
        label: { en: "Corporate", bn: "কর্পোরেট" },
        headline: {
          en: "Summits, launches and award nights, run by one accountable team.",
          bn: "সম্মেলন, লঞ্চ ও অ্যাওয়ার্ড নাইট, একটিমাত্র দায়বদ্ধ দলের হাতে।",
        },
        body: {
          en: "Conferences, product launches, exhibitions and government events, planned and produced directly by our team with no middlemen.",
          bn: "কনফারেন্স, পণ্য উন্মোচন, প্রদর্শনী ও সরকারি অনুষ্ঠান, মধ্যস্বত্বভোগী ছাড়াই আমাদের নিজস্ব দলের পরিকল্পনা ও বাস্তবায়নে।",
        },
      },
      {
        pillar: "social",
        label: { en: "Social", bn: "সামাজিক" },
        headline: {
          en: "Weddings and family celebrations with every detail held in place.",
          bn: "বিয়ে ও পারিবারিক উৎসব, প্রতিটি খুঁটিনাটি যত্নে সাজানো।",
        },
        body: {
          en: "Receptions, Holud and Mehendi, engagements and gala dinners, handled with meticulous attention from first idea to last guest.",
          bn: "রিসেপশন, গায়ে হলুদ ও মেহেদি, এনগেজমেন্ট ও গালা ডিনার, প্রথম পরিকল্পনা থেকে শেষ অতিথি পর্যন্ত নিখুঁত মনোযোগে।",
        },
      },
      {
        pillar: "public",
        label: { en: "Public", bn: "পাবলিক" },
        headline: {
          en: "Roadshows, concerts and tournaments that fill the street.",
          bn: "রোডশো, কনসার্ট ও টুর্নামেন্ট, যা রাস্তায় জনতার ঢল নামায়।",
        },
        body: {
          en: "Nationwide activations, sports and cultural events, from stage, LED and sound to the field teams on the ground.",
          bn: "সারাদেশে ব্র্যান্ড অ্যাক্টিভেশন, ক্রীড়া ও সাংস্কৃতিক আয়োজন, মঞ্চ, এলইডি ও সাউন্ড থেকে মাঠপর্যায়ের দল পর্যন্ত।",
        },
      },
    ],
  },
};

export const services: ServicesSectionData = {
  id: "services-1",
  type: "services",
  sortOrder: 3,
  isVisible: true,
  content: {
    title: l("Everything an event needs, from one team.", "একটি ইভেন্টের সবকিছু, একটিমাত্র দলের কাছে।"),
    subtitle: l(
      "Six divisions work under one roof, so you never have to coordinate separate vendors.",
      "ছয়টি বিভাগ একই ছাদের নিচে কাজ করে, তাই আপনাকে আলাদা আলাদা ভেন্ডর সমন্বয় করতে হয় না।",
    ),
    divisions: [
      {
        id: "events",
        flagship: true,
        pillars: ["corporate", "social", "public"],
        title: l("Events & Experience Production", "ইভেন্ট ও এক্সপেরিয়েন্স প্রোডাকশন"),
        items: [
          l("Corporate conferences and summits", "কর্পোরেট কনফারেন্স ও সামিট"),
          l("Product launches and award ceremonies", "পণ্য উন্মোচন ও পুরস্কার অনুষ্ঠান"),
          l("Exhibitions and trade fairs", "প্রদর্শনী ও বাণিজ্য মেলা"),
          l("Weddings and social celebrations", "বিয়ে ও সামাজিক উৎসব"),
          l("Concerts, sports and cultural events", "কনসার্ট, ক্রীড়া ও সাংস্কৃতিক আয়োজন"),
          l("Government and institutional events", "সরকারি ও প্রাতিষ্ঠানিক অনুষ্ঠান"),
        ],
      },
      {
        id: "activation",
        pillars: ["corporate", "public"],
        title: l("Brand Activation & Experiential Marketing", "ব্র্যান্ড অ্যাক্টিভেশন ও এক্সপেরিয়েন্শিয়াল মার্কেটিং"),
        items: [
          l("Nationwide roadshows", "সারাদেশে রোডশো"),
          l("Retail and mall activations", "রিটেইল ও মল অ্যাক্টিভেশন"),
          l("Product sampling campaigns", "পণ্যের স্যাম্পলিং ক্যাম্পেইন"),
          l("Dealer and distributor engagement", "ডিলার ও পরিবেশক সম্পৃক্ততা"),
          l("Campus activation", "ক্যাম্পাস অ্যাক্টিভেশন"),
          l("Sports sponsorship activation", "ক্রীড়া স্পনসরশিপ অ্যাক্টিভেশন"),
        ],
      },
      {
        id: "infrastructure",
        pillars: ["corporate", "public"],
        title: l("Exhibition, Production & Infrastructure", "প্রদর্শনী, প্রোডাকশন ও অবকাঠামো"),
        items: [
          l("Exhibition booth design and fabrication", "প্রদর্শনী বুথের ডিজাইন ও নির্মাণ"),
          l("Stage and backdrop production", "মঞ্চ ও ব্যাকড্রপ তৈরি"),
          l("LED screens, sound and lighting", "এলইডি স্ক্রিন, সাউন্ড ও লাইটিং"),
          l("Venue branding and signage", "ভেন্যু ব্র্যান্ডিং ও সাইনেজ"),
          l("Event furniture and fabrication", "ইভেন্ট ফার্নিচার ও ফ্যাব্রিকেশন"),
          l("Technical production management", "টেকনিক্যাল প্রোডাকশন ব্যবস্থাপনা"),
        ],
      },
      {
        id: "branding",
        pillars: ["corporate"],
        title: l("Corporate Branding, Print & Merchandise", "কর্পোরেট ব্র্যান্ডিং, প্রিন্ট ও মার্চেন্ডাইজ"),
        items: [
          l("Corporate identity and graphic design", "কর্পোরেট আইডেন্টিটি ও গ্রাফিক ডিজাইন"),
          l("Corporate printing", "কর্পোরেট প্রিন্টিং"),
          l("Promotional merchandise", "প্রচারমূলক মার্চেন্ডাইজ"),
          l("Executive gift boxes", "এক্সিকিউটিভ গিফট বক্স"),
          l("Employee welcome kits", "কর্মীদের ওয়েলকাম কিট"),
          l("Annual reports and corporate publications", "বার্ষিক প্রতিবেদন ও কর্পোরেট প্রকাশনা"),
        ],
      },
      {
        id: "digital",
        pillars: ["corporate", "social", "public"],
        title: l("Digital, Content & Event Technology", "ডিজিটাল, কনটেন্ট ও ইভেন্ট প্রযুক্তি"),
        items: [
          l("Event photography and videography", "ইভেন্ট ফটোগ্রাফি ও ভিডিওগ্রাফি"),
          l("Reels and aftermovies", "রিলস ও আফটারমুভি"),
          l("Livestreaming and hybrid events", "লাইভস্ট্রিমিং ও হাইব্রিড ইভেন্ট"),
          l("Digital invitations and registration", "ডিজিটাল আমন্ত্রণ ও নিবন্ধন"),
          l("Event microsites", "ইভেন্ট মাইক্রোসাইট"),
          l("Social media event campaigns and reporting", "সোশ্যাল মিডিয়া ইভেন্ট ক্যাম্পেইন ও রিপোর্টিং"),
        ],
      },
      {
        id: "weddings",
        pillars: ["social"],
        title: l("Weddings & Social Celebrations", "বিয়ে ও সামাজিক উৎসব"),
        summary: l("Meticulous attention to every detail.", "প্রতিটি খুঁটিনাটিতে নিখুঁত মনোযোগ।"),
        items: [
          l("Weddings and receptions", "বিয়ে ও রিসেপশন"),
          l("Holud and Mehendi ceremonies", "গায়ে হলুদ ও মেহেদি অনুষ্ঠান"),
          l("Engagement parties", "এনগেজমেন্ট পার্টি"),
          l("Anniversaries and birthday parties", "বার্ষিকী ও জন্মদিনের পার্টি"),
          l("Gala dinners and banquets", "গালা ডিনার ও ভোজসভা"),
        ],
      },
    ],
  },
};

export const whyUs: WhyUsSectionData = {
  id: "why-us-1",
  type: "whyUs",
  sortOrder: 4,
  isVisible: true,
  content: {
    title: l("When you work with us, you work with the source.", "আমাদের সাথে কাজ মানেই সরাসরি উৎসের সাথে কাজ।"),
    subtitle: l(
      "Clients often face fragmented vendor chains, layered subcontracting and high agency markups. We close that gap through direct-source execution.",
      "ক্লায়েন্টদের প্রায়ই খণ্ডিত ভেন্ডর চেইন, স্তরে স্তরে সাবকন্ট্রাক্টিং ও এজেন্সির উচ্চ মার্কআপের মুখোমুখি হতে হয়। আমরা সরাসরি-উৎস থেকে বাস্তবায়নের মাধ্যমে সেই ফাঁক পূরণ করি।",
    ),
    pairs: [
      {
        id: "vendors",
        challenge: l("Fragmented vendors that leave the client coordinating everything.", "খণ্ডিত ভেন্ডর, যেখানে সবকিছু সমন্বয়ের দায় ক্লায়েন্টের ঘাড়ে।"),
        advantage: l("One accountable team from first concept to live execution.", "প্রথম ধারণা থেকে সরাসরি বাস্তবায়ন পর্যন্ত একটিমাত্র দায়বদ্ধ দল।"),
      },
      {
        id: "cost",
        challenge: l("Multi-tier subcontracting that inflates cost for print, gifting and fabrication.", "প্রিন্ট, গিফটিং ও ফ্যাব্রিকেশনে বহুস্তরীয় সাবকন্ট্রাক্টিং, যা খরচ বাড়িয়ে দেয়।"),
        advantage: l("Competitive, transparent pricing with direct control of creative, print and production.", "ক্রিয়েটিভ, প্রিন্ট ও প্রোডাকশনের সরাসরি নিয়ন্ত্রণসহ প্রতিযোগিতামূলক ও স্বচ্ছ মূল্য।"),
      },
      {
        id: "branding",
        challenge: l("Events delivered without matching branding and print support.", "ব্র্যান্ডিং ও প্রিন্ট সহায়তার সঙ্গে মিল নেই এমন ইভেন্ট।"),
        advantage: l("Integrated stage, fashion and concert production with in-house branding and AV.", "ইন-হাউস ব্র্যান্ডিং ও এভিসহ সমন্বিত মঞ্চ, ফ্যাশন ও কনসার্ট প্রোডাকশন।"),
      },
      {
        id: "year-round",
        challenge: l("Support that stops after a single occasion.", "একটি আয়োজন শেষ হলেই থেমে যায় এমন সহায়তা।"),
        advantage: l("Year-round delivery: booths, dealer meets, summits, roadshows and family celebrations.", "সারা বছর সেবা: বুথ, ডিলার মিট, সামিট, রোডশো ও পারিবারিক উৎসব।"),
      },
    ],
  },
};

export const portfolio: PortfolioSectionData = {
  id: "portfolio-1",
  type: "portfolio",
  sortOrder: 5,
  isVisible: true,
  content: {
    title: l("Event and activation portfolio", "ইভেন্ট ও অ্যাক্টিভেশন পোর্টফোলিও"),
    subtitle: l(
      "From nationwide Bangladesh Premier League roadshows to institutional ceremonies, banquets and cultural festivals.",
      "দেশব্যাপী বাংলাদেশ প্রিমিয়ার লিগ রোডশো থেকে প্রাতিষ্ঠানিক অনুষ্ঠান, ভোজসভা ও সাংস্কৃতিক উৎসব পর্যন্ত।",
    ),
    items: [
      { id: "festival", featured: true, pillar: "public", caption: l("Festival celebration and special FX", "উৎসব উদযাপন ও স্পেশাল এফেক্টস") },
      { id: "publication", pillar: "corporate", caption: l("Publication ceremony", "প্রকাশনা অনুষ্ঠান") },
      { id: "archway", pillar: "corporate", caption: l("LED branded archway", "এলইডি ব্র্যান্ডেড তোরণ") },
      { id: "reception", pillar: "social", caption: l("Reception stage and decor", "রিসেপশন মঞ্চ ও সজ্জা") },
      { id: "rally", pillar: "public", caption: l("Promotional rally", "প্রচারমূলক র‍্যালি") },
    ],
  },
};

export const engagement: EngagementSectionData = {
  id: "engagement-1",
  type: "engagement",
  sortOrder: 6,
  isVisible: true,
  content: {
    title: l("Three ways to work with us", "আমাদের সাথে কাজের তিনটি উপায়"),
    subtitle: l(
      "To deliver seamlessly nationwide, we coordinate with premier venues, technical AV specialists, caterers and ticketing platforms, so each project runs under one accountable team.",
      "সারাদেশে নির্বিঘ্নে সেবা দিতে আমরা শীর্ষস্থানীয় ভেন্যু, টেকনিক্যাল এভি বিশেষজ্ঞ, ক্যাটারার ও টিকিটিং প্ল্যাটফর্মের সঙ্গে সমন্বয় করি, ফলে প্রতিটি প্রকল্প চলে একটিমাত্র দায়বদ্ধ দলের অধীনে।",
    ),
    cta: { label: l("Request a quote", "কোটেশন চান"), href: "/#contact" },
    models: [
      {
        id: "turnkey",
        name: l("Turnkey event production", "টার্নকি ইভেন্ট প্রোডাকশন"),
        bestFor: [l("Summits", "সামিট"), l("Launches", "লঞ্চ"), l("Award nights", "অ্যাওয়ার্ড নাইট"), l("Weddings", "বিয়ে"), l("Concerts", "কনসার্ট")],
        deliverables: [
          l("Concept design", "কনসেপ্ট ডিজাইন"),
          l("Venue and AV", "ভেন্যু ও এভি"),
          l("Stage and decor", "মঞ্চ ও সজ্জা"),
          l("Catering coordination", "ক্যাটারিং সমন্বয়"),
          l("On-site management", "অনসাইট ব্যবস্থাপনা"),
        ],
      },
      {
        id: "print",
        name: l("Corporate print and gifting", "কর্পোরেট প্রিন্ট ও গিফটিং"),
        bestFor: [l("Trade shows", "ট্রেড শো"), l("AGMs", "এজিএম"), l("Milestones", "মাইলফলক উদযাপন"), l("Brand campaigns", "ব্র্যান্ড ক্যাম্পেইন")],
        deliverables: [
          l("Latex and digital print", "ল্যাটেক্স ও ডিজিটাল প্রিন্ট"),
          l("Brochures", "ব্রোশিওর"),
          l("ID cards", "আইডি কার্ড"),
          l("Crests", "ক্রেস্ট"),
          l("T-shirts and mugs", "টি-শার্ট ও মগ"),
          l("Gift boxes", "গিফট বক্স"),
        ],
      },
      {
        id: "identity",
        name: l("Brand identity and roadshows", "ব্র্যান্ড আইডেন্টিটি ও রোডশো"),
        bestFor: [l("Rebrands", "রিব্র্যান্ডিং"), l("Sports leagues", "ক্রীড়া লিগ"), l("Regional activations", "আঞ্চলিক অ্যাক্টিভেশন")],
        deliverables: [
          l("Logo and stationery design", "লোগো ও স্টেশনারি ডিজাইন"),
          l("Corporate profiling", "কর্পোরেট প্রোফাইলিং"),
          l("Roadshow floats", "রোডশো ফ্লোট"),
          l("Field teams", "মাঠপর্যায়ের দল"),
        ],
      },
    ],
  },
};

export const about: AboutSectionData = {
  id: "about-1",
  type: "about",
  sortOrder: 7,
  isVisible: true,
  content: {
    title: l("About Elite Expertise", "Elite Expertise সম্পর্কে"),
    philosophy: l("Elite Expertise: beyond extraordinary.", "এলিট এক্সপার্টিজ: অসাধারণেরও ওপরে।"),
    paragraphs: [
      l(
        "Elite Expertise is a premier, full-service event management, brand activation and creative solutions agency in Bangladesh. Guided by our philosophy, “Beyond Extraordinary”, we bridge creative imagination and strategic execution, from national summits and corporate launches to nationwide roadshows, sporting tournaments and intimate family celebrations.",
        "এলিট এক্সপার্টিজ বাংলাদেশের একটি শীর্ষস্থানীয় পূর্ণসেবা ইভেন্ট ম্যানেজমেন্ট, ব্র্যান্ড অ্যাক্টিভেশন ও সৃজনশীল সমাধানের প্রতিষ্ঠান। “Beyond Extraordinary” দর্শনে চালিত হয়ে আমরা সৃজনশীল কল্পনা ও কৌশলগত বাস্তবায়নের সেতুবন্ধন করি, জাতীয় সামিট ও কর্পোরেট লঞ্চ থেকে দেশব্যাপী রোডশো, ক্রীড়া টুর্নামেন্ট ও আপন পারিবারিক উৎসব পর্যন্ত।",
      ),
      l(
        "We develop powerful business concepts that help brands expand their footprint, cut through the noise and connect with their audiences. When you partner with Elite Expertise, you work directly with the source, eliminating middlemen to ensure cost-effectiveness, uncompromising quality and precision on every project.",
        "আমরা শক্তিশালী ব্যবসায়িক ধারণা তৈরি করি, যা ব্র্যান্ডকে বিস্তৃতি পেতে, ভিড়ের মধ্যে আলাদা হতে এবং দর্শকের সঙ্গে সংযোগ গড়তে সাহায্য করে। এলিট এক্সপার্টিজের সঙ্গে কাজ করলে আপনি সরাসরি উৎসের সঙ্গে কাজ করেন; মধ্যস্বত্বভোগী না থাকায় প্রতিটি প্রকল্পে থাকে সাশ্রয়, আপসহীন মান ও নিখুঁত বাস্তবায়ন।",
      ),
    ],
    vision: l(
      "To set new benchmarks in the art of event experiences, transforming bold visions into timeless moments and becoming a name synonymous with distinction, innovation and excellence.",
      "ইভেন্ট অভিজ্ঞতার শিল্পে নতুন মানদণ্ড স্থাপন করা, সাহসী স্বপ্নকে কালজয়ী মুহূর্তে রূপ দেওয়া এবং বৈশিষ্ট্য, উদ্ভাবন ও শ্রেষ্ঠত্বের সমার্থক নাম হয়ে ওঠা।",
    ),
    mission: l(
      "To conceptualize and orchestrate extraordinary experiences through creative vision, strategic expertise and impeccable execution, turning every occasion into something truly exceptional.",
      "সৃজনশীল দৃষ্টিভঙ্গি, কৌশলগত দক্ষতা ও নিখুঁত বাস্তবায়নের মাধ্যমে অসাধারণ অভিজ্ঞতার পরিকল্পনা ও পরিচালনা করা, প্রতিটি উপলক্ষকে সত্যিকার অর্থে বিশেষ করে তোলা।",
    ),
    organization: {
      title: l("How we are organized", "আমরা যেভাবে সংগঠিত"),
      groups: [
        {
          id: "leadership",
          name: l("Executive leadership", "নির্বাহী নেতৃত্ব"),
          description: l("The Chairman, Managing Director and Director of Finance set the strategic direction.", "চেয়ারম্যান, ব্যবস্থাপনা পরিচালক ও অর্থ পরিচালক কৌশলগত দিকনির্দেশনা ঠিক করেন।"),
        },
        {
          id: "operations",
          name: l("Operational execution", "পরিচালনা ও বাস্তবায়ন"),
          description: l("The Manager of Operation and Operation Executive lead planning executives, event coordinators and on-ground volunteers.", "অপারেশন ম্যানেজার ও অপারেশন এক্সিকিউটিভ প্ল্যানিং এক্সিকিউটিভ, ইভেন্ট কোঅর্ডিনেটর ও মাঠপর্যায়ের স্বেচ্ছাসেবকদের নেতৃত্ব দেন।"),
        },
        {
          id: "creative",
          name: l("Creative and marketing", "ক্রিয়েটিভ ও মার্কেটিং"),
          description: l("The Marketing Manager and Marketing Officer work with our brand and graphic designers.", "মার্কেটিং ম্যানেজার ও মার্কেটিং অফিসার আমাদের ব্র্যান্ড ও গ্রাফিক ডিজাইনারদের সঙ্গে কাজ করেন।"),
        },
      ],
    },
  },
};

const names = ["NBR", "BSCCL", "BFF", "Bangladesh Chess Federation", "Saif Global Sports", "BPL", "Rotary International", "Rotaract", "Omicon Group", "Milk Vita", "Lafarge Holcim"];

export const clients: ClientsSectionData = {
  id: "clients-1",
  type: "clients",
  sortOrder: 2,
  isVisible: true,
  content: {
    title: l("Trusted by organizations across Bangladesh", "বাংলাদেশজুড়ে বিশ্বস্ত প্রতিষ্ঠানসমূহ"),
    clients: names.map((name) => ({ id: name.toLowerCase().replace(/\W+/g, "-"), name })),
  },
};

export const contact: ContactSectionData = {
  id: "contact-1",
  type: "contact",
  sortOrder: 8,
  isVisible: true,
  content: {
    title: l("Let's create memories that move your brand forward.", "চলুন এমন স্মৃতি গড়ি, যা আপনার ব্র্যান্ডকে এগিয়ে নেয়।"),
    subtitle: l(
      "Tell us about your event, print or brand project and we will come back with a plan and a custom quotation.",
      "আপনার ইভেন্ট, প্রিন্ট বা ব্র্যান্ড প্রকল্পের কথা জানান। আমরা একটি পরিকল্পনা ও কাস্টম কোটেশনসহ উত্তর দেব।",
    ),
    options: [
      l("Schedule a creative consultation", "ক্রিয়েটিভ পরামর্শের সময় নিন"),
      l("Request a custom quotation", "কাস্টম কোটেশনের অনুরোধ করুন"),
      l("Plan your next event, print or brand project", "আপনার পরবর্তী ইভেন্ট, প্রিন্ট বা ব্র্যান্ড প্রকল্প পরিকল্পনা করুন"),
    ],
    eventTypes: [
      { value: "corporate", label: l("Corporate event", "কর্পোরেট ইভেন্ট") },
      { value: "social", label: l("Wedding or social celebration", "বিয়ে বা সামাজিক উৎসব") },
      { value: "activation", label: l("Roadshow or brand activation", "রোডশো বা ব্র্যান্ড অ্যাক্টিভেশন") },
      { value: "exhibition", label: l("Exhibition or booth", "প্রদর্শনী ও বুথ") },
      { value: "print", label: l("Print, gifting or branding", "প্রিন্ট, গিফটিং ও ব্র্যান্ডিং") },
      { value: "other", label: l("Something else", "অন্য কিছু") },
    ],
    successTitle: l("Thank you. We have your request.", "ধন্যবাদ। আপনার অনুরোধ আমরা পেয়েছি।"),
    successBody: l("Our team will contact you on the phone number you gave.", "আপনার দেওয়া ফোন নম্বরে আমাদের দল যোগাযোগ করবে।"),
  },
};

export const homePage: PageData = {
  slug: "home",
  seo: {
    title: l("Event management and brand activation in Bangladesh", "বাংলাদেশে ইভেন্ট ম্যানেজমেন্ট ও ব্র্যান্ড অ্যাক্টিভেশন"),
    description: l(
      "Elite Expertise delivers event production, weddings, brand activation, exhibition infrastructure, corporate branding and print across Bangladesh, direct from the source.",
      "এলিট এক্সপার্টিজ বাংলাদেশজুড়ে ইভেন্ট প্রোডাকশন, বিয়ে, ব্র্যান্ড অ্যাক্টিভেশন, প্রদর্শনী অবকাঠামো এবং কর্পোরেট ব্র্যান্ডিং ও প্রিন্ট সেবা দেয়, সরাসরি উৎস থেকে।",
    ),
  },
  sections: [hero, clients, services, whyUs, portfolio, engagement, about, contact],
};
