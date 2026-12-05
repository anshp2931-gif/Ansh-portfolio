import { Helmet } from "react-helmet-async";
import { seoConfig } from "../config/seoConfig";
import rareplanetImg from "../assets/Rareplanet.jpeg";
import EditorialWorkSection from "./EditorialWorkSection";

const projects = [
  {
    title: "Adidas Website Clone",
    subtitle: "E-Commerce Landing",
    year: "2025",
    description: "A fully responsive e-commerce landing page for Adidas with dynamic product displays and interactive galleries.",
    tags: ["React JS", "Tailwind CSS", "Animations"],
    image: "https://res.cloudinary.com/dwj55unqi/image/upload/v1772173191/jan-zinnbauer-CSD5oE6sxQg-unsplash_r9buvj.jpg",
    liveUrl: "https://cg-adidas.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Adidas_website",
    ytURL: "https://youtu.be/v9rHpGji5Sk",
  },
  {
    title: "Sony Clone",
    subtitle: "Electronics Showcase",
    year: "2025",
    description: "Electronics showcase inspired by Sony, focused on clean layout and professional typography.",
    tags: ["React JS", "Tailwind"],
    image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1000&auto=format&fit=crop",
    liveUrl: "https://sonyclone-website.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Sony-clone-website",
    ytURL: "https://youtu.be/Vry4GFfK7-s",
  },
  {
    title: "Rare Planet Clone",
    subtitle: "Botanical Storefront",
    year: "2025",
    description: "A stylish platform to explore beautiful greenery online with interactive categorization.",
    tags: ["HTML", "CSS", "UI/UX"],
    image: rareplanetImg,
    liveUrl: "https://rareplanet-website.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/rareplant-clone-website",
    ytURL: "https://youtu.be/ksAjTkGOO7Y?si=UD7m8hU0quiWQ7D6",
  },
  {
    title: "Formour Place",
    subtitle: "Lifestyle Brand",
    year: "2025",
    description: "Modern lifestyle brand website featuring a sleek gallery layout and fluid transitions.",
    tags: ["ReactJS", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop",
    liveUrl: "https://formourplace-clone.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Formour-place",
    ytURL: "https://youtu.be/fDuZ21tU7jM",
  },
  {
    title: "Defender Showcase",
    subtitle: "Automobile Showcase",
    year: "2025",
    description: "Automobile showcase for the Land Rover Defender with immersive full-screen imagery.",
    tags: ["HTML", "CSS", "Design"],
    image: "https://res.cloudinary.com/dwj55unqi/image/upload/v1772173082/gaku-suyama-G1qZiZa2xrE-unsplash_yv6p8f.jpg",
    liveUrl: "https://cg-defender-clone.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/Defender_website",
    ytURL: "https://youtu.be/Wr7vTX3SSDk",
  },
  {
    title: "Cars24 Clone",
    subtitle: "Auto Marketplace",
    year: "2025",
    description: "Used-car marketplace platform with search filters and dynamic card generation.",
    tags: ["React Js", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop",
    liveUrl: "https://cars24-react.netlify.app/",
    githubUrl: "https://github.com/anshp2931-gif/car24",
    ytURL: "https://youtu.be/S-zhvbxeXv4",
  },
];

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>{seoConfig.projects.title}</title>
        <meta name="description" content={seoConfig.projects.description} />
      </Helmet>
      <EditorialWorkSection
        id="projects"
        heading="Recent Work"
        subtitle="A collection of my most recent and creative web experiences"
        items={projects}
      />
    </>
  );
};

export default Projects;
