import { Check, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { buildWhatsAppUrl, siteContent } from '@/data/site-content';
import type { ServiceCategoryKey, ServiceItem } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { useLocale } from '@/stores/use-locale-store';

export function ServicesSection() {
    const { locale } = useLocale();
    const [activeCategory, setActiveCategory] =
        useState<ServiceCategoryKey>('all');
    const [selectedService, setSelectedService] = useState<ServiceItem | null>(
        null,
    );

    const filteredServices =
        activeCategory === 'all'
            ? siteContent.services.items
            : siteContent.services.items.filter(
                  (service) => service.category === activeCategory,
              );

    return (
        <section
            id="layanan"
            className="w-full bg-background py-24 sm:py-32 lg:py-36"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex max-w-[54ch] flex-col gap-4">
                        <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground">
                            {siteContent.services.heading[locale]}
                        </h2>
                        <p className="text-base leading-[1.6] text-muted-foreground sm:text-lg">
                            {siteContent.services.description[locale]}
                        </p>
                    </div>

                    <div
                        role="tablist"
                        aria-label={siteContent.services.heading[locale]}
                        className="flex items-center gap-1 overflow-x-auto pb-1"
                    >
                        {siteContent.services.categories.map((category) => {
                            const isActive = activeCategory === category.key;

                            return (
                                <button
                                    key={category.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() =>
                                        setActiveCategory(category.key)
                                    }
                                    className={cn(
                                        'relative h-10 shrink-0 rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150',
                                        isActive
                                            ? 'text-primary-foreground'
                                            : 'text-muted-foreground hover:bg-surface hover:text-foreground',
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="service-filter-pill"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 450,
                                                damping: 35,
                                            }}
                                            className="absolute inset-0 rounded-lg bg-primary"
                                        />
                                    )}
                                    <span className="relative z-10">
                                        {category.label[locale]}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-12 border-t border-border sm:mt-16">
                    <AnimatePresence mode="popLayout" initial={false}>
                        {filteredServices.map((service, index) => (
                            <motion.div
                                key={service.id}
                                layout
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{
                                    duration: 0.28,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group grid grid-cols-1 items-start gap-5 border-b border-border py-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10"
                            >
                                <div className="flex min-w-0 items-baseline gap-5 lg:col-span-5">
                                    <span className="text-sm font-medium text-muted-foreground tabular-nums">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="text-xl leading-snug font-medium text-foreground sm:text-2xl">
                                        {service.title[locale]}
                                    </h3>
                                </div>

                                <p className="min-w-0 text-base leading-[1.6] text-muted-foreground lg:col-span-5">
                                    {service.summary[locale]}
                                </p>

                                <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                                    <span className="text-sm text-muted-foreground lg:hidden">
                                        {service.duration[locale]}
                                    </span>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            setSelectedService(service)
                                        }
                                        className="h-11 px-5 text-sm font-medium whitespace-nowrap"
                                    >
                                        {
                                            siteContent.services.viewDetail[
                                                locale
                                            ]
                                        }
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <Dialog
                open={selectedService !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedService(null);
                    }
                }}
            >
                <DialogContent className="max-h-[90dvh] overflow-y-auto p-6 sm:max-w-lg sm:p-8">
                    {selectedService && (
                        <>
                            <DialogHeader className="gap-2 pr-6 text-left">
                                <DialogTitle className="text-2xl leading-tight font-semibold text-foreground">
                                    {selectedService.title[locale]}
                                </DialogTitle>
                                <DialogDescription className="text-base leading-[1.6] text-muted-foreground">
                                    {selectedService.description[locale]}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="mt-2 flex flex-col gap-6">
                                <div className="border-t border-border pt-4">
                                    <p className="text-sm font-medium text-muted-foreground">
                                        {
                                            siteContent.services.durationLabel[
                                                locale
                                            ]
                                        }
                                    </p>
                                    <p className="mt-1 text-base font-medium text-foreground">
                                        {selectedService.duration[locale]}
                                    </p>
                                </div>

                                <div className="border-t border-border pt-4">
                                    <p className="mb-3 text-sm font-medium text-muted-foreground">
                                        {
                                            siteContent.services.includedLabel[
                                                locale
                                            ]
                                        }
                                    </p>
                                    <ul className="flex flex-col gap-2.5">
                                        {selectedService.deliverables[
                                            locale
                                        ].map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground sm:text-[15px]"
                                            >
                                                <Check
                                                    className="mt-1 size-4 shrink-0 text-signal"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Button
                                    asChild
                                    size="lg"
                                    className="h-12 w-full"
                                >
                                    <a
                                        href={buildWhatsAppUrl(
                                            locale === 'en'
                                                ? `Hello, I would like to ask about ${selectedService.title.en}.`
                                                : `Halo, saya ingin bertanya mengenai layanan ${selectedService.title.id}.`,
                                        )}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle
                                            className="size-4 shrink-0"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {
                                                siteContent.services.inquireCta[
                                                    locale
                                                ]
                                            }
                                        </span>
                                    </a>
                                </Button>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    );
}
