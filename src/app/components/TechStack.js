import { technologies, techStackData } from '../data/techStack'
import Chip from './Chip'

export function TechnologyList({ items, label }) {
    return (
        <ul aria-label={label} className="flex flex-wrap gap-1.5">
            {items.map((id) => (
                <li key={id} className="flex">
                    <Chip {...technologies[id]} />
                </li>
            ))}
        </ul>
    )
}

export default function TechStack() {
    return (
        <section aria-labelledby="tech-stack-heading" className="min-w-0">
            <h2 id="tech-stack-heading" className="section-title">
                Tech Stack
            </h2>
            <div className="mt-4 space-y-3.5">
                {techStackData.map(({ title, items }) => (
                    <div key={title}>
                        <h3 className="mb-2 text-xs font-bold tracking-wide text-violet-ink uppercase">
                            {title}
                        </h3>
                        <TechnologyList items={items} />
                    </div>
                ))}
            </div>
        </section>
    )
}
