import { create } from 'zustand';
import type { Locale } from '@/types/hero';

const DEFAULT_LOCALE: Locale = 'id';
const COOKIE_NAME = 'locale';
const STORAGE_KEY = 'locale';

type LocaleStore = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    toggleLocale: () => void;
};

const isSupportedLocale = (value: string | null | undefined): value is Locale =>
    value === 'id' || value === 'en';

const setLocaleCookie = (locale: Locale): void => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = 365 * 24 * 60 * 60;
    document.cookie = `${COOKIE_NAME}=${locale};path=/;max-age=${maxAge};SameSite=Lax`;
};

const readCookieLocale = (): Locale | null => {
    if (typeof document === 'undefined') {
        return null;
    }

    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith(`${COOKIE_NAME}=`));

    if (!match) {
        return null;
    }

    const value = match.split('=')[1];

    return isSupportedLocale(value) ? value : null;
};

const getInitialLocale = (): Locale => {
    if (typeof window === 'undefined') {
        return DEFAULT_LOCALE;
    }

    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);

        if (isSupportedLocale(stored)) {
            return stored;
        }
    } catch {
        // Ignore storage errors (e.g. private browsing restrictions).
    }

    const cookieLocale = readCookieLocale();

    if (cookieLocale) {
        return cookieLocale;
    }

    const htmlLang = document.documentElement.lang?.slice(0, 2);

    return isSupportedLocale(htmlLang) ? htmlLang : DEFAULT_LOCALE;
};

const applyLocale = (locale: Locale): void => {
    if (typeof document === 'undefined') {
        return;
    }

    document.documentElement.lang = locale;
};

export const useLocaleStore = create<LocaleStore>((set, get) => ({
    locale: DEFAULT_LOCALE,
    setLocale: (locale: Locale) => {
        if (typeof window !== 'undefined') {
            try {
                window.localStorage.setItem(STORAGE_KEY, locale);
            } catch {
                // Ignore storage write errors.
            }
        }

        setLocaleCookie(locale);
        applyLocale(locale);
        set({ locale });
    },
    toggleLocale: () => {
        const next: Locale = get().locale === 'id' ? 'en' : 'id';
        get().setLocale(next);
    },
}));

/**
 * Synchronize client locale store immediately on load without reloading the page.
 * Mirrors initializeTheme() in hooks/use-appearance.tsx.
 */
export function initializeLocale(serverLocale?: Locale): void {
    if (typeof window === 'undefined') {
        if (serverLocale && isSupportedLocale(serverLocale)) {
            useLocaleStore.setState({ locale: serverLocale });
        }

        return;
    }

    const resolved = getInitialLocale();

    try {
        if (!window.localStorage.getItem(STORAGE_KEY)) {
            window.localStorage.setItem(STORAGE_KEY, resolved);
        }
    } catch {
        // Ignore storage errors.
    }

    setLocaleCookie(resolved);
    applyLocale(resolved);
    useLocaleStore.setState({ locale: resolved });
}

export function useLocale(): {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    toggleLocale: () => void;
} {
    const locale = useLocaleStore((state) => state.locale);
    const setLocale = useLocaleStore((state) => state.setLocale);
    const toggleLocale = useLocaleStore((state) => state.toggleLocale);

    return { locale, setLocale, toggleLocale };
}
