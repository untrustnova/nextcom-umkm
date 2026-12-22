import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { siteContent } from '@/data/site-content';
import { home } from '@/routes';
import { useLocale } from '@/stores/use-locale-store';
import type { AuthLayoutProps } from '@/types';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { locale } = useLocale();

    return (
        <div className="grid min-h-dvh w-full bg-background lg:grid-cols-12">
            <aside className="relative hidden overflow-hidden bg-surface lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:border-r lg:border-border xl:col-span-7">
                <img
                    src="/images/hero-default.jpg"
                    alt={siteContent.hero.defaultAlt[locale]}
                    width={1280}
                    height={960}
                    className="absolute inset-0 size-full object-cover"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45"
                    aria-hidden="true"
                />

                <div className="relative z-10 p-10 xl:p-12">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white transition-opacity duration-150 hover:opacity-85"
                    >
                        <span
                            className="size-3 rounded-xs bg-white"
                            aria-hidden="true"
                        />
                        <span>{siteContent.brand.name}</span>
                    </Link>
                </div>

                <div className="relative z-10 flex max-w-lg flex-col gap-3 p-10 text-white xl:p-12">
                    <p className="text-2xl leading-snug font-medium tracking-tight text-balance xl:text-3xl">
                        {siteContent.brand.tagline[locale]}
                    </p>
                    <p className="text-sm leading-relaxed text-white/80">
                        {siteContent.auth.panelSubtitle[locale]}
                    </p>
                </div>
            </aside>

            <main className="flex min-h-dvh flex-col bg-background lg:col-span-6 xl:col-span-5">
                <header className="flex h-16 items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        <span className="hidden sm:inline">
                            {siteContent.auth.backToSite[locale]}
                        </span>
                        <span className="sm:hidden">
                            {siteContent.brand.name}
                        </span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>
                </header>

                <div className="flex flex-1 flex-col items-center justify-center px-5 pt-4 pb-12 sm:px-8 lg:px-12">
                    <div className="w-full max-w-[380px]">
                        <div className="mb-8 flex flex-col gap-2">
                            <Link
                                href={home()}
                                className="mb-3 inline-flex w-fit items-center gap-2 text-base font-semibold tracking-tight text-foreground lg:hidden"
                            >
                                <span
                                    className="size-2.5 rounded-xs bg-foreground"
                                    aria-hidden="true"
                                />
                                <span>{siteContent.brand.name}</span>
                            </Link>

                            <h1 className="text-2xl leading-tight font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
                                {title}
                            </h1>
                            {description && (
                                <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                                    {description}
                                </p>
                            )}
                        </div>

                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
