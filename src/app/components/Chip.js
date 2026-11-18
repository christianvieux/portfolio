const variants = {
    frontend: 'border-violet-line bg-violet-tint text-violet-ink',
    backend: 'border-teal-line bg-teal-tint text-teal-ink',
    cloud: 'border-gold-line bg-gold-tint text-gold-ink',
    featured: 'border-violet-line bg-violet-tint text-violet-ink font-semibold',
    available: 'border-green-line bg-green-tint text-green-ink',
}

export default function Chip({ label, icon: Icon, variant = 'frontend' }) {
    return (
        <span
            className={`inline-flex h-6 items-center gap-1.5 border px-2 text-xs leading-none font-medium whitespace-nowrap ${variant === 'available' ? 'rounded-full' : 'rounded-md'} ${variants[variant]}`}
        >
            {Icon && (
                <span
                    className={
                        variant === 'featured'
                            ? 'inline-flex'
                            : 'grid size-[15px] place-items-center rounded-[3px] bg-white text-neutral-800'
                    }
                >
                    <Icon
                        className={
                            variant === 'featured' ? 'size-3.5' : 'size-3'
                        }
                        aria-hidden="true"
                    />
                </span>
            )}
            {variant === 'available' && (
                <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-current"
                />
            )}
            <span>{label}</span>
        </span>
    )
}
