import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useEffect } from 'react';
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { siteContent } from '@/data/site-content';
import { store } from '@/routes/password/confirm';
import { useLocale } from '@/stores/use-locale-store';

export default function ConfirmPassword() {
    const { locale } = useLocale();
    const copy = siteContent.auth.confirmPassword;

    useEffect(() => {
        setLayoutProps({
            title: copy.title[locale],
            description: copy.description[locale],
        });
    }, [copy.description, copy.title, locale]);

    return (
        <>
            <Head title={copy.headTitle[locale]} />

            <PasskeyVerify
                routes={{
                    options: confirmOptions(),
                    submit: confirmStore(),
                }}
                label={copy.passkeyLabel[locale]}
                loadingLabel={copy.passkeyLoading[locale]}
                separator={copy.passkeySeparator[locale]}
            />

            <Form {...store.form()} resetOnSuccess={['password']}>
                {({ processing, errors }) => (
                    <div className="space-y-5">
                        <div className="grid gap-2">
                            <Label htmlFor="password">
                                {copy.passwordLabel[locale]}
                            </Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                placeholder={copy.passwordPlaceholder[locale]}
                                autoComplete="current-password"
                                autoFocus
                                className="h-11"
                            />
                            <InputError message={errors.password} />
                        </div>

                        <Button
                            type="submit"
                            className="h-11 w-full text-sm font-medium"
                            disabled={processing}
                            data-test="confirm-password-button"
                        >
                            {processing && <Spinner />}
                            {copy.submitButton[locale]}
                        </Button>
                    </div>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = {
    title: siteContent.auth.confirmPassword.title.id,
    description: siteContent.auth.confirmPassword.description.id,
};
