# My Portfolio

Hello! 👋 This is the site I use to share my software projects, the tools I work with, and how I got into programming. It features TrackFusionWeb, a few of my other full-stack projects, and a look at my earlier game development work.

**[Visit the live portfolio](https://www.christianvieuxdev.com/)** 🌐

The site uses the Next.js App Router, React, JavaScript, and Tailwind CSS. HeroUI handles media dialogs, React Markdown renders the About copy, and Lucide and local SVGs provide the icons.

## Run it locally

Use Node.js 22.12 or newer on a supported LTS release and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                                                 |
| --------------- | ------------------------------------------------------------ |
| `npm run dev`   | Starts the development server.                               |
| `npm run lint`  | Lints with Oxlint's Next.js, React, and accessibility rules. |
| `npm run build` | Creates the production build.                                |
| `npm start`     | Serves the production build after it has been created.       |

## Make it yours

- Edit `src/app/data/heroContent.js` for your name, role, portrait, short introduction, availability, site URL, and search description. Your name also supplies the navigation initials, résumé download filename, and copyright. Put your About Me text and career milestones in `aboutContent.js` in the same folder.
- Add your email, social URLs, and résumé path to `contactContent.js`. The default download is `public/resume.pdf`. If you host images on a new domain, allow it in `next.config.mjs`.
- Add a project in `projectsContent.js` with its thumbnail, description, links, and technology IDs. Use `featured: true` for the featured badge. Engineering notes go in `highlights`. An optional `demo` takes a video `url`. For chapter navigation, add `timestamps` with a `time` such as `01:18` and a short `label`. Set `demo.available` to `true` once you've checked playback to show the walkthrough badge. The player can also take a `captions` object with a WebVTT `url`, `language`, and `label`.
- Edit `techStack.js` for technology names, icons, category colors, and official links. Use the registry IDs in both your stack and projects. Mark a technology with `projectFilter: true` to offer it as a filter whenever a project uses it.
- Adjust the `--portfolio-*` color pairs in `src/app/global.css` to change the light and dark palettes. The site follows the system theme until a visitor picks one.

The optional editor places a file tab and breadcrumb above the navigation. Selecting portfolio text highlights its rows. Wide screens also show a gutter, profile snippet, and minimap that supports clicking, dragging, and keyboard navigation. The fixed status bar reserves matching space below the footer. Set `appearance.editorExperience` to `false` in `src/app/data/portfolioConfig.js` to remove the frame, its reserved space, and its listeners.

Gutter numbers follow the virtual outline in `EditorExperience.js`. Wrapped rows share a line, and compact sections show representative labels. Folding Additional Experience hides its range and keeps the footer’s line stable.

Set `lastUpdated` in the same file to the date of a meaningful portfolio change, using `YYYY-MM-DD`. The footer displays that date in both modes.

Milestone `icons` can reference a component or an image from `public/`. The timeline uses the [General Assembly profile mark](https://github.com/generalassembly), the [CUNY brand mark](https://www.cuny.edu/about/administration/offices/communications-marketing/university-identity/logo/), and the Blender, Udemy, and Terraform marks from [Simple Icons](https://simpleicons.org/).

Feel free to take inspiration for your own portfolio or reach out through the site if you have questions.
