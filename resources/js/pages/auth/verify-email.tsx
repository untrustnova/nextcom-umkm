import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useEffect } from 'react';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { siteContent } from '@/data/site-content';
import { logout } from '@/routes';
import { send } from '@/routes/verification';
import { useLocale } from '@/stores/use-locale-store';

export default function VerifyEmail({ status }: { status?: string }) {
    const { locale } = useLocale();
    const copy = siteContent.auth.verifyEmail;

    useEffect(() => {
        setLayoutProps({
            title: copy.title[locale],
            description: copy.description[locale],
        });
    }, [copy.description, copy.title, locale]);

    return (
        <>
            <Head title={copy.headTitle[locale]} />

            {status === 'verification-link-sent' && (
                <div
                    role="status"
                    className="mb-6 rounded-lg border border-border bg-surface px-4 py-3 text-center text-sm font-medium text-emerald-700 dark:text-emerald-400"
                >
                    {copy.sentMessage[locale]}
                </div>
            )}

            <Form {...send.form()} className="space-y-5">
                {({ processing }) => (
                    <>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="h-11 w-full text-sm font-medium"
                        >
                            {processing && <Spinner />}
                            {copy.resendButton[locale]}
                        </Button>

                        <div className="border-t border-border pt-5 text-center">
                            <TextLink
                                href={logout()}
                                as="button"
                                className="text-sm text-muted-foreground hover:text-foreground"
                            >
                                {copy.logoutButton[locale]}
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

VerifyEmail.layout = {
    title: siteContent.auth.verifyEmail.title.id,
    description: siteContent.auth.verifyEmail.description.id,
};
