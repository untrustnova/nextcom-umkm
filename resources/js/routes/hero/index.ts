import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/dashboard/hero',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\HeroSettingController::edit
* @see app/Http/Controllers/HeroSettingController.php:18
* @route '/dashboard/hero'
*/
editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

/**
* @see \App\Http\Controllers\HeroSettingController::update
* @see app/Http/Controllers/HeroSettingController.php:28
* @route '/dashboard/hero'
*/
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/dashboard/hero',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\HeroSettingController::update
* @see app/Http/Controllers/HeroSettingController.php:28
* @route '/dashboard/hero'
*/
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HeroSettingController::update
* @see app/Http/Controllers/HeroSettingController.php:28
* @route '/dashboard/hero'
*/
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\HeroSettingController::update
* @see app/Http/Controllers/HeroSettingController.php:28
* @route '/dashboard/hero'
*/
const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\HeroSettingController::update
* @see app/Http/Controllers/HeroSettingController.php:28
* @route '/dashboard/hero'
*/
updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(options),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\HeroSettingController::destroy
* @see app/Http/Controllers/HeroSettingController.php:68
* @route '/dashboard/hero'
*/
export const destroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/dashboard/hero',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\HeroSettingController::destroy
* @see app/Http/Controllers/HeroSettingController.php:68
* @route '/dashboard/hero'
*/
destroy.url = (options?: RouteQueryOptions) => {
    return destroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\HeroSettingController::destroy
* @see app/Http/Controllers/HeroSettingController.php:68
* @route '/dashboard/hero'
*/
destroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\HeroSettingController::destroy
* @see app/Http/Controllers/HeroSettingController.php:68
* @route '/dashboard/hero'
*/
const destroyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\HeroSettingController::destroy
* @see app/Http/Controllers/HeroSettingController.php:68
* @route '/dashboard/hero'
*/
destroyForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const hero = {
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
}

export default hero