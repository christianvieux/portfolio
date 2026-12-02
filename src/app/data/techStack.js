import { Boxes, Braces, Database, GitPullRequest, Layers, Zap } from 'lucide-react'
import Image from 'next/image'
import AWSIcon from '../Icons/AWS'
import BootstrapIcon from '../Icons/BootStrap'
import DjangoIcon from '../Icons/DjangoREST'
import DockerIcon from '../Icons/Docker'
import DotNetIcon from '../Icons/DotNet'
import ExpressIcon from '../Icons/Express'
import GitIcon from '../Icons/Git'
import HTML5Icon from '../Icons/HTML5'
import JavaScriptIcon from '../Icons/JavaScript'
import LuaIcon from '../Icons/Lua'
import MongoDBIcon from '../Icons/MongoDB'
import NextIcon from '../Icons/Nextjs'
import NodeIcon from '../Icons/Nodejs'
import PostgreSQLIcon from '../Icons/PostgresSQL'
import PythonIcon from '../Icons/Python'
import ReactIcon from '../Icons/React'
import TailwindCSSIcon from '../Icons/TailwindCSS'
import VercelIcon from '../Icons/Vercel'

function BlenderIcon(props) {
    return <Image src="/blender.svg" alt="" width={12} height={12} {...props} />
}

export const technologies = {
    blender: {
        url: 'https://docs.blender.org/manual/en/latest/',
        label: 'Blender',
        icon: BlenderIcon,
        variant: 'cloud',
    },
    lua: {
        url: 'https://www.lua.org/',
        label: 'Lua',
        icon: LuaIcon,
        variant: 'frontend',
    },
    react: {
        url: 'https://react.dev/',
        label: 'React',
        icon: ReactIcon,
        variant: 'frontend',
    },
    next: {
        url: 'https://nextjs.org/',
        label: 'Next.js',
        icon: NextIcon,
        variant: 'frontend',
    },
    javascript: {
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        label: 'JavaScript',
        icon: JavaScriptIcon,
        variant: 'frontend',
    },
    typescript: {
        url: 'https://www.typescriptlang.org/',
        label: 'TypeScript',
        icon: Braces,
        variant: 'frontend',
    },
    ejs: {
        url: 'https://ejs.co/',
        label: 'EJS',
        icon: Braces,
        variant: 'frontend',
    },
    html: {
        url: 'https://developer.mozilla.org/en-US/docs/Web',
        label: 'HTML / CSS',
        icon: HTML5Icon,
        variant: 'frontend',
    },
    tailwind: {
        url: 'https://tailwindcss.com/',
        label: 'Tailwind CSS',
        icon: TailwindCSSIcon,
        variant: 'frontend',
    },
    bootstrap: {
        url: 'https://getbootstrap.com/',
        label: 'Bootstrap',
        icon: BootstrapIcon,
        variant: 'frontend',
    },
    node: {
        url: 'https://nodejs.org/',
        label: 'Node.js',
        icon: NodeIcon,
        variant: 'backend',
        projectFilter: true,
    },
    express: {
        url: 'https://expressjs.com/',
        label: 'Express',
        icon: ExpressIcon,
        variant: 'backend',
    },
    postgres: {
        url: 'https://www.postgresql.org/',
        label: 'PostgreSQL',
        icon: PostgreSQLIcon,
        variant: 'backend',
    },
    sql: {
        url: 'https://www.postgresql.org/docs/current/tutorial-sql.html',
        label: 'SQL',
        icon: Database,
        variant: 'backend',
    },
    redis: {
        url: 'https://redis.io/',
        label: 'Redis',
        icon: Layers,
        variant: 'backend',
    },
    python: {
        url: 'https://www.python.org/',
        label: 'Python',
        icon: PythonIcon,
        variant: 'backend',
    },
    fastapi: {
        url: 'https://fastapi.tiangolo.com/',
        label: 'FastAPI',
        icon: Zap,
        variant: 'backend',
    },
    dotnet: {
        url: 'https://dotnet.microsoft.com/',
        label: '.NET Core',
        icon: DotNetIcon,
        variant: 'backend',
    },
    django: {
        url: 'https://www.djangoproject.com/',
        label: 'Django',
        icon: DjangoIcon,
        variant: 'backend',
    },
    mongo: {
        url: 'https://www.mongodb.com/',
        label: 'MongoDB',
        icon: MongoDBIcon,
        variant: 'backend',
    },
    aws: {
        url: 'https://aws.amazon.com/',
        label: 'AWS',
        icon: AWSIcon,
        variant: 'cloud',
        projectFilter: true,
    },
    docker: {
        url: 'https://www.docker.com/',
        label: 'Docker',
        icon: DockerIcon,
        variant: 'cloud',
    },
    terraform: {
        url: 'https://developer.hashicorp.com/terraform',
        label: 'Terraform',
        icon: Boxes,
        variant: 'cloud',
    },
    git: {
        url: 'https://git-scm.com/',
        label: 'Git',
        icon: GitIcon,
        variant: 'cloud',
    },
    actions: {
        url: 'https://docs.github.com/en/actions',
        label: 'GitHub Actions / CI/CD',
        icon: GitPullRequest,
        variant: 'cloud',
    },
    vercel: {
        url: 'https://vercel.com/',
        label: 'Vercel',
        icon: VercelIcon,
        variant: 'cloud',
    },
}

export const techStackData = [
    {
        title: 'Frontend',
        items: ['react', 'next', 'javascript', 'html', 'tailwind'],
    },
    {
        title: 'Backend',
        items: [
            'node',
            'express',
            'postgres',
            'sql',
            'redis',
            'python',
            'dotnet',
        ],
    },
    {
        title: 'Cloud & tools',
        items: ['aws', 'docker', 'terraform', 'git', 'actions', 'vercel'],
    },
]
