'use client'

import { Modal } from '@heroui/react'
import { Button } from 'react-aria-components/Button'
import VideoPlayerWithTimestamps from './VideoPlayerWithTimestamps'

export default function ProjectModal({
    title,
    description,
    highlights,
    demo,
    thumbnail,
    children,
}) {
    return (
        <Modal>
            <Button className="portfolio-link mt-1 w-fit cursor-pointer">
                Engineering Details
            </Button>
            <Modal.Backdrop>
                <Modal.Container size="lg" placement="center" scroll="inside">
                    <Modal.Dialog className="border-2 border-violet-line bg-panel text-ink">
                        <Modal.Header className="pr-12">
                            <Modal.Heading className="text-xl font-bold text-ink">
                                {title}
                            </Modal.Heading>
                        </Modal.Header>
                        <Modal.CloseTrigger
                            aria-label="Close engineering details"
                            className="size-9 cursor-pointer bg-violet-tint text-violet-ink hover:bg-violet-tint hover:text-ink"
                        />
                        <Modal.Body className="space-y-5 pb-5 text-ink">
                            {demo?.url && (
                                <VideoPlayerWithTimestamps
                                    demo={demo}
                                    title={title}
                                    thumbnail={thumbnail}
                                />
                            )}
                            <section>
                                <h3 className="mb-1 font-semibold">Overview</h3>
                                <p className="text-sm leading-relaxed text-subtle">
                                    {description}
                                </p>
                            </section>
                            {highlights?.length > 0 && (
                                <div className="space-y-4 rounded-xl bg-canvas p-4">
                                    {highlights.map(
                                        ({ title, description }) => (
                                            <section key={title}>
                                                <h3 className="font-semibold">
                                                    {title}
                                                </h3>
                                                <p className="mt-1 text-sm leading-relaxed text-subtle">
                                                    {description}
                                                </p>
                                            </section>
                                        )
                                    )}
                                </div>
                            )}
                            {children && (
                                <section>
                                    <h3 className="mb-2 font-semibold">
                                        Technologies
                                    </h3>
                                    {children}
                                </section>
                            )}
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    )
}
