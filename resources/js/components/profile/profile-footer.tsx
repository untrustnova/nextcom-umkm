import { Link, usePage } from '@inertiajs/react';
import {
    Briefcase,
    Building2,
    Clock,
    FileText,
    HelpCircle,
    Images,
    Layers,
    LayoutDashboard,
    Mail,
    MapPin,
    MessageCircle,
    MessageSquareQuote,
    Scale,
    ShieldCheck,
    Workflow,
} from 'lucide-react';
import { useState } from 'react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { buildWhatsAppUrl, siteContent } from '@/data/site-content';
import { dashboard, login } from '@/routes';
import { useLocale } from '@/stores/use-locale-store';

type LegalDocKey = 'privacy' | 'terms' | 'license';

type ProfileFooterProps = {
    onNavigate: (href: string) => void;
};

const footerLinkClass =
    'group relative inline-flex w-fit items-center gap-2 py-0.5 text-sm text-muted-foreground transition-[color,transform] duration-200 ease-out hover:translate-x-0.5 hover:text-foreground after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100';

export function ProfileFooter({ onNavigate }: ProfileFooterProps) {
    const { auth } = usePage().props;
    const { locale } = useLocale();
    const [activeLegal, setActiveLegal] = useState<LegalDocKey | null>(null);
    const year = new Date().getFullYear();

    const navLinks = [
        {
            href: '#layanan',
            label: siteContent.nav.services[locale],
            icon: Briefcase,
        },
        {
            href: '#tentang',
            label: siteContent.nav.about[locale],
            icon: Building2,
        },
        {
            href: '#proses',
            label: siteContent.nav.process[locale],
            icon: Workflow,
        },
        { href: '#karya', label: siteContent.nav.work[locale], icon: Images },
        {
            href: '#testimoni',
            label: siteContent.nav.testimonials[locale],
            icon: MessageSquareQuote,
        },
        {
            href: '#faq',
            label: siteContent.nav.faq[locale],
            icon: HelpCircle,
        },
        {
            href: '#kontak',
            label: siteContent.nav.contact[locale],
            icon: Mail,
        },
    ];

    const legalLinks: {
        key: LegalDocKey;
        label: string;
        icon: typeof ShieldCheck;
    }[] = [
        {
            key: 'privacy',
            label: siteContent.footer.privacyPolicy[locale],
            icon: ShieldCheck,
        },
        {
            key: 'terms',
            label: siteContent.footer.termsOfService[locale],
            icon: FileText,
        },
        {
            key: 'license',
            label: siteContent.footer.license[locale],
            icon: Scale,
        },
    ];

    const whatsappUrl = buildWhatsAppUrl(
        siteContent.hero.whatsappGreeting[locale],
    );

    const activeDoc = activeLegal
        ? siteContent.footer.legalDocs[activeLegal]
        : null;

    const handleAnchorClick = (
        event: React.MouseEvent<HTMLAnchorElement>,
        href: string,
    ) => {
        event.preventDefault();
        onNavigate(href);
    };

    return (
        <footer className="w-full border-t border-border bg-background pt-16 pb-10 sm:pt-20 sm:pb-12">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    <div className="flex flex-col items-start gap-4 sm:col-span-2 lg:col-span-4 lg:pr-8">
                        <a
                            href="#beranda"
                            onClick={(event) =>
                                handleAnchorClick(event, '#beranda')
                            }
                            className="group inline-flex w-fit items-center gap-2.5 text-2xl font-semibold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-90"
                        >
                            <Layers
                                className="size-6 text-foreground transition-transform duration-200 ease-out group-hover:scale-110"
                                aria-hidden="true"
                            />
                            <span>{siteContent.brand.name}</span>
                        </a>
                        <p className="max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
                            {siteContent.brand.tagline[locale]}
                        </p>
                        <div className="flex items-center gap-2.5 pt-2">
                            <LanguageSwitcher />
                            <ThemeToggle />
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 lg:col-span-2">
                        <h3 className="text-sm font-semibold text-foreground">
                            {siteContent.footer.navigationHeading[locale]}
                        </h3>
                        <ul className="flex flex-col gap-2.5">
                            {navLinks.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <li key={item.href}>
                                        <a
                                            href={item.href}
                                            onClick={(event) =>
                                                handleAnchorClick(
                                                    event,
                                                    item.href,
                                                )
                                            }
                                            className={footerLinkClass}
                                        >
                                            <Icon
                                                className="size-3.5 shrink-0 text-muted-foreground/75 transition-colors duration-200 group-hover:text-foreground"
                                                aria-hidden="true"
                                            />
                                            <span>{item.label}</span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 lg:col-span-3">
                        <h3 className="text-sm font-semibold text-foreground">
                            {siteContent.footer.legalHeading[locale]}
                        </h3>
                        <ul className="flex flex-col gap-2.5">
                            {legalLinks.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <li key={item.key}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActiveLegal(item.key)
                                            }
                                            className={footerLinkClass}
                                            data-test={`footer-legal-${item.key}`}
                                        >
                                            <Icon
                                                className="size-3.5 shrink-0 text-muted-foreground/75 transition-colors duration-200 group-hover:text-foreground"
                                                aria-hidden="true"
                                            />
                                            <span>{item.label}</span>
                                        </button>
                                    </li>
                                );
                            })}
                            <li>
                                <Link
                                    href={auth.user ? dashboard() : login()}
                                    className={footerLinkClass}
                                >
                                    <LayoutDashboard
                                        className="size-3.5 shrink-0 text-muted-foreground/75 transition-colors duration-200 group-hover:text-foreground"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        {siteContent.footer.manageSite[locale]}
                                    </span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-3">
                        <h3 className="text-sm font-semibold text-foreground">
                            {siteContent.footer.contactHeading[locale]}
                        </h3>
                        <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
                            <li>
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={footerLinkClass}
                                >
                                    <MessageCircle
                                        className="size-3.5 shrink-0 text-muted-foreground/75 transition-colors duration-200 group-hover:text-foreground"
                                        aria-hidden="true"
                                    />
                                    <span className="tabular-nums">
                                        {siteContent.contact.whatsappDisplay}
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${siteContent.contact.email}`}
                                    className={footerLinkClass}
                                >
                                    <Mail
                                        className="size-3.5 shrink-0 text-muted-foreground/75 transition-colors duration-200 group-hover:text-foreground"
                                        aria-hidden="true"
                                    />
                                    <span className="break-all">
                                        {siteContent.contact.email}
                                    </span>
                                </a>
                            </li>
                            <li className="flex items-start gap-2 pt-0.5 leading-relaxed">
                                <MapPin
                                    className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/75"
                                    aria-hidden="true"
                                />
                                <span>
                                    {siteContent.contact.address[locale]}
                                </span>
                            </li>
                            <li className="flex items-start gap-2 leading-relaxed">
                                <Clock
                                    className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/75"
                                    aria-hidden="true"
                                />
                                <span>{siteContent.contact.hours[locale]}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 flex flex-col justify-between gap-2 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center">
                    <p>
                        © {year} {siteContent.brand.copyrightHolder}.{' '}
                        {siteContent.footer.allRightsReserved}
                    </p>
                    <p>{siteContent.footer.templateCredit[locale]}</p>
                </div>
            </div>

            <Dialog
                open={activeDoc !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setActiveLegal(null);
                    }
                }}
            >
                <DialogContent className="max-h-[88dvh] overflow-y-auto p-6 sm:max-w-xl sm:p-8">
                    {activeDoc && (
                        <>
                            <DialogHeader className="gap-2 pr-6 text-left">
                                <DialogTitle className="text-2xl leading-tight font-semibold text-foreground">
                                    {activeDoc.title[locale]}
                                </DialogTitle>
                                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                                    {
                                        siteContent.footer.legalUpdatedLabel[
                                            locale
                                        ]
                                    }
                                    : {activeDoc.updatedAt}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="mt-2 flex flex-col gap-5 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                                <p className="text-foreground">
                                    {activeDoc.intro[locale]}
                                </p>

                                {activeDoc.sections.map((section) => (
                                    <div
                                        key={section.heading.en}
                                        className="flex flex-col gap-1.5"
                                    >
                                        <h4 className="text-base font-semibold text-foreground">
                                            {section.heading[locale]}
                                        </h4>
                                        <p>{section.body[locale]}</p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </footer>
    );
}
