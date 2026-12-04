export interface ServicePageData {
  slug: string;
  number: string;
  category: string;
  title: string;
  gradientTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  detailsTitle: string;
  detailsDescription: string;
  detailsDescriptionTwo: string;
  disciplines: string[];
  whatWeDo?: { number: string; title: string; description: string }[];
  approachIntro: string;
  approachHeading: string;
  steps: { number: string; title: string; description: string; tags?: string[] }[];
  deliverables: { number: string; title: string }[];
  deliverablesDescription: string;
  whatYouGetHeading?: string;
  faqs: { question: string; answer: string }[];
}

const commonSteps = (steps: ServicePageData["steps"]) => steps;

export const servicePages: Record<string, ServicePageData> = {
  "brand-strategy": {
    slug: "brand-strategy",
    number: "01",
    category: "Brand Strategy",
    title: "Brand",
    gradientTitle: "Strategy.",
    description: "We help brands discover their voice, define their position and create a foundation for sustainable growth.",
    image: "/img/service.png",
    imageAlt: "Brand strategy workshop",
    detailsTitle: "Brand Strategy",
    detailsDescription: "Strategy is the spine of everything we build. We create the thinking that makes your brand impossible to ignore — and hard to forget.",
    detailsDescriptionTwo: "Our brand strategy practice combines market intelligence, audience psychology and creative intuition to give you a positioning that is both defensible and distinctive.",
    disciplines: ["Research", "Positioning", "Messaging", "Brand Architecture", "Customer Insights"],
    approachHeading: "Five steps to a distinctive brand.",
    approachIntro: "Every brand strategy engagement follows a proven creative process — rigorous enough to deliver real insight, flexible enough to meet you where you are.",
    steps: commonSteps([
      { number: "01", title: "Discovery & Research", description: "We dig deep into your market, competitors and audience to uncover the insights behind every strategic decision.", tags: ["Market Analysis", "Audience Research", "Competitive Audit"] },
      { number: "02", title: "Positioning", description: "We define your unique space in the market with a positioning that is authentic and compelling.", tags: ["Value Proposition", "Differentiation", "Market Fit"] },
      { number: "03", title: "Messaging Architecture", description: "We build a messaging framework that speaks consistently across every touchpoint.", tags: ["Brand Voice", "Tone of Voice", "Key Messages"] },
      { number: "04", title: "Brand Architecture", description: "We structure how your brand, sub-brands and products relate to each other, ready for scale.", tags: ["Portfolio Strategy", "Brand Hierarchy", "Naming System"] },
      { number: "05", title: "Customer Insights", description: "We translate data and conversations into a clear understanding of your customers.", tags: ["Persona Development", "Journey Mapping", "Insight Synthesis"] },
    ]),
    deliverablesDescription: "A clear, actionable set of deliverables that gives your team everything needed to build and grow with confidence.",
    deliverables: ["Brand Strategy Document", "Positioning Statement", "Core Messaging Framework", "Brand Voice Guidelines", "Audience Personas", "Competitive Landscape Report", "Brand Architecture Map", "Customer Journey Map"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "What makes your brand strategy different?", answer: "Our approach combines research, positioning, messaging and creative thinking to build a strategy that is practical, distinctive and aligned with your business goals." },
      { question: "How long does a brand strategy project take?", answer: "Most brand strategy engagements take several weeks depending on the scope, complexity and level of research required." },
      { question: "Do you work with early-stage startups?", answer: "Yes. We work with early-stage startups as well as established businesses that need stronger positioning, messaging and brand direction." },
      { question: "What do we need to bring to the process?", answer: "We ask you to bring your business context, goals, customer understanding and an openness to collaborate." },
    ],
  },
  "brand-identity": {
    slug: "brand-identity", number: "07", category: "Brand Identity", title: "Brand", gradientTitle: "Identity.",
    description: "We turn the right strategy into a distinctive visual system that people recognise, remember and trust.", image: "/uploads/services/services/items/0/image.png", imageAlt: "Brand identity design",
    detailsTitle: "Brand Identity", detailsDescription: "A strong identity gives every idea a recognisable shape. We create flexible visual systems that make your brand unmistakable wherever it shows up.", detailsDescriptionTwo: "From the logo and typography to colour, imagery and motion, every element is designed to work together with clarity and character.", disciplines: ["Strategy", "Positioning", "Visual Identity", "Brand Collaterals", "Guidelines"],
    whatWeDo: [
      { number: "01", title: "Strategy", description: "Before we touch the visuals, we get into the thinking. What does your brand stand for? Who needs to know about it? And what makes it worth choosing? We connect the dots between your business, your audience, and your goals to give your brand a direction that actually makes sense." },
      { number: "02", title: "Positioning", description: "Your brand shouldn’t blend into a market full of lookalikes. We figure out what makes you different, what your audience cares about, and where you can own your space. The result? A clear point of view and a brand people have a reason to pick, not just another option on the list." },
      { number: "03", title: "Visual Identity", description: "Time to give your brand its look and feel. From logos and colour palettes to typography and graphic elements, we build a visual language that matches your personality. Every detail has a role, every element works together, and the whole thing feels like you, not a template picked off the internet." },
      { number: "04", title: "Brand Collaterals", description: "Your identity needs to show up well everywhere, not just on your website. We take your brand across business cards, stationery, presentations, and digital creatives, making sure every touchpoint feels connected. Different formats, one consistent brand identity." },
      { number: "05", title: "Guidelines", description: "A great identity only works when people know how to use it. We put together clear, practical guidelines for your logo, colours, typography, imagery, and other visual elements. No guesswork, no random design choices, just a shared playbook that keeps your brand looking like itself." },
    ],
    approachHeading: "Five steps to a brand that feels like you.", approachIntro: "No jumping straight into logos. No designing just because something looks cool. We get the thinking right first, then turn it into an identity that feels right for your brand and works in the real world.", steps: commonSteps([
      { number: "01", title: "Get to Know Your Brand", description: "We get to know your business, audience, competitors, and ambitions before jumping into ideas. The better we understand the bigger picture, the smarter our next moves become." },
      { number: "02", title: "Find Your Difference", description: "We pin down what makes your brand different and why people should care. That becomes the starting point for your positioning, messaging, and creative direction." },
      { number: "03", title: "Bring It to Life", description: "We turn the strategy into a visual identity, exploring the right mix of logos, colours, typography, and design elements to make your brand instantly feel like itself." },
      { number: "04", title: "Take It Everywhere", description: "We bring your identity into the real world, from business stationery and presentations to packaging and digital assets. The brand stays consistent, wherever it shows up." },
      { number: "05", title: "Make It Consistent", description: "We put the rules and assets in one place, so your team knows what goes where and how everything should look. Consistency gets easier when everyone’s on the same page." },
    ]),
    whatYouGetHeading: "Everything you need to bring your brand together.", deliverablesDescription: "The strategy, visuals, and brand assets to show up consistently and make every touchpoint feel connected.", deliverables: ["Brand Strategy Document", "Brand Positioning", "Logo & Visual Identity", "Colour & Typography System", "Brand Collaterals", "Brand Guidelines", "Digital Brand Assets", "Organised Asset Handover"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "Do you create a logo from scratch?", answer: "Yes. We build identity systems around the right idea, including the logo, typography, colour and supporting visual language." },
      { question: "Can you work with an existing logo?", answer: "Yes. We can refine, extend or systemise an existing identity when the foundations are worth keeping." },
      { question: "Will our team be able to use the identity?", answer: "Absolutely. Every identity includes clear guidelines and practical examples for day-to-day use." },
      { question: "What industries do you work with?", answer: "We work across industries, especially with ambitious businesses that want a clearer and more distinctive presence." },
    ],
  },
  "search-ai-visibility": {
    slug: "search-ai-visibility", number: "01", category: "Search & AI Visibility", title: "Search & AI", gradientTitle: "Visibility.",
    description: "We help the right people find you in search results, local listings and the AI-generated answers shaping discovery.", image: "/uploads/services/services/items/1/image.png", imageAlt: "Search and AI visibility dashboard",
    detailsTitle: "Search & AI Visibility", detailsDescription: "Being online is easy. Getting noticed is the real game. We make your brand easier to discover wherever people are looking for answers.", detailsDescriptionTwo: "Our work connects technical SEO, useful content and emerging answer-engine practices so visibility turns into qualified attention.", disciplines: ["Technical SEO", "Content Strategy", "Answer Engine Optimisation", "Generative Engine Optimisation", "Local SEO"],
    approachHeading: "Five ways to get found.", approachIntro: "We combine search fundamentals with emerging AI discovery patterns to build visibility that compounds over time.", steps: commonSteps([
      { number: "01", title: "Visibility Audit", description: "We map how your brand appears today and identify the gaps holding discovery back.", tags: ["Technical Audit", "Search Demand", "Competitor Review"] },
      { number: "02", title: "Search Strategy", description: "We prioritise the topics, audiences and search opportunities most likely to drive growth.", tags: ["Keyword Mapping", "Content Priorities", "Intent"] },
      { number: "03", title: "Technical Foundation", description: "We fix the site signals that help search engines and AI systems understand your business.", tags: ["Crawlability", "Schema", "Performance"] },
      { number: "04", title: "Authority Building", description: "We create useful, credible content that earns attention and reinforces expertise.", tags: ["Content", "Digital PR", "Internal Linking"] },
      { number: "05", title: "Measure & Improve", description: "We track the right visibility and conversion signals, then keep refining the system.", tags: ["Reporting", "Testing", "Iteration"] },
    ]),
    deliverablesDescription: "A visibility system that helps your brand show up in the moments that matter.", deliverables: ["Visibility Audit", "Keyword & Intent Map", "Technical SEO Roadmap", "Content Opportunities", "AI Visibility Playbook", "Local Search Setup", "Monthly Reporting", "Optimisation Sprints"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "How is AI visibility different from SEO?", answer: "SEO helps you appear in search results; AI visibility also considers how answer engines understand, summarise and recommend your brand." },
      { question: "How quickly will we see results?", answer: "Timelines vary by market and starting point, but we focus on early technical wins while building sustainable long-term visibility." },
      { question: "Do you also create content?", answer: "Yes. We can plan, write and optimise content that answers real customer questions and supports your business goals." },
      { question: "Can you work with our existing marketing team?", answer: "Yes. We regularly work alongside internal teams and developers to make the strategy practical to implement." },
    ],
  },
  "social-media-strategy": {
    slug: "social-media-strategy", number: "02", category: "Social Media Strategy", title: "Social Media", gradientTitle: "Strategy.",
    description: "We build social systems that feel native to the platform, true to your brand and worth stopping for.", image: "/uploads/services/services/items/2/image.png", imageAlt: "Social media content planning",
    detailsTitle: "Social Media Strategy", detailsDescription: "No copy-paste content. No posting just for the sake of it. We give your brand a sharper point of view and a social rhythm people want to follow.", detailsDescriptionTwo: "From content pillars and creator collaborations to community behaviour and campaign moments, we connect the everyday post to the bigger brand story.", disciplines: ["Content Strategy", "Campaign Planning", "Creator Partnerships", "Community", "Trend Research"],
    approachHeading: "Five moves for social that clicks.", approachIntro: "The best social presence is consistent without becoming predictable. We create the strategy, formats and feedback loops to make that possible.", steps: commonSteps([
      { number: "01", title: "Audience & Culture", description: "We understand what your audience cares about, shares and talks about right now.", tags: ["Audience", "Culture", "Platform Fit"] },
      { number: "02", title: "Content System", description: "We define the pillars, formats and voice that make content easier to create and recognise.", tags: ["Pillars", "Formats", "Tone"] },
      { number: "03", title: "Campaign Moments", description: "We turn launches, offers and stories into social-first ideas built for attention.", tags: ["Campaigns", "Launches", "Activations"] },
      { number: "04", title: "Creators & Community", description: "We bring the right people and conversations into the brand world.", tags: ["Creators", "Collabs", "Engagement"] },
      { number: "05", title: "Learn & Optimise", description: "We use performance signals and audience response to keep making the work sharper.", tags: ["Analytics", "Testing", "Iteration"] },
    ]),
    deliverablesDescription: "A social system that gives your team clarity, consistency and more reasons to create.", deliverables: ["Social Strategy", "Content Pillars", "Monthly Content Plan", "Campaign Concepts", "Creator Shortlist", "Platform Playbooks", "Community Guidelines", "Performance Reports"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "Which platforms do you work on?", answer: "We choose platforms based on your audience and goals, with experience across Instagram, LinkedIn, YouTube, TikTok and more." },
      { question: "Do you create the content too?", answer: "Yes. We can provide strategy, concepts, copy, design direction, production and publishing support depending on the engagement." },
      { question: "How often should we post?", answer: "There is no magic number. We build a sustainable rhythm around your audience, resources and the quality of ideas available." },
      { question: "Can you help with influencer campaigns?", answer: "Yes. We can support creator research, outreach, campaign concepts, briefing and performance review." },
    ],
  },
  "performance-marketing": {
    slug: "performance-marketing", number: "03", category: "Performance Marketing", title: "Performance", gradientTitle: "Marketing.",
    description: "We turn smarter media, sharper creative and better conversion paths into growth you can actually measure.", image: "/uploads/services/services/items/3/image.png", imageAlt: "Performance marketing campaign dashboard",
    detailsTitle: "Performance Marketing", detailsDescription: "Clicks are cool. Conversions are better. We connect media strategy, creative testing and conversion thinking so your budget works harder.", detailsDescriptionTwo: "From first click to repeat customer, we find the friction, build the right experiments and keep improving what moves the needle.", disciplines: ["Google Ads", "Meta Ads", "Lead Generation", "Conversion Rate Optimisation", "Retargeting"],
    approachHeading: "Five steps from click to growth.", approachIntro: "Performance improves when media, message and experience work together. That is the system we build and optimise.", steps: commonSteps([
      { number: "01", title: "Growth Audit", description: "We review your funnel, tracking, media and customer journey to find the biggest opportunities.", tags: ["Account Audit", "Funnel Review", "Analytics"] },
      { number: "02", title: "Channel Strategy", description: "We choose the right mix of channels, audiences and budgets for your growth stage.", tags: ["Media Plan", "Audiences", "Budgeting"] },
      { number: "03", title: "Creative Testing", description: "We build and test messages and creative angles that make the right people take notice.", tags: ["Ad Concepts", "Copy", "Visuals"] },
      { number: "04", title: "Conversion System", description: "We remove friction from landing pages, forms and follow-up so interest becomes action.", tags: ["CRO", "Landing Pages", "Lead Flow"] },
      { number: "05", title: "Scale What Works", description: "We use clean reporting and disciplined experiments to grow the winners.", tags: ["Reporting", "Optimisation", "Scaling"] },
    ]),
    deliverablesDescription: "A performance engine that makes spend, creative and conversion work together.", deliverables: ["Growth Audit", "Media Strategy", "Campaign Setup", "Creative Testing Plan", "Landing Page Recommendations", "Tracking Setup", "Weekly Optimisation", "Performance Reporting"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "Which ad platforms do you manage?", answer: "We work across Google, Meta and other relevant platforms based on where your audience converts best." },
      { question: "What budget do we need to start?", answer: "The right starting budget depends on your market and goals. We recommend a testable level that can produce useful learning." },
      { question: "Do you guarantee a specific ROAS?", answer: "No agency can responsibly guarantee a result. We can guarantee a clear testing process, transparent reporting and continuous optimisation." },
      { question: "Can you improve an existing campaign?", answer: "Yes. Auditing and improving an existing account is often the fastest way to find practical gains." },
    ],
  },
  "web-design-development": {
    slug: "web-design-development", number: "04", category: "Web Design & Development", title: "Web Design &", gradientTitle: "Development.",
    description: "We design and build digital experiences that look sharp, work smoothly and move visitors towards action.", image: "/img/portfolioinner.png", imageAlt: "Web design and development project",
    detailsTitle: "Web Design & Development", detailsDescription: "Good looks are a start. Great experiences seal the deal. We bring strategy, interface design and reliable development into one focused process.", detailsDescriptionTwo: "Whether you need a marketing site, SaaS platform or ecommerce experience, we build digital products that are clear for users and useful for the business behind them.", disciplines: ["UX Strategy", "UI Design", "Web Development", "SaaS Platforms", "E-commerce"],
    approachHeading: "Five steps to a better digital experience.", approachIntro: "We make complex digital work feel clear, collaborative and connected to the outcomes your business needs.", steps: commonSteps([
      { number: "01", title: "Goals & Discovery", description: "We align on the audience, business goals and information the experience needs to carry.", tags: ["Research", "Goals", "Content"] },
      { number: "02", title: "Structure & UX", description: "We turn requirements into a clear information architecture and user journey.", tags: ["Sitemap", "Flows", "Wireframes"] },
      { number: "03", title: "Interface Design", description: "We create a visual system and responsive interface that feels unmistakably yours.", tags: ["UI Design", "Prototype", "Design System"] },
      { number: "04", title: "Build & Integrate", description: "We develop the experience with clean, maintainable code and the integrations you need.", tags: ["Development", "CMS", "Integrations"] },
      { number: "05", title: "Launch & Improve", description: "We test, launch and keep improving the experience as real users show us what matters.", tags: ["QA", "Launch", "Iteration"] },
    ]),
    deliverablesDescription: "A digital experience that is easier to use, easier to manage and built to grow.", deliverables: ["Discovery Workshop", "Sitemap & Wireframes", "Responsive UI Design", "Design System", "Custom Development", "CMS Setup", "Analytics Setup", "Launch Support"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "Do you design and develop websites in-house?", answer: "Yes. Our design and development process is connected from the start so the final experience is both beautiful and buildable." },
      { question: "Can you work with our existing CMS?", answer: "Usually, yes. We can work with your existing stack or recommend a better fit based on your team and content needs." },
      { question: "How long does a website take?", answer: "Most projects take four to eight weeks, with timing shaped by scope, content, feedback and integrations." },
      { question: "Do you provide support after launch?", answer: "Yes. We can provide launch support, training, maintenance and ongoing optimisation." },
    ],
  },
  "creative-design": {
    slug: "creative-design", number: "05", category: "Creative Design", title: "Creative", gradientTitle: "Design.",
    description: "We turn ideas into bold visual assets that make campaigns clearer, brands stronger and audiences look twice.", image: "/img/ipl.png", imageAlt: "Creative design work",
    detailsTitle: "Creative Design", detailsDescription: "Basic visuals? Not our thing. We bring concept, craft and consistency to the creative that helps your brand stand out in the real world.", detailsDescriptionTwo: "From campaign systems and social assets to motion, presentations and marketing collateral, we make sure every piece earns its place.", disciplines: ["Graphic Design", "Campaign Creatives", "Motion Graphics", "Video Editing", "Marketing Collateral"],
    approachHeading: "Five ways to make ideas land.", approachIntro: "Great creative is a mix of a strong idea, the right format and a finish that makes people want to keep looking.", steps: commonSteps([
      { number: "01", title: "Creative Brief", description: "We clarify the audience, message and action so the work has a job to do.", tags: ["Objectives", "Audience", "Message"] },
      { number: "02", title: "Concept Direction", description: "We explore bold, relevant creative territories and choose the one with the most potential.", tags: ["Ideas", "References", "Art Direction"] },
      { number: "03", title: "Design & Craft", description: "We turn the direction into polished visual work that feels ownable and on-brand.", tags: ["Design", "Typography", "Composition"] },
      { number: "04", title: "Adapt & Animate", description: "We build the formats and motion variations needed for the channels in your plan.", tags: ["Social", "Motion", "Formats"] },
      { number: "05", title: "Deliver & Learn", description: "We package the final system clearly and use response to sharpen what comes next.", tags: ["Handoff", "Testing", "Iteration"] },
    ]),
    deliverablesDescription: "A flexible creative toolkit that keeps your campaigns fresh, focused and recognisable.", deliverables: ["Creative Concepts", "Campaign Key Visual", "Social Assets", "Motion Graphics", "Video Edits", "Presentation Design", "Marketing Collateral", "Production Files"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "What kind of creative work do you make?", answer: "We create campaign concepts, social assets, motion graphics, video edits, presentations and marketing collateral." },
      { question: "Can you work from an existing brand identity?", answer: "Yes. We can work within your current system or help evolve it when the creative needs more room to perform." },
      { question: "Do you deliver editable source files?", answer: "Yes. We provide the agreed production files and organise them so your team can keep using the system." },
      { question: "Can you support urgent campaigns?", answer: "We can often help with fast-turnaround work depending on scope and availability. Share the deadline and we will advise." },
    ],
  },
  "photography-production": {
    slug: "photography-production", number: "06", category: "Photography & Production", title: "Photography &", gradientTitle: "Production.",
    description: "We bring your brand to life with images, films and production that catch the eye and keep the vibe alive.", image: "/img/project.png", imageAlt: "Photography and production project",
    detailsTitle: "Photography & Production", detailsDescription: "Lights on, cameras rolling, ideas in action. We plan and produce visual stories that make your product, people and world feel impossible to ignore.", detailsDescriptionTwo: "From brand and product shoots to commercial films and podcasts, we bring together the right concept, crew and craft for the moment.", disciplines: ["Brand Shoots", "Product Shoots", "Lifestyle Content", "Commercial Films", "Podcast Production"],
    approachHeading: "Five steps to a standout production.", approachIntro: "The best production days feel considered before the camera turns on. We handle the thinking, details and creative energy that make the final work sing.", steps: commonSteps([
      { number: "01", title: "Concept & Treatment", description: "We shape the visual idea, story and tone so everyone knows what the work needs to achieve.", tags: ["Concept", "Moodboard", "Treatment"] },
      { number: "02", title: "Plan & Produce", description: "We organise the locations, people, props and schedule that turn a good idea into a smooth shoot.", tags: ["Casting", "Locations", "Production"] },
      { number: "03", title: "Capture the Moment", description: "We direct and capture stills, motion and sound with attention to the details people feel.", tags: ["Photography", "Film", "Direction"] },
      { number: "04", title: "Edit & Finish", description: "We shape the raw material into polished assets ready for the channels and moments ahead.", tags: ["Editing", "Colour", "Sound"] },
      { number: "05", title: "Launch the Story", description: "We deliver a useful, organised library that keeps your brand moving after the shoot.", tags: ["Asset Library", "Formats", "Rollout"] },
    ]),
    deliverablesDescription: "A production-ready library of visual assets that gives your brand more to say and show.", deliverables: ["Creative Treatment", "Shoot Plan", "Photography", "Video Production", "Editing & Retouching", "Motion Assets", "Podcast Assets", "Organised Asset Library"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    faqs: [
      { question: "Do you handle the full production?", answer: "Yes. We can support the concept, pre-production, shoot, post-production and delivery as one connected process." },
      { question: "Can you work with our existing photographer or crew?", answer: "Yes. We can join an existing production team or bring the right specialists in for the brief." },
      { question: "What kinds of shoots do you produce?", answer: "We produce brand, product and lifestyle shoots, commercial films, social content and podcasts." },
      { question: "How far ahead should we plan?", answer: "A few weeks is ideal for most shoots, especially when locations, casting or larger crews are involved." },
    ],
  },
};

export const serviceNavigation = [
  servicePages["brand-identity"],
  servicePages["search-ai-visibility"],
  servicePages["social-media-strategy"],
  servicePages["performance-marketing"],
  servicePages["web-design-development"],
  servicePages["creative-design"],
  servicePages["photography-production"],
];

