import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const distHtmlPath = resolve('dist', 'index.html');
const html = readFileSync(distHtmlPath, 'utf-8');

const prerenderedRoot = `<div id="root">
      <div style="min-height:100vh;background:#f4f4f5;">
      <main style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;">
        <header id="home">
          <img src="https://anshpatel.cv/ansh.png" alt="Ansh Patel — Full Stack Developer &amp; AI Integrator from Gandhinagar, Gujarat" width="400" height="400" />
          <h1>Ansh Patel — Full Stack Developer &amp; AI Integrator Portfolio</h1>
          <p>Official portfolio of <strong>Ansh Patel</strong> (https://anshpatel.cv/), Full Stack (MERN) Developer, AI Integrator &amp; UI/UX Designer from Gandhinagar, Gujarat, India. Pursuing B.Tech Computer Engineering (2025–2029) at Swami Narayan University and 3rd Rank Winner at CodingGita HackSprint 2026.</p>
          <nav aria-label="Primary Site Navigation">
            <a href="/home">Home</a> |
            <a href="/about">About Ansh Patel</a> |
            <a href="/projects">Projects</a> |
            <a href="/certificates">Certificates</a> |
            <a href="/contact">Contact</a> |
            <a href="https://github.com/anshp2931-gif">GitHub</a> |
            <a href="https://www.linkedin.com/in/ansh-patel-059b1b399/">LinkedIn</a> |
            <a href="https://leetcode.com/u/anshp23/">LeetCode</a> |
            <a href="https://www.youtube.com/@anshpatel.23">YouTube</a>
          </nav>
        </header>

        <section id="about">
          <h2>About Ansh Patel</h2>
          <p>Ansh Patel is a B.Tech Computer Engineering (2025–2029) undergraduate at Swami Narayan University specializing in Full-Stack Web Development (React.js, Node.js, Express.js, MongoDB), AI integrations, and modern web architecture. Known for clean architecture, 60fps performance, and user-centric UI/UX design.</p>
        </section>

        <section id="skills">
          <h2>Technical Skills &amp; Core Stack</h2>
          <ul>
            <li>Frontend: React.js, JavaScript (ES6+), TypeScript, Tailwind CSS, HTML5, CSS3, Framer Motion</li>
            <li>Backend &amp; Database: Node.js, Express.js, MongoDB, REST APIs, Socket.IO, WebRTC</li>
            <li>AI &amp; Design Tools: AI Integration, Git, GitHub, Figma, UI/UX Design, Postman, Vercel, C, C++</li>
          </ul>
        </section>

        <section id="projects">
          <h2>Featured Projects by Ansh Patel</h2>
          <ul>
            <li><strong>DineGrid</strong> — Full-stack MERN restaurant reservation and dining management platform.</li>
            <li><strong>Steam Data Analytics</strong> — Full-stack gaming telemetry explorer and price analytics dashboard.</li>
            <li><strong>Adidas Website Clone</strong> — Responsive e-commerce landing page built with React.js and Tailwind CSS.</li>
            <li><strong>Sony Clone</strong> — Electronics product showcase with clean typography and responsive layout.</li>
            <li><strong>Rare Planet Clone</strong> — Interactive botanical storefront built with HTML, CSS, and UI/UX focus.</li>
            <li><strong>Formour Place</strong> — Modern lifestyle brand website featuring gallery layout and fluid transitions.</li>
            <li><strong>Defender Showcase</strong> — Land Rover Defender automobile showcase with full-screen imagery.</li>
            <li><strong>Cars24 Clone</strong> — Used-car marketplace platform with search filters and dynamic cards.</li>
            <li><strong>Flight Booking App (Figma UI/UX)</strong> — Mobile UI kit and interactive travel prototype.</li>
          </ul>
        </section>

        <section id="hackathons">
          <h2>Hackathons &amp; Achievements</h2>
          <ul>
            <li><strong>HackSprint 2026 (CodingGita) — 3rd Rank Winner</strong> — Built Tales Beyond the Tomb with Team Syntax Squad: a real-time multiplayer horror mystery game with live WebRTC voice chat and AI-generated clues.</li>
            <li><strong>Kalix AI (Swaminarayan University)</strong> — AI-powered platform for intelligent automation and scalable full-stack workflows.</li>
            <li><strong>Plant Pal</strong> — AI-driven plant care assistant providing smart watering, sunlight, and maintenance recommendations.</li>
            <li><strong>RapidResQ (Gandhinagar University)</strong> — Intelligent emergency response system with real-time call failure detection and location tracking.</li>
          </ul>
        </section>

        <section id="education">
          <h2>Academic Journey</h2>
          <p>B.Tech in Computer Engineering (2025–2029) at Swami Narayan University (CodingGita x SU), Gandhinagar, Gujarat.</p>
        </section>

        <section id="certificates">
          <h2>Certifications</h2>
          <ul>
            <li>React (Basic) — HackerRank</li>
            <li>CSS (Basic) — HackerRank</li>
            <li>JavaScript, Introduction to C, Introduction to C++ — SoloLearn</li>
            <li>OpenPool Open Source &amp; ElectroSphere 2K26 — Swaminarayan University</li>
          </ul>
        </section>

        <section id="contact">
          <h2>Contact Ansh Patel</h2>
          <p>Connect with Ansh Patel via email at <a href="mailto:anshp2931@gmail.com">anshp2931@gmail.com</a>, on <a href="https://www.linkedin.com/in/ansh-patel-059b1b399/">LinkedIn</a>, or explore open-source repositories on <a href="https://github.com/anshp2931-gif">GitHub</a>.</p>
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
