import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { buildWhatsAppUrl, siteContent } from '@/data/site-content';
import { useLocale } from '@/stores/use-locale-store';
import type { HeroSettingData } from '@/types/hero';

type HeroSectionProps = {
    hero: HeroSettingData;
    onNavigate: (href: string) => void;
};

export function HeroSection({ hero, onNavigate }: HeroSectionProps) {
    const { locale } = useLocale();

    const localizedAlt =
        locale === 'en'
            ? hero.altEn || hero.altId || siteContent.hero.defaultAlt.en
            : hero.altId || hero.altEn || siteContent.hero.defaultAlt.id;

    const whatsappUrl = buildWhatsAppUrl(
        siteContent.hero.whatsappGreeting[locale],
    );

    return (
        <section
            id="beranda"
            className="relative flex min-h-[100dvh] w-full items-center overflow-clip bg-background"
        >
            <img
                src={hero.imageUrl}
                alt={localizedAlt}
                width={1600}
                height={1067}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 size-full object-cover object-[72%_center]"
            />

            {/* Desktop progressive blur: full blur on left, fades out by center, clean photo on right */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden backdrop-blur-2xl lg:block"
                style={{
                    maskImage:
                        'linear-gradient(to right, black 0%, black 24%, rgba(0, 0, 0, 0.55) 40%, transparent 58%)',
                    WebkitMaskImage:
                        'linear-gradient(to right, black 0%, black 24%, rgba(0, 0, 0, 0.55) 40%, transparent 58%)',
                }}
            />

            {/* Desktop color scrim paired with blur for crisp contrast in both light and dark modes */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden lg:block"
                style={{
                    background:
                        'linear-gradient(to right, color-mix(in oklch, var(--background) 88%, transparent) 0%, color-mix(in oklch, var(--background) 70%, transparent) 26%, color-mix(in oklch, var(--background) 24%, transparent) 44%, transparent 60%)',
                }}
            />

            {/* Mobile blur & scrim so headline remains readable over full-bleed photo */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 backdrop-blur-md lg:hidden"
                style={{
                    background:
                        'linear-gradient(to bottom, color-mix(in oklch, var(--background) 78%, transparent) 0%, color-mix(in oklch, var(--background) 68%, transparent) 60%, color-mix(in oklch, var(--background) 82%, transparent) 100%)',
                }}
            />

            {/* Subtle top scrim keeps the fixed transparent navbar readable before scrolling */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28"
                style={{
                    background:
                        'linear-gradient(to bottom, color-mix(in oklch, var(--background) 58%, transparent) 0%, transparent 100%)',
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-24 pb-16 sm:px-8 sm:pt-28 lg:px-16 lg:py-24">
                <motion.div
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex max-w-xl min-w-0 flex-col items-start gap-6 lg:max-w-[36rem]"
                >
                    <h1 className="max-w-[18ch] text-[clamp(2.35rem,4.6vw,4.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-foreground">
                        {siteContent.hero.headline[locale]}
                    </h1>

                    <p className="max-w-[44ch] text-[clamp(1.0625rem,1.35vw,1.25rem)] leading-[1.55] text-foreground/80">
                        {siteContent.hero.description[locale]}
                    </p>

                    <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center">
                        <Button
                            asChild
                            size="lg"
                            className="h-12 px-6 text-[15px] font-medium whitespace-nowrap"
                        >
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <MessageCircle
                                    className="size-4 shrink-0"
                                    aria-hidden="true"
                                />
                                <span>
                                    {siteContent.hero.primaryCta[locale]}
                                </span>
                            </a>
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            onClick={() => onNavigate('#layanan')}
                            className="h-12 border-foreground/20 bg-background/65 px-6 text-[15px] font-medium whitespace-nowrap backdrop-blur-sm hover:bg-background/85"
                        >
                            {siteContent.hero.secondaryCta[locale]}
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
