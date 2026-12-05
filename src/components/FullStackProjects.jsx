import { Helmet } from "react-helmet-async";
import { seoConfig } from "../config/seoConfig";
import EditorialWorkSection from "./EditorialWorkSection";

const fullStackProjects = [
  {
    title: "DineGrid",
    subtitle: "Restaurant & Dining Platform",
    year: "2026",
    description: "A comprehensive full-stack restaurant reservation & dining management ecosystem with dynamic table booking, interactive menu workflows, and responsive real-time controls.",
    tags: ["React JS", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    liveUrl: "https://dine-grid-ansh.vercel.app/",
    githubUrl: "https://github.com/anshp2931-gif/dineGrid",
    ytURL: "https://youtu.be/496P1hxNG1Q?si=hW7gAPgwcmIGATuT",
  },
  {
    title: "Steam Data Analytics",
    subtitle: "Gaming Telemetry Explorer",
    year: "2026",
    description: "A full-stack Steam analytics platform and gaming data explorer featuring rich telemetry visualizations, price tracking, concurrent player metrics, and catalog insights.",
    tags: ["React JS", "Full Stack", "Node.js", "Data Visualization", "REST API"],
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    liveUrl: "https://a-steam-data-patel-ansh.vercel.app/",
    githubUrl: "https://github.com/anshp2931-gif/a_steam_data_patel_ansh",
    ytURL: null,
  },
];

const FullStackProjects = () => {
  return (
    <>
      <Helmet>
        <title>{seoConfig.fullstack?.title || "Full Stack Projects | Ansh Patel"}</title>
        <meta name="description" content={seoConfig.fullstack?.description || "Full Stack applications by Ansh Patel"} />
      </Helmet>
      <EditorialWorkSection
        id="fullstack"
        heading="Full Stack Projects"
        subtitle="End-to-end MERN applications, REST APIs, and scalable architectures"
        items={fullStackProjects}
      />
    </>
  );
};

export default FullStackProjects;
