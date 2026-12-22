import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useEffect } from 'react';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { siteContent } from '@/data/site-content';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { useLocale } from '@/stores/use-locale-store';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    const { locale } = useLocale();
    const copy = siteContent.auth.login;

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

            <PasskeyVerify
                label={copy.passkeyLabel[locale]}
                loadingLabel={copy.passkeyLoading[locale]}
                separator={copy.passkeySeparator[locale]}
            />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-5">
                            <div className="grid gap-2">
                                <Label htmlFor="email">
                                    {copy.emailLabel[locale]}
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    autoComplete="email"
                                    placeholder={copy.emailPlaceholder[locale]}
                                    className="h-11"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center justify-between gap-2">
                                    <Label htmlFor="password">
                                        {copy.passwordLabel[locale]}
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="text-sm text-muted-foreground hover:text-foreground"
                                        >
                                            {copy.forgotPassword[locale]}
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    placeholder={
                                        copy.passwordPlaceholder[locale]
                                    }
                                    className="h-11"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center gap-2.5">
                                <Checkbox id="remember" name="remember" />
                                <Label
                                    htmlFor="remember"
                                    className="cursor-pointer text-sm font-normal text-muted-foreground"
                                >
                                    {copy.rememberMe[locale]}
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-1 h-11 w-full text-sm font-medium"
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                {copy.submitButton[locale]}
                            </Button>
                        </div>

                        <div className="border-t border-border pt-5 text-center text-sm text-muted-foreground">
                            {copy.noAccount[locale]}{' '}
                            <TextLink
                                href={register()}
                                className="font-medium text-foreground"
                            >
                                {copy.registerLink[locale]}
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Login.layout = {
    title: siteContent.auth.login.title.id,
    description: siteContent.auth.login.description.id,
};
