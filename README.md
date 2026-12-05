# Christian Vieux’s Portfolio

Hi, I’m Christian Vieux. This is where I share projects like TrackFusionWeb, the tools I use, and how I got started in programming.

Building a portfolio of your own? Feel free to explore the code, borrow ideas, or fork the site and make it yours. The guide below shows where to add your own story, projects, and style.

**[Visit the live portfolio](https://www.christianvieuxdev.com/)**

## Explore the site

- **Contact** brings you to my introduction, résumé, email, GitHub, and LinkedIn. The GitHub profile opens in a new tab.
- **About** shares how I got into programming and the tools I use today.
- **Work** takes you to my projects. Filter by demo availability or technology, swipe through cards on mobile, or open **Engineering Details** to see how a project was built.
- Expand **Additional Experience** below the projects to see my earlier game development work.

Use the sun or moon button to switch themes. On wider screens, click or drag the small page map on the right to jump to another part of the site.

## Run it locally

To make your own copy, click **Fork** on GitHub, then clone your fork. To look around locally, you can clone this repository directly. Install Node.js 22.12 or a newer LTS version, then run the following with your fork’s clone URL.

```bash
git clone https://github.com/YOUR-USERNAME/portfolio.git
cd portfolio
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

Start with your name, photo, and a short introduction. Then replace the sample projects and contact links with your own. Most of the content lives in `src/app/data`, so you can make those changes without editing components.

| To update | Edit |
| --- | --- |
| Name, introduction, profile photo, and site URL | [heroContent.js](src/app/data/heroContent.js) |
| Bio and career milestones | [aboutContent.js](src/app/data/aboutContent.js) |
| Contact links and résumé | [contactContent.js](src/app/data/contactContent.js) |
| Projects, thumbnails, demos, and walkthroughs | [projectsContent.js](src/app/data/projectsContent.js) |
| Earlier game development work | [gameDevContent.js](src/app/data/gameDevContent.js) |
| Technology labels and project filters | [techStack.js](src/app/data/techStack.js) |
| Footer date and editor-style appearance | [portfolioConfig.js](src/app/data/portfolioConfig.js) |

### Add your résumé and images

Set `resumeUrl` to your public HTTPS PDF, or leave it as `null` until yours is ready. If you host it on Amazon S3, set `Content-Type` to `application/pdf` and `Content-Disposition` to `attachment; filename="resume.pdf"`. Use whatever filename you’d like visitors to see when they download it.

Use public image URLs for your profile photo and screenshots, and add a short description for each image. If your image host isn’t already listed, add it to `images.remotePatterns` in [next.config.mjs](next.config.mjs).

### Add your projects

Pick a few projects you’d like to share. For each one, add a short description, the tools you used, and a screenshot and links if you have them. Use a live demo when one is available, or list the project as a showcase.

### Make the finishing touches

The site uses Next.js, React, and Tailwind CSS. To change the theme colors, look for `--portfolio-*` in [global.css](src/app/global.css). Set `appearance.editorExperience` to `false` for a simpler layout and set `lastUpdated` to your update date in `YYYY-MM-DD` format.

Before sharing your version, run `npm run lint` and `npm run build`. Preview it on desktop and mobile, and check that your contact links, résumé download, images, and demos work.

Icon credits are [General Assembly](https://github.com/generalassembly), [CUNY](https://www.cuny.edu/about/administration/offices/communications-marketing/university-identity/logo/), and [Simple Icons](https://simpleicons.org/) for Blender and Udemy.
