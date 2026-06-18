export interface CaseStudy {
  id: string;
  slug: string;
  client: string;
  title: string;
  tagline: string;
  category: string;
  year: number;
  role: string[];
  team: string[];
  brief: string;
  approach: string;
  results: string[];
  color: string;
  image: string;
  videoThumb: string;
  featured: boolean;
}

export interface Capability {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  clients: string[];
}

export interface Note {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  tag: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  handle?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs1", slug: "meridian-rebrand",
    client: "Meridian", title: "Identity for a fashion house that doesn't want to be seen",
    tagline: "Invisible luxury. Maximum presence.",
    category: "Brand Identity", year: 2024,
    role: ["Brand Strategy", "Visual Identity", "Motion System", "Typography"],
    team: ["Zara Osei", "Dane Jacobs", "Liesel Steyn"],
    brief: "Meridian is a Johannesburg fashion house that sells only to people who know where to look. They wanted an identity as considered as their tailoring — not loud, not invisible. Precise.",
    approach: "We stripped the identity to three elements: a single custom letterform drawn from the proportions of a selvedge seam, a restricted two-colour system (black and a specific warm grey), and a motion system built entirely from the geometry of fabric fold.",
    results: ["Featured in Wallpaper* identity review", "40% increase in press enquiries in 3 months", "Identity adopted across 4 international stockists"],
    color: "#1A1A1A",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    videoThumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    featured: true,
  },
  {
    id: "cs2", slug: "soundbed-motion",
    client: "Soundbed", title: "Motion identity for Africa's first spatial audio label",
    tagline: "Sound you can see.",
    category: "Motion Identity", year: 2024,
    role: ["Motion Design", "Digital Identity", "Brand Animation"],
    team: ["Thabo Mkhize", "Dane Jacobs"],
    brief: "Soundbed releases ambient and spatial audio recordings. Their previous branding looked like every other independent label. They needed something that communicated the feeling of their music before a single track played.",
    approach: "Audio waveform analysis of their three flagship releases, converted into generative visual systems. Each album gets its own colour variant of the same underlying system — the brand is visually unified but musically distinct.",
    results: ["Streaming platform profile views +280%", "Licensing enquiry from Netflix Sound Design"],
    color: "#0D0D1A",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    videoThumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    featured: true,
  },
  {
    id: "cs3", slug: "carta-digital",
    client: "Carta", title: "Full digital presence for a Cape Town restaurant group",
    tagline: "A restaurant site that deserves a Michelin.",
    category: "Digital", year: 2023,
    role: ["UX Strategy", "Web Design", "Development", "Booking Integration"],
    team: ["Liesel Steyn", "Kian Smith", "Zara Osei"],
    brief: "Carta has three restaurants. The existing sites looked like three different businesses. They needed digital presence that unified the group without homogenising the individual restaurants.",
    approach: "A shared design system with per-restaurant theming — same structural DNA, different colour and typographic voice. Integrated Resy booking, ambient photography loaded via intersection observer, and a reservation flow that converts at 4x industry average.",
    results: ["Reservation completions up 340%", "Average time on site 3.2 minutes", "Press pickup in Condé Nast Traveller"],
    color: "#1A0F0A",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80",
    videoThumb: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    featured: true,
  },
  {
    id: "cs4", slug: "forma-systems",
    client: "Forma", title: "Brand system for a fintech that doesn't want to look like a fintech",
    tagline: "Finance. Without the blue.",
    category: "Brand Identity", year: 2023,
    role: ["Brand Strategy", "Visual Identity", "UI System"],
    team: ["Thabo Mkhize", "Zara Osei", "Liesel Steyn"],
    brief: "Forma is a B2B payment infrastructure company. They process billions monthly and look like a 2015 SaaS startup. The challenge: be taken seriously by enterprise buyers while signalling design intelligence to developer audiences.",
    approach: "A single high-contrast system built on a custom extended typeface and a monochrome palette with one unexpected accent — electric copper. Gridded to precision. Motion system derived from number animation rather than shape animation.",
    results: ["Series B deck adoption rate: 100%", "Brand referenced in two competitor redesigns", "Partnership enquiries from 3 banks"],
    color: "#0A100F",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
    videoThumb: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    featured: true,
  },
  {
    id: "cs5", slug: "vessel-campaign",
    client: "Vessel", title: "Launch campaign identity for an African luxury travel collective",
    tagline: "The world's most considered itinerary.",
    category: "Motion Identity", year: 2023,
    role: ["Campaign Design", "Motion", "Brand Identity"],
    team: ["Dane Jacobs", "Kian Smith"],
    brief: "Vessel curates private travel experiences across the African continent. Their launch needed to feel like the experience itself — specific, unhurried, and irreplaceable.",
    approach: "Documentary-style motion identity drawing from archival wildlife and landscape photography. A custom serif cut for the wordmark. Campaign roll-out across OOH, digital, and a launch film.",
    results: ["100 spots sold in 72 hours", "Wallpaper* Design Award nomination", "International press in 9 publications"],
    color: "#0D0A06",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80",
    videoThumb: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    featured: true,
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: "cap1", slug: "brand-identity",
    name: "Brand Identity",
    tagline: "The system behind the signal.",
    description: "We build brand systems that hold at every scale — from a 3mm monogram embossed on a garment tag to a 40-metre billboard. Strategy, naming, visual identity, guidelines, and the motion language that brings it all to life.",
    deliverables: ["Brand strategy & positioning", "Naming & verbal identity", "Visual identity system", "Typography & colour", "Brand guidelines (Notion-based)", "Motion identity framework"],
    clients: ["Fashion houses", "Hospitality groups", "Music labels", "Fintech startups"],
  },
  {
    id: "cap2", slug: "motion-design",
    name: "Motion Design",
    tagline: "Your brand in time.",
    description: "Motion is not decoration. It is meaning that type and still imagery cannot carry. We design motion systems that behave consistently across every touchpoint — UI, broadcast, social, environmental.",
    deliverables: ["Motion identity", "UI animation system", "Broadcast graphics", "Social motion templates", "Title sequences", "Generative identity systems"],
    clients: ["Film productions", "Music labels", "Brand launches", "Events"],
  },
  {
    id: "cap3", slug: "digital",
    name: "Digital",
    tagline: "Sites that do the work.",
    description: "We design and build websites that convert. Every interaction is considered. Every animation has a reason. We don't hand off — we build, with one engineer in-house.",
    deliverables: ["Website design & build", "E-commerce (Shopify headless)", "CMS architecture (Sanity)", "Web app UI", "Performance optimisation", "Accessibility (WCAG AA)"],
    clients: ["Brand launches", "Restaurant groups", "Portfolio sites", "Product launches"],
  },
];

export const NOTES: Note[] = [
  {
    id: "n1", slug: "against-mood-boards",
    title: "Against mood boards",
    excerpt: "Mood boards are the enemy of original thinking. Here is why we don't use them, and what we do instead.",
    author: "Zara Osei",
    publishedAt: "2024-05-12", readingMinutes: 6,
    tag: "Process",
  },
  {
    id: "n2", slug: "motion-without-budget",
    title: "Motion identity without the budget",
    excerpt: "The most effective motion systems we have built cost under R40k. Restraint is a strategic advantage.",
    author: "Thabo Mkhize",
    publishedAt: "2024-03-08", readingMinutes: 5,
    tag: "Motion",
  },
  {
    id: "n3", slug: "cape-town-design-scene",
    title: "Is Cape Town finally a design city?",
    excerpt: "An honest account of what has changed, what hasn't, and what it means to run a serious studio here.",
    author: "Dane Jacobs",
    publishedAt: "2024-01-22", readingMinutes: 8,
    tag: "Industry",
  },
];

export const TEAM: TeamMember[] = [
  { name: "Zara Osei",     role: "Creative Director",  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "Dane Jacobs",   role: "Brand Director",     image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Thabo Mkhize",  role: "Motion Director",    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Liesel Steyn",  role: "Senior Designer",    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
  { name: "Kian Smith",    role: "Engineer",            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Amara Diallo",  role: "Brand Strategist",   image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
];

export const CMD_LINKS = [
  { label: "View work",          href: "/#work",         key: "W" },
  { label: "Brand Identity",     href: "/capabilities/brand-identity", key: "B" },
  { label: "Motion Design",      href: "/capabilities/motion-design",  key: "M" },
  { label: "Digital",            href: "/capabilities/digital",        key: "D" },
  { label: "The studio",         href: "/studio",        key: "S" },
  { label: "Field notes",        href: "/field-notes",   key: "N" },
  { label: "Start a project",    href: "/contact",       key: "C" },
  { label: "Careers",            href: "/careers",       key: "J" },
];
