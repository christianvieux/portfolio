import { CodeXml } from 'lucide-react'
import DockerIcon from '../Icons/Docker'
import LuaIcon from '../Icons/Lua'

export const aboutContent = `I enjoy building applications that are easy to use and figuring out what makes them work behind the scenes. My projects have taken me from React interfaces and APIs to databases, background jobs, and **AWS deployments**.

I’m looking for a software engineering role where I can contribute to **full-stack projects** and grow in **backend and cloud development**.`

export const careerJourney = [
    {
        label: '2014',
        title: 'Started programming',
        icons: [{ label: 'Lua', Icon: LuaIcon }],
        description:
            'I built interactive game systems with **Lua**, a lightweight programming language often used for scripting.',
    },
    {
        label: '2018–2023',
        title: 'College and early projects',
        icons: [
            { label: 'CUNY', src: '/cuny.png' },
            { label: 'Blender', src: '/blender.svg' },
        ],
        description: `I took **computer engineering coursework** at Queensborough Community College (CUNY) from August 2018 to December 2023.

In 2022–2023, I scripted and animated game systems and made 3D models in **Blender** for personal projects and commissions.`,
    },
    {
        label: '2023',
        title: 'Moved into web development',
        icons: [
            { label: 'Udemy', src: '/udemy.svg' },
            { label: 'Web development', Icon: CodeXml },
        ],
        description:
            'After a **Udemy web development course**, I started TrackFusionWeb and had an early working version by around December 2023.',
    },
    {
        label: 'May 2025',
        title: 'Completed software engineering bootcamp',
        icons: [{ label: 'General Assembly', src: '/general-assembly.png' }],
        description:
            'I completed **General Assembly’s Software Engineering Bootcamp** and continued building full-stack apps.',
    },
    {
        label: '2026 · Now',
        title: 'Backend, cloud, and infrastructure',
        icons: [
            { label: 'Docker', Icon: DockerIcon },
            { label: 'Terraform', src: '/terraform.svg' },
        ],
        description:
            'I’m improving TrackFusionWeb’s **backend and APIs** and using Docker for local development, Terraform for **AWS infrastructure**, and GitHub Actions for CI/CD.',
        certification: {
            name: 'AWS Certified Developer – Associate',
            url: 'https://aws.amazon.com/certification/certified-developer-associate/',
        },
    },
]
