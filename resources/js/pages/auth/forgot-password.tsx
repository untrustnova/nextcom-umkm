import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useEffect } from 'react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { siteContent } from '@/data/site-content';
import { login } from '@/routes';
import { email } from '@/routes/password';
import { useLocale } from '@/stores/use-locale-store';

export default function ForgotPassword({ status }: { status?: string }) {
    const { locale } = useLocale();
    const copy = siteContent.auth.forgotPassword;

    useEffect(() => {
        setLayoutProps({
            title: copy.title[locale],
            description: copy.description[locale],
        });
    }, [copy.description, copy.title, locale]);

    return (
        <>
            <Head title={copy.headTitle[locale]} />

            {status && (
                <div
                    role="status"
                    className="mb-6 rounded-lg border border-border bg-surface px-4 py-3 text-center text-sm font-medium text-emerald-700 dark:text-emerald-400"
                >
                    {status}
                </div>
            )}

            <div className="space-y-6">
                <Form {...email.form()} className="space-y-5">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="email">
                                    {copy.emailLabel[locale]}
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoComplete="email"
                                    autoFocus
                                    placeholder={copy.emailPlaceholder[locale]}
                                    className="h-11"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <Button
                                type="submit"
                                className="h-11 w-full text-sm font-medium"
                                disabled={processing}
                                data-test="email-password-reset-link-button"
                            >
                                {processing && <Spinner />}
                                {copy.submitButton[locale]}
                            </Button>
                        </>
                    )}
                </Form>

                <div className="border-t border-border pt-5 text-center text-sm text-muted-foreground">
                    {copy.returnPrefix[locale]}{' '}
                    <TextLink
                        href={login()}
                        className="font-medium text-foreground"
                    >
                        {copy.loginLink[locale]}
                    </TextLink>
                </div>
            </div>
        </>
    );
}

ForgotPassword.layout = {
    title: siteContent.auth.forgotPassword.title.id,
    description: siteContent.auth.forgotPassword.description.id,
};
