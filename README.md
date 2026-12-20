<div align="center">

# Hossain Ahmmed Taufiq

### I build intelligent systems.

Backend AI Engineer · Distributed Systems · Applied AI

[GitHub](https://github.com/hossaintaufiq) · [LinkedIn](https://www.linkedin.com/in/hossain-ahmmed-129b29253) · [Softlligence Technologies](https://www.softlligence.tech) · [Resume](public/resume.pdf)

<br />

![The opening screen: large headline beside a floating monolith](docs/hero.jpg)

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

**An engineering universe.** The opening screen is a real-time 3D scene: a monolith of concrete hangs over a wet stone plain, a doorway of light cut into it, rocks adrift and one figure looking up. It frames the work as something being built at scale. The rest of the site carries the same evening light, type and lime accent downward.

## Design theory

| Principle | How it is applied |
| --- | --- |
| One focal point per screen | The monolith, a project name, a screenshot or a number |
| Scale for hierarchy | Tenor Sans, thin and uppercase, far larger than anything around it |
| Three type voices | Tenor Sans for display, Manrope for reading, JetBrains Mono for data |
| Two lights | Warm ember for atmosphere, electric lime only for what you can act on |
| Wayfinding | A clear top bar, plus a numbered index on wide screens |
| Show the real product | Screenshots are flat, whole and beside the facts about them, one at a time with arrows or a swipe |
| Motion with a job | The camera follows the pointer; scrolling reveals; reduced motion stops it all |

### Colour

| Token | Value | Use | Contrast on obsidian |
| --- | --- | --- | --- |
| Obsidian | `#07080a` | Ground | |
| Charcoal | `#0e1013` | Alternate sections | |
| Ice | `#edf1f2` | Text | 17.6 : 1 |
| Steel | `#929aa3` | Secondary text | 7.0 : 1 |
| Electric lime | `#c8ff3d` | Accent | 17.0 : 1 |

## The story, section by section

| Section | Treatment |
| --- | --- |
| Intro | 3D monolith scene with an explore mode |
| About | One large sentence, studio photograph, four figures |
| Work | Five selected projects, screenshot and details swapping sides, then an archive |
| Engineering | A simulated system you can break, traced as Vesperyn would |
| Experience | Short summaries, detail on request |
| Capabilities | Pinned horizontal track on large screens, grid elsewhere |
| Research and background | An uneven editorial grid and oversized results |
| Contact | The opening scene again, behind direct links and a form |

## Selected projects

| | Project | What it is |
| --- | --- | --- |
| 01 | **Vesperyn** | Incident intelligence that links logs, metrics, traces and deployments |
| 02 | **Corvexa** | Graph machine learning to find fraud rings |
| 03 | **Softlligence Cloud** | Multi-tenant manufacturing ERP and MIS |
| 04 | **KIA Bangladesh** | A 3D car showroom built with Three.js |
| 05 | **Femur Physio** | A clinic platform with booking, CMS and CRM |

![A selected project: screenshots beside their details](docs/work.jpg)

## Engineering

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Three.js, Lucide and Simple Icons.

- A still of the hero shows at once; Three.js loads after the page, once the browser is idle.
- The scene is generated in code, with no model or texture files.
- It draws at 30 frames a second, only while on screen, with fewer objects on phones.
- Without a capable GPU the still remains and the system map becomes a flat, clickable diagram.
- Semantic headings, a skip link, visible focus, a keyboard command palette (`Ctrl` / `⌘` + `K`).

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
    heroscene.ts       the opening 3D scene
    systemmap.ts       the 3D system map
    incident.ts        services and scripted findings for the system map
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
