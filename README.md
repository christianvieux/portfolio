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

## Where things live

- `src/app/data` holds the profile, contact details, career journey, tech stack, projects, and media links.
- `src/app/sections` lays out the page, and `src/app/components` holds shared UI and interactive controls.
- `src/app/global.css` defines the layout and theme colors. The theme follows the visitor's system preference until they choose one.
- `public/resume.pdf` is the file served by the resume download button.

Feel free to take inspiration for your own portfolio or reach out through the site if you have questions.
