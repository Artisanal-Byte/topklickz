export const portfolioCategoryLabels: Record<string, string> = {
	digital: "Digital Marketing",
	branding: "Branding",
	web: "Web Design & Development",
};

export type PortfolioCategory = keyof typeof portfolioCategoryLabels;

export interface PortfolioProject {
	id: string;
	client?: string;
	title: string;
	categories: PortfolioCategory[];
	image: string;
	year?: string;
	description?: string;
	link?: string;
	inner?: PortfolioInnerContent;
}

export interface PortfolioShowcaseItem {
	image: string;
	label: string;
	alt?: string;
}

export interface PortfolioDeliverable {
	title: string;
	description: string;
}

export interface PortfolioProcessItem {
	number: string;
	title: string;
	description: string;
}

export interface PortfolioResult {
	value: string;
	title: string;
	description: string;
}

export interface PortfolioTestimonial {
	quote?: string;
	name?: string;
	role?: string;
	status?: string;
}

export interface PortfolioNextProject {
	title: string;
	description: string;
	buttonText?: string;
	link?: string;
}

export interface PortfolioCta {
	title: string;
	highlight?: string;
	description: string;
	button: {
		text: string;
		link: string;
		icon: string;
	};
}

export interface PortfolioInnerContent {
	subtitle: string;
	client?: string;
	categoryLabel?: string;
	industry?: string;
	services?: string[];
	platform?: string[];
	campaignHighlight?: string;
	projectType?: string;
	partnership?: string;
	outcome?: {
		title: string;
		paragraphs: string[];
	};
	contextTitle?: string;
	contextDescription?: string;
	overviewTitle?: string;
	overviewParagraphs?: string[];
	tags?: string[];
	showcase?: PortfolioShowcaseItem[];
	showcaseNote?: string;
	finalWork?: string[];
	deliverables?: PortfolioDeliverable[];
	deliverablesTitle?: string;
	overview: string;
	challenge: string;
	approach: string;
	process?: PortfolioProcessItem[];
	direction: string;
	system: string;
	nextChapter: string;
	note: string;
	results?: PortfolioResult[];
	resultsTitle?: string;
	resultsNote?: string;
	testimonial?: PortfolioTestimonial;
	nextProject?: PortfolioNextProject;
	cta?: PortfolioCta;
}

export const portfolioProjects: PortfolioProject[] = [
	{
		id: "easypharmacy", client: "EasyPharmacy UK", title: "EasyPharmacy UK", categories: ["digital", "web"], image: "", year: "2024",
		inner: {
			subtitle: "From everyday prescriptions to specialised healthcare services, EasyPharmacy has plenty to offer. The challenge was making all of it easier to find online. We gave the website a rethink, made the experience easier to navigate, worked on its SEO foundation, and brought its social presence into the picture for a more connected digital experience.",
			client: "EasyPharmacy UK",
			industry: "Healthcare · Community Pharmacy",
			services: ["Website Development", "UI/UX", "SEO", "Social Media Management"],
			contextTitle: "Good care, less searching",
			contextDescription: "Finding the right healthcare service shouldn't feel like a maze. We made the online experience easier to explore, with clearer information and a more straightforward way to find what you're looking for.",
			overviewTitle: "A lot to offer, now easier to explore",
			tags: ["WordPress", "UI/UX", "SEO", "Website Development", "Social Media Management"],
			showcase: [
				{ image: "", label: "Website homepage", alt: "" },
				{ image: "", label: "Service pages", alt: "" },
				{ image: "", label: "Desktop website views", alt: "" },
				{ image: "", label: "Mobile responsive screens", alt: "" },
				{ image: "", label: "Navigation and UI details", alt: "" },
				{ image: "", label: "Social media creatives", alt: "" },
			],
			showcaseNote: "Visual-led section showcasing the finished work.",
			finalWork: ["Full website visuals", "Key page layouts", "Responsive mobile designs", "Service information screens", "Social media grid and creatives"],
			overview: "EasyPharmacy offers a range of healthcare services, but its website needed a clearer way to bring them all together. We worked on organising the information, simplifying the browsing experience, and building a stronger foundation for search visibility. Social media was part of the bigger picture too, giving the pharmacy another way to stay active and connected online.",
			challenge: "The website lacked a clear structure, navigation needed improvement, and its SEO foundation wasn't doing enough to support discoverability. With a range of healthcare services to communicate, visitors needed a simpler way to find the right information.",
			approach: "We reworked the website structure and user journey, making service information easier to browse and navigation more intuitive. A responsive interface, WordPress development, SEO groundwork, and social media management came together to give EasyPharmacy a more connected digital presence.",
			process: [
				{ number: "01", title: "Research", description: "We explored the business, its services, its audience, and the existing website to understand what needed improving." },
				{ number: "02", title: "Structure", description: "We reorganised the information and mapped a simpler website journey to make services easier to find." },
				{ number: "03", title: "Design & Development", description: "We designed a clean, responsive interface and brought it to life on WordPress, keeping usability and SEO essentials in mind." },
				{ number: "04", title: "Beyond the Website", description: "We extended the work into social media, creating a more consistent way for EasyPharmacy to communicate and show up online." },
			],
			direction: "Clearer healthcare journeys",
			system: "Connected digital presence",
			nextChapter: "More confident discovery",
			note: "From pharmacy services to social content, the work gives EasyPharmacy a clearer and more connected way to be found online.",
			results: [
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
				{ value: "0.01 SECONDS", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "1,00,000+", title: "SOCIAL MEDIA IMPRESSIONS IN 1 WEEK", description: "" },
			],
			testimonial: { status: "To be added when genuine client feedback is available." },
			nextProject: { title: "A Healthier Digital Experience Starts Here.", description: "From pharmacy services to pediatric care, explore how we create digital experiences that make healthcare information easier to access and build trust with the people who matter.", buttonText: "EXPLORE PROJECT", link: "/work/sattvapediatric" },
			cta: { title: "MAKING HEALTHCARE EASIER TO FIND", description: "From clear service information to a smoother online experience, the right digital presence can make a real difference in how people discover and connect with healthcare services. Have a healthcare business that needs a better digital experience? Let's make it easier for people to find you.", button: { text: "LET'S MAKE IT KLICK", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "nymora", client: "Nymora", title: "Nymora", categories: ["digital", "branding"], image: "/img/brandstratagy.png", year: "2024", link: "/work/nymora",
		inner: {
			subtitle: "From finding the right name to shaping the salon's entire look and feel, we helped turn a fresh business idea into a premium salon brand ready to make its first impression.",
			client: "Nymora",
			categoryLabel: "BRAND NAMING / BRAND IDENTITY / LOGO DESIGN / BRAND COLLATERALS / SOCIAL MEDIA / META ADS / LOCAL SEO",
			industry: "Beauty & Wellness · Salon",
			services: ["Brand Naming", "Brand Identity", "Logo Design", "Brand Collaterals", "Social Media Management", "Meta Ads", "Pre-Launch Marketing", "Google Business Profile Management", "Local SEO"],
			projectType: "Complete Brand Creation & Digital Marketing",
			contextTitle: "A name that feels like a whole new experience",
			contextDescription: "Some brands start with a logo. Nymora started with an idea that needed an identity of its own. From finding the right name to shaping the salon's entire look and feel, we helped turn a fresh business idea into a premium salon brand ready to make its first impression.",
			overviewTitle: "From a name to a brand people wanted to experience",
			overviewParagraphs: [
				"Nymora was more than just a salon launch. The vision was to create a premium beauty destination with a distinct personality, a memorable identity and a consistent experience across every touchpoint.",
				"We started right from the beginning, working on name ideation, logo design and complete brand identity. From the salon's visual direction to staff uniforms, accessories and menu design, we helped shape how Nymora would look and feel.",
				"Alongside branding, we handled social media, organic pre-launch marketing, Meta Ads and local search optimization to build awareness before the salon officially opened.",
			],
			tags: ["Brand Naming", "Logo Design", "Brand Identity", "Brand Collaterals", "Social Media", "Meta Ads", "Local SEO"],
			showcase: [],
			showcaseNote: "Nymora Name & Logo · Brand Identity · Salon Visual Direction · Staff Uniforms · Accessories · Menu Design · Social Media Creatives · Pre-Launch Campaigns · Google Business Profile",
			overview: "Alongside branding, we handled social media, organic pre-launch marketing, Meta Ads and local search optimization to build awareness before the salon officially opened.",
			challenge: "The first challenge was finding a name and identity that felt premium, distinctive and connected to the beauty and salon space without looking too obvious or predictable.\n\nBut creating the identity was only one part of the job. We also needed to build excitement before launch, introduce the salon to its local audience and bring potential customers through the door.\n\nThe goal was to make Nymora feel like a brand people already knew before they even experienced it.",
			approach: "We approached Nymora as a complete brand-building project, not just a logo or social media assignment.\n\nWe began with naming and visual identity, then carried that direction across the salon's physical branding, staff uniforms, accessories and menus. Once the brand started taking shape, we focused on building its digital presence through social media, organic content and Meta Ads.\n\nWe also worked on Google Business Profile management and local SEO optimization to help people nearby discover Nymora when searching for salon and beauty services.",
			process: [
				{ number: "01", title: "FIND THE NAME", description: "Explored naming directions and developed Nymora as a distinctive, premium and memorable identity." },
				{ number: "02", title: "BUILD THE BRAND", description: "Created the logo, visual identity and brand elements to establish a consistent personality." },
				{ number: "03", title: "BRING THE BRAND TO LIFE", description: "Extended the identity across the salon's visual direction, staff uniforms, accessories and menu designs." },
				{ number: "04", title: "BUILD ANTICIPATION", description: "Created pre-launch awareness through organic social media content, Meta Ads and local discovery activities." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A NAME THAT BECAME A BRAND", description: "Started from scratch with name ideation and developed a distinctive identity that gave Nymora its own personality." },
				{ title: "BRANDING BEYOND THE LOGO", description: "Carried the visual identity into physical touchpoints, including staff uniforms, accessories and menu designs, keeping the overall look consistent and premium." },
				{ title: "A COMPLETE SALON VISUAL DIRECTION", description: "Helped shape the salon's visual look and feel so the physical experience aligned with the brand identity." },
				{ title: "SOCIAL MEDIA & PRE-LAUNCH MARKETING", description: "Built a digital presence and created anticipation through organic content and planned pre-launch communication." },
				{ title: "META ADS & LOCAL DISCOVERY", description: "Used Meta Ads to support awareness and customer acquisition, while managing the Google Business Profile and local SEO optimization to strengthen local discoverability." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "150K+", title: "META ADS VIEWS", description: "" },
				{ value: "149.5K", title: "ORGANIC REACH IN 30 DAYS", description: "" },
				{ value: "+125%", title: "FOLLOWERS GROWTH", description: "" },
			],
			outcome: {
				title: "The launch made its mark from day one",
				paragraphs: [
					"The pre-launch marketing helped build interest before Nymora officially opened. On the very first day, the salon received around 8–10 bookings, followed by a strong first week of sales.",
					"The response was beyond what the client had expected. It showed how a well-planned brand identity, consistent marketing and the right launch strategy can work together to create real excitement around a new business.",
				],
			},
			nextProject: { title: "From Beauty Experiences to Beautiful Spaces.", description: "Great brands create experiences people remember. Take a look at how we helped a bohemian café bring its atmosphere, food and personality to life through creative marketing.", buttonText: "EXPLORE PROJECT", link: "/work/afro-house" },
			cta: { title: "Got a new business idea? Let's make it a brand people remember.", description: "From finding the perfect name to creating the complete brand experience and taking it to market, let's build something people connect with from day one.", button: { text: "BUILD YOUR BRAND FROM DAY ONE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "ipa", client: "Indian Pickleball Association", title: "Indian Pickleball Association (IPA)", categories: ["branding", "digital"], image: "/img/ipl.png", year: "2023", link: "/work/ipa",
		inner: {
			subtitle: "Our work with IPA is about making its digital presence as active as the sport itself. We create social media graphics, develop creative content and support the association's communication around players, tournaments and important moments in pickleball.",
			client: "Indian Pickleball Association",
			categoryLabel: "SOCIAL MEDIA DESIGN / GRAPHIC DESIGN / CONTENT CREATION / VIDEO PRODUCTION",
			industry: "Sports · Pickleball",
			services: ["Social Media Design", "Graphic Design", "Content Creation", "Social Media Strategy", "Video Production", "T-Shirt Design", "Organic Marketing"],
			campaignHighlight: "World Cup 2026 · Vietnam",
			contextTitle: "There's a lot happening beyond the court",
			contextDescription: "Pickleball is growing, and so is the community around it. From player achievements and tournament updates to the moments that make the sport exciting, there's always a story worth sharing. We partnered with the Indian Pickleball Association to bring those stories to its digital audience through creative social media designs, engaging content and consistent communication. And when the World Cup 2026 came around, we took that energy even further.",
			overviewTitle: "Keeping the association's digital presence in the game",
			overviewParagraphs: [
				"Our work with IPA is about making its digital presence as active as the sport itself. We create social media graphics, develop creative content and support the association's communication around players, tournaments and important moments in pickleball.",
				"One major highlight was the World Cup 2026 in Vietnam. Alongside IPA's ongoing creative work, we managed a dedicated Instagram presence for the tournament, designed T-shirts, produced player interviews and shoots, and handled its organic social media campaign.",
				"The campaign generated 30 lakh+ organic views in just 30 days, bringing the tournament and its players in front of a wider audience.",
			],
			tags: ["Social Media Creatives", "Graphic Design", "Content Creation", "Player Interviews", "Video Shoots", "T-Shirt Design", "Organic Marketing"],
			showcase: [],
			showcaseNote: "IPA Social Media Creatives · Tournament Announcements · Player-Focused Graphics · World Cup 2026 Campaign Posts · Team T-Shirt Designs · Player Interviews · Behind-the-Scenes Shoots · Reels & Video Content",
			overview: "The campaign generated 30 lakh+ organic views in just 30 days, bringing the tournament and its players in front of a wider audience.",
			challenge: "With pickleball growing, IPA needed a digital presence that could keep pace with the sport. The challenge was to create regular, engaging communication while ensuring that important tournaments, players and achievements got the attention they deserved. The World Cup 2026 added another layer: building excitement around the event, creating content consistently and reaching a wider audience organically.",
			approach: "We worked closely with IPA on its social media creatives and content, developing visuals that kept the association's communication active and recognizable. For the World Cup, we brought everything together under a dedicated Instagram presence. From campaign graphics and team T-shirts to player interviews and video shoots, we created content around the people and moments that make the game special. A focused organic strategy helped the campaign reach audiences well beyond its usual community.",
			process: [
				{ number: "01", title: "GET INTO THE GAME", description: "Understood IPA's communication goals, audience and the growing pickleball community." },
				{ number: "02", title: "KEEP THE CREATIVES COMING", description: "Designed social media graphics and content to keep the association's digital presence fresh and consistent." },
				{ number: "03", title: "PUT THE PLAYERS IN THE SPOTLIGHT", description: "Created content around players, tournaments and important moments through interviews and video shoots." },
				{ number: "04", title: "GO BIGGER FOR THE WORLD CUP", description: "Built a dedicated campaign presence, designed team T-shirts and managed the tournament's organic social media strategy." },
			],
			deliverablesTitle: "07 — A LITTLE BIT OF EVERYTHING THE GAME NEEDS",
			deliverables: [
				{ title: "KEEPING IPA IN THE FEED", description: "Created regular social media graphics and creative content to keep the association's communication consistent and engaging." },
				{ title: "GIVING THE GAME A VISUAL VOICE", description: "Designed sports-focused creatives around pickleball updates, players, tournaments and important announcements." },
				{ title: "WORLD CUP MERCH, SORTED", description: "Designed T-shirts for IPA's World Cup participation, carrying the campaign's visual identity beyond the screen." },
				{ title: "THE FACES BEHIND THE GAME", description: "Planned and conducted player interviews and shoots, bringing real personalities and stories into the spotlight." },
				{ title: "TAKING THE WORLD CUP ONLINE", description: "Created a dedicated Instagram account and managed its complete social media presence, from content planning to organic marketing." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "30 LAKH+", title: "ORGANIC VIEWS IN 30 DAYS", description: "" },
				{ value: "200+", title: "ORGANIC FOLLOWERS", description: "" },
				{ value: "150+", title: "ORGANIC GROWTH IN 30 DAYS", description: "" },
			],
			testimonial: { status: "Add the Indian Pickleball Association's actual testimonial here when available." },
			nextProject: { title: "The Game Continues. The Community Gets Bigger.", description: "From promoting pickleball at a national level to building a thriving local sports community, explore our ongoing work with one of Gujarat's leading pickleball destinations.", buttonText: "EXPLORE PROJECT", link: "/work/bainbridge" },
			cta: { title: "Got a story worth putting out there?", description: "From everyday social content to campaigns that get people talking, let's give your brand a presence people want to follow.", button: { text: "MAKE YOUR BRAND THE TALK OF THE FEED", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "bainbridge", client: "Bainbridge Pickleball Club LLP", title: "Bainbridge Pickleball Club LLP", categories: ["digital"], image: "/img/bb.png", year: "2024", link: "/work/bainbridge",
		inner: {
			subtitle: "Bainbridge Pickleball Club LLP is one of Gujarat's leading pickleball destinations. We've partnered with the team to bring that energy online and offline through content, event marketing, social media and local visibility.",
			client: "Bainbridge Pickleball Club LLP",
			categoryLabel: "SOCIAL MEDIA MANAGEMENT / EVENT MANAGEMENT / CONTENT CREATION / INFLUENCER MARKETING / META ADS / LOCAL SEO",
			industry: "Sports · Pickleball · Events",
			services: ["Social Media Management", "Event Management", "Photography & Videography", "Content Creation", "Influencer Marketing", "Meta Ads", "Graphic Design", "Standee Design", "Google Business Profile Management", "Local SEO"],
			projectType: "Ongoing Digital Marketing & Brand Growth",
			partnership: "1+ Year",
			contextTitle: "More than a game. A community in motion.",
			contextDescription: "A sports club is built on more than courts and players. It's about the people, the energy, the events and the community that grows around them. Bainbridge Pickleball Club LLP is one of Gujarat's leading pickleball destinations. We've partnered with the team to bring that energy online and offline through content, event marketing, social media and local visibility.",
			overviewTitle: "One club, countless moments to capture.",
			overviewParagraphs: [
				"Our association with Bainbridge has grown into an ongoing partnership covering much more than regular social media posts.",
				"From day-to-day content and professional shoots to tournament promotions, player collaborations and event execution, we support multiple parts of the club's marketing. We also supported the academy launch through Meta Ads and strengthened local discovery through Google Business Profile management and Local SEO.",
				"A major highlight has been managing the marketing and creative requirements for Bainbridge Open 1.0, alongside several event-based campaigns and community activities.",
			],
			tags: ["Social Media Creatives", "Event Management", "Photography & Videography", "Content Creation", "Influencer Marketing", "Meta Ads", "Local SEO"],
			showcase: [],
			showcaseNote: "Social media feed and creative designs · Pickleball player shoots and interviews · Women's Day event coverage · Bainbridge Open 1.0 event highlights · Tournament promotional creatives · Standee and event branding designs · Academy launch campaign creatives · Meta Ads campaign previews · Google Business Profile visuals",
			overview: "A major highlight has been managing the marketing and creative requirements for Bainbridge Open 1.0, alongside several event-based campaigns and community activities.",
			challenge: "Sports marketing moves fast. Events come up unexpectedly, opportunities need quick execution and content has to capture the energy while it's happening. One memorable challenge was a Women's Day event where we received the requirement on the same morning as the evening event. We quickly coordinated the shoot, captured the event, conducted interviews and created content around it. Another challenge was arranging professional pickleball players for shoots through barter collaborations. We used our influencer marketing and coordination experience to connect with suitable players. All this had to happen while maintaining a consistent digital presence and improving the club's local visibility.",
			approach: "We took a hands-on approach to Bainbridge's marketing. Rather than limiting our work to scheduled social media posts, we got involved in the activities that helped the club grow. We planned content around tournaments, players, events and everyday club moments. Our work covered shoots, editing, creative planning, influencer coordination and event promotions. For the academy launch, we used Meta Ads to generate enquiries. We also worked on Google Business Profile management and Local SEO to support local discovery.",
			process: [
				{ number: "01", title: "UNDERSTAND THE COMMUNITY", description: "Planned content and marketing around the club, its players, events and growing pickleball audience." },
				{ number: "02", title: "CREATE & CAPTURE", description: "Managed social media creatives, professional shoots, interviews, reels and event coverage." },
				{ number: "03", title: "BRING EVENTS TO LIFE", description: "Coordinated event promotions, influencer collaborations, on-ground requirements and creative execution." },
				{ number: "04", title: "DRIVE REACH & ENQUIRIES", description: "Used Meta Ads, organic marketing and Local SEO to support visibility, engagement and academy enquiries." },
			],
			deliverablesTitle: "06 — FROM EVERYDAY CONTENT TO FULL-SCALE EVENT EXECUTION",
			deliverables: [
				{ title: "SOCIAL MEDIA MANAGEMENT", description: "Managed the club's social presence with regular creatives, reels, event updates and community-focused content." },
				{ title: "EVENT MANAGEMENT & COVERAGE", description: "Handled event planning and execution, including shoots, editing, content planning, promotional creatives and on-ground coordination." },
				{ title: "BAINBRIDGE OPEN 1.0", description: "Supported the tournament's marketing and event requirements through shoot coordination, content creation, editing, influencer marketing and standee creatives." },
				{ title: "PLAYER COLLABORATIONS & INFLUENCER MARKETING", description: "Coordinated professional pickleball players for shoots and content collaborations, bringing the sport's personalities into the club's digital communication." },
				{ title: "META ADS & ACADEMY PROMOTION", description: "Ran paid campaigns to promote the academy and generate genuine enquiries from interested audiences." },
				{ title: "GOOGLE BUSINESS PROFILE & LOCAL SEO", description: "Managed the club's Google Business Profile and worked on Local SEO optimization to improve its local search presence." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "40.4K+", title: "ORGANIC VIEWS EVERY MONTH", description: "" },
				{ value: "16K+", title: "ORGANIC REACH EVERY MONTH", description: "" },
				{ value: "50+", title: "GENUINE ACADEMY ENQUIRIES IN 2 DAYS", description: "" },
			],
			outcome: {
				title: "More visibility. More participation. A stronger community.",
				paragraphs: [
					"The academy launch campaign generated 50+ genuine enquiries within just 2 days through Meta Ads.",
					"Across March–September 2026, the club averaged more than 40K Instagram views and reached around 16K accounts every month, with an average of 700+ monthly interactions.",
					"Beyond the numbers, our ongoing work has helped Bainbridge stay active online, bring its events into the spotlight and connect with the pickleball community through content, collaborations and on-ground experiences. The partnership continues to grow with every tournament, shoot, event and new opportunity to bring more people into the game.",
				],
			},
			nextProject: { title: "From Building Sports Communities to Building Athlete Brands.", description: "Every sport has its stories, and every athlete has a journey worth sharing. Discover how we created a digital presence for professional pickleball player Puru Patel.", buttonText: "EXPLORE PROJECT", link: "/work/puru-patel" },
			cta: { title: "Have a Community Worth Bringing Together?", description: "Whether you're building a sports club, launching an academy or growing a local community, let's create experiences that get people involved.", button: { text: "BUILD YOUR COMMUNITY'S DIGITAL PRESENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "neujin", client: "Neujin Solutions", title: "Neujin Solutions", categories: ["digital", "web"], image: "/img/neujin.png", year: "2024", link: "/work/neujin",
		inner: {
			subtitle: "Neujin Solutions works in a highly specialised space where clarity and credibility go a long way. We built a professional website that brings its regulatory consulting services into focus, backed by an SEO strategy to improve search visibility and LinkedIn management to keep its industry presence active.",
			client: "Neujin Solutions",
			categoryLabel: "UI/UX / WORDPRESS DEVELOPMENT / SEO / LINKEDIN MANAGEMENT",
			industry: "MedTech · Regulatory Consulting",
			services: ["UI/UX", "WordPress Development", "SEO", "LinkedIn Management"],
			platform: ["WordPress", "LinkedIn"],
			contextTitle: "Making the complex easier to navigate",
			contextDescription: "MedTech regulations come with their fair share of complexity. Neujin Solutions helps businesses make sense of it, and its digital presence needs to do the same. We worked on making its expertise easier to understand, services easier to explore, and its online presence more visible to the right audience.",
			overviewTitle: "Expertise that's easier to find and understand",
			overviewParagraphs: [
				"Neujin Solutions works in a highly specialised space where clarity and credibility go a long way. We built a professional website that brings its regulatory consulting services into focus, backed by an SEO strategy to improve search visibility and LinkedIn management to keep its industry presence active.",
			],
			tags: ["UI/UX", "WordPress", "SEO", "LinkedIn Management", "Content Strategy"],
			showcase: [],
			showcaseNote: "Website homepage · Consulting services · Industry-focused pages · UI details · Desktop & mobile layouts · LinkedIn content",
			overview: "Neujin Solutions works in a highly specialised space where clarity and credibility go a long way. We built a professional website that brings its regulatory consulting services into focus, backed by an SEO strategy to improve search visibility and LinkedIn management to keep its industry presence active.",
			challenge: "Neujin operates in a specialised regulatory space, making its services difficult to communicate without overwhelming visitors with technical information. Alongside that, the website needed better visibility for relevant industry searches.",
			approach: "We created a clearer website structure, refined the UI/UX and developed the site on WordPress. With ongoing SEO efforts and LinkedIn management, we worked on making Neujin easier to discover and more consistent in how it communicates its expertise.",
			process: [
				{ number: "01", title: "KNOW THE INDUSTRY", description: "Researched the MedTech regulatory landscape, services and relevant search terms." },
				{ number: "02", title: "MAKE IT CLEAR", description: "Structured the content and interface to make specialised consulting services easier to understand." },
				{ number: "03", title: "BUILD THE WEBSITE", description: "Developed a responsive WordPress experience aligned with the brand's professional positioning." },
				{ number: "04", title: "GROW THE VISIBILITY", description: "Worked on SEO and LinkedIn to improve discoverability and strengthen industry communication." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A WEBSITE BUILT AROUND EXPERTISE", description: "A professional digital experience that makes Neujin's regulatory consulting services easier to explore and understand." },
				{ title: "CLEARER SERVICE COMMUNICATION", description: "Structured content and page layouts designed to make complex industry offerings more accessible." },
				{ title: "SEARCH VISIBILITY THAT MATTERS", description: "Ongoing SEO efforts that helped multiple targeted keywords reach Google's first page, including medical device consultant." },
				{ title: "A STRONGER PROFESSIONAL PRESENCE", description: "LinkedIn management to support industry communication, brand awareness and professional visibility." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "+213%", title: "ORGANIC CLICKS GROWTH", description: "" },
				{ value: "+120%", title: "NEW WEBSITE USERS", description: "" },
				{ value: "5+ KEYWORDS", title: "RANKED ON GOOGLE'S FIRST PAGE WITHIN 3 MONTHS", description: "" },
			],
			testimonial: { status: "Client feedback to be added." },
			nextProject: { title: "From MedTech Expertise to Global Pharma Connections.", description: "Different sides of the healthcare industry need equally strong digital communication. Explore how we helped a pharmaceutical B2B company strengthen its website experience and professional presence.", buttonText: "EXPLORE PROJECT", link: "/work/ipa" },
			cta: { title: "READY TO GET FOUND BY THE RIGHT PEOPLE?", description: "Having expertise is one thing. Making sure the right people discover it is another. Let's build a stronger digital presence with a website that communicates clearly, ranks better and brings your business into the right searches.", button: { text: "BOOST YOUR SEARCH VISIBILITY", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "sawaca", client: "Sawaca Enterprises", title: "Sawaca Enterprises", categories: ["digital", "web"], image: "/img/sawaca.png", year: "2023", link: "/work/sawaca",
		inner: {
			subtitle: "We shaped the website experience around clear navigation, accessible content and a professional interface. Alongside the WordPress website, we supported Sawaca's social media and LinkedIn presence to create a more consistent way for the brand to communicate with its audience.",
			client: "Sawaca Enterprises",
			categoryLabel: "UI/UX / WEBSITE DEVELOPMENT / SOCIAL MEDIA MANAGEMENT / LINKEDIN MANAGEMENT",
			industry: "Finance · SME IPO Consulting",
			services: ["UI/UX", "Website Development", "Social Media Management", "LinkedIn Management"],
			platform: ["WordPress", "LinkedIn", "Instagram", "Facebook"],
			contextTitle: "Making the SME IPO journey easier to navigate",
			contextDescription: "SME IPO consulting involves complex financial information and important business decisions. Sawaca Enterprises helps businesses navigate this space, and its digital presence needed to make that expertise easier to understand. We brought its services, insights and company information together in a clear, professional experience.",
			overviewTitle: "Bringing clarity to a complex financial space",
			overviewParagraphs: [
				"We shaped the website experience around clear navigation, accessible content and a professional interface. Alongside the WordPress website, we supported Sawaca's social media and LinkedIn presence to create a more consistent way for the brand to communicate with its audience.",
			],
			tags: ["UI/UX", "WordPress Development", "Content Structuring", "Social Media Management", "LinkedIn Management"],
			showcase: [],
			showcaseNote: "Website Homepage · SME IPO Services · Company Information · Financial Insights · Investor Resources · Desktop & Mobile Layouts · Social Media Creatives",
			overview: "We shaped the website experience around clear navigation, accessible content and a professional interface. Alongside the WordPress website, we supported Sawaca's social media and LinkedIn presence to create a more consistent way for the brand to communicate with its audience.",
			challenge: "SME IPO consulting can involve financial and corporate information that feels overwhelming to first-time visitors. Sawaca needed a digital presence that could communicate its expertise clearly and make its services easier to explore.",
			approach: "We focused on simplifying the experience without losing the professional nature of the business. From the website's content structure to its UI/UX, every touchpoint was shaped around clarity. We also supported the brand's communication across LinkedIn, Instagram and Facebook.",
			process: [
				{ number: "01", title: "UNDERSTAND THE BUSINESS", description: "Explored Sawaca's services, audience and the information businesses need during the SME IPO journey." },
				{ number: "02", title: "ORGANIZE THE INFORMATION", description: "Structured the content and navigation to make important details easier to find." },
				{ number: "03", title: "DESIGN & DEVELOP", description: "Created a professional interface and developed a responsive WordPress website." },
				{ number: "04", title: "BUILD BRAND CONSISTENCY", description: "Supported ongoing communication through LinkedIn and social media management." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A CLEARER SERVICE EXPERIENCE", description: "Organized website content so visitors can explore Sawaca's services and company information with ease." },
				{ title: "A PROFESSIONAL DIGITAL INTERFACE", description: "Designed a clean UI/UX aligned with the financial and corporate consulting space." },
				{ title: "A RESPONSIVE WORDPRESS WEBSITE", description: "Developed a website experience designed to work across desktop and mobile devices." },
				{ title: "A CONNECTED SOCIAL PRESENCE", description: "Managed brand communication across LinkedIn, Instagram and Facebook." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "53.6K", title: "INSTAGRAM VIEWS", description: "" },
				{ value: "35.6K", title: "ACCOUNT REACH", description: "" },
				{ value: "211", title: "NEW FOLLOWERS", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Making Financial Services Easier to Navigate.", description: "From business and investment consulting to mortgage and finance solutions, discover how thoughtful website experiences can make complex financial services easier to understand.", buttonText: "EXPLORE PROJECT", link: "/work/sai-finance" },
			cta: { title: "Give your business a digital presence that builds confidence", description: "From communicating complex services to creating a consistent brand presence, let's make your expertise easier to discover and understand.", button: { text: "BUILD YOUR BUSINESS PRESENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "mahaarajaa", title: "MahaaRajaa", categories: ["digital", "web"], image: "/img/mh.png", year: "2024",
		inner: {
			subtitle: "Good products deserve a storefront that does them justice. MahaaRajaa brings premium dry fruits and organic seeds to customers online, and we helped make that experience feel just as considered as the products themselves. From building its Shopify store to managing social media, influencer collaborations, LinkedIn, and Meta Ads, we brought the brand's digital touchpoints together to create a stronger online presence.",
			client: "MahaaRajaa",
			industry: "Premium Dry Fruits & Organic Seeds",
			services: ["E-Commerce", "UI/UX", "Shopify Development", "Social Media", "Influencer Marketing", "Meta Ads", "LinkedIn"],
			contextTitle: "Good taste deserves a good first impression.",
			contextDescription: "From the product itself to the way it shows up online, every detail plays a part. We brought a premium look to the storefront and built a shopping experience that makes exploring, choosing, and buying feel easy.",
			overviewTitle: "A premium product, with a digital presence to match",
			tags: ["Shopify", "UI/UX", "E-Commerce", "Influencer Marketing", "Meta Ads", "Social Media", "LinkedIn"],
			showcase: [],
			overview: "MahaaRajaa wanted to carve out its space in a crowded dry fruits and healthy food market without getting lost in the usual look and feel. We built a Shopify storefront around premium product presentation and a smooth shopping journey, then took the brand beyond the store through social media, LinkedIn, influencer collaborations, and Meta Ads.",
			challenge: "Dry fruits and healthy food products have plenty of competition. MahaaRajaa needed a premium feel that didn't get lost among similar products, along with an online store that made shopping simple and a digital presence that reached people beyond its website.",
			approach: "We gave the Shopify storefront a clean, premium visual direction and made product discovery and purchasing easier through organised collections, product details, and a streamlined shopping flow. Beyond the store, we connected social content, LinkedIn, influencer marketing, and Meta Ads to create more consistent brand visibility across digital channels.",
			process: [
				{ number: "01", title: "GET TO KNOW THE BRAND", description: "We got into MahaaRajaa's products, audience, and premium positioning to understand what the brand needed to communicate and what its online store should feel like." },
				{ number: "02", title: "SHAPE THE SHOPPING EXPERIENCE", description: "We planned the storefront, product collections, page layouts, and customer journey to make browsing and buying feel straightforward." },
				{ number: "03", title: "BUILD THE STORE", description: "We designed and developed the Shopify experience, bringing product presentation, responsive layouts, and checkout functionality together." },
				{ number: "04", title: "TAKE IT BEYOND THE STORE", description: "We worked across social media, LinkedIn, influencer collaborations, and Meta Ads to give MahaaRajaa more ways to reach potential customers and build awareness." },
			],
			deliverables: [
				{ title: "A STORE THAT LOOKS THE PART", description: "A custom Shopify storefront built around premium product presentation and a smoother shopping experience." },
				{ title: "SHOPPING, WITHOUT THE EXTRA STEPS", description: "Organised collections, clear product pages, cart functionality, and payment gateway integration to make buying easy." },
				{ title: "A BRAND THAT SHOWS UP", description: "Social media and LinkedIn communication to keep MahaaRajaa active across digital platforms." },
				{ title: "CREATORS IN THE MIX", description: "Influencer collaborations and Meta Ads to introduce the products to relevant audiences and bring more attention to the brand." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "294.6K", title: "INSTAGRAM VIEWS (30 Days)", description: "" },
				{ value: "4.74 LAKH", title: "META ADS IMPRESSIONS (30 Days)", description: "" },
				{ value: "3,299", title: "META ADS PROFILE VISITS (30 Days)", description: "" },
			],
			testimonial: { status: "To be added when genuine client feedback is available." },
			nextProject: { title: "Good Products Deserve a Better Digital Storefront.", description: "From premium dry fruits to sustainable everyday products, explore another eCommerce experience where thoughtful design, product discovery and digital visibility come together.", buttonText: "EXPLORE PROJECT", link: "/work/ecogreenz" },
			cta: { title: "READY TO TAKE YOUR BRAND BEYOND THE PRODUCT?", description: "From a premium storefront to a stronger digital presence, every touchpoint is an opportunity to make your brand stand out. Let's create an eCommerce experience that makes people want to explore, shop and come back.", button: { text: "BUILD YOUR ONLINE STORE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "globofarm", client: "Globofarm International", title: "Globofarm International", categories: ["digital", "web"], image: "/img/gf.png", year: "2023", link: "/work/globofarm",
		inner: {
			subtitle: "Globofarm's existing website needed a rethink, both visually and structurally. We redesigned the interface, reorganized the content and simplified navigation to make the experience easier to move through.",
			client: "Globofarm International",
			categoryLabel: "UI/UX / WEBSITE DESIGN / WORDPRESS DEVELOPMENT / LINKEDIN MANAGEMENT",
			industry: "Pharmaceuticals · B2B",
			services: ["UI/UX", "Website Design", "WordPress Development", "LinkedIn Management"],
			platform: ["WordPress", "LinkedIn"],
			contextTitle: "A clearer way to do business online",
			contextDescription: "In pharmaceutical B2B, the right information makes all the difference. Globofarm needed a website that could present its offerings and capabilities without making visitors dig for details. We gave the experience a fresh direction, with a cleaner interface and a more straightforward way to explore the business.",
			overviewTitle: "A fresh look, with a better flow",
			overviewParagraphs: [
				"Globofarm's existing website needed a rethink, both visually and structurally. We redesigned the interface, reorganized the content and simplified navigation to make the experience easier to move through.",
				"Built on WordPress, the refreshed responsive website gives the brand a more polished digital touchpoint, while LinkedIn support helps maintain its professional presence.",
			],
			tags: ["UI/UX", "Website Design", "WordPress Development", "LinkedIn Management"],
			showcase: [],
			showcaseNote: "Website Homepage · Product & Service Information · Company Pages · Navigation Details · Desktop & Mobile Layouts · LinkedIn Creatives",
			overview: "Built on WordPress, the refreshed responsive website gives the brand a more polished digital touchpoint, while LinkedIn support helps maintain its professional presence.",
			challenge: "The existing website lacked visual consistency and a clear user journey. It wasn't presenting Globofarm's business information as effectively as it could, making the overall experience harder to explore.",
			approach: "We started with the structure, reorganizing content and navigation before bringing in a refreshed visual direction. The website was then developed on WordPress with responsive layouts, giving visitors a smoother experience across devices.",
			process: [
				{ number: "01", title: "GET TO KNOW THE BUSINESS", description: "Explored Globofarm's offerings, audience and existing website to understand what needed to change." },
				{ number: "02", title: "RETHINK THE EXPERIENCE", description: "Planned a clearer content structure, navigation and visual direction." },
				{ number: "03", title: "DESIGN & DEVELOP", description: "Created the refreshed interface and developed a responsive WordPress website." },
				{ number: "04", title: "EXTEND THE PRESENCE", description: "Supported the brand's LinkedIn communication to create a more consistent digital presence." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A BETTER WEBSITE STRUCTURE", description: "Reorganized content and page layouts to make important business information easier to access." },
				{ title: "A MORE REFINED INTERFACE", description: "Created a clean, professional visual experience suited to the pharmaceutical B2B space." },
				{ title: "RESPONSIVE WORDPRESS DEVELOPMENT", description: "Built a website that adapts across desktop, tablet and mobile screens." },
				{ title: "A STRONGER PROFESSIONAL PRESENCE", description: "Supported Globofarm's LinkedIn presence to keep brand communication active beyond the website." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "10K+", title: "LINKEDIN IMPRESSIONS IN 30 DAYS", description: "" },
				{ value: "< 1 SEC", title: "WEBSITE LOAD SPEED", description: "" },
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Taking Healthcare Expertise Further Online.", description: "From pharmaceutical solutions to medical device regulatory consulting, discover how we helped a MedTech brand communicate its expertise and improve its search visibility.", buttonText: "EXPLORE PROJECT", link: "/work/neujin" },
			cta: { title: "Make your business easier to understand online", description: "Your website should do more than look good. It should help the right people find what they need and understand what makes your business worth knowing.", button: { text: "GIVE YOUR WEBSITE A FRESH START", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "ecogreenz", client: "EcoGreenz", title: "EcoGreenz", categories: ["digital", "web"], image: "/img/Layer_1 2.png", year: "2024", link: "/work/ecogreenz",
		inner: {
			subtitle: "EcoGreenz needed a better way to bring its sustainable product range online and reach people actively looking for more conscious alternatives. We built a custom Shopify storefront with a smoother shopping experience, integrated payments, and worked on SEO-focused blogs to help the brand grow beyond its storefront and start showing up in relevant searches.",
			client: "EcoGreenz",
			categoryLabel: "UI/UX / SHOPIFY DEVELOPMENT / SEO / CONTENT WRITING",
			industry: "Sustainable Living · eCommerce",
			services: ["UI/UX", "Shopify Development", "SEO", "Content Writing"],
			platform: ["Shopify"],
			contextTitle: "Better choices, easier to find",
			contextDescription: "Eco-friendly alternatives are out there, but finding the right ones shouldn't take much effort. We built a shopping experience that makes exploring sustainable products feel simple, while giving EcoGreenz more ways to get discovered through organic search.",
			overviewTitle: "A store that sells and gets discovered",
			overviewParagraphs: [
				"EcoGreenz needed a better way to bring its sustainable product range online and reach people actively looking for more conscious alternatives.",
				"We built a custom Shopify storefront with a smoother shopping experience, integrated payments, and worked on SEO-focused blogs to help the brand grow beyond its storefront and start showing up in relevant searches.",
			],
			tags: ["Shopify", "UI/UX", "eCommerce", "Payment Integration", "SEO", "Blog Content"],
			showcase: [],
			showcaseNote: "Homepage · Product pages · Collections · Shopping experience · Cart & checkout · Desktop & mobile UI",
			overview: "We built a custom Shopify storefront with a smoother shopping experience, integrated payments, and worked on SEO-focused blogs to help the brand grow beyond its storefront and start showing up in relevant searches.",
			challenge: "EcoGreenz had a growing range of eco-friendly products but needed a better online shopping experience and more visibility in search. Simply having products in a store wasn't enough; potential customers needed ways to discover them in the first place.",
			approach: "We brought the store and its organic growth strategy together. A custom Shopify experience made product browsing and buying easier, while SEO-focused blogs created new ways for people to find EcoGreenz through relevant searches.",
			process: [
				{ number: "01", title: "UNDERSTAND THE BRAND & PRODUCTS", description: "Explored the product range, audience and space EcoGreenz wanted to own." },
				{ number: "02", title: "MAP THE SHOPPING EXPERIENCE", description: "Planned the storefront, collections and product discovery flow." },
				{ number: "03", title: "BUILD THE STORE", description: "Developed the Shopify website, organized products and integrated the payment gateway." },
				{ number: "04", title: "GET FOUND ORGANICALLY", description: "Created keyword-focused blogs and optimized the website to build search visibility." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A STORE MADE FOR EXPLORING", description: "Organized products, collections and categories into a storefront that feels easy to browse and shop." },
				{ title: "A SMOOTHER WAY TO SHOP", description: "Designed the UI/UX and integrated payments to make the journey from discovery to checkout more straightforward." },
				{ title: "CONTENT THAT ANSWERS REAL SEARCHES", description: "Created SEO-focused blog content around relevant topics and queries, giving potential customers more ways to land on the website." },
				{ title: "EARLY ORGANIC TRACTION", description: "Optimized the blogs and on-page SEO, helping multiple articles reach Google's first page within just a few weeks." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "2 MIN 29 SEC", title: "AVERAGE USER ENGAGEMENT TIME", description: "" },
				{ value: "5.9%", title: "GOOGLE SEARCH CTR", description: "" },
				{ value: "3+", title: "BLOGS STARTED RANKING ON GOOGLE WITHIN WEEKS", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Another Storefront. Another ECommerce Story.", description: "Ready for another digital shopping experience? Explore how we brought a premium dry fruits and organic seeds brand online with a custom Shopify storefront and digital marketing support.", buttonText: "EXPLORE PROJECT", link: "/work/mahaarajaa" },
			cta: { title: "MAKE SUSTAINABLE SHOPPING THE EASY CHOICE", description: "Your products can inspire better everyday choices. Let's create an online store that makes discovering and shopping for sustainable alternatives feel simple, intuitive and enjoyable.", button: { text: "CREATE YOUR ECOMMERCE EXPERIENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "anand-niketan-bopal", client: "Anand Niketan Bopal", title: "Anand Niketan Bopal", categories: ["web", "digital"], image: "/img/an.png", year: "2023", link: "/work/anand-niketan-bopal",
		inner: {
			subtitle: "Anand Niketan Bopal had no website or social media presence before the project. With admissions approaching, the goal was to get both up and running with a consistent identity and clear communication. We developed a complete WordPress website and launched the school's social media presence together.",
			client: "Anand Niketan Bopal",
			categoryLabel: "WEBSITE DEVELOPMENT / SOCIAL MEDIA SETUP / CONTENT CREATION / DIGITAL PRESENCE",
			industry: "Education · School",
			services: ["Website Development", "Social Media Setup", "Content Creation", "Digital Presence"],
			platform: ["WordPress"],
			contextTitle: "A new chapter, starting online",
			contextDescription: "Choosing a school is a big decision, and parents need the right information to make it. With admissions season around the corner, Anand Niketan Bopal needed a digital presence that could introduce the school, showcase what it offers and make it easier for parents to take the next step. We brought its website and social media presence to life, starting from scratch.",
			overviewTitle: "From no online presence to a launch that got noticed",
			overviewParagraphs: [
				"Anand Niketan Bopal had no website or social media presence before the project. With admissions approaching, the goal was to get both up and running with a consistent identity and clear communication.",
				"We developed a complete WordPress website and launched the school's social media presence together. The response came in early, with 10K+ profile views in the first week and admissions inquiries from prospective parents.",
			],
			tags: ["WordPress", "Website Development", "Social Media Setup", "Content Creation", "Brand Positioning"],
			showcase: [],
			showcaseNote: "Website Homepage · Academics · Campus & Facilities · Admissions Information · Mobile Website · Social Media Launch Creatives · Profile Visuals",
			overview: "We developed a complete WordPress website and launched the school's social media presence together. The response came in early, with 10K+ profile views in the first week and admissions inquiries from prospective parents.",
			challenge: "With no existing website or social media presence, Anand Niketan Bopal was starting from a blank slate. Admissions season was approaching, so the school needed to establish credibility online and make essential information accessible to prospective parents — without losing valuable time.",
			approach: "We worked on both digital touchpoints together. The WordPress website brought key school information into one place, while social media introduced the school through consistent visuals and launch content. The focus was to create a connected digital identity and get it live in time for admissions.",
			process: [
				{ number: "01", title: "UNDERSTAND THE SCHOOL", description: "Explored the school's offerings, audience and the information parents would look for." },
				{ number: "02", title: "BUILD THE WEBSITE", description: "Developed a WordPress website covering academics, campus, facilities and admissions." },
				{ number: "03", title: "SET UP THE SOCIAL PRESENCE", description: "Created social media profiles with a consistent visual identity and communication direction." },
				{ number: "04", title: "LAUNCH BEFORE ADMISSIONS", description: "Rolled out the website and initial social content to build visibility ahead of admissions season." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A WEBSITE FROM THE GROUND UP", description: "Built a complete WordPress website with dedicated information on academics, campus, facilities and admissions." },
				{ title: "A SOCIAL PRESENCE THAT FEELS LIKE THE SCHOOL", description: "Set up professional social media profiles with a consistent visual direction and brand communication." },
				{ title: "CONTENT FOR THE ADMISSIONS SEASON", description: "Created launch content to introduce the school, highlight its offerings and reach prospective parents." },
				{ title: "A LAUNCH THAT GOT ATTENTION", description: "Brought the school's digital presence live and generated 10K+ profile views within the first week, along with admissions inquiries." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "10K+", title: "PROFILE VIEWS IN THE FIRST WEEK", description: "" },
				{ value: "25+", title: "ADMISSIONS INQUIRIES", description: "" },
				{ value: "99%", title: "WEBSITE HEALTH SCORE", description: "" },
			],
			testimonial: { status: "Add the school's actual testimonial here when available." },
			nextProject: { title: "From Learning Spaces to Better Healthcare Access.", description: "Every local business deserves a digital presence that connects with its audience. Explore how we helped an independent pharmacy present its services and make essential information easier to find.", buttonText: "EXPLORE PROJECT", link: "/work/easypharmacy" },
			cta: { title: "Give your next big launch a strong start", description: "Whether you're opening a school, growing an institution or building a new brand, let's create a digital presence that helps the right audience find you.", button: { text: "GET YOUR INSTITUTION ONLINE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "sattvapediatric", client: "Sattva Pediatric Clinic", title: "Sattva Pediatric Clinic", categories: ["web"], image: "/img/service.png", year: "2024", link: "/work/sattvapediatric",
		inner: {
			subtitle: "Sattva Pediatric needed a structured online presence where parents could easily explore the clinic's services, understand its specialities and find important information. We designed and developed a custom website using HTML, CSS and JavaScript, focusing on clean layouts, simple navigation and a responsive experience across devices.",
			client: "Sattva Pediatric Clinic",
			categoryLabel: "UI/UX / WEBSITE DESIGN / FRONTEND DEVELOPMENT / RESPONSIVE DESIGN",
			industry: "Healthcare · Pediatrics",
			services: ["UI/UX", "Website Design", "Frontend Development", "Responsive Design"],
			platform: ["Custom HTML", "CSS", "JavaScript"],
			contextTitle: "Making healthcare information easier to find",
			contextDescription: "When it comes to a child's health, parents want clear answers and easy access to the right information. We created a digital space for Sattva Pediatric that brings its services, treatments and essential clinic details together in one place, making the experience simpler from the very first visit.",
			overviewTitle: "A thoughtful digital experience for little patients and their parents",
			overviewParagraphs: [
				"Sattva Pediatric needed a structured online presence where parents could easily explore the clinic's services, understand its specialities and find important information.",
				"We designed and developed a custom website using HTML, CSS and JavaScript, focusing on clean layouts, simple navigation and a responsive experience across devices.",
			],
			tags: ["UI/UX", "Website Design", "Custom Frontend Development", "Responsive Design"],
			showcase: [],
			showcaseNote: "Website Homepage · Pediatric Services · Treatment Information · Doctor Details · Clinic Information · Desktop & Mobile Layouts · UI Details",
			overview: "We designed and developed a custom website using HTML, CSS and JavaScript, focusing on clean layouts, simple navigation and a responsive experience across devices.",
			challenge: "Sattva Pediatric needed a structured digital presence to communicate its healthcare services and essential clinic information. The challenge was to make medical content easy to explore while creating an experience that feels clear, reliable and accessible to parents.",
			approach: "We built the website around the way parents look for healthcare information. Service sections, page layouts and navigation were organized for clarity, while responsive development ensured a consistent experience across screen sizes.",
			process: [
				{ number: "01", title: "UNDERSTAND THE REQUIREMENTS", description: "Identified the clinic's information needs and what parents would want to find on the website." },
				{ number: "02", title: "PLAN THE EXPERIENCE", description: "Organized the pages, service sections and navigation for a smoother browsing journey." },
				{ number: "03", title: "DESIGN & DEVELOP", description: "Built a clean custom frontend using HTML, CSS and JavaScript." },
				{ number: "04", title: "REFINE ACROSS DEVICES", description: "Fine-tuned the layouts and browsing experience for desktop, tablet and mobile." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A CLEARER HEALTHCARE EXPERIENCE", description: "Organized the clinic's services, specialities and essential information into easy-to-explore sections." },
				{ title: "A PARENT-FRIENDLY INTERFACE", description: "Designed clean layouts and straightforward navigation to help parents find relevant details without unnecessary steps." },
				{ title: "CUSTOM FRONTEND DEVELOPMENT", description: "Built the website using HTML, CSS and JavaScript for a lightweight, tailored experience." },
				{ title: "RESPONSIVE BY DESIGN", description: "Adapted the website across desktop, tablet and mobile for easier access on different devices." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "07 DAYS", title: "WEBSITE DELIVERY", description: "" },
				{ value: "100%", title: "RESPONSIVE DESIGN", description: "" },
			],
			testimonial: { status: "Add the clinic's actual testimonial here when available." },
			nextProject: { title: "Building Trust, One Digital Experience at a Time.", description: "From helping parents find reliable healthcare information to helping families discover the right school, explore how we create approachable digital experiences for family-focused businesses.", buttonText: "EXPLORE PROJECT", link: "/work/anand-niketan-bopal" },
			cta: { title: "Give your clinic a digital presence parents can trust", description: "Make it easier for parents to discover your services, understand your care and take the next step with confidence.", button: { text: "BUILD YOUR CLINIC'S ONLINE PRESENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "sai-finance", client: "SAI Finance", title: "SAI Finance", categories: ["web", "digital"], image: "/img/email.png", year: "2023", link: "/work/sai-finance",
		inner: {
			subtitle: "SAI Finance already had a website, but it was time for a better experience and a stronger technical foundation. We reworked the UI/UX, moved to a headless WordPress setup with Astro, added a finance calculator, and fine-tuned the frontend for speed.",
			client: "SAI Finance",
			industry: "Finance · Mortgage Consulting",
			services: ["UI/UX", "Website Development", "Headless CMS", "SEO", "Performance Optimization"],
			platform: ["WordPress", "Astro"],
			contextTitle: "Finance, without the extra friction",
			contextDescription: "Finding the right finance option comes with enough questions already. We worked on making SAI Finance's website easier to navigate, its information easier to follow, and the overall experience quicker from the first click.",
			overviewTitle: "A better experience, built to move faster",
			overviewParagraphs: [
				"SAI Finance already had a website, but it was time for a better experience and a stronger technical foundation. We reworked the UI/UX, moved to a headless WordPress setup with Astro, added a finance calculator, and fine-tuned the frontend for speed.",
				"The result is a website that feels simpler to use and is built to perform.",
			],
			tags: ["UI/UX", "Astro Development", "Headless WordPress", "Finance Calculator", "SEO"],
			showcase: [],
			showcaseNote: "Website homepage · Finance services · Loan pages · Calculator interface · UI details · Desktop & mobile views",
			overview: "The result is a website that feels simpler to use and is built to perform.",
			challenge: "The existing website needed more than a visual refresh. Its experience needed to be clearer, the technical setup more flexible, and performance improved without making financial information harder to access.",
			approach: "We reworked the UI/UX and rebuilt the frontend using Astro with WordPress as the headless CMS. Alongside the new setup, we added a finance calculator, handled SEO and focused on making every page load feel near-instant.",
			process: [
				{ number: "01", title: "UNDERSTAND THE EXISTING SETUP", description: "Reviewed the website, its content and user journey to identify what needed a rethink." },
				{ number: "02", title: "RETHINK THE EXPERIENCE", description: "Refined the layout, navigation and content hierarchy to make finance information easier to explore." },
				{ number: "03", title: "BUILD A FASTER FOUNDATION", description: "Connected WordPress with Astro through a headless setup and developed the new frontend." },
				{ number: "04", title: "FINE-TUNE THE DETAILS", description: "Integrated the finance calculator, worked on SEO and optimized frontend performance." },
			],
			deliverablesTitle: "07 — WHAT WE BUILT",
			deliverables: [
				{ title: "A CLEANER USER EXPERIENCE", description: "Refined the interface, navigation and page structure to make finance information easier to find." },
				{ title: "HEADLESS, BY DESIGN", description: "WordPress for content management, Astro for the frontend, bringing flexibility and speed together." },
				{ title: "A CALCULATOR THAT COMES IN HANDY", description: "Added a finance calculator to give visitors a practical way to explore their numbers." },
				{ title: "SPEED WAS PART OF THE BUILD", description: "Optimized the frontend to achieve page load speeds under one second." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "< 1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
				{ value: "CALCULATOR", title: "INTEGRATED FINANCE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Helping Financial Businesses Build a Stronger Presence.", description: "From mortgage solutions to SME IPO consulting, explore how strategic website design and digital marketing can help financial businesses communicate with confidence.", buttonText: "EXPLORE PROJECT", link: "/work/ipa" },
			cta: { title: "FINANCE SHOULD FEEL LESS COMPLICATED", description: "Your website should make complex information easier to understand, help people find the right solutions and make every interaction feel effortless. Building something in finance or looking to upgrade your existing digital experience? Let's make it simpler, faster and smarter.", button: { text: "BUILD A BETTER DIGITAL EXPERIENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "rajmeen-agrotech", client: "Rajmeen Agrotech", title: "Rajmeen Agrotech", categories: ["web"], image: "/img/Vector.png", year: "2024", link: "/work/rajmeen-agrotech",
		inner: {
			subtitle: "With no established digital footprint, Rajmeen Agrotech needed more than just a website. It needed a recognizable identity and a professional online space that reflected the business. We started with logo design, then carried that visual direction into a custom WordPress website.",
			client: "Rajmeen Agrotech",
			categoryLabel: "BRAND IDENTITY / LOGO DESIGN / UI/UX / WEBSITE DEVELOPMENT",
			industry: "Agriculture · Agrotech",
			services: ["Brand Identity", "Logo Design", "UI/UX", "Website Development"],
			platform: ["WordPress"],
			contextTitle: "Giving an agrotech business its digital identity",
			contextDescription: "Every business needs a way to show up and be recognized. Rajmeen Agrotech needed that starting point — a professional identity and a website that could introduce the business, present its offerings and make it easier for customers to connect. We brought both together, building its visual identity and digital presence from the ground up.",
			overviewTitle: "From a blank slate to a brand online",
			overviewParagraphs: [
				"With no established digital footprint, Rajmeen Agrotech needed more than just a website. It needed a recognizable identity and a professional online space that reflected the business.",
				"We started with logo design, then carried that visual direction into a custom WordPress website. Clear content, straightforward navigation and responsive layouts brought everything together into one consistent brand experience.",
			],
			tags: ["Logo Design", "Brand Identity", "Website Design", "WordPress Development", "Responsive Design"],
			showcase: [],
			showcaseNote: "Logo & Brand Identity · Website Homepage · Business Offerings · Website Inner Pages · UI Details · Desktop & Mobile Layouts",
			overview: "We started with logo design, then carried that visual direction into a custom WordPress website. Clear content, straightforward navigation and responsive layouts brought everything together into one consistent brand experience.",
			challenge: "Rajmeen Agrotech had no established digital presence or recognizable online identity. The business needed a professional way to introduce itself, communicate its offerings and build credibility with potential customers.",
			approach: "We approached branding and website development as one connected project. A custom logo established the visual identity, while the WordPress website gave the business a structured online space with clear information, simple navigation and responsive layouts.",
			process: [
				{ number: "01", title: "UNDERSTAND THE BUSINESS", description: "Explored the business, its requirements and the kind of identity it needed to establish." },
				{ number: "02", title: "CREATE THE IDENTITY", description: "Designed a logo and visual direction to give the brand a recognizable starting point." },
				{ number: "03", title: "BUILD THE WEBSITE", description: "Translated the brand direction into a custom WordPress experience with clear content and navigation." },
				{ number: "04", title: "REFINE THE EXPERIENCE", description: "Fine-tuned the layouts and responsiveness for a smooth experience across devices." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "AN IDENTITY TO BUILD ON", description: "Designed a distinctive logo to give Rajmeen Agrotech a recognizable and professional brand identity." },
				{ title: "A WEBSITE THAT GETS TO THE POINT", description: "Organized business information and offerings into a clear, easy-to-navigate website experience." },
				{ title: "CUSTOM WORDPRESS DEVELOPMENT", description: "Built a tailored website around the business's requirements, with room to grow as its digital presence develops." },
				{ title: "READY ACROSS DEVICES", description: "Created responsive layouts for consistent browsing across desktop, tablet and mobile." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "07 DAYS", title: "WEBSITE DELIVERY", description: "" },
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Powering Business Ideas with Better Digital Experiences.", description: "From agriculture-focused solutions to renewable energy, discover how we built a custom digital experience for a solar energy brand with a focus on performance and clarity.", buttonText: "EXPLORE PROJECT", link: "/work/helox" },
			cta: { title: "Ready to take your business from offline to online?", description: "Let's build a distinctive brand identity and a website that gives your business the professional presence it deserves.", button: { text: "BUILD YOUR BRAND ONLINE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "helox", client: "Helox Power", title: "Helox Power", categories: ["web"], image: "/img/tk.png", year: "2023", link: "/work/helox",
		inner: {
			subtitle: "With no digital presence in place, Helox Power needed a website that could introduce the business, showcase its solar offerings and make technical information easier to explore. We designed and developed a custom website using Laravel, Vue.js, HTML and CSS.",
			client: "Helox Power",
			categoryLabel: "UI/UX / WEBSITE DESIGN / CUSTOM WEB DEVELOPMENT / SEO STRUCTURE",
			industry: "Solar Energy · Renewable Energy",
			services: ["UI/UX", "Website Design", "Custom Web Development", "SEO Structure"],
			platform: ["Laravel", "Vue.js", "HTML", "CSS"],
			contextTitle: "Bringing solar solutions into focus",
			contextDescription: "Choosing the right solar solution starts with understanding what's available. Helox Power needed a digital space that could present its products and solutions clearly, without making visitors dig through technical information. We built the experience from scratch, putting product discovery, clear communication and easy navigation at the centre.",
			overviewTitle: "A custom-built experience for a power-focused brand",
			overviewParagraphs: [
				"With no digital presence in place, Helox Power needed a website that could introduce the business, showcase its solar offerings and make technical information easier to explore.",
				"We designed and developed a custom website using Laravel, Vue.js, HTML and CSS. From product sections to the overall navigation, every part of the experience was structured to make browsing more straightforward across devices.",
			],
			tags: ["UI/UX", "Custom Website Design", "Laravel Development", "Vue.js", "Responsive Development", "SEO Structure"],
			showcase: [],
			showcaseNote: "Website Homepage · Solar Product Pages · Product Categories · Solution Sections · Navigation & UI Details · Desktop, Tablet & Mobile Layouts",
			overview: "We designed and developed a custom website using Laravel, Vue.js, HTML and CSS. From product sections to the overall navigation, every part of the experience was structured to make browsing more straightforward across devices.",
			challenge: "Helox Power was starting without an established digital presence. Its solar products and technical solutions needed to be presented in a way that potential customers could understand and explore, while the platform itself needed to support a product-led business.",
			approach: "We built the website around product accessibility and clear information flow. Structured product sections, intuitive navigation and a clean interface made the offerings easier to explore, while custom development gave the brand a responsive platform tailored to its requirements.",
			process: [
				{ number: "01", title: "UNDERSTAND THE BUSINESS", description: "Explored Helox Power's products, solutions and the information customers need before making a decision." },
				{ number: "02", title: "SHAPE THE EXPERIENCE", description: "Planned the interface, product sections and navigation around easier discovery." },
				{ number: "03", title: "BUILD IT FROM SCRATCH", description: "Developed the custom platform using Laravel, Vue.js, HTML and CSS." },
				{ number: "04", title: "REFINE & OPTIMIZE", description: "Fine-tuned responsiveness, navigation and the website's SEO-friendly structure." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "PRODUCTS IN THE SPOTLIGHT", description: "Created structured product sections to make Helox Power's solar offerings easier to discover and explore." },
				{ title: "A TECHNOLOGY-LED INTERFACE", description: "Designed a clean UI with clear hierarchy and straightforward navigation, keeping the focus on products and solutions." },
				{ title: "CUSTOM DEVELOPMENT, BUILT AROUND THE BRAND", description: "Developed the platform using Laravel and Vue.js, supported by HTML and CSS, for a tailored website experience." },
				{ title: "READY FOR EVERY SCREEN", description: "Built responsive layouts across desktop, tablet and mobile, with clean URLs and an SEO-friendly website structure." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "99%", title: "WEBSITE HEALTH SCORE", description: "" },
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "From Clean Energy to Smarter Agriculture.", description: "Every growing industry needs a digital foundation that communicates its value. Explore how we helped an agrotech business build its brand identity and establish its online presence from scratch.", buttonText: "EXPLORE PROJECT", link: "/work/rajmeen-agrotech" },
			cta: { title: "Have a big idea? Let's give it the power to grow.", description: "From custom-built platforms to performance-focused digital experiences, let's create something that moves your business forward.", button: { text: "POWER UP YOUR DIGITAL PRESENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "design-mohalla", client: "Design Mohalla", title: "Design Mohalla", categories: ["web"], image: "/img/portfolioinner.png", year: "2024", link: "/work/design-mohalla",
		inner: {
			subtitle: "Design Mohalla needed an online store that could bring its fashion collections to life while making shopping feel effortless. We designed the UI/UX and developed a custom Shopify storefront with a focus on product presentation, collection discovery and smooth navigation.",
			client: "Design Mohalla",
			categoryLabel: "ECOMMERCE / UI/UX / SHOPIFY DEVELOPMENT / RESPONSIVE DESIGN",
			industry: "Fashion · eCommerce",
			services: ["eCommerce", "UI/UX", "Shopify Development", "Responsive Design"],
			platform: ["Shopify"],
			contextTitle: "Fashion that feels good to browse",
			contextDescription: "A good fashion store needs more than great collections. The way products look, how easily shoppers find their favourites, and how smoothly they move towards checkout all play a part. We brought these details together for Design Mohalla, creating a storefront that lets the collections do the talking while keeping the shopping experience simple.",
			overviewTitle: "Giving every collection its moment",
			overviewParagraphs: [
				"Design Mohalla needed an online store that could bring its fashion collections to life while making shopping feel effortless.",
				"We designed the UI/UX and developed a custom Shopify storefront with a focus on product presentation, collection discovery and smooth navigation. Responsive layouts kept the experience consistent across desktop and mobile, making it easier for customers to browse their favourites wherever they were.",
			],
			tags: ["UI/UX", "Shopify Development", "eCommerce", "Product Experience", "Responsive Design"],
			showcase: [],
			showcaseNote: "Website Homepage · Collection Pages · Product Detail Pages · Shopping Flow · Cart Experience · Desktop & Mobile Layouts · UI Details",
			overview: "We designed the UI/UX and developed a custom Shopify storefront with a focus on product presentation, collection discovery and smooth navigation. Responsive layouts kept the experience consistent across desktop and mobile, making it easier for customers to browse their favourites wherever they were.",
			challenge: "Design Mohalla needed a fashion storefront that could balance visual appeal with everyday usability. The collections had to stand out, products needed to be easy to discover, and the journey from browsing to purchase had to feel smooth.",
			approach: "We created a fashion-focused UI/UX direction with clean layouts, intuitive navigation and well-organized collections. Shopify development brought the experience to life, while responsive design ensured the store remained easy to explore across devices.",
			process: [
				{ number: "01", title: "GET TO KNOW THE BRAND", description: "Explored Design Mohalla's fashion identity, collections and shopping audience." },
				{ number: "02", title: "SHAPE THE STOREFRONT", description: "Planned the layouts, navigation and product discovery experience around fashion shoppers." },
				{ number: "03", title: "BRING IT TO SHOPIFY", description: "Designed and developed the storefront with a focus on smooth browsing and usability." },
				{ number: "04", title: "FINE-TUNE THE EXPERIENCE", description: "Refined responsive layouts and the shopping journey across different screen sizes." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A STOREFRONT WITH STYLE", description: "Created a visually refined shopping experience that complements Design Mohalla's contemporary fashion identity." },
				{ title: "COLLECTIONS MADE TO EXPLORE", description: "Organized product categories and collection layouts to make discovering new styles easier." },
				{ title: "A SMOOTHER SHOPPING JOURNEY", description: "Designed the product browsing experience and navigation to help customers move naturally from discovery towards purchase." },
				{ title: "FASHION ON EVERY SCREEN", description: "Built responsive Shopify layouts for a consistent shopping experience across desktop, tablet and mobile." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "100%", title: "RESPONSIVE SHOPPING EXPERIENCE", description: "" },
				{ value: "100%", title: "SECURE CHECKOUT", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "From Fashion Storefronts to Swimwear Experiences.", description: "Great fashion deserves a shopping experience that feels just as good. Explore how we built a custom eCommerce platform for a swimwear brand with product-focused design and smooth browsing.", buttonText: "EXPLORE PROJECT", link: "/work/sunbeachwear" },
			cta: { title: "Your collection deserves its own spotlight", description: "Let's turn your products into a shopping experience that's visually engaging, easy to explore and built to make every visit count.", button: { text: "MAKE YOUR COLLECTION CLICK", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "afro", title: "Afro House", categories: ["digital", "branding", "web"], image: "/uploads/work/work/projects/0/image.png", year: "2024", link: "/work/afro-house",
		inner: {
			subtitle: "Afro House has its own vibe, from the interiors and food to the way people spend time there. We worked on bringing that feeling across digitally, with fresh visuals, thoughtfully designed menus and content that feels just as inviting as the place itself.",
			client: "Afro House",
			categoryLabel: "BRAND CONTENT / MENU DESIGN / PHOTOGRAPHY / SOCIAL MEDIA / PERFORMANCE MARKETING",
			industry: "Hospitality · Café",
			services: ["Brand Content", "Menu Design", "Photography", "Social Media", "Performance Marketing"],
			contextTitle: "A little more soul in every detail",
			contextDescription: "Afro House isn't just about what's on the plate. It's the atmosphere, the little details and the whole experience. We wanted its digital presence to capture that same feeling, making people curious enough to discover the place for themselves.",
			overviewTitle: "More than just good food and a good vibe",
			overviewParagraphs: [
				"Afro House already had a presence online. What it needed was a more consistent look and better ways to show what makes the café worth visiting.",
				"We worked across menus, photography, social content and marketing to bring everything together, giving the brand a more polished look without losing its bohemian character.",
			],
			tags: ["Menu Design", "Photoshoot", "Content Creation", "Social Media", "Performance Marketing"],
			showcase: [],
			showcaseNote: "Visual-led section",
			overview: "Afro House already had a presence online. What it needed was a more consistent look and better ways to show what makes the café worth visiting.",
			challenge: "Afro House already had its website and social presence, but the visuals and communication needed more consistency. The food, ambience and seasonal offerings weren't being showcased as strongly as they could be.",
			approach: "We brought the brand's touchpoints closer together through refreshed menus, professional photography and more considered social content. Alongside that, performance campaigns helped put the café's offerings in front of a wider, relevant audience.",
			process: [
				{ number: "01", title: "GET A FEEL FOR THE PLACE", description: "We explored Afro House's vibe, offerings and audience to understand what makes it stand out." },
				{ number: "02", title: "SET THE VISUAL MOOD", description: "We created a consistent look across menus, photography and digital content while keeping the bohemian feel intact." },
				{ number: "03", title: "CAPTURE THE GOOD STUFF", description: "We planned and shot the food, interiors and little details that make the café what it is." },
				{ number: "04", title: "TAKE THE VIBE ONLINE", description: "We brought the visuals to social media and campaigns to keep the brand showing up consistently." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "MENUS THAT KEEP THINGS FRESH", description: "From the main menu to summer and monsoon specials, we designed menus that feel connected to the brand and easy to explore." },
				{ title: "A TASTE OF AFRO HOUSE", description: "A professional photoshoot capturing the food, interiors, ambience and little details that make the café's experience." },
				{ title: "CONTENT WITH A CONSISTENT FEEL", description: "Social media creatives built around the café's atmosphere, food and seasonal offerings." },
				{ title: "MORE EYES ON THE CAFÉ", description: "Performance marketing campaigns supporting promotions, visibility and audience engagement." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			resultsTitle: "THE VIBE IS REACHING PEOPLE",
			results: [
				{ value: "1,13,412", title: "IG VIEWS", description: "" },
				{ value: "5,408", title: "INTERACTIONS", description: "" },
				{ value: "38,573", title: "ORGANIC REACH", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "More Food Stories. More Reasons to Visit.", description: "From bohemian café culture to South Indian flavours, explore how we helped another food destination attract attention, connect with local audiences and bring more customers through its doors.", buttonText: "EXPLORE PROJECT", link: "/work/renukrish" },
			cta: { title: "GOT A PLACE THAT DESERVES MORE ATTENTION?", description: "The food, the space and the atmosphere are already there. Let's bring that same energy to your digital presence and give people a reason to discover your place.", button: { text: "LET'S GET PEOPLE THROUGH THE DOOR", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "vr5", client: "VR5 Luxury", title: "VR5 Luxury", categories: ["web"], image: "/img/neulearn.png", year: "2023", link: "/work/vr5",
		inner: {
			subtitle: "VR5 Luxury needed a website that could capture the feel of its hospitality experience while giving visitors a clear view of the property, accommodations and amenities. We designed a custom UI/UX and developed the website using HTML, CSS and JavaScript, combining visual storytelling with structured content and responsive layouts.",
			client: "VR5 Luxury",
			categoryLabel: "UI/UX / WEBSITE DESIGN / CUSTOM FRONTEND DEVELOPMENT / SEO STRUCTURE",
			industry: "Luxury Hospitality · Resort",
			services: ["UI/UX", "Website Design", "Custom Frontend Development", "SEO Structure"],
			platform: ["HTML", "CSS", "JavaScript"],
			contextTitle: "The stay starts before the arrival",
			contextDescription: "A memorable resort experience begins long before check-in. From the first look at the property to exploring the rooms and amenities, every detail shapes what guests imagine their stay will be like. We created a digital experience for VR5 Luxury that brings the resort closer to visitors through immersive visuals, elegant layouts and an easy way to explore.",
			overviewTitle: "Bringing the resort experience online",
			overviewParagraphs: [
				"VR5 Luxury needed a website that could capture the feel of its hospitality experience while giving visitors a clear view of the property, accommodations and amenities.",
				"We designed a custom UI/UX and developed the website using HTML, CSS and JavaScript. The experience combines visual storytelling with structured content, responsive layouts and a lightweight frontend to make exploring the resort feel effortless across devices.",
			],
			tags: ["UI/UX", "Custom Website Design", "Frontend Development", "Responsive Design", "SEO Structure"],
			showcase: [],
			showcaseNote: "Website Homepage · Resort Imagery · Accommodation Sections · Amenities · Guest Experience · Desktop & Mobile Layouts · UI Details",
			overview: "We designed a custom UI/UX and developed the website using HTML, CSS and JavaScript. The experience combines visual storytelling with structured content, responsive layouts and a lightweight frontend to make exploring the resort feel effortless across devices.",
			challenge: "VR5 Luxury needed a website that could communicate the exclusivity of its resort experience through a strong visual presentation. At the same time, visitors needed to explore accommodations, amenities and property details without getting lost in the experience.",
			approach: "We brought together immersive visuals, refined layouts and a clear information hierarchy to give the website a premium feel. Custom frontend development, mobile-first layouts and clean code helped keep the experience lightweight, responsive and easy to navigate.",
			process: [
				{ number: "01", title: "UNDERSTAND THE EXPERIENCE", description: "Explored the resort's identity, offerings and the details guests would want to discover." },
				{ number: "02", title: "SET THE VISUAL DIRECTION", description: "Planned an elegant interface with immersive imagery and a clear content flow." },
				{ number: "03", title: "BRING THE DESIGN TO LIFE", description: "Developed the custom frontend using HTML, CSS and JavaScript." },
				{ number: "04", title: "REFINE EVERY DETAIL", description: "Optimized the layouts, responsiveness and website structure for a smooth browsing experience." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A LUXURY FIRST IMPRESSION", description: "Created a visually rich website experience that reflects the resort's premium hospitality positioning." },
				{ title: "SPACES WORTH EXPLORING", description: "Designed structured sections for the property, accommodations and amenities, helping visitors get a better feel for the stay." },
				{ title: "CUSTOM FRONTEND DEVELOPMENT", description: "Built the website using HTML, CSS and JavaScript with a focus on clean, lightweight code." },
				{ title: "SMOOTH ON EVERY SCREEN", description: "Developed mobile-first responsive layouts with an SEO-friendly structure for accessible browsing across devices." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "99%", title: "WEBSITE HEALTH SCORE", description: "" },
				{ value: "98%", title: "SEO OPTIMISED WEBSITE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "From Luxury Stays to Spaces Worth Calling Home.", description: "A great property deserves more than beautiful visuals. Discover how we helped a real estate developer build visibility, promote its project and generate interest through digital marketing.", buttonText: "EXPLORE PROJECT", link: "/work/veer-prabhu" },
			cta: { title: "Make your property the destination people remember", description: "Let's create a digital experience that captures the character of your property, brings every detail to life and inspires visitors to take the next step.", button: { text: "CREATE YOUR DIGITAL GUEST EXPERIENCE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "havoc-job-consultants", client: "Havoc Consultants Private Ltd.", title: "Havoc Consultants Private Ltd.", categories: ["web"], image: "/img/blog.png", year: "2024", link: "/work/havoc-job-consultants",
		inner: {
			subtitle: "Havoc Consultants already had an established presence in recruitment, but its website needed a more modern experience and a better way to organize information. We reworked the UI/UX, restructured the content and rebuilt the frontend using Astro, with WordPress managing the content in the background.",
			client: "Havoc Consultants Private Ltd.",
			categoryLabel: "UI/UX / WEBSITE DESIGN / CUSTOM WEB DEVELOPMENT / CMS INTEGRATION",
			industry: "Recruitment · Talent Solutions",
			services: ["UI/UX", "Website Design", "Custom Web Development", "CMS Integration"],
			platform: ["Astro", "WordPress"],
			contextTitle: "Better connections start with a clearer experience",
			contextDescription: "Finding the right people and opportunities starts with knowing where to look. Havoc Consultants needed a website that could bring its recruitment services into focus and make it easier for businesses and candidates to understand what the company offers. We gave the existing website a fresh direction, with a clearer structure and a more flexible setup behind the scenes.",
			overviewTitle: "A fresh platform for a people-focused business",
			overviewParagraphs: [
				"Havoc Consultants already had an established presence in recruitment, but its website needed a more modern experience and a better way to organize information.",
				"We reworked the UI/UX, restructured the content and rebuilt the frontend using Astro, with WordPress managing the content in the background. The result is a more organized digital experience with a flexible foundation for future updates.",
			],
			tags: ["UI/UX", "Website Development", "Astro Development", "WordPress CMS Integration"],
			showcase: [],
			showcaseNote: "Website Homepage · Recruitment Services · Company Information · Recruitment Content · Navigation Details · Desktop & Mobile Layouts · UI Elements",
			overview: "We reworked the UI/UX, restructured the content and rebuilt the frontend using Astro, with WordPress managing the content in the background. The result is a more organized digital experience with a flexible foundation for future updates.",
			challenge: "Havoc Consultants had an established recruitment business, but its existing website needed a more modern structure. Services and recruitment-related information needed to be easier to find, while the platform also needed to support flexible content management.",
			approach: "We reworked the website around clearer recruitment journeys, improving the information architecture and overall UI/UX. By pairing Astro with WordPress, we created a custom frontend with a flexible CMS that makes managing website content easier.",
			process: [
				{ number: "01", title: "UNDERSTAND THE REQUIREMENTS", description: "Explored Havoc's recruitment services, audience and existing website to identify what needed a rethink." },
				{ number: "02", title: "PLAN THE EXPERIENCE", description: "Restructured the content, navigation and user journeys for clearer access to information." },
				{ number: "03", title: "BUILD WITH ASTRO & WORDPRESS", description: "Developed the custom frontend with Astro and connected WordPress as the content management system." },
				{ number: "04", title: "TEST & REFINE", description: "Reviewed the website experience and refined layouts, responsiveness and overall usability." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "RECRUITMENT, CLEARLY PRESENTED", description: "Organized the website structure and service sections to make Havoc's offerings easier to understand and explore." },
				{ title: "A MORE CONSIDERED INTERFACE", description: "Designed a cleaner user experience with improved content hierarchy and straightforward navigation." },
				{ title: "ASTRO-POWERED FRONTEND", description: "Developed a modern custom frontend using Astro to bring the website experience to life." },
				{ title: "WORDPRESS BEHIND THE SCENES", description: "Integrated WordPress as the CMS, giving the team a flexible way to manage and update website content." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "10 DAYS", title: "WEBSITE DELIVERY", description: "" },
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "99%", title: "SEO HEALTH SCORE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Connecting Businesses with the Right Talent.", description: "From recruitment consulting to specialized IT hiring, explore how we created a structured digital experience for a recruitment company with decades of industry expertise.", buttonText: "EXPLORE PROJECT", link: "/work/s2it" },
			cta: { title: "Make your business easier to find and connect with", description: "Let's create a website that communicates your expertise clearly, delivers a smooth experience and gives your business room to grow.", button: { text: "GIVE YOUR WEBSITE A SMARTER EDGE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "puru-patel", title: "Puru Patel", categories: ["web"], image: "/img/about.webp", year: "2023",
		inner: {
			subtitle: "Ranked No. 3 among India's professional pickleball players, Puru Patel is making some serious moves on the court. We wanted his online presence to match that energy. So, we built a personal website that brings his game, achievements and journey together, giving people a closer look at the player behind the paddle.",
			client: "Puru Patel (Purvansh Patel)",
			industry: "Sports · Pickleball",
			services: ["Website Design", "UI/UX", "WordPress Development"],
			contextTitle: "BIG GAME ENERGY. ONE PERSONAL DIGITAL SPACE.",
			contextDescription: "There's more to an athlete than what you see on the court. The hard work, the wins and the journey all deserve their moment. We created a digital space that puts Puru's story in the spotlight and gives his growing career a place to call its own.",
			overviewTitle: "NOT JUST A PROFILE. IT'S HIS GAME, HIS STORY.",
			overviewParagraphs: [
				"Puru needed more than a basic player introduction. He needed a website that felt personal, showed off his achievements and captured his journey in pickleball.",
				"We started by exploring the sport and building a visual direction around its energy. Once the designs were finalised and Puru's profile, achievements and other details came in, we brought everything together to create a website that felt truly his.",
			],
			tags: ["Custom UI/UX", "Website Design", "WordPress", "Personal Branding"],
			showcase: [],
			showcaseNote: "Visual-led section",
			overview: "Puru needed more than a basic player introduction. He needed a website that felt personal, showed off his achievements and captured his journey in pickleball.",
			challenge: "We had the sport, but not the full player story yet. Puru's profile and achievements were still to come, so we couldn't start with a typical player website. The design needed to capture pickleball's energy first, while leaving room for his personal identity to take shape later.",
			approach: "We flipped the process a little. Instead of waiting for every detail, we started with the sport itself and created the initial design direction around its movement and competitive spirit. Once the designs were locked and Puru's information came in, we brought his story into the mix and continued with the website development.",
			process: [
				{ number: "01", title: "GET INTO THE GAME", description: "We explored pickleball, its pace and competitive energy to find a visual direction that felt right for the sport." },
				{ number: "02", title: "FIND THE RIGHT VIBE", description: "Before getting Puru's complete details, we started shaping the UI/UX around the movement and personality of pickleball." },
				{ number: "03", title: "MAKE IT PERSONAL", description: "Once the designs were finalised and all the player details arrived, we brought his profile, achievements and journey into the experience." },
				{ number: "04", title: "MAKE IT LIVE", description: "We developed the final design on WordPress, building a responsive website that's ready for his next win, milestone and everything coming up." },
			],
			deliverablesTitle: "07 — WHAT WE BUILT",
			deliverables: [
				{ title: "HIS OWN SPACE ON THE WEB", description: "A dedicated website bringing Puru's profile, achievements and career journey together." },
				{ title: "PICKLEBALL-INSPIRED DESIGN", description: "A visual language that takes cues from the sport's movement, pace and competitive energy." },
				{ title: "THE PLAYER BEHIND THE GAME", description: "A personal space to explore his story, milestones and achievements." },
				{ title: "READY FOR THE NEXT WIN", description: "A flexible WordPress website that can grow with new tournaments, achievements and career updates." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			resultsTitle: "BUILT TO KEEP UP WITH THE GAME",
			results: [
				{ value: "98%", title: "WEBSITE HEALTH SCORE", description: "" },
				{ value: "100%", title: "RESPONSIVE DESIGN", description: "" },
				{ value: "< 1 SEC", title: "WEBSITE LOAD TIME", description: "" },
			],
			testimonial: { status: "Client feedback to be added." },
			nextProject: { title: "From One Athlete's Journey to a National Sporting Community.", description: "Individual talent and collective passion both deserve a platform. Explore how we supported the Indian Pickleball Association through creative campaigns, social media and World Cup-focused communication.", buttonText: "EXPLORE PROJECT", link: "/work/ipa" },
			cta: { title: "YOUR GAME. YOUR STORY. YOUR OWN SPOTLIGHT.", description: "You've put in the work. You've got the wins, the milestones and a journey worth sharing. Now it's time to give it a digital space that does it justice. Whether you're an athlete, creator or someone building their own name, let's get your story out there.", button: { text: "BUILD YOUR PLAYER WEBSITE", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "s2it", client: "S2IT", title: "S2IT", categories: ["web"], image: "/img/blog-middle.png", year: "2024", link: "/work/s2it",
		inner: {
			subtitle: "S2IT needed a digital platform that could communicate its wide range of recruitment services, technology expertise and hiring solutions without overwhelming visitors. We planned the website around its services, industries, technologies and hiring models, then developed a custom Astro frontend connected to WordPress.",
			client: "S2IT",
			categoryLabel: "UI/UX / WEBSITE DESIGN / CUSTOM WEB DEVELOPMENT / CMS INTEGRATION",
			industry: "IT Recruitment · Talent Solutions",
			services: ["UI/UX", "Website Design", "Custom Web Development", "CMS Integration"],
			platform: ["Astro", "WordPress"],
			contextTitle: "Finding the right talent starts with the right connection",
			contextDescription: "Technology hiring comes with a lot of moving parts. From software and cloud to data and cybersecurity, businesses need the right people with the right expertise. With over 20 years of IT hiring experience, S2IT brings that expertise to the table. We built a website that makes its services easier to explore and its recruitment capabilities easier to understand.",
			overviewTitle: "20+ years of expertise, brought together online",
			overviewParagraphs: [
				"S2IT needed a digital platform that could communicate its wide range of recruitment services, technology expertise and hiring solutions without overwhelming visitors.",
				"We planned the website around its services, industries, technologies and hiring models, then developed a custom Astro frontend connected to WordPress. The result is a structured, modern website with a flexible content setup that can grow alongside the business.",
			],
			tags: ["UI/UX", "Website Architecture", "Astro Development", "WordPress Integration", "Responsive Design"],
			showcase: [],
			showcaseNote: "Website Homepage · IT Recruitment Services · RPO Solutions · Technology Expertise · Industry Sections · Hiring Models · Desktop & Mobile Layouts",
			overview: "We planned the website around its services, industries, technologies and hiring models, then developed a custom Astro frontend connected to WordPress. The result is a structured, modern website with a flexible content setup that can grow alongside the business.",
			challenge: "S2IT covers a wide range of recruitment services, from IT hiring and RPO to multiple technology roles and hiring models. The challenge was to bring all this information together without making the website feel complicated or difficult to navigate.",
			approach: "We organized the website around the way businesses explore recruitment partners. Services, industries, technologies and hiring models each received a clear place in the overall structure. Astro powered the custom frontend, while WordPress provided a flexible system for managing content and future updates.",
			process: [
				{ number: "01", title: "UNDERSTAND THE BUSINESS", description: "Explored S2IT's recruitment expertise, services, technology roles and hiring requirements." },
				{ number: "02", title: "MAP THE WEBSITE", description: "Structured the pages and user journeys around services, industries and hiring solutions." },
				{ number: "03", title: "BUILD WITH ASTRO & WORDPRESS", description: "Developed the custom frontend and connected WordPress for flexible content management." },
				{ number: "04", title: "TEST & REFINE", description: "Reviewed the experience across devices and refined the website for smooth navigation and usability." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A COMPLETE RECRUITMENT EXPERIENCE", description: "Created a dedicated website covering S2IT's recruitment services, expertise and talent solutions." },
				{ title: "SERVICES MADE EASIER TO EXPLORE", description: "Organized IT recruitment, RPO, hiring models and industry information into clear, accessible sections." },
				{ title: "ASTRO-POWERED FRONTEND", description: "Developed a custom frontend using Astro to deliver a modern website experience." },
				{ title: "WORDPRESS FOR WHAT'S NEXT", description: "Integrated WordPress as the CMS, making it easier for the team to manage content as services and capabilities evolve." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "99%", title: "WEBSITE HEALTH SCORE", description: "" },
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Another Perspective on Smarter Recruitment.", description: "Every recruitment business has a different story to tell. Discover how we refreshed the digital presence of a talent solutions company with a modern website experience.", buttonText: "EXPLORE PROJECT", link: "/work/havoc-job-consultants" },
			cta: { title: "Make your expertise the reason businesses choose you", description: "Let's create a digital experience that communicates your strengths, builds confidence and helps the right businesses find their way to you.", button: { text: "TURN YOUR EXPERTISE INTO OPPORTUNITY", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "renukrish", client: "Renukrish Cafe & Kitchen", title: "Renukrish Cafe & Kitchen", categories: ["digital"], image: "/img/blog-middle-oat.png", year: "2023", link: "/work/renukrish",
		inner: {
			subtitle: "Our work with Renukrish started with building a stronger social media presence and getting more people interested in what the café had to offer. We handled social media content, professional shoots, influencer marketing and Meta Ads, including festive promotions like the Ganpati campaign.",
			client: "Renukrish Cafe & Kitchen",
			categoryLabel: "SOCIAL MEDIA MANAGEMENT / PHOTOGRAPHY & VIDEOGRAPHY / META ADS / CAMPAIGN STRATEGY / CONTENT CREATION",
			industry: "Food & Beverage · South Indian Café",
			services: ["Social Media Management", "Photography & Videography", "Meta Ads", "Influencer Marketing", "Campaign Strategy", "Content Creation"],
			platform: ["Instagram", "Meta Ads"],
			contextTitle: "Good food deserves to get people talking",
			contextDescription: "From breakfast favourites to a proper evening outing, Renukrish Cafe & Kitchen had more to offer than just its menu. The idea was to bring its South Indian food, café atmosphere and everyday moments closer to the local audience. We worked on building that connection through social media, food shoots, influencer collaborations and targeted campaigns. And when the café decided to open its doors for evenings, we helped introduce that new experience with a campaign of its own.",
			overviewTitle: "From breakfast dates to evening plans",
			overviewParagraphs: [
				"Our work with Renukrish started with building a stronger social media presence and getting more people interested in what the café had to offer.",
				"We handled social media content, professional shoots, influencer marketing and Meta Ads, including festive promotions like the Ganpati campaign.",
				"A month into the journey, Renukrish introduced evening dining alongside its existing breakfast and lunch service. We created a dedicated campaign called Evening at Renukrish to introduce the new timings and give people another reason to visit.",
				"The campaign received a strong response, helping bring fresh customers through the doors.",
			],
			tags: ["Social Media Management", "Food Photography", "Videography", "Meta Ads", "Influencer Marketing", "Campaign Strategy"],
			showcase: [],
			showcaseNote: "Food Photography · Café Ambience · South Indian Dishes · Social Media Creatives · Ganpati Campaign · Evening at Renukrish Campaign · Influencer Collaborations · Reels & Video Content",
			overview: "The campaign received a strong response, helping bring fresh customers through the doors.",
			challenge: "Renukrish initially operated around breakfast and lunch, and needed to build stronger visibility among local food lovers. The next opportunity came when the café decided to introduce evening dining.\n\nThe challenge was to make people aware of this new offering, create interest beyond the existing customer base and give them a reason to visit during the evening.",
			approach: "We built a consistent social media presence through food-focused content, professional photography and videos. Festive promotions like the Ganpati campaign helped create timely engagement, while influencer marketing and Meta Ads supported local discovery.\n\nFor the evening launch, we created Evening at Renukrish, a dedicated campaign designed to introduce the new experience and bring more people into the café.",
			process: [
				{ number: "01", title: "GET A TASTE OF THE BRAND", description: "Understood the café's food, audience, atmosphere and what made the experience worth sharing." },
				{ number: "02", title: "CREATE THE CONTENT", description: "Planned social media creatives, food shoots and videos to bring the menu and café experience to life." },
				{ number: "03", title: "GET PEOPLE TALKING", description: "Used influencer collaborations and Meta Ads to introduce the café to more local audiences." },
				{ number: "04", title: "MAKE EVENINGS HAPPEN", description: "Built and promoted the Evening at Renukrish campaign when the café expanded its service hours." },
			],
			deliverablesTitle: "07 — WHAT WE BROUGHT TO THE TABLE",
			deliverables: [
				{ title: "FOOD THAT LOOKS AS GOOD AS IT TASTES", description: "Planned and conducted professional shoots to showcase the café's dishes, atmosphere and overall dining experience." },
				{ title: "SOCIAL MEDIA WITH A LOCAL FLAVOUR", description: "Managed social media content and creatives to keep Renukrish visible and connected with its audience." },
				{ title: "CAMPAIGNS FOR EVERY OCCASION", description: "Created promotional campaigns, including Ganpati creatives, to bring seasonal moments into the café's communication." },
				{ title: "EVENINGS HAVE ENTERED THE CHAT", description: "Developed the Evening at Renukrish campaign to introduce the café's new evening dining experience and attract visitors beyond breakfast and lunch hours." },
				{ title: "WORD OF MOUTH, WITH A DIGITAL PUSH", description: "Used influencer marketing and Meta Ads to expand local reach and encourage more people to discover the café." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "353K+", title: "INSTAGRAM VIEWS", description: "" },
				{ value: "258K+", title: "ACCOUNT REACH", description: "" },
				{ value: "292K+", title: "AD VIEWS", description: "" },
			],
			resultsNote: "Organic Instagram performance: June–September 2026. Paid profile visits: July–September 2026.",
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Powering Business Ideas with Better Digital Experiences.", description: "From agriculture-focused solutions to renewable energy, discover how we built a custom digital experience for a solar energy brand with a focus on performance and clarity.", buttonText: "EXPLORE PROJECT", link: "/work/helox" },
			cta: { title: "Turn Local Cravings into Loyal Customers.", description: "Let's turn your food, space and story into a digital experience that gets people talking, builds local interest and brings more customers through the door.", button: { text: "MAKE YOUR CAFE THE TALK OF THE TOWN", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
	{
		id: "veer-prabhu", title: "Veer Prabhu Developers", categories: ["digital"], image: "/img/veer.png", year: "2024",
		inner: { subtitle: "Bringing a developer's promise closer to its audience.", overview: "Veer Prabhu Developers needed a digital presence that could make its projects, trust and long-term vision easier to discover.", challenge: "Communicate real-estate value in a way that feels aspirational, credible and grounded.", approach: "We connected project storytelling with useful information and clear next steps for interested buyers.", direction: "Trust-led real estate", system: "Project discovery journey", nextChapter: "Building stronger interest", note: "Project-led storytelling helps Veer Prabhu Developers build interest with more trust and clarity." },
	},
	{
		id: "sunbeachwear", client: "SunBeach Wear", title: "SunBeach Wear", categories: ["web"], image: "/img/nextproject.jpg", year: "2024", link: "/work/sunbeachwear",
		inner: {
			subtitle: "SunBeach Wear needed an eCommerce platform that could showcase its swimwear collections while making products easy to explore across categories. We designed and developed a custom storefront using Laravel, Vue.js and Tailwind CSS, bringing together a dynamic shopping experience and a scalable foundation for the growing catalogue.",
			client: "SunBeach Wear",
			categoryLabel: "UI/UX / ECOMMERCE WEBSITE DEVELOPMENT / CUSTOM FRONTEND / RESPONSIVE DESIGN",
			industry: "Fashion · Swimwear eCommerce",
			services: ["UI/UX", "eCommerce Website Development", "Custom Frontend", "Responsive Design"],
			platform: ["Laravel", "Vue.js", "Tailwind CSS"],
			contextTitle: "Made for the beach, built for the browse",
			contextDescription: "A great swimwear collection deserves a storefront that lets every piece stand out. From exploring beachwear styles to checking out product details, the shopping experience should feel just as effortless as a day by the water. We built SunBeach Wear's online store around easy discovery, clean visuals and a smooth journey from browsing to buying.",
			overviewTitle: "Bringing beachwear collections online",
			overviewParagraphs: [
				"SunBeach Wear needed an eCommerce platform that could showcase its swimwear collections while making products easy to explore across categories.",
				"We designed and developed a custom storefront using Laravel, Vue.js and Tailwind CSS. With structured product layouts, intuitive navigation and responsive UI/UX, the website brings together a dynamic shopping experience and a scalable foundation for the growing catalogue.",
			],
			tags: ["UI/UX", "Custom eCommerce Development", "Laravel", "Vue.js", "Tailwind CSS", "Responsive Design"],
			showcase: [],
			showcaseNote: "Website Homepage · Swimwear Collections · Product Detail Pages · Category Navigation · Shopping Experience · Desktop & Mobile Layouts · UI Details",
			overview: "We designed and developed a custom storefront using Laravel, Vue.js and Tailwind CSS. With structured product layouts, intuitive navigation and responsive UI/UX, the website brings together a dynamic shopping experience and a scalable foundation for the growing catalogue.",
			challenge: "SunBeach Wear needed a fashion-focused online store that could bring multiple swimwear collections together without making product discovery complicated. The experience had to look visually engaging while staying smooth and accessible across different screen sizes.",
			approach: "We structured the storefront around clear categories, organized product layouts and intuitive navigation. Using Laravel, Vue.js and Tailwind CSS, we developed a custom platform with a dynamic frontend, responsive layouts and an SEO-friendly structure.",
			process: [
				{ number: "01", title: "UNDERSTAND THE REQUIREMENTS", description: "Explored the product range, catalogue needs and shopping experience the brand wanted to create." },
				{ number: "02", title: "PLAN THE STOREFRONT", description: "Mapped collections, categories and product journeys for easier discovery." },
				{ number: "03", title: "BUILD WITH LARAVEL", description: "Developed the custom eCommerce platform using Laravel, Vue.js and Tailwind CSS." },
				{ number: "04", title: "REFINE THE EXPERIENCE", description: "Fine-tuned responsiveness, navigation and frontend performance across devices." },
			],
			deliverablesTitle: "07 — WHAT WE PUT TOGETHER",
			deliverables: [
				{ title: "A STOREFRONT MADE FOR SWIMWEAR", description: "Created a visually engaging shopping experience that keeps the focus on SunBeach Wear's beachwear collections." },
				{ title: "COLLECTIONS MADE EASY TO EXPLORE", description: "Organized product categories and layouts to help shoppers browse styles and discover products with ease." },
				{ title: "CUSTOM ECOMMERCE DEVELOPMENT", description: "Built the platform using Laravel and Vue.js, supported by Tailwind CSS for a responsive and dynamic storefront." },
				{ title: "SMOOTH ACROSS EVERY SCREEN", description: "Optimized the shopping experience for desktop, tablet and mobile, with a focus on clean navigation and faster browsing." },
			],
			direction: "",
			system: "",
			nextChapter: "",
			note: "",
			results: [
				{ value: "<1 SEC", title: "WEBSITE LOAD TIME", description: "" },
				{ value: "99%", title: "WEBSITE HEALTH SCORE", description: "" },
				{ value: "100%", title: "RESPONSIVE WEBSITE EXPERIENCE", description: "" },
			],
			testimonial: { status: "Add the client's actual testimonial here when available." },
			nextProject: { title: "Every Business Has a Story Worth Taking Online.", description: "Different industries bring different challenges. Explore how we approached another business project with a focus on its brand, digital presence and customer experience.", buttonText: "EXPLORE PROJECT", link: "/work/rajmeen-agrotech" },
			cta: { title: "Your collection deserves more than just an online store", description: "Let's create a shopping experience that puts your products in the spotlight, makes discovery effortless and gives customers a reason to come back.", button: { text: "TURN YOUR COLLECTION INTO A STOREFRONT", link: "/contact", icon: "mdi:arrow-top-right" } },
		},
	},
];
