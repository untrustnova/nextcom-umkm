import { motion } from 'motion/react';
import { siteContent } from '@/data/site-content';
import { useLocale } from '@/stores/use-locale-store';

export function AboutSection() {
    const { locale } = useLocale();

    return (
        <section
            id="tentang"
            className="w-full border-y border-border/80 bg-surface py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
                <motion.div
                    initial={{ opacity: 1, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-w-0 flex-col gap-6 lg:col-span-7"
                >
                    <h2 className="max-w-[24ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground">
                        {siteContent.about.heading[locale]}
                    </h2>
                    <p className="max-w-[56ch] text-lg leading-[1.6] text-foreground/90 sm:text-xl">
                        {siteContent.about.statement[locale]}
                    </p>
                    <p className="max-w-[60ch] text-base leading-[1.65] text-muted-foreground">
                        {siteContent.about.body[locale]}
                    </p>
                </motion.div>

                <motion.dl
                    initial={{ opacity: 1, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                        duration: 0.45,
                        delay: 0.06,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex min-w-0 flex-col justify-center divide-y divide-border lg:col-span-5"
                >
                    {siteContent.about.facts.map((fact) => (
                        <div
                            key={fact.label.en}
                            className="flex flex-col gap-1.5 py-5 first:pt-0 last:pb-0"
                        >
                            <dt className="text-sm font-medium text-muted-foreground">
                                {fact.label[locale]}
                            </dt>
                            <dd className="text-lg font-medium text-foreground">
                                {fact.value[locale]}
                            </dd>
                        </div>
                    ))}
                </motion.dl>
            </div>
        </section>
    );
}
