import { Check, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { siteContent } from '@/data/site-content';
import type { PortfolioItem } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { useLocale } from '@/stores/use-locale-store';

/**
 * Balanced 4x4 bento layout spans for 8 items (16/16 cells filled on lg+).
 * Row 1-2: [0: 2x2] [1: 2x1] / [0 cont] [2: 1x1] [3: 1x1]
 * Row 3-4: [4: 1x2] [5: 1x1] [6: 2x2] / [4 cont] [7: 1x1] [6 cont]
 */
const BENTO_SPANS = [
    'lg:col-span-2 lg:row-span-2',
    'lg:col-span-2 lg:row-span-1',
    'lg:col-span-1 lg:row-span-1',
    'lg:col-span-1 lg:row-span-1',
    'lg:col-span-1 lg:row-span-2',
    'lg:col-span-1 lg:row-span-1',
    'lg:col-span-2 lg:row-span-2',
    'lg:col-span-1 lg:row-span-1',
];

export function WorkSection() {
    const { locale } = useLocale();
    const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(
        null,
    );

    return (
        <section
            id="karya"
            className="w-full bg-background py-24 sm:py-32 lg:py-36"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex max-w-[56ch] flex-col gap-4">
                        <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground">
                            {siteContent.work.heading[locale]}
                        </h2>
                        <p className="text-base leading-[1.6] text-muted-foreground sm:text-lg">
                            {siteContent.work.description[locale]}
                        </p>
                    </div>
                    <p className="max-w-[40ch] text-sm text-muted-foreground">
                        {siteContent.work.sampleNote[locale]}
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:auto-rows-[230px] lg:grid-cols-4 lg:gap-4">
                    {siteContent.work.items.map((item, index) => (
                        <motion.article
                            key={item.id}
                            initial={{ opacity: 1, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.4,
                                delay: Math.min(index * 0.04, 0.2),
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className={cn(
                                'min-w-0',
                                BENTO_SPANS[index] ?? 'lg:col-span-1',
                            )}
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedItem(item)}
                                aria-label={`${siteContent.work.viewProject[locale]}: ${item.title[locale]}`}
                                className="group relative block size-full overflow-hidden rounded-2xl bg-surface text-left ring-1 ring-border/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            >
                                <img
                                    src={item.image}
                                    alt={item.imageAlt[locale]}
                                    width={item.imageWidth}
                                    height={item.imageHeight}
                                    loading="lazy"
                                    className="aspect-[4/3] size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] lg:aspect-auto"
                                />

                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
                                />

                                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 transition-[opacity,transform] duration-300 ease-out sm:p-5 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
                                    <div className="min-w-0">
                                        <span className="block text-xs font-medium text-white/75 tabular-nums">
                                            {item.category[locale]}, {item.year}
                                        </span>
                                        <h3 className="truncate text-base leading-snug font-medium text-white sm:text-lg">
                                            {item.title[locale]}
                                        </h3>
                                    </div>

                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-md transition-transform duration-200 ease-out group-hover:scale-105">
                                        <Maximize2
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                    </span>
                                </div>
                            </button>
                        </motion.article>
                    ))}
                </div>
            </div>

            <Dialog
                open={selectedItem !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedItem(null);
                    }
                }}
            >
                <DialogContent className="max-h-[90dvh] overflow-y-auto p-6 sm:max-w-2xl sm:p-8">
                    {selectedItem && (
                        <>
                            <div className="overflow-hidden rounded-xl bg-surface ring-1 ring-border/70">
                                <img
                                    src={selectedItem.image}
                                    alt={selectedItem.imageAlt[locale]}
                                    width={selectedItem.imageWidth}
                                    height={selectedItem.imageHeight}
                                    className="aspect-[16/10] w-full object-cover"
                                />
                            </div>
                            <DialogHeader className="mt-2 gap-2 text-left">
                                <span className="text-sm font-medium text-muted-foreground tabular-nums">
                                    {selectedItem.category[locale]},{' '}
                                    {selectedItem.year}
                                </span>
                                <DialogTitle className="text-2xl leading-tight font-semibold text-foreground">
                                    {selectedItem.title[locale]}
                                </DialogTitle>
                                <DialogDescription className="text-base leading-[1.6] text-muted-foreground">
                                    {selectedItem.summary[locale]}
                                </DialogDescription>
                            </DialogHeader>
                            <div className="mt-2 border-t border-border pt-4">
                                <p className="mb-3 text-sm font-medium text-muted-foreground">
                                    {siteContent.work.scopeLabel[locale]}
                                </p>
                                <ul className="flex flex-col gap-2">
                                    {selectedItem.scope[locale].map((entry) => (
                                        <li
                                            key={entry}
                                            className="flex items-start gap-2.5 text-sm text-foreground sm:text-[15px]"
                                        >
                                            <Check
                                                className="mt-1 size-4 shrink-0 text-signal"
                                                aria-hidden="true"
                                            />
                                            <span>{entry}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
