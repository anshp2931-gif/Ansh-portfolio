import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../config/seoConfig';
import KalixLogo from '../assets/kalix.png';
import PlantPalLogo from '../assets/Plantpal.png';
import Gu1 from '../assets/Gu1.jpeg';
import EditorialWorkSection from './EditorialWorkSection';

const hackathons = [
  {
    title: "HackSprint",
    subtitle: "3rd Position · CodingGita",
    date: "June 2026",
    description: "Secured 3rd position! An immersive, real-time multiplayer horror mystery game with live voice chat, AI-generated clues, and suspect voting.",
    tags: ["React", "Node.js", "Socket.IO", "WebRTC", "AI Integration"],
    image: "/hacksprint-award.jpg",
    links: {
      github: "https://github.com/anshp2931-gif/syntaxsquad",
      live: "https://tales-beyond-the-tomb-syntax-squad.vercel.app/",
    },
  },
  {
    title: "Kalix AI",
    subtitle: "Swaminarayan University",
    date: "Jan 2026",
    description: "Developed an AI-powered platform focused on intelligent automation and user-centric workflows with scalable full-stack architecture.",
    tags: ["React", "AI Integration", "Full Stack", "Tailwind CSS"],
    image: KalixLogo,
    links: {
      github: "https://github.com/Dev1822/Kalix",
      live: "https://kalix-syntax-squad.vercel.app/",
    },
  },
  {
    title: "Plant Pal",
    subtitle: "AI Plant Care Assistant",
    date: "Jan 2026",
    description: "Created an AI-driven plant care assistant that analyzes plant conditions and provides smart recommendations for watering, sunlight, and maintenance.",
    tags: ["React", "AI Vision", "Node.js", "Smart Care"],
    image: PlantPalLogo,
    links: {
      github: "https://github.com/Dev1822/PlantPal",
      live: "https://plant-pal-ten.vercel.app/",
    },
  },
  {
    title: "RapidResQ",
    subtitle: "Gandhinagar University",
    date: "Jan 2026",
    description: "Built an intelligent emergency response system that detects call failures and reroutes them in real time with accurate location tracking.",
    tags: ["React", "Real-Time Tracking", "Emergency Tech", "REST API"],
    image: Gu1,
    links: {
      github: "https://github.com/PalDPathak404/RapidResQ",
      live: "https://rapidresq-prime.vercel.app/",
    },
  },
];

const Hackathon = () => {
  return (
    <>
      <Helmet>
        <title>{seoConfig.hackathons.title}</title>
        <meta name="description" content={seoConfig.hackathons.description} />
      </Helmet>
      <EditorialWorkSection
        id="hackathons"
        heading="Hackathons"
        subtitle="3rd place at HackSprint and rapid full-stack builds across national hackathons"
        items={hackathons}
      />
    </>
  );
};

export default Hackathon;
