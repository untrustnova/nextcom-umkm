import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme, useAppearance } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { initializeLocale } from '@/stores/use-locale-store';
import type { Locale } from '@/types/hero';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

function AppToaster() {
    const { resolvedAppearance } = useAppearance();

    return <Toaster theme={resolvedAppearance} />;
}

// Initialize light/dark theme and instant ID/EN locale before first render...
initializeTheme();
initializeLocale(
    (document.documentElement.lang?.slice(0, 2) as Locale) || 'id',
);

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <AppToaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: 'var(--signal)',
    },
});
