import { Form, Head, setLayoutProps } from '@inertiajs/react';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { useEffect, useMemo, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp';
import { siteContent } from '@/data/site-content';
import { OTP_MAX_LENGTH } from '@/hooks/use-two-factor-auth';
import { store } from '@/routes/two-factor/login';
import { useLocale } from '@/stores/use-locale-store';

export default function TwoFactorChallenge() {
    const { locale } = useLocale();
    const copy = siteContent.auth.twoFactor;
    const [showRecoveryInput, setShowRecoveryInput] = useState<boolean>(false);
    const [code, setCode] = useState<string>('');

    const authConfigContent = useMemo<{
        title: string;
        description: string;
        toggleText: string;
    }>(() => {
        if (showRecoveryInput) {
            return {
                title: copy.recoveryTitle[locale],
                description: copy.recoveryDescription[locale],
                toggleText: copy.recoveryToggleText[locale],
            };
        }

        return {
            title: copy.codeTitle[locale],
            description: copy.codeDescription[locale],
            toggleText: copy.codeToggleText[locale],
        };
    }, [copy, locale, showRecoveryInput]);

    useEffect(() => {
        setLayoutProps({
            title: authConfigContent.title,
            description: authConfigContent.description,
        });
    }, [authConfigContent.description, authConfigContent.title]);

    const toggleRecoveryMode = (clearErrors: () => void): void => {
        setShowRecoveryInput(!showRecoveryInput);
        clearErrors();
        setCode('');
    };

    return (
        <>
            <Head title={copy.headTitle[locale]} />

            <Form
                {...store.form()}
                className="space-y-5"
                resetOnError
                resetOnSuccess={!showRecoveryInput}
            >
                {({ errors, processing, clearErrors }) => (
                    <>
                        {showRecoveryInput ? (
                            <div className="grid gap-2">
                                <Input
                                    name="recovery_code"
                                    type="text"
                                    placeholder={
                                        copy.recoveryPlaceholder[locale]
                                    }
                                    autoFocus={showRecoveryInput}
                                    required
                                    className="h-11"
                                />
                                <InputError message={errors.recovery_code} />
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center gap-3 text-center">
                                <div className="flex w-full items-center justify-center">
                                    <InputOTP
                                        name="code"
                                        maxLength={OTP_MAX_LENGTH}
                                        value={code}
                                        onChange={(value) => setCode(value)}
                                        disabled={processing}
                                        pattern={REGEXP_ONLY_DIGITS}
                                        autoFocus
                                    >
                                        <InputOTPGroup>
                                            {Array.from(
                                                { length: OTP_MAX_LENGTH },
                                                (_, index) => (
                                                    <InputOTPSlot
                                                        key={index}
                                                        index={index}
                                                    />
                                                ),
                                            )}
                                        </InputOTPGroup>
                                    </InputOTP>
                                </div>
                                <InputError message={errors.code} />
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="h-11 w-full text-sm font-medium"
                            disabled={processing}
                        >
                            {copy.submitButton[locale]}
                        </Button>

                        <div className="border-t border-border pt-5 text-center text-sm text-muted-foreground">
                            <span>{copy.togglePrefix[locale]} </span>
                            <button
                                type="button"
                                className="cursor-pointer font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-current"
                                onClick={() => toggleRecoveryMode(clearErrors)}
                            >
                                {authConfigContent.toggleText}
                            </button>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

TwoFactorChallenge.layout = {
    title: siteContent.auth.twoFactor.codeTitle.id,
    description: siteContent.auth.twoFactor.codeDescription.id,
};
