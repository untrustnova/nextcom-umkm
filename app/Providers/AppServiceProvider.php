<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureAuthMailNotifications();
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }

    /**
     * Customize verification and password reset emails for Indonesian (default) and English.
     */
    protected function configureAuthMailNotifications(): void
    {
        VerifyEmail::toMailUsing(function (object $notifiable, string $url): MailMessage {
            $appName = (string) config('app.name', 'Laravel');

            if (app()->getLocale() === 'en') {
                return (new MailMessage)
                    ->subject("Verify your email address - {$appName}")
                    ->greeting('Hello!')
                    ->line('Please click the button below to verify your email address.')
                    ->action('Verify Email Address', $url)
                    ->line('If you did not create an account, no further action is required.')
                    ->salutation("Regards,\n{$appName}");
            }

            return (new MailMessage)
                ->subject("Verifikasi alamat email Anda - {$appName}")
                ->greeting('Halo!')
                ->line('Silakan klik tombol di bawah ini untuk memverifikasi alamat email Anda.')
                ->action('Verifikasi Email', $url)
                ->line('Jika Anda tidak membuat akun ini, abaikan email ini.')
                ->salutation("Salam,\n{$appName}");
        });

        ResetPassword::toMailUsing(function (object $notifiable, string $token): MailMessage {
            $appName = (string) config('app.name', 'Laravel');
            $email = method_exists($notifiable, 'getEmailForPasswordReset')
                ? $notifiable->getEmailForPasswordReset()
                : '';
            $url = url(route('password.reset', [
                'token' => $token,
                'email' => $email,
            ], false));
            $expireMinutes = (int) config('auth.passwords.'.config('auth.defaults.passwords').'.expire', 60);

            if (app()->getLocale() === 'en') {
                return (new MailMessage)
                    ->subject("Reset your password - {$appName}")
                    ->greeting('Hello!')
                    ->line('You are receiving this email because we received a password reset request for your account.')
                    ->action('Reset Password', $url)
                    ->line("This password reset link will expire in {$expireMinutes} minutes.")
                    ->line('If you did not request a password reset, no further action is required.')
                    ->salutation("Regards,\n{$appName}");
            }

            return (new MailMessage)
                ->subject("Atur ulang kata sandi - {$appName}")
                ->greeting('Halo!')
                ->line('Kami menerima permintaan untuk mengatur ulang kata sandi akun Anda.')
                ->action('Atur Ulang Kata Sandi', $url)
                ->line("Tautan ini akan kedaluwarsa dalam {$expireMinutes} menit.")
                ->line('Jika Anda tidak meminta pengaturan ulang kata sandi, abaikan email ini.')
                ->salutation("Salam,\n{$appName}");
        });
    }
}
