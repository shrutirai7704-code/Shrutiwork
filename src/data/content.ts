export const site = {
  name: "Shruti Rai",
  role: "Graphic & Web Designer",
  location: "Bengaluru, India",
  email: "shrutirai.770@gmail.com",
  phone: "+91 9335317964",
  address: "Wilson Garden, Bengaluru",
  behanceUsername: "shrutirai7",
  socials: {
    behance: "https://www.behance.net/shrutirai7",
    linkedin: "https://www.linkedin.com/in/shruti-rai-27090a1b0/",
    instagram: "https://www.instagram.com/littlecreative_",
  },
};

export const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Projects Completed" },
  { value: 20, suffix: "+", label: "Happy Clients" },
];

export const services = [
  "Social Media Design",
  "Branding",
  "Website Design",
  "Video Editing",
  "Packaging & Marketing Collaterals",
];

export const skills = [
  "Social Media Content",
  "Website Design",
  "User Research",
  "Banners / Posters",
  "Visual Design",
  "Responsive Design",
  "Advertisement Creatives",
  "Typography",
  "User Testing",
];

export const software = [
  { name: "Adobe Illustrator", icon: "/assets/adobe-illustrator-BGhj3G2k.png" },
  { name: "Adobe Photoshop", icon: "/assets/adobe-photoshop-Cz3h3sYc.png" },
  { name: "Adobe InDesign", icon: "/assets/adobe-indesign.svg" },
  { name: "Figma", icon: "/assets/figma-original.svg" },
  { name: "Canva", icon: "/assets/canva-original.svg" },
  { name: "WordPress", icon: "/assets/wordpress-logo-pkRaTT4G.png" },
];

export const categories = [
  "All",
  "UX/UI Design",
  "Branding",
  "Web Design",
  "Social Media",
  "Video Editing",
  "Print Design",
] as const;

export type Category = (typeof categories)[number];

export interface Project {
  title: string;
  category: Exclude<Category, "All">;
  description: string;
  image: string;
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Pet Application — UX Presentation",
    category: "UX/UI Design",
    description:
      "Comprehensive UX case study and research presentation for a one-stop pet care platform.",
    image: "/assets/behance-pet-ux-BTnlVl_a.png",
  },
  {
    title: "Pet Application — iOS Presentation",
    category: "UX/UI Design",
    description:
      "Polished iOS app design for a pet care platform with intuitive mobile experience.",
    image: "/assets/behance-pet-ios-00tsslO5.png",
  },
  {
    title: "Pet Application — Android Presentation",
    category: "UX/UI Design",
    description:
      "Android app design showcasing clean UI patterns for the pet care ecosystem.",
    image: "/assets/behance-pet-android-CikQ4DLA.png",
  },
  {
    title: "Website Design",
    category: "Web Design",
    description:
      "Clean, modern website designs built with a focus on functionality and aesthetics.",
    image: "/assets/behance-website-Dud18XAD.png",
    link: "https://leelainternational.com/",
  },
  {
    title: "Leaf & Loaf — Logo Design",
    category: "Branding",
    description:
      "Playful and vibrant brand identity for a food brand with distinctive logo design.",
    image: "/assets/behance-logo-1-CcDgbTVu.jpg",
  },
  {
    title: "Logo Design Collection",
    category: "Branding",
    description:
      "A curated collection of logo designs showcasing versatile brand identity work.",
    image: "/assets/behance-logo-2-BX5aB2a_.jpg",
  },
  {
    title: "APP Feature Video",
    category: "Video Editing",
    description:
      "Engaging motion design video showcasing key app features and user flows.",
    image: "/assets/behance-app-video-DErK_Pc0.png",
  },
  {
    title: "Video Editing",
    category: "Video Editing",
    description:
      "Professional video editing showcasing dynamic transitions and visual storytelling.",
    image: "/assets/behance-video-editing-DVuOpj5s.png",
  },
  {
    title: "CGI Video",
    category: "Video Editing",
    description:
      "CGI-rendered video content with realistic 3D visuals and motion graphics.",
    image: "/assets/behance-cgi-video-CbFCqy1w.png",
  },
  {
    title: "Social Media Post Design",
    category: "Social Media",
    description:
      "Engaging social media creatives designed for brand storytelling and audience connection.",
    image: "/assets/behance-social-media-CO0eXmvT.png",
    link: "https://www.instagram.com/theprintinc.in",
  },
  {
    title: "Social Media Grid",
    category: "Social Media",
    description:
      "Creative social media grid layouts designed to boost engagement and brand presence.",
    image: "/assets/behance-social-creatives-C2HxGkUE.jpg",
  },
  {
    title: "Logo Design",
    category: "Branding",
    description:
      "Strategic logo design crafted to communicate brand values with visual clarity.",
    image: "/assets/behance-logo-3-CK6-fIIv.png",
  },
  {
    title: "Sony Rebranding Project",
    category: "Branding",
    description:
      "Conceptual rebranding exploration for Sony with bold visual direction.",
    image: "/assets/behance-sony-Bx8EAy3Z.jpg",
  },
  {
    title: "Bold & Functional: MicFlip Banner Showcase",
    category: "Social Media",
    description:
      "Eye-catching banner designs showcasing MicFlip's bold product lineup.",
    image: "/assets/behance-micflip-sI0qdI1_.jpg",
  },
  {
    title: "Advertisement for a Pizza Shop",
    category: "Print Design",
    description:
      "Appetizing advertisement design crafted to drive footfall for a local pizza shop.",
    image: "/assets/behance-pizza-ad-Ct36m4Dm.jpg",
  },
  {
    title: "Concert Poster",
    category: "Print Design",
    description:
      "Vibrant concert poster design with dynamic typography and bold visuals.",
    image: "/assets/behance-concert-BrS-9Je5.jpg",
  },
  {
    title: "Brochure Design",
    category: "Print Design",
    description:
      "Clean and informative brochure layout designed for effective brand communication.",
    image: "/assets/behance-brochure-DG-zMWe_.png",
  },
  {
    title: "Brochure Design — Collection",
    category: "Print Design",
    description:
      "Professional brochure designs with structured layouts and compelling visuals.",
    image: "/assets/behance-brochure-2-Brl7ehCC.jpg",
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    period: "October 2025 — Present",
    role: "Creative Freelancer",
    company: "Self-Employed",
    points: [
      "Printinc — Created marketing collaterals, videos, website graphics, and Amazon A+ listings for a thermal printer & label brand.",
      "MicFlip — Designed marketing collaterals for a high-tech consumer electronics brand.",
      "Vellura — Developed complete branding and website for a demi-fine jewellery brand.",
      "Wow Mom — Crafted social media posts for a maternity attire brand.",
    ],
  },
  {
    period: "April 2024 — September 2025",
    role: "Graphic Designer",
    company: "Leela International",
    points: [
      "Designed engaging social media content that captivates and connects with audiences.",
      "Crafted compelling video content to enhance brand storytelling.",
      "Built user-friendly WordPress websites with a focus on functionality and aesthetics.",
      "Developed cohesive brand identities that resonate and inspire.",
    ],
  },
  {
    period: "August 2023 — March 2024",
    role: "Junior Graphic Designer",
    company: "Intellection",
    points: [
      "Designed engaging posts to enhance online presence.",
      "Produced dynamic video content for brand storytelling.",
      "Designed company brochures and promotional materials.",
    ],
  },
  {
    period: "January 2023 — July 2023",
    role: "Creative Designer",
    company: "Bowls and Boxes",
    points: [
      "Created visual content and branding materials for the food brand.",
      "Designed packaging, menus, and marketing collaterals.",
    ],
  },
  {
    period: "October 2022 — December 2022",
    role: "Graphic Designing Internship",
    company: "Doodle Box",
    points: [
      "Worked for brands like Kaleva and Chocolate Room, creating captivating social media content.",
    ],
  },
];

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
}

export const education: EducationItem[] = [
  {
    period: "2022 — 2023",
    degree: "Diploma in Graphic & Web Design",
    school: "ULisaa School of Design, Bangalore",
  },
  {
    period: "2021 — 2022",
    degree: "Diploma in Digital Marketing",
    school: "NMIMS, Hyderabad",
  },
  {
    period: "2017 — 2020",
    degree: "Bachelor in Commerce",
    school: "IT College, Lucknow",
  },
];
