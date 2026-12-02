# My Portfolio

Hi, I’m Christian Vieux. This is where I share projects like TrackFusionWeb, the tools I use, and how I got started in programming.

**[Visit the live portfolio](https://www.christianvieuxdev.com/)** 🌐

## Explore the site

- **Contact** brings you to my introduction, résumé, email, GitHub, and LinkedIn.
- **About** shares how I got into programming and the tools I use today.
- **Work** takes you to my projects. Browse interactive demos or showcase projects, narrow either group by technology, or open **Engineering Details** where available to see how a project was built.
- **Additional Experience**, below the projects, shows some of my earlier game development work.

Use the sun or moon button to switch themes. On wider screens, click or drag the small page map on the right to jump to another part of the site.

## Run it locally

Install a long-term support (LTS) version of Node.js, version 22.12 or newer. Then run these commands from the project folder.

```bash
npm ci
npm run dev
```

Open the local site in your browser. [Local preview](http://localhost:3000)

| Command         | What it does                               |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Lets you preview the site while you edit.  |
| `npm run lint`  | Checks the code for common problems.       |
| `npm run build` | Prepares the site for publishing.          |
| `npm start`     | Runs the finished site after you build it. |

## Make it yours

- Update your introduction, photo, and site address in [heroContent.js](src/app/data/heroContent.js). Add your story and career milestones in [aboutContent.js](src/app/data/aboutContent.js).
- Update your email and social links, and point the résumé button to your PDF. The default is `public/resume.pdf`. [contactContent.js](src/app/data/contactContent.js)
- Add projects with a short description, links, and the tools you used. Set `thumbnail` to a genuine screenshot or other representative asset when available. Cards without a thumbnail show a code icon. Use `featured: true` to mark a featured project and `highlights` for the notes in **Engineering Details**. [projectsContent.js](src/app/data/projectsContent.js)
- Record the first development month in `development.from` and the last substantive work date in `development.through`. TrackFusionWeb leads the catalog, followed by other interactive demos, Project Hosting Manager, AppCheck, and the remaining showcases. Demos and remaining showcases are sorted newest first.
- Set each project’s `hosting.kind` to `permanent`, `on-demand`, or `showcase`. Interactive projects need a visitor `url`. For on-demand demos, use the preferred public entry URL and set `projectId` to the PHM catalog ID. A walkthrough is separate from an interactive demo.
- Set `projectStatusEndpoint` to the launcher’s public batch status route. The browser reads one same-origin batch through the portfolio server. The visible grid refreshes every minute, every 15 seconds during transitions, and on return to the tab. A failed read retries after ten seconds. Status checks leave demo sessions unchanged. Demo links open the public launcher or application in a new tab.
- In that same file, add a walkthrough link under `demo.url` and use `demo.timestamps` for chapters with a time like `01:18` and a short label. Set `demo.available` to `true` after checking playback to show the walkthrough badge.
- Add or update the tools shown on the site. Use each tool’s key in your projects, such as `next` for Next.js. Set `projectFilter: true` to let visitors filter by that tool. [techStack.js](src/app/data/techStack.js)
- Set `appearance.editorExperience` to `false` to turn off the editor styling and show plain engineering notes. Update the footer date in `lastUpdated` using `YYYY-MM-DD` when you make a meaningful change. [portfolioConfig.js](src/app/data/portfolioConfig.js)

The site uses Next.js, React, and Tailwind CSS. If you want to change the theme colors, look for `--portfolio-*` in [global.css](src/app/global.css).

Timeline icon credits are [General Assembly](https://github.com/generalassembly), [CUNY](https://www.cuny.edu/about/administration/offices/communications-marketing/university-identity/logo/), and [Simple Icons](https://simpleicons.org/) for Blender, Udemy, and Terraform.
