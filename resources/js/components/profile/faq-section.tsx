import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { siteContent } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { useLocale } from '@/stores/use-locale-store';

export function FaqSection() {
    const { locale } = useLocale();
    const [openId, setOpenId] = useState<string | null>(
        siteContent.faq.items[0]?.id ?? null,
    );

    return (
        <section
            id="faq"
            className="w-full bg-background py-24 sm:py-32 lg:py-36"
        >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
                <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
                    <h2 className="max-w-[16ch] text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground">
                        {siteContent.faq.heading[locale]}
                    </h2>
                    <p className="max-w-[38ch] text-base leading-[1.6] text-muted-foreground">
                        {siteContent.faq.description[locale]}
                    </p>
                </div>

                <div className="min-w-0 border-t border-border lg:col-span-8">
                    {siteContent.faq.items.map((item) => {
                        const isOpen = openId === item.id;
                        const triggerId = `${item.id}-trigger`;
                        const panelId = `${item.id}-panel`;

                        return (
                            <div
                                key={item.id}
                                className="border-b border-border"
                            >
                                <button
                                    id={triggerId}
                                    type="button"
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    onClick={() =>
                                        setOpenId(isOpen ? null : item.id)
                                    }
                                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                                >
                                    <span className="text-lg leading-snug font-medium text-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 sm:text-xl">
                                        {item.question[locale]}
                                    </span>
                                    <motion.span
                                        animate={{ rotate: isOpen ? 45 : 0 }}
                                        transition={{
                                            duration: 0.22,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className={cn(
                                            'flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200',
                                            isOpen
                                                ? 'bg-surface'
                                                : 'group-hover:bg-surface/60',
                                        )}
                                        aria-hidden="true"
                                    >
                                        <Plus className="size-4" />
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={panelId}
                                            role="region"
                                            aria-labelledby={triggerId}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: 'auto',
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{
                                                height: {
                                                    duration: 0.32,
                                                    ease: [0.22, 1, 0.36, 1],
                                                },
                                                opacity: {
                                                    duration: 0.22,
                                                    ease: 'easeOut',
                                                },
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <motion.p
                                                initial={{ y: -6 }}
                                                animate={{ y: 0 }}
                                                exit={{ y: -4 }}
                                                transition={{
                                                    duration: 0.26,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className="max-w-[64ch] pr-12 pb-6 text-base leading-[1.65] text-muted-foreground"
                                            >
                                                {item.answer[locale]}
                                            </motion.p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
