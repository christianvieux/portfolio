import Image from 'next/image'
import { User, Users } from 'lucide-react'

export default function ProjectOrigin({ origin, contributionType }) {
    const isGeneralAssembly = origin === 'general-assembly'
    if (!isGeneralAssembly && !contributionType) return null

    const role =
        contributionType === 'solo'
            ? 'Solo project'
            : contributionType === 'team'
              ? 'Team project'
              : null
    const label = isGeneralAssembly
        ? ['General Assembly', role].filter(Boolean).join(' · ')
        : origin === 'independent'
          ? `Independent · ${role}`
          : role
    const Icon = contributionType === 'team' ? Users : User

    return (
        <details name="project-origin" className="group/origin relative">
            <summary
                aria-label={label}
                className="group/trigger relative grid size-6 cursor-pointer list-none place-items-center rounded-sm focus-visible:outline-2 [&::-webkit-details-marker]:hidden"
            >
                {isGeneralAssembly ? (
                    <Image
                        src="/general-assembly.png"
                        width={16}
                        height={16}
                        alt=""
                    />
                ) : (
                    <Icon size={16} aria-hidden="true" />
                )}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full left-0 z-10 hidden w-max rounded-md border border-line bg-panel px-2 py-1 text-ink shadow-sm group-open/origin:block group-focus-visible/trigger:block group-hover/origin:block"
                >
                    {label}
                </span>
            </summary>
        </details>
    )
}
