import LuaIcon from '../Icons/Lua'

export const aboutContent = `I enjoy building applications that are easy to use and figuring out what makes them work behind the scenes. My projects have taken me from React interfaces and APIs to databases, background jobs, and **AWS deployments**.

I’m looking for a software engineering role where I can contribute to **full-stack projects** and grow in **backend and cloud development**.`

export const careerJourney = [
    {
        label: '2014',
        title: 'Started programming',
        icon: { label: 'Lua', Icon: LuaIcon },
        description: 'Learned **Lua** by building interactive game systems.',
    },
    {
        label: '2018–2023',
        title: 'College & creative projects',
        icon: { label: 'City University of New York', src: '/cuny.png' },
        description:
            'Studied computer engineering at **Queensborough Community College** while exploring scripting, **Blender**, and **3D commissions**.',
    },
    {
        label: '2023',
        title: 'Moved into web development',
        icon: { label: 'Udemy', src: '/udemy.svg' },
        description:
            'Learned **web development** through **Udemy** and built an early version of TrackFusionWeb.',
    },
    {
        label: 'May 2025',
        title: 'Software engineering bootcamp',
        icon: { label: 'General Assembly', src: '/general-assembly.png' },
        description:
            'Completed **General Assembly**’s program and continued building **full-stack applications**.',
    },
    {
        label: '2026 – Present',
        title: 'Backend & cloud',
        icon: {
            label: 'Study goal: AWS Certified Developer – Associate',
            src: '/aws-developer-associate.png',
            size: 28,
        },
        description:
            'Improving **TrackFusionWeb** with **AWS**, Docker, Terraform, and GitHub Actions.',
        certification: {
            name: 'AWS Certified Developer – Associate',
            url: 'https://aws.amazon.com/certification/certified-developer-associate/',
        },
    },
]
