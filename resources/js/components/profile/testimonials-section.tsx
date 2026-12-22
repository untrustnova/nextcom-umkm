import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/data/site-content';
import { useLocale } from '@/stores/use-locale-store';

export function TestimonialsSection() {
    const { locale } = useLocale();
    const [activeIndex, setActiveIndex] = useState(0);

    const items = siteContent.testimonials.items;
    const current = items[activeIndex] ?? items[0];

    const goPrevious = () => {
        setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    };

    const goNext = () => {
        setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    };

    return (
        <section
            id="testimoni"
            aria-labelledby="testimonials-heading"
            className="w-full border-y border-border/80 bg-surface py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
                <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-4">
                    <div className="flex flex-col gap-3">
                        <h2
                            id="testimonials-heading"
                            className="text-[clamp(1.875rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-foreground"
                        >
                            {siteContent.testimonials.heading[locale]}
                        </h2>
                        <p className="max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
                            {siteContent.testimonials.sampleNote[locale]}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={goPrevious}
                            aria-label={
                                siteContent.testimonials.previousLabel[locale]
                            }
                            className="size-10 rounded-lg"
                        >
                            <ChevronLeft
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={goNext}
                            aria-label={
                                siteContent.testimonials.nextLabel[locale]
                            }
                            className="size-10 rounded-lg"
                        >
                            <ChevronRight
                                className="size-4"
                                aria-hidden="true"
                            />
                        </Button>
                        <span className="ml-2 text-sm text-muted-foreground tabular-nums">
                            {String(activeIndex + 1).padStart(2, '0')} /{' '}
                            {String(items.length).padStart(2, '0')}
                        </span>
                    </div>
                </div>

                <div className="flex min-h-[14rem] min-w-0 flex-col justify-center lg:col-span-8">
                    <AnimatePresence mode="wait" initial={false}>
                        {current && (
                            <motion.blockquote
                                key={current.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{
                                    duration: 0.28,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="flex flex-col gap-6"
                            >
                                <p className="max-w-[34ch] text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.35] font-normal tracking-[-0.015em] text-foreground">
                                    {current.quote[locale]}
                                </p>
                                <footer className="flex flex-col gap-1 border-t border-border pt-5 sm:flex-row sm:items-baseline sm:gap-3">
                                    <cite className="text-base font-medium text-foreground not-italic">
                                        {current.author[locale]}
                                    </cite>
                                    <span className="text-sm text-muted-foreground">
                                        {current.role[locale]}
                                    </span>
                                </footer>
                            </motion.blockquote>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
