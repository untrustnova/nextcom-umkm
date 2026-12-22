import { Check, Copy, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildWhatsAppUrl, siteContent } from '@/data/site-content';
import { useClipboard } from '@/hooks/use-clipboard';
import { useLocale } from '@/stores/use-locale-store';

export function ContactSection() {
    const { locale } = useLocale();
    const [copiedText, copy] = useClipboard();
    const isCopied = copiedText === siteContent.contact.email;

    const whatsappUrl = buildWhatsAppUrl(
        siteContent.hero.whatsappGreeting[locale],
    );

    const hasExternalMaps = siteContent.contact.mapsUrl.startsWith('http');

    return (
        <section
            id="kontak"
            className="w-full border-t border-border/80 bg-surface py-24 sm:py-28 lg:py-32"
        >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
                <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-6">
                    <h2 className="max-w-[18ch] text-[clamp(2.125rem,3.8vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-foreground">
                        {siteContent.contactSection.heading[locale]}
                    </h2>
                    <p className="max-w-[46ch] text-base leading-[1.6] text-muted-foreground sm:text-lg">
                        {siteContent.contactSection.description[locale]}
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
                                    {
                                        siteContent.contactSection.whatsappCta[
                                            locale
                                        ]
                                    }
                                </span>
                            </a>
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            onClick={() => void copy(siteContent.contact.email)}
                            className="h-12 px-6 text-[15px] font-medium whitespace-nowrap"
                        >
                            {isCopied ? (
                                <Check
                                    className="size-4 shrink-0 text-signal"
                                    aria-hidden="true"
                                />
                            ) : (
                                <Copy
                                    className="size-4 shrink-0"
                                    aria-hidden="true"
                                />
                            )}
                            <span>
                                {isCopied
                                    ? siteContent.contactSection.copiedEmail[
                                          locale
                                      ]
                                    : siteContent.contactSection.copyEmail[
                                          locale
                                      ]}
                            </span>
                        </Button>
                    </div>
                </div>

                <dl className="flex min-w-0 flex-col justify-center divide-y divide-border lg:col-span-6">
                    <div className="flex flex-col gap-1 py-5 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <dt className="text-sm font-medium text-muted-foreground">
                            {siteContent.contactSection.phoneLabel[locale]}
                        </dt>
                        <dd className="text-base font-medium text-foreground tabular-nums sm:text-right">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline-offset-4 hover:underline"
                            >
                                {siteContent.contact.whatsappDisplay}
                            </a>
                        </dd>
                    </div>

                    <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <dt className="text-sm font-medium text-muted-foreground">
                            {siteContent.contactSection.emailLabel[locale]}
                        </dt>
                        <dd className="text-base font-medium text-foreground sm:text-right">
                            <a
                                href={`mailto:${siteContent.contact.email}`}
                                className="break-all underline-offset-4 hover:underline"
                            >
                                {siteContent.contact.email}
                            </a>
                        </dd>
                    </div>

                    <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <dt className="text-sm font-medium text-muted-foreground">
                            {siteContent.contactSection.addressLabel[locale]}
                        </dt>
                        <dd className="flex flex-col gap-2 text-base font-medium text-foreground sm:items-end sm:text-right">
                            <span>{siteContent.contact.address[locale]}</span>
                            {hasExternalMaps && (
                                <a
                                    href={siteContent.contact.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-signal underline-offset-4 hover:underline"
                                >
                                    <MapPin
                                        className="size-3.5"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        {
                                            siteContent.contactSection.mapsCta[
                                                locale
                                            ]
                                        }
                                    </span>
                                </a>
                            )}
                        </dd>
                    </div>

                    <div className="flex flex-col gap-1 py-5 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <dt className="text-sm font-medium text-muted-foreground">
                            {siteContent.contactSection.hoursLabel[locale]}
                        </dt>
                        <dd className="text-base font-medium text-foreground sm:text-right">
                            {siteContent.contact.hours[locale]}
                        </dd>
                    </div>
                </dl>
            </div>
        </section>
    );
}
