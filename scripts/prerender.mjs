import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const distHtmlPath = resolve('dist', 'index.html');
const html = readFileSync(distHtmlPath, 'utf-8');

const prerenderedRoot = `<div id="root">
      <div style="min-height:100vh;background:#000000;">
      <main style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
        <header id="home">
          <img src="https://anshpatel.cv/ansh.png" alt="Ansh Patel — Full Stack Developer &amp; AI Integrator" width="400" height="400" />
          <h1>Ansh Patel Portfolio — Full Stack Developer &amp; AI Integrator</h1>
          <p>Official portfolio of <strong>Ansh Patel</strong> (anshpatel.cv), Full Stack (MERN) Developer, AI Integrator &amp; UI/UX Designer from Gandhinagar, Gujarat, India. B.Tech CSE student at Swami Narayan University and 3rd Place Winner at HackSprint.</p>
          <nav aria-label="Primary Links">
            <a href="https://github.com/anshp2931-gif">GitHub</a> |
            <a href="https://www.linkedin.com/in/ansh-patel-059b1b399/">LinkedIn</a> |
            <a href="https://leetcode.com/u/oQmSnXIgw9/">LeetCode</a> |
            <a href="https://youtube.com/@anshpatel_q4q">YouTube</a>
          </nav>
        </header>

        <section id="about">
          <h2>About Ansh Patel</h2>
          <p>Ansh Patel is a Full Stack Developer and AI Integrator focused on high-performance web applications, scalable MERN stack architectures, and clean UI/UX design.</p>
        </section>

        <section id="skills">
          <h2>Technical Skills</h2>
          <ul>
            <li>Frontend: React.js, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Framer Motion</li>
            <li>Backend &amp; Database: Node.js, Express.js, MongoDB, REST APIs</li>
            <li>AI &amp; Tools: AI Integration, Git, GitHub, Figma, UI/UX Design, C Programming</li>
          </ul>
        </section>

        <section id="education">
          <h2>Education</h2>
          <p>B.Tech in Computer Science &amp; Engineering at Swami Narayan University, Gandhinagar, Gujarat.</p>
        </section>

        <section id="projects">
          <h2>Featured Projects</h2>
          <ul>
            <li><strong>DineGrid</strong> — Full-stack MERN restaurant reservation and dining management platform.</li>
            <li><strong>Steam Data Analytics</strong> — Full-stack gaming telemetry explorer and price analytics dashboard.</li>
            <li><strong>Adidas Website Clone</strong> — Responsive e-commerce landing page built with React JS and Tailwind CSS.</li>
            <li><strong>Sony Clone</strong> — Electronics product showcase with clean typography and responsive layout.</li>
            <li><strong>Rare Planet Clone</strong> — Interactive plant and lifestyle storefront built with HTML, CSS, and UI/UX focus.</li>
            <li><strong>Formour Place</strong> — Modern lifestyle brand website featuring gallery layout and fluid transitions.</li>
            <li><strong>Defender Showcase</strong> — Land Rover Defender automobile showcase with full-screen imagery.</li>
            <li><strong>Cars24 Clone</strong> — Used-car marketplace platform with search filters and dynamic cards.</li>
          </ul>
        </section>

        <section id="hackathons">
          <h2>Hackathons &amp; Awards</h2>
          <ul>
            <li><strong>HackSprint (CodingGita)</strong> — Real-time multiplayer horror mystery game with live voice chat and AI-generated clues.</li>
            <li><strong>Kalix AI (Swaminarayan University)</strong> — AI-powered platform for intelligent automation and scalable full-stack workflows.</li>
            <li><strong>Plant Pal</strong> — AI-driven plant care assistant providing smart watering, sunlight, and maintenance recommendations.</li>
            <li><strong>RapidResQ (Gandhinagar University)</strong> — Intelligent emergency response system with real-time call failure detection and location tracking.</li>
          </ul>
        </section>

        <section id="contact">
          <h2>Contact Ansh Patel</h2>
          <p>Connect with Ansh Patel on <a href="https://www.linkedin.com/in/ansh-patel-059b1b399/">LinkedIn</a> or explore open-source code on <a href="https://github.com/anshp2931-gif">GitHub</a>.</p>
        </section>
      </main>
      </div>
    </div>`;

if (!html.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> in dist/index.html');
}

const updated = html.replace('<div id="root"></div>', prerenderedRoot);
writeFileSync(distHtmlPath, updated, 'utf-8');
console.log('Prerendered semantic SEO content into dist/index.html');
