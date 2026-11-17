const variants = {
    frontend: 'border-violet-line bg-violet-tint text-violet-ink',
    backend: 'border-teal-line bg-teal-tint text-teal-ink',
    cloud: 'border-gold-line bg-gold-tint text-gold-ink',
    available: 'border-green-line bg-green-tint text-green-ink',
}

export default function Chip({ label, icon: Icon, variant = 'frontend' }) {
    return (
        <span
            className={`inline-flex min-h-6 items-center gap-1.5 border px-2 py-0.5 text-xs leading-snug font-medium ${variant === 'available' ? 'rounded-full' : 'rounded-md'} ${variants[variant]}`}
        >
            {Icon && (
                <span className="grid size-4 shrink-0 place-items-center rounded-[3px] bg-white text-neutral-800">
                    <Icon className="size-3" aria-hidden="true" />
                </span>
            )}
            {variant === 'available' && (
                <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-current"
                />
            )}
            {label}
        </span>
    )
}
