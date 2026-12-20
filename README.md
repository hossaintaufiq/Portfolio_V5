<div align="center">

# Hossain Ahmmed Taufiq

### I build intelligent systems.

Backend AI Engineer · Distributed Systems · Applied AI

[GitHub](https://github.com/hossaintaufiq) · [LinkedIn](https://www.linkedin.com/in/hossain-ahmmed-129b29253) · [Softlligence Technologies](https://www.softlligence.tech) · [Resume](public/resume.pdf)

<br />

![The opening screen: large editorial headline beside a metal orbital structure](docs/hero.jpg)

</div>

## Contents

- [The idea](#the-idea)
- [Design theory](#design-theory)
- [The story, section by section](#the-story-section-by-section)
- [Selected projects](#selected-projects)
- [Engineering](#engineering)
- [Run it locally](#run-it-locally)
- [Editing the content](#editing-the-content)

## The idea

**An engineering universe.** A backend engineer's work is mostly invisible: services, queues, data models and the links between them. The site makes that structure the visual language. A solid core sits inside a wire shell, smaller bodies travel on fixed orbits around it, and a floor grid runs to the horizon. It reads as a system before a single word is read.

The goal is a portfolio that feels like an opening scene and still works as a document a recruiter can scan.

## Design theory

### 1. One focal point per screen

Attention is limited, so each screen has one dominant element: the headline, a project name, a screenshot or a number. Everything else steps back through size, weight and colour.

### 2. Hierarchy through contrast of scale

There are three type voices, and the jump between them is deliberately large. Sizes are fluid (`clamp()`), so the relationship survives from a phone to a wide monitor.

| Role | Typeface | Why |
| --- | --- | --- |
| Display | **Syne**, bold, uppercase, tight tracking | Wide, unusual letterforms give the headlines a character of their own |
| Body | **Manrope** | Open and even, comfortable for long reading on dark ground |
| Metadata | **JetBrains Mono**, small, spaced | Marks dates, categories and stacks as data, apart from prose |

Outlined letters sit beside solid ones (*intelligent*, *Cloud*, *Physio*) to create a second level of emphasis without adding a colour.

### 3. Restrained colour

The page is almost entirely neutral. The accent is kept for what needs the eye: status, focus rings, the active link and primary actions.

| Token | Value | Use | Contrast on obsidian |
| --- | --- | --- | --- |
| Obsidian | `#07080a` | Ground | |
| Charcoal | `#0e1013` | Alternate sections | |
| Ice | `#edf1f2` | Text | 17.6 : 1 |
| Steel | `#929aa3` | Secondary text | 7.0 : 1 |
| Electric lime | `#c8ff3d` | Accent | 17.0 : 1 |

The text colours clear the WCAG AAA level of 7 : 1 on the ground colour. One section, the Softlligence drawing sheet, inverts to ice white (16.6 : 1) as a deliberate change of room in a long dark scroll.

### 4. Asymmetry and breathing room

Lines are indented, selected projects swap sides from one to the next, and layouts change from section to section: a type wall, an alternating gallery, a ledger, a sideways track, a seven-and-five column grid. Fine one-pixel rules hold the composition together, so it can be irregular without feeling loose. Generous spacing tells the reader where one idea ends.

### 5. Motion with a job

| Motion | What it tells the reader |
| --- | --- |
| Headline lines rise on load | Where to start |
| Orbits follow the pointer gently | The scene has depth and responds |
| Words light up as you scroll | Reading pace through the introduction |
| Screenshots rise into view | A new project has begun |
| Disciplines pass sideways | These are one continuous stack |
| Progress line under the navigation | How far you are |

Scroll effects use native CSS scroll-driven animations, so they run without a scroll listener. Browsers that lack them show the same content, still. With *reduced motion* switched on, animation stops entirely.

### 6. Show the real product

Screenshots are captures of running software, never mock-ups. They are shown flat, whole and large, beside the facts about them, because a tilted or cropped interface cannot be read.

![A selected project: screenshots on the left, details on the right](docs/work.jpg)

## The story, section by section

| Order | Section | Treatment |
| --- | --- | --- |
| 1 | Opening | 3D orbital scene, layered headline |
| 2 | About | One large sentence, studio photograph, four figures |
| 3 | Five selected projects | Screenshot and details, swapping sides |
| 4 | Also built | An index of rows that open in place |
| 5 | Experience | Years hold still while each role scrolls past |
| 6 | Capabilities | Pinned horizontal track on large screens, grid elsewhere |
| 7 | Research | An uneven editorial grid |
| 8 | Education and background | Oversized results, compact lists |
| 9 | Contact | A lime horizon, direct links and a form |

## Selected projects

| | Project | What it is |
| --- | --- | --- |
| 01 | **Vesperyn** | Incident intelligence that links logs, metrics, traces and deployments |
| 02 | **Corvexa** | Graph machine learning to find fraud rings |
| 03 | **Softlligence Cloud** | Multi-tenant manufacturing ERP and MIS |
| 04 | **KIA Bangladesh** | A 3D car showroom built with Three.js |
| 05 | **Femur Physio** | A clinic platform with booking, CMS and CRM |

![The Softlligence Cloud project on its ice-white drawing sheet](docs/project.jpg)

Each project can be opened to show how it works, the decisions behind it and, where one is drawn, an interactive system design diagram.

## Engineering

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Three.js, Lucide and Simple Icons.

### Performance

- The page is statically rendered. All content is readable before the 3D code arrives.
- Three.js is imported dynamically, in its own chunk.
- The scene draws only while the opening screen is visible.
- Phones get fewer particles (350 instead of 1,100), a lower pixel ratio and no antialiasing.
- Images are served through `next/image` at the size they are shown.

```mermaid
flowchart LR
  A[Static HTML and CSS] --> B[Readable page]
  B --> C[Load Three.js]
  C -->|WebGL available| D[3D scene]
  C -->|No WebGL| E[Drawn orbit rings]
```

### Accessibility

- Semantic headings and landmarks, a skip link and visible focus rings.
- Full keyboard use, including a command palette (`Ctrl` / `⌘` + `K`).
- The 3D canvas is decorative and hidden from screen readers.
- Reduced-motion preference is respected.

### Extras

- **Command palette** to jump to any section or project.
- **Portfolio guide**, a small assistant that answers questions from the site's own data.
- **Contact form** with validation, a honeypot field, basic rate limiting and email delivery through Resend.

## Run it locally

```bash
git clone https://github.com/hossaintaufiq/Portfolio_V5.git
cd Portfolio_V5
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run lint
npm run build
npm start
```

### Environment

Copy `.env.example` to `.env.local`. All values are optional for local work.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for the sitemap and share previews |
| `RESEND_API_KEY` | Enables email delivery. Without it the form offers the visitor's email app |
| `CONTACT_TO_EMAIL` | Where messages arrive |
| `CONTACT_FROM_EMAIL` | A sender verified in Resend |

## Editing the content

```
src/
  app/            layout, page, global styles, metadata, contact API
  components/     one file per section or interaction
  data/
    portfolioData.ts   identity, experience, projects, research, skills
    projects.ts        which projects are selected, and their screenshots
    architectures.ts   system design diagrams
  lib/
    universe.ts        the Three.js scene
    guide.ts           answers for the portfolio guide
public/
  projects/       product screenshots
  resume.pdf
```

To feature a different project, edit `FEATURED` in `src/data/projects.ts`, add its screenshots to `SHOTS`, and give it a stage in `src/components/Work.tsx`.

---

<div align="center">

Designed and engineered in Dhaka.

</div>
