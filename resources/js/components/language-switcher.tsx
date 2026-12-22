import { siteContent } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { useLocale } from '@/stores/use-locale-store';
import type { Locale } from '@/types/hero';

function FlagIcon({ locale }: { locale: Locale }) {
    if (locale === 'id') {
        return (
            <svg
                viewBox="0 0 24 16"
                width="18"
                height="12"
                aria-hidden="true"
                className="shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10 dark:ring-white/15"
            >
                <rect width="24" height="8" fill="#CE1126" />
                <rect y="8" width="24" height="8" fill="#FFFFFF" />
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 24 16"
            width="18"
            height="12"
            aria-hidden="true"
            className="shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10 dark:ring-white/15"
        >
            <rect width="24" height="16" fill="#012169" />
            <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
            <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
            <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
        </svg>
    );
}

type LanguageSwitcherProps = {
    className?: string;
};

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
    const { locale, toggleLocale } = useLocale();
    const label = locale === 'id' ? 'ID' : 'EN';
    const nextLocaleName = locale === 'id' ? 'English' : 'Bahasa Indonesia';

    return (
        <button
            type="button"
            onClick={toggleLocale}
            aria-label={`${siteContent.nav.switchLanguage[locale]}: ${nextLocaleName}`}
            title={`${siteContent.nav.switchLanguage[locale]} (${nextLocaleName})`}
            data-test="language-switcher"
            className={cn(
                'inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-foreground transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                className,
            )}
        >
            <FlagIcon locale={locale} />
            <span>{label}</span>
        </button>
    );
}
