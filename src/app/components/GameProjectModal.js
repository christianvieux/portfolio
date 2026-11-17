'use client'

import { Modal } from '@heroui/react'
import { ImageIcon, Play } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function GameProjectModal({ title, attachments }) {
    const [selected, setSelected] = useState(null)
    const [isOpen, setIsOpen] = useState(false)
    const [mediaError, setMediaError] = useState(false)

    function openPreview(attachment) {
        setSelected(attachment)
        setMediaError(false)
        setIsOpen(true)
    }

    return (
        <>
            <ul className="mt-auto flex flex-wrap gap-x-3 border-t border-line pt-1">
                {attachments.map((attachment) => {
                    const Icon = attachment.type === 'video' ? Play : ImageIcon
                    return (
                        <li key={attachment.url}>
                            <button
                                type="button"
                                aria-haspopup="dialog"
                                className="portfolio-link cursor-pointer text-xs"
                                aria-label={`${attachment.name} for ${title}`}
                                onClick={() => openPreview(attachment)}
                            >
                                <Icon size={15} aria-hidden="true" />
                                {attachment.name}
                            </button>
                        </li>
                    )
                })}
            </ul>
            {selected && (
                <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                    <Modal.Container
                        size="lg"
                        placement="center"
                        scroll="inside"
                    >
                        <Modal.Dialog className="border border-line bg-panel text-ink">
                            <Modal.Header className="pr-11">
                                <Modal.Heading className="text-lg font-semibold text-ink">
                                    {title} · {selected.name}
                                </Modal.Heading>
                            </Modal.Header>
                            <Modal.CloseTrigger
                                aria-label="Close preview"
                                className="text-ink"
                            />
                            <Modal.Body>
                                {mediaError ? (
                                    <p
                                        role="status"
                                        className="py-4 text-subtle"
                                    >
                                        This preview could not be loaded.
                                    </p>
                                ) : selected.type === 'video' ? (
                                    isOpen && (
                                        <video
                                            src={selected.url}
                                            controls
                                            playsInline
                                            preload="metadata"
                                            aria-label={selected.name}
                                            onError={() => setMediaError(true)}
                                            className="max-h-[65dvh] w-full rounded-md bg-black"
                                        />
                                    )
                                ) : (
                                    <div className="relative h-[min(58dvh,28rem)]">
                                        <Image
                                            src={selected.url}
                                            alt={`${title} · ${selected.name}`}
                                            fill
                                            sizes="(min-width: 768px) 640px, 90vw"
                                            className="object-contain"
                                            onError={() => setMediaError(true)}
                                        />
                                    </div>
                                )}
                            </Modal.Body>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            )}
        </>
    )
}
