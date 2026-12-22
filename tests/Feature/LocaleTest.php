<?php

use Inertia\Testing\AssertableInertia as Assert;

test('application defaults to Indonesian locale when no cookie is set', function () {
    $response = $this->get(route('home'));

    $response
        ->assertOk()
        ->assertSee('lang="id"', escape: false)
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'id')
        );
});

test('application uses English locale when locale cookie is en', function () {
    $response = $this
        ->withUnencryptedCookie('locale', 'en')
        ->get(route('home'));

    $response
        ->assertOk()
        ->assertSee('lang="en"', escape: false)
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'en')
        );
});

test('application falls back to Indonesian locale for unsupported cookie values', function () {
    $response = $this
        ->withUnencryptedCookie('locale', 'fr')
        ->get(route('home'));

    $response
        ->assertOk()
        ->assertSee('lang="id"', escape: false)
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'id')
        );
});
