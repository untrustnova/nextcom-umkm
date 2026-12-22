import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { useEffect } from 'react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { siteContent } from '@/data/site-content';
import { login } from '@/routes';
import { store } from '@/routes/register';
import { useLocale } from '@/stores/use-locale-store';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    const { locale } = useLocale();
    const copy = siteContent.auth.register;

    useEffect(() => {
        setLayoutProps({
            title: copy.title[locale],
            description: copy.description[locale],
        });
    }, [copy.description, copy.title, locale]);

    return (
        <>
            <Head title={copy.headTitle[locale]} />

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">
                                    {copy.nameLabel[locale]}
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    autoComplete="name"
                                    name="name"
                                    placeholder={copy.namePlaceholder[locale]}
                                    className="h-11"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">
                                    {copy.emailLabel[locale]}
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    name="email"
                                    placeholder={copy.emailPlaceholder[locale]}
                                    className="h-11"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">
                                    {copy.passwordLabel[locale]}
                                </Label>
                                <PasswordInput
                                    id="password"
                                    required
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder={
                                        copy.passwordPlaceholder[locale]
                                    }
                                    passwordrules={passwordRules}
                                    className="h-11"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation">
                                    {copy.confirmPasswordLabel[locale]}
                                </Label>
                                <PasswordInput
                                    id="password_confirmation"
                                    required
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder={
                                        copy.confirmPasswordPlaceholder[locale]
                                    }
                                    passwordrules={passwordRules}
                                    className="h-11"
                                />
                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 h-11 w-full text-sm font-medium"
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                {copy.submitButton[locale]}
                            </Button>
                        </div>

                        <div className="border-t border-border pt-5 text-center text-sm text-muted-foreground">
                            {copy.hasAccount[locale]}{' '}
                            <TextLink
                                href={login()}
                                className="font-medium text-foreground"
                            >
                                {copy.loginLink[locale]}
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: siteContent.auth.register.title.id,
    description: siteContent.auth.register.description.id,
};
