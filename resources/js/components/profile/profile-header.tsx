import { Link, usePage } from '@inertiajs/react';
import {
    Briefcase,
    Building2,
    ChevronDown,
    HelpCircle,
    Images,
    Layers,
    LayoutDashboard,
    LayoutGrid,
    LogIn,
    Mail,
    MessageSquareQuote,
    Workflow,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { siteContent } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { dashboard, login } from '@/routes';
import { useLocale } from '@/stores/use-locale-store';

type ProfileHeaderProps = {
    onNavigate: (href: string) => void;
};

const navLinkClass =
    'group relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium whitespace-nowrap text-foreground/75 transition-colors duration-200 hover:text-foreground after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100';

export function ProfileHeader({ onNavigate }: ProfileHeaderProps) {
    const { auth } = usePage().props;
    const { locale } = useLocale();
    const [scrolled, setScrolled] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileProfileOpen, setMobileProfileOpen] = useState(false);

    const profileRef = useRef<HTMLDivElement | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 28);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            const target = event.target as Node;

            if (
                profileOpen &&
                profileRef.current &&
                !profileRef.current.contains(target)
            ) {
                setProfileOpen(false);
            }

            if (
                menuOpen &&
                menuRef.current &&
                !menuRef.current.contains(target)
            ) {
                setMenuOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setProfileOpen(false);
                setMenuOpen(false);
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuOpen, profileOpen]);

    const profileDropdownItems = [
        {
            href: '#tentang',
            label: siteContent.nav.about[locale],
            description: siteContent.nav.aboutDesc[locale],
            icon: Building2,
        },
        {
            href: '#proses',
            label: siteContent.nav.process[locale],
            description: siteContent.nav.processDesc[locale],
            icon: Workflow,
        },
        {
            href: '#testimoni',
            label: siteContent.nav.testimonials[locale],
            description: siteContent.nav.testimonialsDesc[locale],
            icon: MessageSquareQuote,
        },
        {
            href: '#faq',
            label: siteContent.nav.faq[locale],
            description: siteContent.nav.faqDesc[locale],
            icon: HelpCircle,
        },
    ];

    const handleAnchorClick = (
        event: React.MouseEvent<HTMLAnchorElement>,
        href: string,
    ) => {
        event.preventDefault();
        setProfileOpen(false);
        setMenuOpen(false);
        onNavigate(href);
    };

    const toggleProfileMenu = () => {
        setMenuOpen(false);
        setProfileOpen((prev) => !prev);
    };

    const toggleActionMenu = () => {
        setProfileOpen(false);
        setMenuOpen((prev) => !prev);
    };

    return (
        <header
            className={cn(
                'pointer-events-none fixed inset-x-0 top-0 z-40 transition-[padding] duration-300 ease-out',
                scrolled ? 'px-4 pt-3 sm:px-6' : 'px-0 pt-0',
            )}
        >
            <div
                className={cn(
                    'pointer-events-auto mx-auto flex items-center justify-between gap-4 transition-[max-width,height,padding,border-radius,background-color,border-color,box-shadow] duration-300 ease-out lg:grid lg:grid-cols-[1fr_auto_1fr]',
                    scrolled
                        ? 'h-14 max-w-5xl rounded-full border border-border/80 bg-background/88 px-5 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-6 dark:shadow-black/30'
                        : 'h-16 max-w-[1440px] rounded-none border border-transparent bg-transparent px-5 sm:px-8 lg:px-16',
                )}
            >
                <a
                    href="#beranda"
                    onClick={(event) => handleAnchorClick(event, '#beranda')}
                    className="group flex shrink-0 items-center gap-2 text-base font-semibold tracking-tight whitespace-nowrap text-foreground transition-opacity duration-150 hover:opacity-90 lg:justify-self-start"
                >
                    <Layers
                        className="size-4.5 text-foreground transition-transform duration-200 ease-out group-hover:scale-110"
                        aria-hidden="true"
                    />
                    <span>{siteContent.brand.name}</span>
                </a>

                <nav
                    aria-label="Navigasi utama"
                    className="hidden items-center gap-7 lg:flex lg:justify-self-center"
                >
                    <a
                        href="#layanan"
                        onClick={(event) =>
                            handleAnchorClick(event, '#layanan')
                        }
                        className={navLinkClass}
                    >
                        <Briefcase
                            className="size-3.5 text-foreground/55 transition-colors duration-200 group-hover:text-foreground"
                            aria-hidden="true"
                        />
                        <span>{siteContent.nav.services[locale]}</span>
                    </a>

                    <div ref={profileRef} className="relative">
                        <button
                            type="button"
                            onClick={toggleProfileMenu}
                            aria-expanded={profileOpen}
                            aria-haspopup="menu"
                            data-test="navbar-profile-dropdown"
                            className={cn(
                                navLinkClass,
                                profileOpen &&
                                    'text-foreground after:scale-x-100',
                            )}
                        >
                            <LayoutGrid
                                className={cn(
                                    'size-3.5 text-foreground/55 transition-colors duration-200 group-hover:text-foreground',
                                    profileOpen && 'text-foreground',
                                )}
                                aria-hidden="true"
                            />
                            <span>{siteContent.nav.profileMenu[locale]}</span>
                            <ChevronDown
                                className={cn(
                                    'size-3.5 transition-transform duration-200 ease-out',
                                    profileOpen && 'rotate-180',
                                )}
                                aria-hidden="true"
                            />
                        </button>

                        <AnimatePresence>
                            {profileOpen && (
                                <motion.div
                                    role="menu"
                                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                                    transition={{
                                        duration: 0.16,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="absolute top-[calc(100%+14px)] left-1/2 z-50 w-72 -translate-x-1/2 rounded-2xl border border-border bg-popover/95 p-1.5 shadow-xl shadow-black/10 backdrop-blur-xl dark:shadow-black/40"
                                >
                                    {profileDropdownItems.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <a
                                                key={item.href}
                                                role="menuitem"
                                                href={item.href}
                                                onClick={(event) =>
                                                    handleAnchorClick(
                                                        event,
                                                        item.href,
                                                    )
                                                }
                                                className="group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-accent focus-visible:bg-accent"
                                            >
                                                <Icon
                                                    className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors duration-150 group-hover/item:text-foreground"
                                                    aria-hidden="true"
                                                />
                                                <span className="flex flex-col gap-0.5">
                                                    <span className="text-sm font-medium text-foreground">
                                                        {item.label}
                                                    </span>
                                                    <span className="text-xs leading-snug text-muted-foreground">
                                                        {item.description}
                                                    </span>
                                                </span>
                                            </a>
                                        );
                                    })}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <a
                        href="#karya"
                        onClick={(event) => handleAnchorClick(event, '#karya')}
                        className={navLinkClass}
                    >
                        <Images
                            className="size-3.5 text-foreground/55 transition-colors duration-200 group-hover:text-foreground"
                            aria-hidden="true"
                        />
                        <span>{siteContent.nav.work[locale]}</span>
                    </a>

                    <a
                        href="#kontak"
                        onClick={(event) => handleAnchorClick(event, '#kontak')}
                        className={navLinkClass}
                    >
                        <Mail
                            className="size-3.5 text-foreground/55 transition-colors duration-200 group-hover:text-foreground"
                            aria-hidden="true"
                        />
                        <span>{siteContent.nav.contact[locale]}</span>
                    </a>
                </nav>

                <div ref={menuRef} className="relative lg:justify-self-end">
                    <button
                        type="button"
                        onClick={toggleActionMenu}
                        aria-expanded={menuOpen}
                        aria-haspopup="menu"
                        aria-label={
                            menuOpen
                                ? siteContent.nav.closeMenu[locale]
                                : siteContent.nav.openMenu[locale]
                        }
                        data-test="navbar-menu-toggle"
                        className="group relative flex size-10 items-center justify-center rounded-lg text-foreground/80 transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                        <span
                            className="relative flex h-3 w-5 flex-col items-center justify-between"
                            aria-hidden="true"
                        >
                            <span
                                className={cn(
                                    'block h-[1.75px] w-full origin-center rounded-full bg-current transition-transform duration-200 ease-out',
                                    menuOpen && 'translate-y-[5px] rotate-45',
                                )}
                            />
                            <span
                                className={cn(
                                    'block h-[1.75px] w-full origin-center rounded-full bg-current transition-transform duration-200 ease-out',
                                    menuOpen && '-translate-y-[5px] -rotate-45',
                                )}
                            />
                        </span>
                    </button>

                    <AnimatePresence>
                        {menuOpen && (
                            <motion.div
                                role="menu"
                                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                                transition={{
                                    duration: 0.18,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="absolute top-[calc(100%+14px)] right-0 z-50 w-72 rounded-2xl border border-border bg-popover/95 p-3 shadow-xl shadow-black/10 backdrop-blur-xl dark:shadow-black/40"
                                data-test="navbar-menu-panel"
                            >
                                <nav
                                    aria-label="Navigasi seluler"
                                    className="mb-3 flex flex-col gap-0.5 border-b border-border pb-3 lg:hidden"
                                >
                                    <a
                                        href="#layanan"
                                        onClick={(event) =>
                                            handleAnchorClick(event, '#layanan')
                                        }
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-[color,background-color,transform] duration-150 hover:translate-x-0.5 hover:bg-accent"
                                    >
                                        <Briefcase
                                            className="size-4 text-muted-foreground"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {siteContent.nav.services[locale]}
                                        </span>
                                    </a>

                                    <Collapsible
                                        open={mobileProfileOpen}
                                        onOpenChange={setMobileProfileOpen}
                                    >
                                        <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-accent">
                                            <span className="flex items-center gap-2.5">
                                                <LayoutGrid
                                                    className="size-4 text-muted-foreground"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    {
                                                        siteContent.nav
                                                            .profileMenu[locale]
                                                    }
                                                </span>
                                            </span>
                                            <ChevronDown
                                                className={cn(
                                                    'size-4 text-muted-foreground transition-transform duration-200',
                                                    mobileProfileOpen &&
                                                        'rotate-180',
                                                )}
                                                aria-hidden="true"
                                            />
                                        </CollapsibleTrigger>
                                        <CollapsibleContent className="mt-0.5 ml-3 flex flex-col gap-0.5 border-l border-border pl-2.5">
                                            {profileDropdownItems.map(
                                                (item) => {
                                                    const Icon = item.icon;

                                                    return (
                                                        <a
                                                            key={item.href}
                                                            href={item.href}
                                                            onClick={(event) =>
                                                                handleAnchorClick(
                                                                    event,
                                                                    item.href,
                                                                )
                                                            }
                                                            className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-[color,background-color,transform] duration-150 hover:translate-x-0.5 hover:bg-accent hover:text-foreground"
                                                        >
                                                            <Icon
                                                                className="size-3.5 shrink-0"
                                                                aria-hidden="true"
                                                            />
                                                            <span>
                                                                {item.label}
                                                            </span>
                                                        </a>
                                                    );
                                                },
                                            )}
                                        </CollapsibleContent>
                                    </Collapsible>

                                    <a
                                        href="#karya"
                                        onClick={(event) =>
                                            handleAnchorClick(event, '#karya')
                                        }
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-[color,background-color,transform] duration-150 hover:translate-x-0.5 hover:bg-accent"
                                    >
                                        <Images
                                            className="size-4 text-muted-foreground"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {siteContent.nav.work[locale]}
                                        </span>
                                    </a>

                                    <a
                                        href="#kontak"
                                        onClick={(event) =>
                                            handleAnchorClick(event, '#kontak')
                                        }
                                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-[color,background-color,transform] duration-150 hover:translate-x-0.5 hover:bg-accent"
                                    >
                                        <Mail
                                            className="size-4 text-muted-foreground"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {siteContent.nav.contact[locale]}
                                        </span>
                                    </a>
                                </nav>

                                <div className="flex flex-col gap-2.5 px-1">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-sm font-medium text-muted-foreground">
                                            {
                                                siteContent.nav.languageLabel[
                                                    locale
                                                ]
                                            }
                                        </span>
                                        <LanguageSwitcher />
                                    </div>

                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-sm font-medium text-muted-foreground">
                                            {siteContent.nav.themeLabel[locale]}
                                        </span>
                                        <ThemeToggle />
                                    </div>
                                </div>

                                <div className="mt-3 border-t border-border pt-3">
                                    {auth.user ? (
                                        <Button
                                            asChild
                                            className="h-10 w-full text-sm font-medium"
                                        >
                                            <Link
                                                href={dashboard()}
                                                onClick={() =>
                                                    setMenuOpen(false)
                                                }
                                            >
                                                <LayoutDashboard
                                                    className="size-4"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    {
                                                        siteContent.nav
                                                            .dashboard[locale]
                                                    }
                                                </span>
                                            </Link>
                                        </Button>
                                    ) : (
                                        <Button
                                            asChild
                                            className="h-10 w-full text-sm font-medium"
                                        >
                                            <Link
                                                href={login()}
                                                onClick={() =>
                                                    setMenuOpen(false)
                                                }
                                            >
                                                <LogIn
                                                    className="size-4"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    {
                                                        siteContent.nav.login[
                                                            locale
                                                        ]
                                                    }
                                                </span>
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
}
