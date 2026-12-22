import { Head, Link, router, useForm } from '@inertiajs/react';
import { ExternalLink, RotateCcw, Trash2, UploadCloud, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { siteContent } from '@/data/site-content';
import { cn } from '@/lib/utils';
import { home } from '@/routes';
import {
    destroy as destroyHero,
    edit as editHero,
    update as updateHero,
} from '@/routes/hero';
import { useLocale } from '@/stores/use-locale-store';
import type { HeroSettingData } from '@/types/hero';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_BYTES = 4 * 1024 * 1024;

type HeroSettingsEditProps = {
    hero: HeroSettingData;
};

type HeroFormData = {
    image: File | null;
    alt_id: string;
    alt_en: string;
};

export default function HeroSettingsEdit({ hero }: HeroSettingsEditProps) {
    const { locale } = useLocale();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [clientError, setClientError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [resetDialogOpen, setResetDialogOpen] = useState(false);
    const [isResetting, setIsResetting] = useState(false);

    const { data, setData, post, processing, progress, errors, clearErrors } =
        useForm<HeroFormData>({
            image: null,
            alt_id: hero.altId ?? '',
            alt_en: hero.altEn ?? '',
        });

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const applySelectedFile = (file: File | undefined) => {
        if (!file) {
            return;
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
            setClientError(siteContent.admin.invalidFileType[locale]);
            return;
        }

        if (file.size > MAX_FILE_BYTES) {
            setClientError(siteContent.admin.fileTooLarge[locale]);
            return;
        }

        setClientError(null);
        clearErrors('image');

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setPreviewUrl(URL.createObjectURL(file));
        setData('image', file);
    };

    const clearSelectedFile = () => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setPreviewUrl(null);
        setClientError(null);
        setData('image', null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        post(updateHero.url(), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                clearSelectedFile();
            },
        });
    };

    const handleResetConfirm = () => {
        setIsResetting(true);

        router.delete(destroyHero.url(), {
            preserveScroll: true,
            onSuccess: () => {
                clearSelectedFile();
                setData({
                    image: null,
                    alt_id: '',
                    alt_en: '',
                });
                setResetDialogOpen(false);
            },
            onFinish: () => {
                setIsResetting(false);
            },
        });
    };

    const activePreviewUrl = previewUrl ?? hero.imageUrl;
    const activePreviewAlt =
        locale === 'en'
            ? data.alt_en || data.alt_id || siteContent.hero.defaultAlt.en
            : data.alt_id || data.alt_en || siteContent.hero.defaultAlt.id;

    const formattedUpdatedAt = hero.updatedAt
        ? new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'id-ID', {
              dateStyle: 'medium',
              timeStyle: 'short',
          }).format(new Date(hero.updatedAt))
        : null;

    const canReset =
        hero.isCustom || Boolean(hero.altId) || Boolean(hero.altEn);

    return (
        <>
            <Head title={siteContent.admin.heroPageTitle[locale]} />

            <div className="flex flex-1 flex-col gap-8 p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <Heading
                        title={siteContent.admin.heroPageHeading[locale]}
                        description={
                            siteContent.admin.heroPageDescription[locale]
                        }
                    />
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="w-fit shrink-0"
                    >
                        <Link href={home()}>
                            <ExternalLink
                                className="size-4"
                                aria-hidden="true"
                            />
                            <span>
                                {siteContent.admin.viewPublicSite[locale]}
                            </span>
                        </Link>
                    </Button>
                </div>

                <div className="grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-medium text-foreground">
                                {siteContent.admin.previewLabel[locale]}
                            </span>
                            {previewUrl ? (
                                <Badge variant="default">
                                    {
                                        siteContent.admin.unsavedPreviewBadge[
                                            locale
                                        ]
                                    }
                                </Badge>
                            ) : (
                                <Badge
                                    variant={
                                        hero.isCustom ? 'default' : 'secondary'
                                    }
                                >
                                    {hero.isCustom
                                        ? siteContent.admin.heroStatusCustom[
                                              locale
                                          ]
                                        : siteContent.admin.heroStatusDefault[
                                              locale
                                          ]}
                                </Badge>
                            )}
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                            <img
                                src={activePreviewUrl}
                                alt={activePreviewAlt}
                                width={1280}
                                height={960}
                                className="aspect-[4/3] w-full object-cover"
                            />
                        </div>

                        <div className="flex flex-col justify-between gap-1 text-xs text-muted-foreground sm:flex-row sm:items-center">
                            <span>{siteContent.admin.previewHint[locale]}</span>
                            <span>
                                {siteContent.admin.lastUpdatedLabel[locale]}:{' '}
                                {formattedUpdatedAt ??
                                    siteContent.admin.notUpdatedYet[locale]}
                            </span>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="flex min-w-0 flex-col gap-6 lg:col-span-6"
                    >
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="hero-image-input">
                                {siteContent.admin.fileLabel[locale]}
                            </Label>

                            <div
                                role="button"
                                tabIndex={0}
                                onClick={() => fileInputRef.current?.click()}
                                onKeyDown={(event) => {
                                    if (
                                        event.key === 'Enter' ||
                                        event.key === ' '
                                    ) {
                                        event.preventDefault();
                                        fileInputRef.current?.click();
                                    }
                                }}
                                onDragOver={(event) => {
                                    event.preventDefault();
                                    setIsDragging(true);
                                }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={(event) => {
                                    event.preventDefault();
                                    setIsDragging(false);
                                    applySelectedFile(
                                        event.dataTransfer.files?.[0],
                                    );
                                }}
                                className={cn(
                                    'flex min-h-36 flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed px-6 py-8 text-center transition-colors duration-150',
                                    isDragging
                                        ? 'border-signal bg-accent'
                                        : 'border-input bg-surface hover:border-foreground/40 hover:bg-accent/60',
                                )}
                            >
                                <UploadCloud
                                    className="size-7 text-muted-foreground"
                                    aria-hidden="true"
                                />
                                <p className="text-sm font-medium text-foreground">
                                    {data.image
                                        ? data.image.name
                                        : siteContent.admin.dropzonePrompt[
                                              locale
                                          ]}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {data.image
                                        ? siteContent.admin.dropzoneChange[
                                              locale
                                          ]
                                        : siteContent.admin.fileHelper[locale]}
                                </p>
                            </div>

                            <input
                                ref={fileInputRef}
                                id="hero-image-input"
                                type="file"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                className="sr-only"
                                onChange={(event) =>
                                    applySelectedFile(event.target.files?.[0])
                                }
                            />

                            {data.image && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearSelectedFile}
                                    className="w-fit text-muted-foreground"
                                >
                                    <X
                                        className="size-3.5"
                                        aria-hidden="true"
                                    />
                                    <span>
                                        {
                                            siteContent.admin.clearSelection[
                                                locale
                                            ]
                                        }
                                    </span>
                                </Button>
                            )}

                            <InputError message={clientError ?? errors.image} />
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="alt_id">
                                {siteContent.admin.altIdLabel[locale]}
                            </Label>
                            <Input
                                id="alt_id"
                                name="alt_id"
                                type="text"
                                maxLength={160}
                                value={data.alt_id}
                                onChange={(event) =>
                                    setData('alt_id', event.target.value)
                                }
                                placeholder={
                                    siteContent.admin.altIdPlaceholder[locale]
                                }
                            />
                            <InputError message={errors.alt_id} />
                        </div>

                        <div className="flex flex-col gap-2">
                            <Label htmlFor="alt_en">
                                {siteContent.admin.altEnLabel[locale]}
                            </Label>
                            <Input
                                id="alt_en"
                                name="alt_en"
                                type="text"
                                maxLength={160}
                                value={data.alt_en}
                                onChange={(event) =>
                                    setData('alt_en', event.target.value)
                                }
                                placeholder={
                                    siteContent.admin.altEnPlaceholder[locale]
                                }
                            />
                            <InputError message={errors.alt_en} />
                        </div>

                        {progress && (
                            <div className="flex flex-col gap-1.5">
                                <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                                    <div
                                        className="h-full w-full origin-left bg-signal transition-transform duration-150"
                                        style={{
                                            transform: `scaleX(${(progress.percentage ?? 0) / 100})`,
                                        }}
                                    />
                                </div>
                                <span className="text-xs text-muted-foreground tabular-nums">
                                    {progress.percentage ?? 0}%
                                </span>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                            <Button
                                type="submit"
                                disabled={processing || Boolean(clientError)}
                                className="h-10 px-5"
                            >
                                {processing && <Spinner />}
                                <span>
                                    {processing
                                        ? siteContent.admin.savingButton[locale]
                                        : siteContent.admin.saveButton[locale]}
                                </span>
                            </Button>

                            <Dialog
                                open={resetDialogOpen}
                                onOpenChange={setResetDialogOpen}
                            >
                                <DialogTrigger asChild>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        disabled={!canReset || processing}
                                        className="h-10 px-4"
                                    >
                                        <RotateCcw
                                            className="size-4"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            {
                                                siteContent.admin.resetButton[
                                                    locale
                                                ]
                                            }
                                        </span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-md">
                                    <DialogHeader className="text-left">
                                        <DialogTitle>
                                            {
                                                siteContent.admin
                                                    .resetConfirmTitle[locale]
                                            }
                                        </DialogTitle>
                                        <DialogDescription className="leading-relaxed">
                                            {
                                                siteContent.admin
                                                    .resetConfirmDescription[
                                                    locale
                                                ]
                                            }
                                        </DialogDescription>
                                    </DialogHeader>
                                    <DialogFooter className="mt-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            disabled={isResetting}
                                            onClick={() =>
                                                setResetDialogOpen(false)
                                            }
                                        >
                                            {
                                                siteContent.admin.cancelButton[
                                                    locale
                                                ]
                                            }
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            disabled={isResetting}
                                            onClick={handleResetConfirm}
                                        >
                                            {isResetting ? (
                                                <Spinner />
                                            ) : (
                                                <Trash2
                                                    className="size-4"
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <span>
                                                {
                                                    siteContent.admin
                                                        .confirmResetButton[
                                                        locale
                                                    ]
                                                }
                                            </span>
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

HeroSettingsEdit.layout = {
    breadcrumbs: [
        {
            title: 'Foto Hero',
            href: editHero(),
        },
    ],
};
