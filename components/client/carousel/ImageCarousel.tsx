"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const arrowClass = "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function ImageCarousel({ images, alt }: { images: string[]; alt: string }) {
    const [index, setIndex] = useState(0);
    const [zoomed, setZoomed] = useState(false);
    const viewport = useRef<HTMLDivElement>(null);
    const total = images.length;

    if (!total) return null;

    const src = `/${images[index]}`;
    const photoAlt = `${alt} - photo ${index + 1}`;

    function navigate(direction: number) {
        setIndex((current) => (current + direction + total) % total);
        setZoomed(false);
        viewport.current?.scrollTo(0, 0);
    }

    return (
        <Dialog.Root onOpenChange={() => setZoomed(false)}>
            <div className="relative mx-4 h-80 overflow-hidden rounded-lg bg-muted md:h-full md:min-h-112">
                <Dialog.Trigger asChild>
                    <button
                        type="button"
                        className="absolute inset-0 w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                        aria-label={`Zoomer sur la photo ${index + 1} de ${alt}`}
                    >
                        <Image
                            src={src}
                            alt={photoAlt}
                            fill
                            quality={90}
                            className="object-contain"
                            sizes="(min-width: 768px) 50vw, 100vw"
                        />
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-black/80 px-4 py-2 text-sm font-semibold text-white">
                            <ZoomIn className="h-5 w-5" aria-hidden="true" />
                            Zoomer
                        </span>
                    </button>
                </Dialog.Trigger>
                <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs text-white" aria-live="polite">
                    {index + 1} / {total}
                </span>
                {total > 1 && (
                    <>
                        <button type="button" aria-label="Photo précédente" onClick={() => navigate(-1)} className={`${arrowClass} left-3`}>
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button type="button" aria-label="Photo suivante" onClick={() => navigate(1)} className={`${arrowClass} right-3`}>
                            <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </>
                )}
            </div>

            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed inset-2 z-50 flex flex-col gap-3 rounded-xl bg-black p-3 text-white sm:inset-6 sm:p-4"
                    onKeyDown={(event) => {
                        if (total > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
                            event.preventDefault();
                            navigate(event.key === "ArrowLeft" ? -1 : 1);
                        }
                    }}
                >
                    <div className="flex items-center gap-2">
                        <Dialog.Title className="mr-auto text-sm font-semibold">Photos de {alt}</Dialog.Title>
                        <button
                            type="button"
                            onClick={() => {
                                setZoomed(!zoomed);
                                viewport.current?.scrollTo(0, 0);
                            }}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-3 text-sm font-semibold hover:bg-white/25"
                        >
                            {zoomed ? <ZoomOut className="h-5 w-5" aria-hidden="true" /> : <ZoomIn className="h-5 w-5" aria-hidden="true" />}
                            {zoomed ? "Dézoomer" : "Zoomer"}
                        </button>
                        <Dialog.Close aria-label="Fermer la galerie" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25">
                            <X className="h-5 w-5" aria-hidden="true" />
                        </Dialog.Close>
                    </div>
                    <div ref={viewport} className="min-h-0 flex-1 overflow-auto overscroll-contain">
                        <div className={`relative ${zoomed ? "h-[200%] w-[200%]" : "h-full w-full"}`}>
                            <Image src={src} alt={photoAlt} fill unoptimized className="object-contain" />
                        </div>
                    </div>
                    {total > 1 && (
                        <div className="flex items-center justify-center gap-4">
                            <button type="button" aria-label="Photo précédente" onClick={() => navigate(-1)} className="rounded-full bg-white/15 p-2 hover:bg-white/25">
                                <ChevronLeft aria-hidden="true" />
                            </button>
                            <span className="text-sm" aria-live="polite">{index + 1} / {total}</span>
                            <button type="button" aria-label="Photo suivante" onClick={() => navigate(1)} className="rounded-full bg-white/15 p-2 hover:bg-white/25">
                                <ChevronRight aria-hidden="true" />
                            </button>
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default ImageCarousel;
