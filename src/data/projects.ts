export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  image?: string;
  imageAlt?: string;
  role?: string;
  features?: string[];
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: "voltnest",
    title: "VoltNest: Full-Stack E-commerce Shop",
    description:
      "An online shop for charging gear built for Bangladesh, with Cash on Delivery checkout and an admin panel for the owner and staff.",
    role: "Designed, built, tested and deployed the whole stack (frontend, API and database) as a solo project.",
    features: [
      "URL-synced filters, variant picker, server-side cart, COD checkout with delivery zones, order tracking",
      "Admin panel: order workflow (confirm → ship → deliver), stock and product management, sales dashboard, staff permissions",
    ],
    highlights: [
      "Server-side pricing and stock in a MongoDB transaction",
      "JWT + httpOnly refresh cookie auth, rate limits, role checks, 38 API tests",
      "Diagnosed a production 429 issue (free server sleeping) and fixed it with monitoring and retry logic",
      "Image optimisation from 41.8 MB to 1.9 MB",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Vercel",
      "Render",
    ],
    githubUrl: "https://github.com/Shakibsah191/voltnest",
    liveUrl: "https://voltnest-nine.vercel.app",
    videoUrl: "https://youtu.be/xhCIxShUEoA",
    image: "/projects/voltnest-home.png",
    imageAlt: "VoltNest home page",
  },
  {
    id: "truthgrad",
    title: "TruthGuard - AI-Powered Fake News Detection",
    description: "Detects fake news using advanced AI/NLP techniques and Prompt Engineering with Large Language Models.",
    techStack: ["Next.js", "Python", "OpenAI API", "Tailwind CSS"],
    githubUrl: "https://github.com/Shakibsah191/Truthgard",
    liveUrl: "https://github.com/Shakibsah191/Truthgard",
  },
  {
    id: "gradscout",
    title: "GradScout - Smart Scholarship Discovery Platform",
    description: "A MERN stack application helping students find scholarships by automatically matching their profile.",
    techStack: ["MongoDB", "Express", "React", "Node.js"],
    githubUrl: "https://github.com/Shakibsah191/GrandScount",
    liveUrl: "#https://github.com/Shakibsah191/GrandScount",
  },
];
