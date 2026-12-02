export const projectStatusEndpoint =
    'https://phm-demo.christianvieuxdev.com/__phm/projects'

const catalog = [
    {
        id: 'trackfusionweb',
        displayPriority: 1,
        development: { from: '2024-12', through: '2026-11-15' },
        hosting: {
            kind: 'permanent',
            url: 'https://trackfusionweb.vercel.app/home',
        },
        title: 'TrackFusionWeb',
        context: 'Solo project',
        featured: true,
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1739083627/TrackFusionWeb_Thumbnail_ce0rsv.png',
        description:
            'A **music-sharing app** for uploading, discovering, and streaming tracks.',
        demo: {
            available: false,
            url: 'https://christianvieux-public-files.s3.us-east-1.amazonaws.com/videos/Demo_Video_trackfusionweb.mp4',
            timestamps: [
                { time: '00:00', label: 'Project Overview and Tech Stack' },
                { time: '01:18', label: 'Homepage and Navigation' },
                { time: '02:00', label: 'Account Creation Process' },
                { time: '03:03', label: 'Feed Page and Track Listing' },
                { time: '04:04', label: 'Queue System and Playback Controls' },
                { time: '05:16', label: 'Track Filtering and Search' },
                { time: '06:39', label: 'Track Upload Demonstration' },
                { time: '08:28', label: 'Account Settings and Wrap up' },
            ],
        },
        highlights: [
            {
                title: 'Audio pipeline',
                description: `I built the frontend with **Next.js** and **React** and the API with **Node.js** and **Express**.

**PostgreSQL** stores application data, and **Redis** queues run audio jobs in the background. Python and FFmpeg validate tracks and detect tempo and key. Files are stored privately in S3 and accessed through time-limited links.`,
                termCategories: {
                    'Next.js': 'frontend',
                    React: 'frontend',
                    'Node.js': 'backend',
                    Express: 'backend',
                    PostgreSQL: 'backend',
                    Redis: 'backend',
                },
            },
            {
                title: 'Infrastructure and delivery',
                description: `I use **Docker Compose** for local development and **Terraform** to define AWS infrastructure, including EC2.

**GitHub Actions** runs automated tests. The deployment workflow uses temporary AWS credentials (OIDC), Systems Manager, health checks, and rollback.`,
                termCategories: {
                    'Docker Compose': 'cloud',
                    Terraform: 'cloud',
                    'GitHub Actions': 'cloud',
                },
            },
        ],
        links: [
            {
                label: 'App Code',
                url: 'https://github.com/christianvieux/trackfusionweb-app',
            },
            {
                label: 'API Code',
                url: 'https://github.com/christianvieux/trackfusionweb-api',
            },
        ],
        tech: [
            'next',
            'react',
            'node',
            'express',
            'postgres',
            'redis',
            'python',
            'aws',
            'terraform',
        ],
    },
    {
        id: 'chapterlist',
        development: { from: '2025-04', through: '2025-05-06' },
        featured: true,
        hosting: {
            kind: 'on-demand',
            projectId: 'chapterlist',
            url: 'https://reading.projects.christianvieuxdev.com/',
        },
        title: 'ChapterList',
        context: 'Team of four',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748974579/Portfolio/km8uqjtm5kwy3bbpjo0v.jpg',
        description: 'Track books, manage reading lists, and share reviews.',
        contribution:
            'Led **AWS deployment and infrastructure setup** on the backend team.',
        links: [
            {
                label: 'App Code',
                url: 'https://github.com/zackaryoconnor/Reading-Tracker-Front-End',
            },
            {
                label: 'API Code',
                url: 'https://github.com/ajungers-ga/unit-4-collaboration-project-BackEnd',
            },
        ],
        tech: ['react', 'django', 'postgres', 'aws'],
    },
    {
        id: 'quotefolio',
        development: { from: '2025-04', through: '2025-04-17' },
        featured: true,
        hosting: {
            kind: 'on-demand',
            projectId: 'famous-quotes',
            url: 'https://quotes.projects.christianvieuxdev.com/',
        },
        title: 'QuoteFolio',
        context: 'Team of three',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748975242/Portfolio/gkoneomahh2e89fwewhe.jpg',
        description:
            'Post personal or famous quotes and discover what others have shared.',
        contribution:
            'Worked on authentication, quote management, and AWS deployment.',
        links: [
            {
                label: 'App Code',
                url: 'https://github.com/zackaryoconnor/Famous-Quotes',
            },
            {
                label: 'API Code',
                url: 'https://github.com/Cwan7/famous-quotes-api',
            },
        ],
        tech: ['react', 'node', 'express', 'mongo'],
    },
    {
        id: 'recipes',
        development: { from: '2025-03', through: '2025-06-07' },
        featured: true,
        hosting: {
            kind: 'on-demand',
            projectId: 'recipe-app',
            url: 'https://recipes.projects.christianvieuxdev.com/',
        },
        title: 'Recipes',
        context: 'Solo project',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748975732/Portfolio/iklyn9daqvpsurmamior.jpg',
        description:
            'Share recipes, leave comments, and organize personal collections.',
        contribution:
            'Built the accounts, recipe management, and commenting features.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/GA_Project_2_Recipe',
            },
        ],
        tech: ['node', 'express', 'mongo', 'bootstrap'],
    },
    {
        id: 'project-hosting-manager',
        displayPriority: 2,
        development: { from: '2026-11', through: '2026-12-01' },
        title: 'Project Hosting Manager',
        featured: true,
        hosting: { kind: 'showcase' },
        thumbnail: '/phm-console.png',
        description:
            'Run approved applications on demand on a shared **EC2** host that shuts down after the last session ends.',
        highlights: [
            {
                title: 'Release verification',
                description:
                    'The TypeScript control plane pins each session to a reviewed contract and Docker image archive. The host verifies the release before starting the application.',
            },
            {
                title: 'Session lifecycle',
                description:
                    'The visitor launcher waits for readiness. Each application has its own idle and maximum runtime limits, and the local operator console manages releases and sessions.',
            },
        ],
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/project-hosting-manager',
            },
        ],
        tech: ['node', 'docker', 'aws', 'terraform'],
    },
    {
        id: 'file-sharing',
        development: { from: '2025-05', through: '2025-05-21' },
        hosting: { kind: 'showcase' },
        title: 'File Sharing App',
        context: 'Solo project',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748972079/Portfolio/ctyk94f2ctcgk6hzlfmq.jpg',
        description:
            'Upload and manage files, then share them through **links that expire**.',
        contribution:
            'Built the Next.js interface and .NET API with AWS-backed storage.',
        links: [
            {
                label: 'App Code',
                url: 'https://github.com/christianvieux/file-sharing-frontend',
            },
            {
                label: 'API Code',
                url: 'https://github.com/christianvieux/file-sharing-api',
            },
        ],
        tech: ['next', 'dotnet', 'postgres', 'aws'],
    },
    {
        id: 'appcheck',
        development: { from: '2026-06', through: '2026-06-15' },
        hosting: { kind: 'showcase' },
        title: 'AppCheck',
        context: 'Solo project',
        description:
            'An in-development **smoke testing tool** for checking how deployed APIs respond after a release.',
        contribution:
            'Built the test runner and suite API, and added Supabase sign-in to the React app.',
        highlights: [
            {
                title: 'Response checks',
                description:
                    'The FastAPI runner sends HTTP requests with a timeout and checks the response status and JSON fields against saved expectations.',
            },
            {
                title: 'Saved tests and runs',
                description:
                    'The API organizes tests into suites for a project and target. It records results so developers can see which checks failed.',
            },
        ],
        links: [
            {
                label: 'App Code',
                url: 'https://github.com/christianvieux/appcheck-web',
            },
            {
                label: 'API Code',
                url: 'https://github.com/christianvieux/appcheck-api/tree/database-save-feature',
            },
        ],
        tech: ['react', 'typescript', 'python', 'fastapi'],
    },
    {
        id: 'company-website',
        development: { from: '2025-03', through: '2025-05-25' },
        hosting: { kind: 'showcase' },
        title: 'Company Website',
        context: 'General Assembly project',
        thumbnail: '/company-website.webp',
        description:
            'A **server-rendered website** for a fictional company, with staff profiles and a past-work catalog.',
        contribution:
            'Built reusable EJS layouts and Express routes for the main pages and individual staff and work entries.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/company-web-site-lab',
            },
        ],
        tech: ['node', 'express', 'ejs'],
    },
    {
        id: 'landscaper-game',
        development: { from: '2025-04', through: '2025-04-23' },
        hosting: { kind: 'showcase' },
        title: 'Landscaper Game',
        context: 'General Assembly project',
        thumbnail: '/landscaper-game.webp',
        thumbnailAlt: 'The Landscaper Game tool shop in a terminal',
        description:
            'A **Python terminal game** about growing a landscaping business one lawn at a time.',
        contribution:
            'Built the menu, earnings and inventory system, and tool upgrades that unlock better-paying jobs.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/landscaper-lab',
            },
        ],
        tech: ['python'],
    },
]

export const projects = catalog.toSorted(
    (left, right) =>
        (left.displayPriority ?? Infinity) -
            (right.displayPriority ?? Infinity) ||
        right.development.through.localeCompare(left.development.through)
)
