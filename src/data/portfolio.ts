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
	industry?: string;
	services?: string[];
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
		id: "nymora", title: "Nymora", categories: ["digital", "branding"], image: "/img/brandstratagy.png", year: "2024",
		inner: { subtitle: "A refined identity for a modern beauty ritual.", overview: "Nymora was shaped as a calm, premium beauty world with a visual language that feels considered across every customer touchpoint.", challenge: "Balance luxury and warmth so the brand feels elevated without becoming distant or overly polished.", approach: "We built the direction around ritual, texture and a softer digital presence that gives the brand room to breathe.", direction: "Premium beauty language", system: "Ritual-led identity", nextChapter: "A wider brand world", note: "A calmer identity system gives Nymora a distinctive world to extend across packaging, content and digital touchpoints." },
	},
	{
		id: "ipa", title: "IPA", categories: ["branding", "digital"], image: "/img/ipl.png", year: "2023",
		inner: { subtitle: "Building a sharper presence for a professional audience.", overview: "IPA needed a confident brand direction that could communicate expertise while staying approachable across digital channels.", challenge: "Give a serious professional-services brand a memorable voice and a more consistent visual presence.", approach: "We focused on hierarchy, credibility and a clear content rhythm that makes the brand easier to understand.", direction: "Confident business identity", system: "Trust-led communication", nextChapter: "A more visible IPA", note: "A clearer identity and communication rhythm help IPA show expertise with more confidence across every channel." },
	},
	{
		id: "bainbridge", title: "Bainbridge", categories: ["digital"], image: "/img/bb.png", year: "2024",
		inner: { subtitle: "Turning a sports community into a digital conversation.", overview: "Bainbridge needed digital momentum around its community, events and experiences so more people could discover and join in.", challenge: "Keep the energy of an in-person sports community alive across fast-moving digital touchpoints.", approach: "We used timely content, event-led communication and an active visual rhythm to keep attention moving.", direction: "Community-first marketing", system: "Event content engine", nextChapter: "Growing the next match", note: "A consistent event-led content engine keeps the Bainbridge community active before, during and after every match." },
	},
	{
		id: "neujin", title: "Neujin", categories: ["digital", "web"], image: "/img/neujin.png", year: "2024",
		inner: { subtitle: "A digital presence for a future-facing technology brand.", overview: "Neujin needed a web experience that could explain its offer quickly while presenting the brand as modern, capable and ready for scale.", challenge: "Translate technical value into a clear story that different audiences can understand and act on.", approach: "We paired concise messaging with a structured web journey that moves visitors from curiosity to confidence.", direction: "Future-facing technology", system: "Clarity-led website", nextChapter: "Ready for scale", note: "Neujin now has a clearer digital story that turns technical capability into an easier first conversation." },
	},
	{
		id: "sawaca", title: "Sawaca", categories: ["digital", "web"], image: "/img/sawaca.png", year: "2023",
		inner: { subtitle: "Making a corporate story easier to trust and navigate.", overview: "Sawaca needed a digital presence that could organise its business story and make its capabilities feel more accessible to customers.", challenge: "Create a stronger first impression for a complex corporate offering without overloading the visitor.", approach: "We simplified the information architecture and gave key business messages a clearer visual hierarchy.", direction: "Corporate clarity", system: "Structured business website", nextChapter: "A clearer market presence", note: "A structured website makes Sawaca's capabilities easier to scan, understand and act on." },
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
		id: "globofarm", title: "Globofarm", categories: ["digital", "web"], image: "/img/gf.png", year: "2023",
		inner: { subtitle: "Bringing agri-tech value into a clearer digital story.", overview: "Globofarm needed a digital presence that could make its agriculture-focused offer easier to understand for partners and customers.", challenge: "Explain a specialised business in a way that feels credible, useful and easy to move through.", approach: "We organised the story around outcomes, services and a more direct path to enquiry.", direction: "Purposeful agri-tech", system: "Outcome-led website", nextChapter: "Growing the digital story", note: "Globofarm's outcome-led story makes specialised agri-tech services easier for partners to evaluate." },
	},
	{
		id: "ecogreenz", title: "Ecogreenz", categories: ["digital", "web"], image: "/img/Layer_1 2.png", year: "2024",
		inner: { subtitle: "A cleaner digital presence for a greener ambition.", overview: "Ecogreenz needed a web experience that could connect its sustainability promise with practical information and clear action.", challenge: "Make an environmental proposition feel credible and compelling rather than generic.", approach: "We shaped a simple content flow that lets the purpose lead while keeping every next step visible.", direction: "Purpose-led communication", system: "Sustainable web story", nextChapter: "Turning interest into action", note: "A purpose-led digital story helps Ecogreenz connect sustainability ambition with practical action." },
	},
	{
		id: "anand-niketan-bopal", title: "Anand Niketan Bopal", categories: ["web", "digital"], image: "/img/an.png", year: "2023",
		inner: { subtitle: "Helping a school community find the right information faster.", overview: "Anand Niketan Bopal needed a welcoming website that could serve parents, students and the wider school community with clarity.", challenge: "Bring many audiences and information needs together without making the experience feel overwhelming.", approach: "We prioritised intuitive navigation, clear calls to action and a warmer digital tone.", direction: "Welcoming education brand", system: "Community-first website", nextChapter: "A better school doorway", note: "A warmer, clearer school website gives parents and students a more confident first step." },
	},
	{
		id: "sattvapediatric", title: "SattvaPediatric", categories: ["web"], image: "/img/service.png", year: "2024",
		inner: { subtitle: "A calm, reassuring website for families and care.", overview: "SattvaPediatric needed a simple online experience that could help parents feel informed and comfortable before reaching out.", challenge: "Communicate medical expertise with warmth, clarity and the right level of reassurance.", approach: "We kept the structure focused on services, trust signals and easy contact moments.", direction: "Care-led communication", system: "Reassuring clinic website", nextChapter: "Making care easier to reach", note: "A calm service structure helps families find the right information before they make contact." },
	},
	{
		id: "sai-finance", title: "SAI Finance", categories: ["web", "digital"], image: "/img/email.png", year: "2023",
		inner: { subtitle: "Making financial services feel clearer and more approachable.", overview: "SAI Finance needed a web presence that could simplify its offering and make the path to enquiry feel more trustworthy.", challenge: "Turn financial complexity into straightforward information without losing professionalism.", approach: "We built the experience around plain-language content, clear service paths and confident presentation.", direction: "Trust-first finance", system: "Clarity-led service site", nextChapter: "More confident enquiries", note: "Plain-language service paths make SAI Finance easier to understand and easier to approach." },
	},
	{
		id: "rajmeen-agrotech", title: "Rajmeen Agrotech", categories: ["web"], image: "/img/Vector.png", year: "2024",
		inner: { subtitle: "A practical digital home for an agriculture business.", overview: "Rajmeen Agrotech needed a website that could present its offer clearly and create a stronger foundation for future business conversations.", challenge: "Make a specialised agriculture business easy to understand for different visitors.", approach: "We organised the website around products, capability and direct contact points.", direction: "Practical agriculture brand", system: "Capability-led website", nextChapter: "Built for the next harvest", note: "A capability-led website gives Rajmeen Agrotech a practical foundation for new business conversations." },
	},
	{
		id: "helox", title: "Helox", categories: ["web"], image: "/img/tk.png", year: "2023",
		inner: { subtitle: "A stronger web presence for power and performance.", overview: "Helox needed a website that could make its offer feel reliable, capable and easy for customers to evaluate.", challenge: "Show technical strength while keeping the experience direct and human.", approach: "We created a focused content hierarchy that lets capability and trust lead the journey.", direction: "Performance-led brand", system: "Technical clarity", nextChapter: "Powering better decisions", note: "A focused technical story helps Helox communicate capability without losing clarity or warmth." },
	},
	{
		id: "design-mohalla", title: "Design Mohalla", categories: ["web"], image: "/img/portfolioinner.png", year: "2024",
		inner: { subtitle: "A creative website with more room for ideas to speak.", overview: "Design Mohalla needed a distinctive website that could show its point of view while making its work easy to explore.", challenge: "Balance expressive creative direction with a portfolio experience that remains simple to navigate.", approach: "We gave the work the spotlight and used rhythm, spacing and hierarchy to keep the story moving.", direction: "Independent creative voice", system: "Portfolio-led website", nextChapter: "More work, more room", note: "A portfolio-led website gives Design Mohalla more room to express ideas while keeping exploration effortless." },
	},
	{
		id: "afro", title: "Afro", categories: ["digital", "branding", "web"], image: "/uploads/work/work/projects/0/image.png", year: "2024",
		inner: { subtitle: "A bold hospitality world built for appetite and memory.", overview: "Afro needed a recognisable brand and digital experience that could bring its food, culture and atmosphere together.", challenge: "Create a distinctive hospitality presence that feels energetic, warm and easy to engage with.", approach: "We connected identity, storytelling and web touchpoints into one expressive experience.", direction: "Culture-forward hospitality", system: "Bold dining experience", nextChapter: "A bigger table", note: "A culture-forward identity brings Afro's food, atmosphere and digital touchpoints into one memorable experience." },
	},
	{
		id: "vr5", title: "VR5", categories: ["web"], image: "/img/neulearn.png", year: "2023",
		inner: { subtitle: "A sharper digital front door for a modern business.", overview: "VR5 needed a focused website that could introduce its capabilities quickly and create confidence in the next conversation.", challenge: "Make a compact business story feel credible, useful and easy to act on.", approach: "We focused the experience around clear positioning, proof and a simple enquiry path.", direction: "Modern business presence", system: "Focused conversion site", nextChapter: "Ready for the next brief", note: "A focused conversion site helps VR5 move visitors from quick understanding to a confident enquiry." },
	},
	{
		id: "havoc-job-consultants", title: "Havoc Job Consultants Private Limited", categories: ["web"], image: "/img/blog.png", year: "2024",
		inner: { subtitle: "Making recruitment expertise easier to discover and trust.", overview: "Havoc needed a professional website that could explain its recruitment value and help the right candidates and companies take action.", challenge: "Serve two audiences with different needs while keeping the brand focused and credible.", approach: "We shaped clear paths for candidates and employers, supported by a more confident business story.", direction: "People-first recruitment", system: "Two-audience website", nextChapter: "Better connections ahead", note: "Clear candidate and employer journeys help Havoc turn recruitment expertise into better connections." },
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
		id: "s2it", title: "S2IT", categories: ["web"], image: "/img/blog-middle.png", year: "2024",
		inner: { subtitle: "A clearer digital story for an IT partner.", overview: "S2IT needed a website that could present its technical capabilities in a way that feels accessible to decision-makers.", challenge: "Turn a wide technology offering into a focused story with clear reasons to start a conversation.", approach: "We organised the content around capabilities, outcomes and a more direct path to contact.", direction: "Technology with clarity", system: "Capability-led website", nextChapter: "Built for better conversations", note: "A capability-led structure helps S2IT explain technical value in a way decision-makers can use." },
	},
	{
		id: "renukrish", title: "Renukrish Cafe & Kitchen", categories: ["digital"], image: "/img/blog-middle-oat.png", year: "2023",
		inner: { subtitle: "Keeping a cafe brand active, local and easy to choose.", overview: "Renukrish Cafe & Kitchen needed digital communication that could turn everyday attention into visits, cravings and repeat discovery.", challenge: "Keep the brand fresh and visible while making food, atmosphere and updates feel immediate.", approach: "We built a content direction around moments, menus and the reasons people come back.", direction: "Everyday food energy", system: "Local content rhythm", nextChapter: "More reasons to visit", note: "A local content rhythm keeps Renukrish visible, current and easy to choose for its community." },
	},
	{
		id: "veer-prabhu", title: "Veer Prabhu Developers", categories: ["digital"], image: "/img/veer.png", year: "2024",
		inner: { subtitle: "Bringing a developer's promise closer to its audience.", overview: "Veer Prabhu Developers needed a digital presence that could make its projects, trust and long-term vision easier to discover.", challenge: "Communicate real-estate value in a way that feels aspirational, credible and grounded.", approach: "We connected project storytelling with useful information and clear next steps for interested buyers.", direction: "Trust-led real estate", system: "Project discovery journey", nextChapter: "Building stronger interest", note: "Project-led storytelling helps Veer Prabhu Developers build interest with more trust and clarity." },
	},
	{
		id: "sunbeachwear", title: "SunBeachWear", categories: ["web"], image: "/img/nextproject.jpg", year: "2024",
		inner: { subtitle: "A brighter online shop for a beach-first fashion brand.", overview: "SunBeachWear needed a web experience that could make the collection feel desirable while keeping shopping simple and confident.", challenge: "Create a visual fashion journey that still makes product discovery and purchase decisions easy.", approach: "We paired editorial energy with a clean product path so the collection stays the focus.", direction: "Sun-led fashion story", system: "Product-first storefront", nextChapter: "More ways to wear it", note: "A product-first storefront keeps SunBeachWear's collection desirable, discoverable and easy to shop." },
	},
];
