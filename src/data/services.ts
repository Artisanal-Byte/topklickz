export interface ServicePageData {
  slug: string;
  number: string;
  category: string;
  title: string;
  gradientTitle: string;
  description: string;
  heroPrimaryCta?: string;
  heroSecondaryCta?: string;
  compactHeroTitle?: boolean;
  image: string;
  imageAlt: string;
  cta: {
    title: string;
    highlight: string;
    description: string;
    button: {
      text: string;
      link: string;
      icon: string;
    };
  };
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
  brandKeys?: string[];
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
    cta: {
      title: "YOUR BRAND STRATEGY",
      highlight: "STARTS HERE.",
      description: "Ready to give your brand a sharper direction? Let’s turn the right insight into a strategy built for growth.",
      button: { text: "START A CONVERSATION", link: "/contact", icon: "mdi:arrow-right" },
    },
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
    brandKeys: ["nymora", "ipa", "afro", "nrm"],
    faqs: [
      { question: "What makes your brand strategy different?", answer: "Our approach combines research, positioning, messaging and creative thinking to build a strategy that is practical, distinctive and aligned with your business goals." },
      { question: "How long does a brand strategy project take?", answer: "Most brand strategy engagements take several weeks depending on the scope, complexity and level of research required." },
      { question: "Do you work with early-stage startups?", answer: "Yes. We work with early-stage startups as well as established businesses that need stronger positioning, messaging and brand direction." },
      { question: "What do we need to bring to the process?", answer: "We ask you to bring your business context, goals, customer understanding and an openness to collaborate." },
    ],
  },
  "brand-identity": {
    slug: "brand-identity", number: "01", category: "Brand Identity", title: "Brand", gradientTitle: "Identity.",
    description: "Your brand deserves more than a good-looking logo. It needs a personality, a point of view, and an identity people recognise without checking the name twice. We bring all the pieces together to create a brand that feels truly yours.", image: "/uploads/services/services/items/0/image.png", imageAlt: "Brand identity design",
    cta: {
      title: "LET’S GIVE YOUR BRAND",
      highlight: "ITS OWN IDENTITY.",
      description: "Let’s build a brand identity that feels like you, stands apart from the usual, and gives people a reason to remember your name.",
      button: { text: "LET’S BUILD YOUR BRAND", link: "/contact", icon: "mdi:arrow-right" },
    },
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
    brandKeys: ["nymora", "ipa", "afro", "nrm"],
    faqs: [
      { question: "Do you create a logo from scratch?", answer: "Yes. We build identity systems around the right idea, including the logo, typography, colour and supporting visual language." },
      { question: "Can you work with an existing logo?", answer: "Yes. We can refine, extend or systemise an existing identity when the foundations are worth keeping." },
      { question: "Will our team be able to use the identity?", answer: "Absolutely. Every identity includes clear guidelines and practical examples for day-to-day use." },
      { question: "What industries do you work with?", answer: "We work across industries, especially with ambitious businesses that want a clearer and more distinctive presence." },
    ],
  },
  "search-ai-visibility": {
    slug: "search-ai-visibility", number: "02", category: "Search & AI Visibility", title: "Search &", gradientTitle: "AI Visibility.",
    description: "Your audience is already searching. The question is, are they finding you? We help your brand get discovered across search engines, local searches, and AI-powered platforms through strategies that bring together useful content, solid technical foundations, and a stronger online presence.", heroPrimaryCta: "Let's Talk Visibility", heroSecondaryCta: "See What We Optimise", image: "/uploads/services/services/items/1/image.png", imageAlt: "Search and AI visibility dashboard",
    cta: {
      title: "LET’S GET YOUR WEBSITE",
      highlight: "ON THE SEARCH MAP",
      description: "From stronger rankings to better discovery across AI-powered platforms, let’s help the right people find your website when it matters.",
      button: { text: "BUILD MY SEARCH PRESENCE", link: "/contact", icon: "mdi:arrow-right" },
    },
    detailsTitle: "Search & AI Visibility", detailsDescription: "", detailsDescriptionTwo: "", disciplines: ["Search Engine Optimization", "Answer Engine Optimization", "Generative Engine Optimization", "Technical SEO", "Local SEO", "Off-Page SEO & Link Building"],
    whatWeDo: [
      { number: "01", title: "Search Engine Optimization", description: "Ranking takes more than adding keywords to a page. We look at what your audience is searching for, how your website answers their needs, and where there's room to improve. From keyword research and on-page optimisation to content planning, we help your website earn more relevant organic traffic." },
      { number: "02", title: "Answer Engine Optimization", description: "People are asking search engines and AI tools questions and expecting useful answers. We help make your content clear, relevant, and easy to understand, so your expertise has a better chance of being surfaced when people look for answers related to your business." },
      { number: "03", title: "Generative Engine Optimization", description: "Discovery is moving beyond traditional search results. We help strengthen how your brand is represented across the web, making your expertise, services, and content easier for AI-powered search tools to interpret. The goal is to improve your chances of being mentioned or referenced when relevant questions come up." },
      { number: "04", title: "Technical SEO", description: "Sometimes, the problem isn't your content. It's what's happening behind the scenes. We work on site structure, crawlability, indexing, page speed, and other technical issues that can affect how search engines access and understand your website, giving your content a stronger foundation to perform." },
      { number: "05", title: "Local SEO", description: "When someone nearby searches for a service you offer, you want your business to show up. We improve your local search presence through business profile optimization, location-focused content, local listings, and other relevant signals that help customers find and contact you." },
      { number: "06", title: "Off-Page SEO & Link Building", description: "Your website isn't the only thing that influences how search engines see your brand. We work on building your website's authority through relevant backlinks, guest posting, and thoughtful link-building opportunities. The focus is on earning links from credible, relevant websites rather than chasing numbers that don't mean much." },
    ],
    approachHeading: "We turn smarter search strategies into visibility that helps your website rank and get discovered.", approachIntro: "", steps: commonSteps([
      { number: "01", title: "Get to Know Your Search Landscape", description: "We learn about your business, your audience, your competitors, and the way people search for what you offer before deciding where to focus." },
      { number: "02", title: "Find the Right Opportunities", description: "We uncover relevant keywords, unanswered questions, content gaps, and websites that could help your brand reach the right audience." },
      { number: "03", title: "Strengthen Your Website", description: "We improve your content and technical setup so search engines can crawl your website, understand your pages, and connect them with relevant searches." },
      { number: "04", title: "Build Authority Beyond Your Website", description: "We work on relevant backlinks, guest posting, local listings, and other off-page opportunities that can strengthen your website’s authority and expand your brand’s reach." },
      { number: "05", title: "Keep Improving What Works", description: "We track rankings, organic traffic, search visibility, and other meaningful signals to understand what’s working and where the next opportunity lies." },
    ]),
    whatYouGetHeading: "Everything Working Together to Get Your Brand Noticed.", deliverablesDescription: "A connected search strategy that covers your website, your content, and your wider online presence, with clear priorities and progress you can track.", deliverables: ["SEO Strategy & Audit", "Advanced Keyword Research", "On-Page Optimisation", "Technical SEO", "Content & Search Intent Optimisation", "AI Search Optimisation (AEO & GEO)", "Authority Building & Link Acquisition", "Analytics, Tracking & Reporting"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    brandKeys: ["neujin", "ecogreenz", "saiFinance"],
    faqs: [
      { question: "How is AI visibility different from SEO?", answer: "SEO helps you appear in search results; AI visibility also considers how answer engines understand, summarise and recommend your brand." },
      { question: "How quickly will we see results?", answer: "Timelines vary by market and starting point, but we focus on early technical wins while building sustainable long-term visibility." },
      { question: "Do you also create content?", answer: "Yes. We can plan, write and optimise content that answers real customer questions and supports your business goals." },
      { question: "Can you work with our existing marketing team?", answer: "Yes. We regularly work alongside internal teams and developers to make the strategy practical to implement." },
    ],
  },
  "social-media-strategy": {
    slug: "social-media-strategy", number: "03", category: "Social Media Strategy", title: "Social Media", gradientTitle: "Strategy.",
    description: "Your audience is scrolling every day. Give them something worth stopping for. We bring strategy, creativity, and a feel for internet culture together to help your brand show up with purpose, connect with the right people, and build a presence that keeps them coming back.", heroPrimaryCta: "Let's Make Some Noise", heroSecondaryCta: "Explore Our Playbook", image: "/uploads/services/services/items/2/image.png", imageAlt: "Social media content planning",
    cta: {
      title: "LET’S GIVE YOUR AUDIENCE",
      highlight: "SOMETHING TO TALK ABOUT.",
      description: "From the first scroll to the next conversation, let’s build a social presence that feels like your brand and gives people a reason to stick around.",
      button: { text: "PLAN MY SOCIALS", link: "/contact", icon: "mdi:arrow-right" },
    },
    detailsTitle: "Social Media Strategy", detailsDescription: "", detailsDescriptionTwo: "", disciplines: ["Scroll-Stopping Content", "Influencer Campaigns", "Audience Engagement", "Trend & Culture Research", "Content Direction"],
    whatWeDo: [
      { number: "01", title: "Scroll-Stopping Content", description: "Your content has a second to catch someone's eye, so make it count. We create platform-ready posts, reels, carousels, and videos that feel relevant to your audience, reflect your brand, and give people a reason to pause the scroll." },
      { number: "02", title: "Influencer Campaigns", description: "The right creator can bring your brand into conversations you might not reach on your own. We help identify creators who fit your audience and values, then shape collaborations that feel natural, build trust, and give your campaigns a clear purpose." },
      { number: "03", title: "Audience Engagement", description: "Social media works best when it's a two-way conversation. We help your brand stay active, respond thoughtfully, join relevant discussions, and create opportunities for people to interact. Because building a community takes more than just posting and logging off." },
      { number: "04", title: "Trend & Culture Research", description: "Not every trend deserves a place on your feed. We keep an eye on online conversations, emerging formats, and cultural moments to find what makes sense for your brand. The aim is to stay relevant without forcing your way into every trend." },
      { number: "05", title: "Content Direction", description: "Good content needs a clear direction. We shape your content pillars, tone of voice, platform approach, and creative themes into a plan your brand can follow consistently. So every post has a purpose and your feed feels connected, not random." },
    ],
    approachHeading: "From the First Idea to a Stronger Social Presence.", approachIntro: "", steps: commonSteps([
      { number: "01", title: "FIND THE WHY", description: "Before planning content, we get clear on what your social media needs to do, whether that's building awareness, growing a community, or driving action." },
      { number: "02", title: "KNOW THE CROWD", description: "We look at who your audience follows, what they care about, what they respond to, and where your brand fits into their world." },
      { number: "03", title: "BUILD THE GAME PLAN", description: "We map out a content calendar with clear themes, the right formats, and a consistent voice, giving every post a reason to exist." },
      { number: "04", title: "MAKE IT HAPPEN", description: "We bring the plan to life through creative execution, timely conversations, and collaborations that make sense for your brand." },
      { number: "05", title: "FOLLOW THE SIGNALS", description: "We look beyond likes to understand what's actually connecting with people, then use those insights to make the next round better." },
    ]),
    whatYouGetHeading: "A Social Presence with a Plan Behind It.", deliverablesDescription: "A clear content direction, creative assets, and a strategy to help your brand stay relevant, connect with its audience, and keep improving.", deliverables: ["Social Media Strategy", "Content Calendar", "Content Pillars & Creative Direction", "Posts, Reels & Carousel Creatives", "Influencer Campaign Planning", "Trend & Culture Insights", "Audience Engagement Support", "Performance Tracking & Reporting"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    brandKeys: ["nymora", "easypharmacy", "bainbridge", "veerPrabhu", "neujin", "sawaca", "mahaarajaa", "globofarm", "anandNiketan", "afro", "renukrish"],
    faqs: [
      { question: "Which platforms do you work on?", answer: "We choose platforms based on your audience and goals, with experience across Instagram, LinkedIn, YouTube, TikTok and more." },
      { question: "Do you create the content too?", answer: "Yes. We can provide strategy, concepts, copy, design direction, production and publishing support depending on the engagement." },
      { question: "How often should we post?", answer: "There is no magic number. We build a sustainable rhythm around your audience, resources and the quality of ideas available." },
      { question: "Can you help with influencer campaigns?", answer: "Yes. We can support creator research, outreach, campaign concepts, briefing and performance review." },
    ],
  },
  "performance-marketing": {
    slug: "performance-marketing", number: "04", category: "Performance Marketing", title: "Performance", gradientTitle: "Marketing.",
    description: "We put your brand in front of the right people with ads that speak to their interests and strategies shaped around your business goals. From attracting attention to driving conversions, we focus on making your ad spend work smarter.", heroPrimaryCta: "Let's Get Results", heroSecondaryCta: "See How We Do It", image: "/uploads/services/services/items/3/image.png", imageAlt: "Performance marketing campaign dashboard",
    cta: {
      title: "READY TO GET MORE FROM",
      highlight: "YOUR AD SPEND?",
      description: "Let's put your marketing spend behind smarter ideas, sharper targeting, and campaigns built to bring in meaningful results.",
      button: { text: "TURN CLICKS INTO ACTION ", link: "/contact", icon: "mdi:arrow-right" },
    },
    detailsTitle: "Performance Marketing", detailsDescription: "", detailsDescriptionTwo: "", disciplines: ["Google Ads", "Meta Ads", "Lead Generation", "Conversion Rate Optimisation (CRO)", "Retargeting Campaigns"],
    whatWeDo: [
      { number: "01", title: "Google Ads", description: "Show up when your audience is already looking. From search campaigns to display ads, we put your brand in front of people with the intent to take action. The right keywords, sharper targeting, and constant optimisation help make every click count." },
      { number: "02", title: "Meta Ads", description: "Your audience is scrolling. Let's make sure your ads are worth the pause. We create and manage campaigns across Instagram and Facebook, pairing thumb-stopping creatives with smart targeting to turn attention into action." },
      { number: "03", title: "Lead Generation", description: "It's not about getting more leads. It's about getting better ones. We build campaigns that attract people genuinely interested in what you offer, with the right messaging and conversion journey to turn enquiries into real opportunities." },
      { number: "04", title: "Conversion Rate Optimisation (CRO)", description: "Getting people to your website is only half the job. We look at what makes them stay, click, or drop off, then improve the experience to make taking action feel easier. Small tweaks can make a big difference." },
      { number: "05", title: "Retargeting Campaigns", description: "Still thinking about it? A little reminder never hurts. We reconnect with people who've visited your website or interacted with your brand through relevant ads that bring your brand back into the picture when they're ready to act." },
    ],
    approachHeading: "Smart Moves. Sharper Campaigns. Better Outcomes.", approachIntro: "", steps: commonSteps([
      { number: "01", title: "KNOW THE GOAL", description: "We get clear on what you're chasing, whether it's more enquiries, sales, website traffic, or stronger returns on your ad spend." },
      { number: "02", title: "PICK YOUR PLAY", description: "Not every platform or audience is right for every business. We figure out where your budget can work harder and which campaign approach makes the most sense." },
      { number: "03", title: "MAKE THE FIRST MOVE", description: "From ad creatives and copy to landing pages and tracking, we set up the pieces that take your audience from seeing an ad to taking action." },
      { number: "04", title: "TEST WHAT HITS", description: "We experiment with different creatives, audiences, and messaging to find what clicks with your audience and what needs a rethink." },
      { number: "05", title: "DOUBLE DOWN ON WHAT WORKS", description: "We keep an eye on the numbers, cut what isn't delivering, and put more focus on the campaigns showing real potential." },
    ]),
    whatYouGetHeading: "Less Guesswork. More Focus on Performance.", deliverablesDescription: "The right mix of planning, creative, targeting, and optimisation to help your paid marketing perform better.", deliverables: ["Performance Marketing Strategy", "Google Search & Display Ads", "Meta Advertising", "Audience & Keyword Research", "Ad Creatives & Copywriting", "Lead Generation", "Conversion Tracking Setup", "Landing Page Optimisation", "Retargeting Setup", "Performance Analysis & Reporting"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    brandKeys: ["easypharmacy", "nymora", "anandNiketan", "bainbridge", "afro"],
    faqs: [
      { question: "Which ad platforms do you manage?", answer: "We work across Google, Meta and other relevant platforms based on where your audience converts best." },
      { question: "What budget do we need to start?", answer: "The right starting budget depends on your market and goals. We recommend a testable level that can produce useful learning." },
      { question: "Do you guarantee a specific ROAS?", answer: "No agency can responsibly guarantee a result. We can guarantee a clear testing process, transparent reporting and continuous optimisation." },
      { question: "Can you improve an existing campaign?", answer: "Yes. Auditing and improving an existing account is often the fastest way to find practical gains." },
    ],
  },
  "web-design-development": {
    slug: "web-design-development", number: "05", category: "Web Design & Development", title: "Web Design &", gradientTitle: "Development.",
    description: "Your website should do more than look the part. It should guide visitors, make information easy to find, and turn interest into action. Whether you need a template-based website or a fully custom digital experience, we combine thoughtful design, smart technology, and solid development to create websites that are built to perform.", heroPrimaryCta: "HAVE A PROJECT IN MIND?", heroSecondaryCta: "EXPLORE OUR CAPABILITIES", compactHeroTitle: true, image: "/uploads/services/services/items/4/image.png", imageAlt: "Web design and development project",
    cta: {
      title: "YOUR NEXT BIG IDEA DESERVES",
      highlight: "A BETTER WEBSITE.",
      description: "Whether it's a website you've been planning or a digital product you've been thinking about, this is where we turn that idea into something people can actually experience.",
      button: { text: "BRING YOUR VISION ONLINE ", link: "/contact", icon: "mdi:arrow-right" },
    },
    detailsTitle: "Web Design & Development", detailsDescription: "", detailsDescriptionTwo: "", disciplines: ["UI Design", "Web Design", "Custom Website Development", "SaaS Platforms", "E-commerce Development"],
    whatWeDo: [
      { number: "01", title: "UI Design", description: "A great interface doesn't make people think twice. We design intuitive, user-friendly interfaces that make every interaction feel natural. From navigation and layouts to micro-interactions and visual hierarchy, every element is considered to keep the experience clear, engaging, and easy to use." },
      { number: "02", title: "Web Design", description: "Your website is your digital storefront, so it should make an impression worth remembering. We bring together layout, typography, colour, imagery, and content to create a visual experience that feels true to your brand. Good design catches attention, but thoughtful design keeps people exploring." },
      { number: "03", title: "Custom Website Development", description: "When templates don't cut it, custom development gives you room to do more. We build websites around your specific requirements, with flexible functionality, seamless integrations, and clean code. Add responsive experiences, optimised loading speeds, and a strong technical foundation, and you've got a website ready to keep up with your business." },
      { number: "04", title: "SaaS Platforms", description: "A great product needs an experience that makes sense from the first login. We design and develop SaaS platforms with intuitive dashboards, smart workflows, user management, and scalable architecture. We can also explore AI-powered features and automation where they genuinely improve how your product works." },
      { number: "05", title: "E-commerce Development", description: "A great shopping experience should make buying feel effortless. We create e-commerce websites with organised product pages, smooth navigation, secure payment integrations, and streamlined checkout journeys. From the first product view to the final purchase, we focus on making the experience easy for customers and manageable for your business." },
    ],
    approachHeading: "From a Rough Idea to a Website Ready for the Real World.", approachIntro: "", steps: commonSteps([
      { number: "01", title: "START WITH THE IDEA", description: "Every good website starts with a reason. We understand your vision, business goals, audience, and requirements to figure out what we're creating and why." },
      { number: "02", title: "SHAPE THE EXPERIENCE", description: "We turn your ideas into a clear website structure, mapping out pages, content, and user journeys before the design takes shape." },
      { number: "03", title: "GIVE IT A LOOK", description: "Now comes the visual side. We bring together layouts, typography, colours, and interactions to give your website a look and feel that fits your brand." },
      { number: "04", title: "TURN DESIGN INTO REALITY", description: "We bring the approved designs to life with clean development, useful functionality, and integrations that make everything work together." },
      { number: "05", title: "READY, SET, LAUNCH", description: "Before going live, we put everything through its paces. From mobile responsiveness to loading speed and functionality, we fine-tune the details for a smooth launch." },
    ]),
    whatYouGetHeading: "Everything Under the Hood and Everything on the Screen.", deliverablesDescription: "A well-designed digital experience backed by the right technology, functionality, and performance essentials.", deliverables: ["Website Planning & Architecture", "UI/UX Design", "Responsive Web Design", "Template-Based Websites", "Custom Website Development", "SaaS Platform Development", "E-commerce Solutions", "API & Third-Party Integrations", "Speed & Performance Optimisation", "Testing & Deployment"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    brandKeys: ["mahaarajaa", "globofarm", "easypharmacy", "ecogreenz", "sawaca", "helox", "neujin", "anandNiketan", "sattva", "saiFinance", "rajmeen", "designMohalla", "afro", "vr5", "havoc", "puruPatel", "s2it", "sunbeachwear"],
    faqs: [
      { question: "Do you design and develop websites in-house?", answer: "Yes. Our design and development process is connected from the start so the final experience is both beautiful and buildable." },
      { question: "Can you work with our existing CMS?", answer: "Usually, yes. We can work with your existing stack or recommend a better fit based on your team and content needs." },
      { question: "How long does a website take?", answer: "Most projects take four to eight weeks, with timing shaped by scope, content, feedback and integrations." },
      { question: "Do you provide support after launch?", answer: "Yes. We can provide launch support, training, maintenance and ongoing optimisation." },
    ],
  },
  "creative-design": {
    slug: "creative-design", number: "06", category: "Creative Design", title: "Creative", gradientTitle: "Design.",
    description: "Basic visuals? Not our thing. We create bold graphics, engaging edits, and motion-led content that give your brand a distinct look and a personality of its own. From everyday content to big campaign moments, we make sure your visuals catch the eye, hold attention, and leave something worth remembering.", heroPrimaryCta: "LET'S SEE YOUR VISION", heroSecondaryCta: "TAKE A LOOK AT OUR CREATIVE SIDE", image: "/uploads/services/services/items/5/image.png", imageAlt: "Creative design work",
    cta: {
      title: "YOUR BRAND HAS A LOOK.",
      highlight: "LET'S MAKE IT UNMISSABLE.",
      description: "From a fresh creative direction to visuals that stop the scroll, give your brand the kind of creative attention it deserves.",
      button: { text: "MAKE YOUR VISUAL MOVE ", link: "/contact", icon: "mdi:arrow-right" },
    },
    detailsTitle: "Creative Design", detailsDescription: "", detailsDescriptionTwo: "", disciplines: ["Graphic Design", "Video Editing", "Motion Graphics", "Campaign Creatives", "Marketing Collaterals"],
    whatWeDo: [
      { number: "01", title: "Graphic Design", description: "First impressions happen fast. Make yours count. We create scroll-worthy graphics, bold layouts, and visual compositions that bring your message to life. From digital designs to print assets, every colour, typeface, and detail works together to give your brand its own visual vibe." },
      { number: "02", title: "Video Editing", description: "Good footage deserves a great edit. We turn raw clips into engaging stories with sharp cuts, smooth transitions, sound design, and the right pacing. Whether it's a quick reel or a full-length brand film, we make every frame earn its place." },
      { number: "03", title: "Motion Graphics", description: "Why stay static when you can make things move? We add personality to visuals through animation, kinetic typography, transitions, and visual effects. The result is content that feels dynamic, grabs attention, and makes even complex messages easier to follow." },
      { number: "04", title: "Campaign Creatives", description: "Big campaigns need a visual identity of their own. We develop creative concepts and campaign assets that bring the message, mood, and visuals together. From launch announcements to digital ad creatives, we keep every piece connected while giving each platform room to shine." },
      { number: "05", title: "Marketing Collaterals", description: "Your brand deserves to look the part everywhere. We design presentations, brochures, flyers, banners, and promotional materials that keep your communication sharp and on-brand. Different formats, one recognisable visual language." },
    ],
    approachHeading: "Good Ideas. Great Execution. Zero Random Design Choices.", approachIntro: "", steps: commonSteps([
      { number: "01", title: "GET THE BRIEF", description: "We get into the details: what's the message, who's it for, and what should the creative actually achieve? A little clarity upfront saves a lot of guesswork later." },
      { number: "02", title: "EXPLORE THE VIBE", description: "We explore visual references, creative styles, and different directions until we find a look that feels right for the brand and the brief." },
      { number: "03", title: "MAKE THE MAGIC HAPPEN", description: "Once the direction clicks, we get into the making. Designs take shape, footage gets edited, and static visuals get their moment to move." },
      { number: "04", title: "GET THE DETAILS RIGHT", description: "We zoom in, step back, and look at the work as a whole. From tiny alignment tweaks to the overall visual flow, we refine until everything feels just right." },
      { number: "05", title: "READY FOR THE REAL WORLD", description: "We get the final files sorted, adapt them to the right formats, and make sure every creative is ready for its intended platform or placement." },
    ]),
    whatYouGetHeading: "The Visuals. The Edits. The Whole Creative Package.", deliverablesDescription: "Everything you need to keep your brand looking fresh, communicating clearly, and showing up with a consistent visual identity.", deliverables: ["Graphic Design", "Social Media Creatives", "Video Editing", "Motion Graphics & Animation", "Campaign Concepts & Visuals", "Digital Advertising Creatives", "Presentations & Brochures", "Flyers, Posters & Banners", "Promotional Materials", "Print & Digital-Ready Artwork"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    brandKeys: ["easypharmacy", "nymora", "ipa", "bainbridge", "neujin", "sawaca", "mahaarajaa", "globofarm", "ecogreenz", "anandNiketan", "sattva", "saiFinance", "rajmeen", "helox", "designMohalla", "afro", "vr5", "havoc", "puruPatel", "s2it", "renukrish", "veerPrabhu", "nrm", "sunbeachwear"],
    faqs: [
      { question: "What kind of creative work do you make?", answer: "We create campaign concepts, social assets, motion graphics, video edits, presentations and marketing collateral." },
      { question: "Can you work from an existing brand identity?", answer: "Yes. We can work within your current system or help evolve it when the creative needs more room to perform." },
      { question: "Do you deliver editable source files?", answer: "Yes. We provide the agreed production files and organise them so your team can keep using the system." },
      { question: "Can you support urgent campaigns?", answer: "We can often help with fast-turnaround work depending on scope and availability. Share the deadline and we will advise." },
    ],
  },
  "photography-production": {
    slug: "photography-production", number: "07", category: "Photography & Production", title: "Photography &", gradientTitle: "Production.",
    description: "The way your brand looks tells a story before a single word is read. We capture the details, people, products, and moments that bring your brand to life. From planned photoshoots to full-scale video production, we create visual content that feels authentic, looks polished, and gives people a closer look at what makes you different.", heroPrimaryCta: "HAVE A SHOOT IN MIND?", heroSecondaryCta: "EXPLORE OUR VISUAL WORK", compactHeroTitle: true, image: "/uploads/services/services/items/6/image.png", imageAlt: "Photography and production project",
    cta: {
      title: "YOUR STORY DESERVES ",
      highlight: "TO BE SEEN.",
      description: "From the smallest product detail to the bigger picture of your brand, create visuals that capture attention and stay with your audience.",
      button: { text: "GET THE CAMERA ROLLING ", link: "/contact", icon: "mdi:arrow-right" },
    },
    detailsTitle: "Photography & Production", detailsDescription: "", detailsDescriptionTwo: "", disciplines: ["Brand Shoots", "Product Shoots", "Lifestyle Content", "Commercial Films", "Podcast Production"],
    whatWeDo: [
      { number: "01", title: "Brand Shoots", description: "We create brand-focused photographs that capture your identity, people, workspace, and the details behind your business. With thoughtful concepts, styling, and direction, we build a visual library that gives your brand a consistent look across its website, social media, and marketing platforms." },
      { number: "02", title: "Product Shoots", description: "We highlight the details that make each product worth noticing, using considered lighting, styling, compositions, and creative setups. From clean catalogue-style visuals to more expressive product imagery, every shot is planned to bring out its best features." },
      { number: "03", title: "Lifestyle Content", description: "We create visual stories around the people, places, and everyday moments connected to your brand. Whether it's a product in use, a behind-the-scenes moment, or a styled setting, the focus is on creating relatable content that feels natural and gives your audience a sense of the experience." },
      { number: "04", title: "Commercial Films", description: "We bring brand stories, products, and campaigns to the screen through thoughtfully produced films. From concept development and scripting to filming and post-production, we handle the creative process to create videos that communicate your message with impact." },
      { number: "05", title: "Podcast Production", description: "We take care of the creative and technical side of podcast production, from recording setups and audio quality to video capture and post-production. Whether you're starting a new show or taking an existing one up a notch, we help create episodes that are ready to share." },
    ],
    approachHeading: "From the First Frame to the Final Cut.", approachIntro: "", steps: commonSteps([
      { number: "01", title: "SET THE SCENE", description: "We understand the purpose, audience, creative direction, and requirements of the shoot before planning how everything will come together." },
      { number: "02", title: "PLAN THE PRODUCTION", description: "We work out the visual treatment, locations, props, talent, equipment, and schedule to make sure everyone and everything is ready." },
      { number: "03", title: "LIGHTS, CAMERA, ACTION", description: "Our team brings the plan to the floor, managing the shoot, directing the visuals, and capturing the moments that tell the story." },
      { number: "04", title: "MAKE THE FINAL CUT", description: "We select the strongest shots, refine the footage, and work on colour, sound, editing, and finishing details to get everything looking and sounding right." },
      { number: "05", title: "READY FOR THE SPOTLIGHT", description: "We prepare the final visuals in the required formats and resolutions, ready for websites, social platforms, campaigns, and other brand touchpoints." },
    ]),
    whatYouGetHeading: "MADE TO CAPTURE. CREATED TO CONNECT.", deliverablesDescription: "From shoot planning to polished final outputs, everything is tailored to the story you're telling and where the content will be used.", deliverables: ["Creative Concepts & Shoot Planning", "Brand & Product Imagery", "Lifestyle & Behind-the-Scenes Content", "Professional Photo Editing", "Commercial Video Production", "Brand Storytelling Films", "Podcast Recording Setup", "Podcast Audio & Video Edits", "Colour Correction & Grading", "Platform-Ready Visual Assets"].map((title, index) => ({ number: String(index + 1).padStart(2, "0"), title })),
    brandKeys: ["mahaarajaa", "bainbridge", "afro", "renukrish", "ipa", "anandNiketan", "veerPrabhu"],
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

