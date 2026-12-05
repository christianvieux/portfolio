# Christian Vieux’s Portfolio

Hi, I’m Christian Vieux. This is where I share projects like TrackFusionWeb, the tools I use, and how I got started in programming.

**[Visit the live portfolio](https://www.christianvieuxdev.com/)**

## Explore the site

- **Contact** brings you to my introduction, résumé, email, GitHub, and LinkedIn. The GitHub profile opens in a new tab.
- **About** shares how I got into programming and the tools I use today.
- **Work** takes you to my projects. Filter by demo availability or technology, swipe through cards on mobile, or open **Engineering Details** to see how a project was built.
- Expand **Additional Experience** below the projects to see my earlier game development work.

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

## Update the portfolio

| To update | Edit |
| --- | --- |
| Introduction and profile photo | [heroContent.js](src/app/data/heroContent.js) |
| Bio and career milestones | [aboutContent.js](src/app/data/aboutContent.js) |
| Contact links and résumé | [contactContent.js](src/app/data/contactContent.js) |
| Projects, thumbnails, demos, and walkthroughs | [projectsContent.js](src/app/data/projectsContent.js) |
| Earlier game development work | [gameDevContent.js](src/app/data/gameDevContent.js) |
| Technology labels and project filters | [techStack.js](src/app/data/techStack.js) |
| Footer date and editor-style appearance | [portfolioConfig.js](src/app/data/portfolioConfig.js) |

Set `resumeUrl` to a public HTTPS PDF. For Amazon S3, set `Content-Type` to `application/pdf` and `Content-Disposition` to `attachment; filename="Christian-Vieux-Resume.pdf"` to keep the download behavior.

Project cards use `thumbnail` for screenshots, `highlights` for engineering notes, and `development.ongoing` to show “Present” for active projects. Cards without a thumbnail show a code icon. Set `hosting.kind` to `permanent`, `on-demand`, or `showcase`. For on-demand demos, set `hosting.projectId` to the matching Project Hosting Manager catalog ID.

Walkthroughs use `demo.url` and optional chapters in `demo.timestamps`. Use a public MP4 that supports byte-range requests so viewers can seek. Set `demo.available` to `true` to show the Walkthrough badge on the project card.

The site uses Next.js, React, and Tailwind CSS. If you want to change the theme colors, look for `--portfolio-*` in [global.css](src/app/global.css).

Timeline icon credits are [General Assembly](https://github.com/generalassembly), [CUNY](https://www.cuny.edu/about/administration/offices/communications-marketing/university-identity/logo/), and [Simple Icons](https://simpleicons.org/) for Blender, Udemy, and Terraform.
