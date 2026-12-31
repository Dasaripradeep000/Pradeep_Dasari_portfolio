# Pradeep Dasari — Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live_Site-GitHub_Pages-0F172A?style=flat-square&logo=githubpages&logoColor=38BDF8)](https://dasaripradeep000.github.io/Pradeep_Dasari_portfolio/)
[![TypeFlow App](https://img.shields.io/badge/Featured_App-TypeFlow_Typing_Test-0F172A?style=flat-square&logo=googlechrome&logoColor=22D3EE)](https://dasaripradeep000.github.io/Pradeep_Dasari_portfolio/projects/typing-app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111827)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Personal developer portfolio documenting my honest four-year Computer Science journey — who I am today as a first-year **B.Tech student at Scaler School of Technology** (parallel **BS at IIT Madras**), the fundamentals I'm actively learning, the projects I've built, and where I'm headed next.

- **Portfolio (Live):** https://dasaripradeep000.github.io/Pradeep_Dasari_portfolio/
- **TypeFlow Typing Speed Test (Live):** https://dasaripradeep000.github.io/Pradeep_Dasari_portfolio/projects/typing-app/

---

## Features

- **Data-driven architecture:** Profile details, education, skills, roadmap, and projects are rendered from a single configuration file ([`data.js`](./data.js)), making updates simple and consistent.
- **Interactive filtering & modals:** Filter projects and skill areas by year/status and open accessible modal views for detailed project notes.
- **Responsive layout & navigation:** Works across desktop and mobile viewports with clean semantic HTML5 and modern CSS layouts.
- **Smooth visual transitions:** Scroll-driven 3D transitions using Three.js and GSAP ScrollTrigger with fallback visuals.
- **SEO & discoverability:** Configured with Open Graph metadata, Twitter Cards, JSON-LD structured data, [`sitemap.xml`](./sitemap.xml), and [`robots.txt`](./robots.txt).
- **Bundled project — TypeFlow:** Includes a complete, standalone typing speed test web app under [`projects/typing-app/`](./projects/typing-app/) with live WPM/CPM/accuracy metrics, multiple modes & difficulties, light/dark themes, and `localStorage` persistence.

---

## Tech Stack

- **Core:** HTML5, CSS3, JavaScript (ES6+)
- **Libraries:** Three.js, GSAP ScrollTrigger (loaded via CDN)
- **Hosting & Workflow:** Git, GitHub, GitHub Pages

---

## Project Structure

```text
.
├── index.html                  # Main portfolio page
├── styles.css                  # Layout, typography, and theme styles
├── script.js                   # Interactive state, filtering, modals, and 3D effects
├── data.js                     # Single source of truth for roadmap, skills, and projects
├── assets/                     # Portrait imagery
├── projects/
│   └── typing-app/             # TypeFlow — standalone typing speed test app
│       ├── index.html
│       ├── style.css
│       ├── script.js
│       └── notes.js
├── robots.txt                  # Search engine crawler config
└── sitemap.xml                 # Site URL map
```

---

## Running Locally

No build step or package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Dasaripradeep000/Pradeep_Dasari_portfolio.git
   cd Pradeep_Dasari_portfolio
   ```
2. Open `index.html` directly in your browser, **or** serve it with a local static server (recommended):
   ```bash
   # Using Python 3
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

To preview TypeFlow directly, open `http://localhost:8000/projects/typing-app/`.

---

## Status & Transparency

This portfolio is intentionally honest about what is **completed**, **in progress**, and **planned** across a four-year degree:

- **Completed:** TypeFlow — Typing Speed Test Application (Year 1)
- **In Progress / Live:** Personal Developer Portfolio (Year 1)
- **Planned:** Future Year 2–4 milestones (full-stack apps, backend/databases, AI/ML, capstone)

---

## Connect

- **GitHub:** [@Dasaripradeep000](https://github.com/Dasaripradeep000)
- **LeetCode:** [pradeep2579](https://leetcode.com/u/pradeep2579/)
- **LinkedIn:** [pradeep-d-5a972244b](https://www.linkedin.com/in/pradeep-d-5a972244b/)
- **Email:** [dasaripradeep579@gmail.com](mailto:dasaripradeep579@gmail.com)
