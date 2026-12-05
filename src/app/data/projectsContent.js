export const projectStatusEndpoint =
    'https://phm-demo.christianvieuxdev.com/__phm/projects'

const catalog = [
    {
        id: 'trackfusionweb',
        origin: 'independent',
        contributionType: 'solo',
        development: { from: '2024-12', through: '2026-11-15', ongoing: true },
        hosting: {
            kind: 'permanent',
            url: 'https://trackfusionweb.vercel.app/home',
        },
        title: 'TrackFusionWeb',
        featured: true,
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796452901/trackfusionweb-2026-12-05_yiofaw.png',
        description:
            'Upload and share audio of all kinds, including podcasts, ambient recordings, music, and sound effects. Listeners can discover tracks and queue them for playback. The app can also detect the tempo of songs and instrumentals.',
        demo: {
            available: false,
            url: 'https://christianvieux-public-assets-020457827871-us-east-1-an.s3.us-east-1.amazonaws.com/projects/trackfusionweb/walkthrough.mp4',
            timestamps: [
                { time: '00:00', label: 'Project Overview and Tech Stack' },
                { time: '01:18', label: 'Homepage and Navigation' },
                { time: '02:00', label: 'Account Creation Process' },
                { time: '03:03', label: 'Feed Page and Track Listing' },
                { time: '04:04', label: 'Queue System and Playback Controls' },
                { time: '05:16', label: 'Track Filtering and Search' },
                { time: '06:39', label: 'Track Upload Demonstration' },
                { time: '08:28', label: 'Account Settings and Wrap-Up' },
            ],
        },
        highlights: [
            {
                title: 'Audio pipeline',
                description: `I built the frontend with **Next.js** and **React**. The API runs on **Node.js** and uses **Express** to handle requests.

**PostgreSQL** stores application data, and background workers pick up audio jobs from queues backed by **Redis**. The pipeline uses FFmpeg to process audio and Python to estimate tempo for music. Audio files are stored privately in Amazon S3 and served through links that expire.`,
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

**GitHub Actions** runs automated tests. The deployment workflow uses OpenID Connect to obtain temporary AWS credentials, deploys through Systems Manager, and uses health checks to determine whether to roll back.`,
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
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407066/chapterlist_cx8fdd.jpg',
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
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407079/quotefolio_lknhlv.jpg',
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
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407084/recipes_l6xzv7.webp',
        description:
            'A recipe-sharing site where home cooks can publish recipes, organize collections, and leave comments. I used the project to practice building sign-in and storing user-submitted content in a database.',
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
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407082/project-hosting-manager_zikt68.png',
        description:
            'I built a shared hosting system for portfolio demos. It starts the server on demand and shuts it down after the last session. At 100 server hours per month, estimated AWS hosting costs $3.72, **about 82% lower** than the $20.32 estimate for running the same setup continuously.',
        highlights: [
            {
                title: 'Why I built it',
                description: `Hosting my portfolio projects cost about $30 a month. I built Project Hosting Manager so visitors could launch demos on demand while keeping idle hosting costs down.`,
            },
            {
                title: 'From launch to shutdown',
                description: `**Start demo** → Wake the server if needed → Verify and start the approved release

**Health check passes** → Open the app for the visitor

**Idle or time limit reached** → Stop the app → Shut down the server after the last session ends

I use a local console to manage releases and sessions. I wrote the launch controller in **TypeScript**. It selects the approved configuration and **Docker** image for each launch, and the host verifies the release before starting the app.`,
                termCategories: { TypeScript: 'backend', Docker: 'cloud' },
            },
            {
                title: 'What it makes possible',
                description: `Several portfolio demos share one hosting setup. Visitors can follow startup progress and open an app once it is ready. The system manages shutdown automatically, so I can offer live demos without managing each session by hand.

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
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407077/file-sharing_x204fp.webp',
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
                    'I built the API with FastAPI. The test runner sends saved HTTP requests, enforces a timeout, and compares response status codes and JSON fields with expected values.',
            },
            {
                title: 'Saved tests and runs',
                description:
                    'The API groups related checks into suites for each project and records the results of each run so developers can see which checks failed.',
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
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407071/company-website_f6bcwx.webp',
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
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407075/landscaper-game_re4svh.webp',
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
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407064/video-game-library_hyjx7m.webp',
        thumbnailAlt: 'The form for adding a game to Video Game Library',
        description:
            'A collection manager where players can add, edit, and rate games and browse their collection by platform or genre. At General Assembly, I used it to practice validating form input and saving records in MongoDB.',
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
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407062/when-trees-attack_hdmf0u.webp',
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
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1796407073/space-station-escape_veomfv.webp',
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
