export const projectStatusEndpoint =
    'https://phm-demo.christianvieuxdev.com/__phm/projects'

const catalog = [
    {
        id: 'trackfusionweb',
        origin: 'independent',
        contributionType: 'solo',
        development: { from: '2024-12', through: '2026-11-15' },
        hosting: {
            kind: 'permanent',
            url: 'https://trackfusionweb.vercel.app/home',
        },
        title: 'TrackFusionWeb',
        featured: true,
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1739083627/TrackFusionWeb_Thumbnail_ce0rsv.png',
        description:
            'An audio-sharing platform where people can upload, discover, and queue everything from instrumental tracks to sound effects. I designed the upload workflow to process audio in the background and detect tempo and key where applicable.',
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
        origin: 'general-assembly',
        contributionType: 'team',
        development: { from: '2025-04', through: '2025-05-06' },
        featured: true,
        hosting: {
            kind: 'on-demand',
            projectId: 'chapterlist',
            url: 'https://reading.projects.christianvieuxdev.com/',
        },
        title: 'ChapterList',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748974579/Portfolio/km8uqjtm5kwy3bbpjo0v.jpg',
        description:
            'A team-built reading tracker that gives readers one place to organize their books and share reviews.',
        contribution:
            'I worked on the backend and led the AWS setup and deployment.',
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
        origin: 'general-assembly',
        contributionType: 'team',
        development: { from: '2025-04', through: '2025-04-17' },
        featured: true,
        hosting: {
            kind: 'on-demand',
            projectId: 'famous-quotes',
            url: 'https://quotes.projects.christianvieuxdev.com/',
        },
        title: 'QuoteFolio',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748975242/Portfolio/gkoneomahh2e89fwewhe.jpg',
        description:
            'A team project where people can share their own words or a favorite quotation and browse posts from others.',
        contribution:
            'I contributed to sign-in, quote management, and the AWS deployment.',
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
        origin: 'general-assembly',
        contributionType: 'solo',
        development: { from: '2025-03', through: '2025-06-07' },
        featured: true,
        hosting: {
            kind: 'on-demand',
            projectId: 'recipe-app',
            url: 'https://recipes.projects.christianvieuxdev.com/',
        },
        title: 'Recipes',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748975732/Portfolio/iklyn9daqvpsurmamior.jpg',
        description:
            'A recipe-sharing site where home cooks can publish recipes, organize collections, and leave comments. I used the project to practice connecting user accounts and editable content to a database.',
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
        origin: 'independent',
        contributionType: 'solo',
        development: { from: '2026-11', through: '2026-12-01' },
        title: 'Project Hosting Manager',
        featured: true,
        hosting: { kind: 'showcase' },
        thumbnail: '/phm-console.png',
        description:
            'I built the system that powers three portfolio demos on one shared server. By starting it on demand and shutting it down after the last session, the estimated monthly AWS hosting cost drops from $20.32 to $3.72 at 100 server hours, **about 82% lower** than running the same setup continuously.',
        highlights: [
            {
                title: 'Why I built it',
                description: `I was spending about $30 a month to keep the previous hosting instance running. I wanted visitors to be able to try the demos at any time, so I built a system that starts one shared server when a demo is requested.`,
            },
            {
                title: 'From launch to shutdown',
                description: `**Start demo** → Wake the server if needed → Verify and start the approved release

**Health check passes** → Open the app for the visitor

**Idle or time limit reached** → Stop the app → Shut down the server after the last session ends

I use a local console to manage releases and sessions. The **TypeScript** controller ties each launch to a reviewed configuration and **Docker** image. The host verifies the release before starting it.`,
                termCategories: { TypeScript: 'backend', Docker: 'cloud' },
            },
            {
                title: 'What it makes possible',
                description: `ChapterList, QuoteFolio, and Recipes share one hosting setup. Visitors can follow startup progress and enter each app once it is ready. Automatic shutdown removes the need for me to stop demos by hand.

The estimate compares the same AWS setup at 730 hours and 100 hours per month, including startup and shutdown time. It includes the server, public IP address, storage, and supporting AWS services under modeled traffic. The actual bill depends on usage.`,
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
        contributionType: 'solo',
        development: { from: '2025-05', through: '2025-05-21' },
        hosting: { kind: 'showcase' },
        title: 'File Sharing App',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748972079/Portfolio/ctyk94f2ctcgk6hzlfmq.jpg',
        description:
            'A file manager for uploading files and sharing them through links that expire.',
        contribution:
            'I built the web interface and the service that stores the files on AWS and creates the sharing links.',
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
        origin: 'independent',
        contributionType: 'solo',
        development: { from: '2026-06', through: '2026-06-15' },
        hosting: { kind: 'showcase' },
        title: 'AppCheck',
        description:
            'AppCheck helps developers spot problems after a release by replaying saved API requests and recording which responses differ from expectations.',
        contribution:
            'I built the test runner and added sign-in to the web interface, which is still in development.',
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
        origin: 'general-assembly',
        contributionType: 'solo',
        development: { from: '2025-03', through: '2025-05-25' },
        hosting: { kind: 'showcase' },
        title: 'Company Website',
        thumbnail: '/company-website.webp',
        description:
            'A fictional company website I made during General Assembly to practice server-side development. I used Express routes and reusable EJS templates to generate staff profiles and project pages from shared data.',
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
        origin: 'general-assembly',
        contributionType: 'solo',
        development: { from: '2025-04', through: '2025-04-23' },
        hosting: { kind: 'showcase' },
        title: 'Landscaper Game',
        thumbnail: '/landscaper-game.webp',
        thumbnailAlt: 'The Landscaper Game tool shop in a terminal',
        description:
            'A Python terminal game where players mow lawns to earn money and buy better tools. I used it to practice functions, lists, and conditions while tracking the player’s cash and equipment.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/landscaper-lab',
            },
        ],
        tech: ['python'],
    },
    {
        id: 'video-game-library',
        origin: 'general-assembly',
        contributionType: 'solo',
        development: { from: '2025-03', through: '2025-03-27' },
        hosting: { kind: 'showcase' },
        title: 'Video Game Library',
        thumbnail: '/video-game-library.webp',
        thumbnailAlt: 'The form for adding a game to Video Game Library',
        description:
            'A collection manager for adding, editing, rating, and browsing video games by platform or genre. At General Assembly, I used it to practice validating form input and saving records in MongoDB.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/video-game-library-app-lab',
            },
        ],
        tech: ['node', 'express', 'mongo', 'ejs'],
    },
    {
        id: 'when-trees-attack',
        origin: 'general-assembly',
        contributionType: 'team',
        development: { from: '2025-03', through: '2025-03-19' },
        hosting: { kind: 'showcase' },
        title: 'When Trees Attack',
        thumbnail: '/when-trees-attack.webp',
        thumbnailAlt: 'The When Trees Attack tutorial inside a handheld console frame',
        description:
            'A team project from General Assembly where players choose a level and battle enemies in the browser. I created the tutorial and level-selection layouts and refined the battle screen styling.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/Rachel1731/GA-New-Game',
            },
        ],
        tech: ['html', 'javascript'],
    },
    {
        id: 'space-station-escape',
        origin: 'general-assembly',
        contributionType: 'solo',
        development: { from: '2025-02', through: '2025-02-25' },
        hosting: { kind: 'showcase' },
        title: 'Space Station Escape',
        thumbnail: '/space-station-escape.webp',
        thumbnailAlt: 'A terminal session offering a choice between the control room and laboratory',
        description:
            'A terminal adventure about escaping a damaged space station. I used it to practice branching logic and tracking game state, so the player’s choices and inventory determine which routes open up.',
        links: [
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/choose-your-own-adventure-lab',
            },
        ],
        tech: ['node', 'javascript'],
    },
]

function catalogGroup({ id, hosting }) {
    if (id === 'trackfusionweb') return 0
    if (hosting.kind !== 'showcase') return 1
    if (id === 'project-hosting-manager') return 2
    if (id === 'appcheck') return 3
    return 4
}

export const projects = catalog.toSorted(
    (left, right) =>
        catalogGroup(left) - catalogGroup(right) ||
        right.development.through.localeCompare(left.development.through) ||
        left.id.localeCompare(right.id)
)
