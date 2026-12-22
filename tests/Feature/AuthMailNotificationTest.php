<?php

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;

test('email verification notification renders in Indonesian by default', function () {
    app()->setLocale('id');
    $user = User::factory()->unverified()->create();

    $notification = new VerifyEmail;
    $mail = $notification->toMail($user);

    expect($mail)->toBeInstanceOf(MailMessage::class);
    expect($mail->subject)->toContain('Verifikasi alamat email Anda');
    expect($mail->actionText)->toBe('Verifikasi Email');
    expect($mail->actionUrl)->toContain('/email/verify/'.$user->id.'/');
});

test('email verification notification renders in English when locale is en', function () {
    app()->setLocale('en');
    $user = User::factory()->unverified()->create();

    $notification = new VerifyEmail;
    $mail = $notification->toMail($user);

    expect($mail)->toBeInstanceOf(MailMessage::class);
    expect($mail->subject)->toContain('Verify your email address');
    expect($mail->actionText)->toBe('Verify Email Address');
    expect($mail->actionUrl)->toContain('/email/verify/'.$user->id.'/');
});

test('password reset notification renders in Indonesian by default', function () {
    app()->setLocale('id');
    $user = User::factory()->create();

    $notification = new ResetPassword('sample-token');
    $mail = $notification->toMail($user);

    expect($mail)->toBeInstanceOf(MailMessage::class);
    expect($mail->subject)->toContain('Atur ulang kata sandi');
    expect($mail->actionText)->toBe('Atur Ulang Kata Sandi');
    expect($mail->actionUrl)->toContain('/reset-password/sample-token');
});

test('password reset notification renders in English when locale is en', function () {
    app()->setLocale('en');
    $user = User::factory()->create();

    $notification = new ResetPassword('sample-token');
    $mail = $notification->toMail($user);

    expect($mail)->toBeInstanceOf(MailMessage::class);
    expect($mail->subject)->toContain('Reset your password');
    expect($mail->actionText)->toBe('Reset Password');
    expect($mail->actionUrl)->toContain('/reset-password/sample-token');
});
