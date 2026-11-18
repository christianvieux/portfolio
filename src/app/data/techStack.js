import { Boxes, Database, GitPullRequest, Layers } from 'lucide-react'
import AWSIcon from '../Icons/AWS'
import BootstrapIcon from '../Icons/BootStrap'
import DjangoIcon from '../Icons/DjangoREST'
import DockerIcon from '../Icons/Docker'
import DotNetIcon from '../Icons/DotNet'
import ExpressIcon from '../Icons/Express'
import GitIcon from '../Icons/Git'
import HTML5Icon from '../Icons/HTML5'
import JavaScriptIcon from '../Icons/JavaScript'
import MongoDBIcon from '../Icons/MongoDB'
import NextIcon from '../Icons/Nextjs'
import NodeIcon from '../Icons/Nodejs'
import PostgreSQLIcon from '../Icons/PostgresSQL'
import PythonIcon from '../Icons/Python'
import ReactIcon from '../Icons/React'
import TailwindCSSIcon from '../Icons/TailwindCSS'
import VercelIcon from '../Icons/Vercel'

export const technologies = {
    react: { label: 'React', icon: ReactIcon, variant: 'frontend' },
    next: { label: 'Next.js', icon: NextIcon, variant: 'frontend' },
    javascript: {
        label: 'JavaScript',
        icon: JavaScriptIcon,
        variant: 'frontend',
    },
    html: { label: 'HTML / CSS', icon: HTML5Icon, variant: 'frontend' },
    tailwind: {
        label: 'Tailwind CSS',
        icon: TailwindCSSIcon,
        variant: 'frontend',
    },
    bootstrap: { label: 'Bootstrap', icon: BootstrapIcon, variant: 'frontend' },
    node: {
        label: 'Node.js',
        icon: NodeIcon,
        variant: 'backend',
        projectFilter: true,
    },
    express: { label: 'Express', icon: ExpressIcon, variant: 'backend' },
    postgres: {
        label: 'PostgreSQL',
        icon: PostgreSQLIcon,
        variant: 'backend',
    },
    sql: { label: 'SQL', icon: Database, variant: 'backend' },
    redis: { label: 'Redis', icon: Layers, variant: 'backend' },
    python: { label: 'Python', icon: PythonIcon, variant: 'backend' },
    dotnet: { label: '.NET Core', icon: DotNetIcon, variant: 'backend' },
    django: { label: 'Django', icon: DjangoIcon, variant: 'backend' },
    mongo: { label: 'MongoDB', icon: MongoDBIcon, variant: 'backend' },
    aws: { label: 'AWS', icon: AWSIcon, variant: 'cloud', projectFilter: true },
    docker: { label: 'Docker', icon: DockerIcon, variant: 'cloud' },
    terraform: { label: 'Terraform', icon: Boxes, variant: 'cloud' },
    git: { label: 'Git', icon: GitIcon, variant: 'cloud' },
    actions: {
        label: 'GitHub Actions / CI/CD',
        icon: GitPullRequest,
        variant: 'cloud',
    },
    vercel: { label: 'Vercel', icon: VercelIcon, variant: 'cloud' },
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
