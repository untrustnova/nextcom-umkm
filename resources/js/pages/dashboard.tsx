import { Head, Link } from '@inertiajs/react';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { siteContent } from '@/data/site-content';
import { dashboard, home } from '@/routes';
import { edit as editHero } from '@/routes/hero';
import { useLocale } from '@/stores/use-locale-store';
import type { HeroSettingData } from '@/types/hero';

type DashboardProps = {
    hero: HeroSettingData;
};

export default function Dashboard({ hero }: DashboardProps) {
    const { locale } = useLocale();

    const localizedAlt =
        locale === 'en'
            ? hero.altEn || hero.altId || siteContent.hero.defaultAlt.en
            : hero.altId || hero.altEn || siteContent.hero.defaultAlt.id;

    const formattedUpdatedAt = hero.updatedAt
        ? new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'id-ID', {
              dateStyle: 'medium',
              timeStyle: 'short',
          }).format(new Date(hero.updatedAt))
        : null;

    return (
        <>
            <Head title={siteContent.admin.dashboardTitle[locale]} />

            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        {siteContent.admin.dashboardTitle[locale]}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {siteContent.admin.dashboardSubtitle[locale]}
                    </p>
                </div>

                <Card className="max-w-3xl overflow-hidden border-border">
                    <div className="grid grid-cols-1 md:grid-cols-12">
                        <div className="bg-surface md:col-span-5">
                            <img
                                src={hero.imageUrl}
                                alt={localizedAlt}
                                width={640}
                                height={480}
                                className="aspect-[4/3] size-full object-cover md:aspect-auto md:h-full"
                            />
                        </div>
                        <div className="flex flex-col justify-between md:col-span-7">
                            <CardHeader className="gap-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <CardTitle className="text-lg">
                                        {
                                            siteContent.admin.heroCardTitle[
                                                locale
                                            ]
                                        }
                                    </CardTitle>
                                    <Badge
                                        variant={
                                            hero.isCustom
                                                ? 'default'
                                                : 'secondary'
                                        }
                                    >
                                        {hero.isCustom
                                            ? siteContent.admin
                                                  .heroStatusCustom[locale]
                                            : siteContent.admin
                                                  .heroStatusDefault[locale]}
                                    </Badge>
                                </div>
                                <CardDescription className="text-sm leading-relaxed">
                                    {
                                        siteContent.admin.heroCardDescription[
                                            locale
                                        ]
                                    }
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="pt-0">
                                <p className="text-xs text-muted-foreground">
                                    {siteContent.admin.lastUpdatedLabel[locale]}
                                    :{' '}
                                    <span className="font-medium text-foreground">
                                        {formattedUpdatedAt
                                            ? hero.updatedByName
                                                ? `${formattedUpdatedAt} (${hero.updatedByName})`
                                                : formattedUpdatedAt
                                            : siteContent.admin.notUpdatedYet[
                                                  locale
                                              ]}
                                    </span>
                                </p>
                            </CardContent>

                            <CardFooter className="flex flex-wrap gap-2.5 border-t border-border/70 pt-4">
                                <Button asChild size="sm">
                                    <Link href={editHero()}>
                                        <ImageIcon
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {
                                                siteContent.admin
                                                    .heroManageButton[locale]
                                            }
                                        </span>
                                    </Link>
                                </Button>
                                <Button asChild size="sm" variant="outline">
                                    <Link href={home()}>
                                        <ExternalLink
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {
                                                siteContent.admin
                                                    .viewPublicSite[locale]
                                            }
                                        </span>
                                    </Link>
                                </Button>
                            </CardFooter>
                        </div>
                    </div>
                </Card>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
