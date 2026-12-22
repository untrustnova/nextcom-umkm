import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteContent } from '@/data/site-content';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';
import { useLocale } from '@/stores/use-locale-store';

type ThemeToggleProps = {
    className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
    const { resolvedAppearance, updateAppearance } = useAppearance();
    const { locale } = useLocale();
    const isDark = resolvedAppearance === 'dark';

    const actionLabel = isDark
        ? locale === 'en'
            ? 'Switch to light mode'
            : 'Ganti ke mode terang'
        : locale === 'en'
          ? 'Switch to dark mode'
          : 'Ganti ke mode gelap';

    const handleToggle = () => {
        updateAppearance(isDark ? 'light' : 'dark');
    };

    return (
        <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleToggle}
            aria-label={actionLabel}
            aria-pressed={isDark}
            title={actionLabel}
            data-test="theme-toggle"
            className={cn(
                'relative size-9 overflow-hidden rounded-lg border-border bg-surface text-foreground hover:bg-accent',
                className,
            )}
        >
            <Sun
                className={cn(
                    'size-4 transition-transform duration-200',
                    isDark ? 'scale-0 -rotate-90' : 'scale-100 rotate-0',
                )}
                aria-hidden="true"
            />
            <Moon
                className={cn(
                    'absolute size-4 transition-transform duration-200',
                    isDark ? 'scale-100 rotate-0' : 'scale-0 rotate-90',
                )}
                aria-hidden="true"
            />
            <span className="sr-only">
                {siteContent.nav.toggleTheme[locale]}
            </span>
        </Button>
    );
}
