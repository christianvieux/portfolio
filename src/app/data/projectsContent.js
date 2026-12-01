export const projects = [
    {
        id: 'trackfusionweb',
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
                label: 'Live site',
                url: 'https://www.trackfusionweb.com/home',
                type: 'live',
            },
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
        id: 'file-sharing',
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
                label: 'Live site',
                url: 'https://files.projects.christianvieuxdev.com',
                type: 'live',
            },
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
        id: 'chapterlist',
        title: 'ChapterList',
        context: 'Team of four',
        thumbnail:
            'https://res.cloudinary.com/dqbydfphk/image/upload/v1748974579/Portfolio/km8uqjtm5kwy3bbpjo0v.jpg',
        description: 'Track books, manage reading lists, and share reviews.',
        contribution:
            'Led **AWS deployment and infrastructure setup** on the backend team.',
        links: [
            {
                label: 'Live site',
                url: 'https://reading.projects.christianvieuxdev.com',
                type: 'live',
            },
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
                label: 'Live site',
                url: 'https://quotes.projects.christianvieuxdev.com',
                type: 'live',
            },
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
                label: 'Live site',
                url: 'https://recipes.projects.christianvieuxdev.com/home',
                type: 'live',
            },
            {
                label: 'Source Code',
                url: 'https://github.com/christianvieux/GA_Project_2_Recipe',
            },
        ],
        tech: ['node', 'express', 'mongo', 'bootstrap'],
    },
]
