import { motion } from 'motion/react';
import { siteContent } from '@/data/site-content';
import { useLocale } from '@/stores/use-locale-store';

export function ProcessSection() {
    const { locale } = useLocale();

    return (
        <section
            id="proses"
            className="w-full border-t border-border/80 bg-surface py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                    <h2 className="max-w-[20ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground lg:col-span-6">
                        {siteContent.process.heading[locale]}
                    </h2>
                    <p className="max-w-[52ch] text-base leading-[1.6] text-muted-foreground sm:text-lg lg:col-span-6 lg:justify-self-end">
                        {siteContent.process.description[locale]}
                    </p>
                </div>

                <ol className="mt-14 grid grid-cols-1 gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {siteContent.process.steps.map((step, index) => (
                        <motion.li
                            key={step.number}
                            initial={{ opacity: 1, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.4,
                                delay: index * 0.05,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex min-w-0 flex-col gap-4 border-t border-border pt-6"
                        >
                            <span className="text-3xl font-medium tracking-tight text-foreground tabular-nums sm:text-4xl">
                                {step.number}
                            </span>
                            <h3 className="text-xl leading-snug font-medium text-foreground">
                                {step.title[locale]}
                            </h3>
                            <p className="text-base leading-[1.6] text-muted-foreground">
                                {step.description[locale]}
                            </p>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
