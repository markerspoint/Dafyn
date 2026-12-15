<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 15.25C6 15.25 7.5 10.25 11.75 10.25c2.5 0 3.5 1 4-1.25l1-4.25C17 3.75 17.75 3.25 18.75 3.25h1a1.5 1.5 0 0 1 0 3h-.75L18.5 11.5c0 2-.5 3.75-1.75 4.75v4.25h-2.5v-3h-4.5v3h-2.5v-4.25c-1.5-.25-3-.5-4.5-1z'/><circle cx='19' cy='4.75' r='.4' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='19' cy='4.75' r='.75' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 15.25C6 15.25 7.5 10.25 11.75 10.25c2.5 0 3.5 1 4-1.25l1-4.25C17 3.75 17.75 3.25 18.75 3.25h1a1.5 1.5 0 0 1 0 3h-.75L18.5 11.5c0 2-.5 3.75-1.75 4.75v4.25h-2.5v-3h-4.5v3h-2.5v-4.25c-1.5-.25-3-.5-4.5-1z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 15.25C6 15.25 7.5 10.25 11.75 10.25c2.5 0 3.5 1 4-1.25l1-4.25C17 3.75 17.75 3.25 18.75 3.25h1a1.5 1.5 0 0 1 0 3h-.75L18.5 11.5c0 2-.5 3.75-1.75 4.75v4.25h-2.5v-3h-4.5v3h-2.5v-4.25c-1.5-.25-3-.5-4.5-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 15.25C6 15.25 7.5 10.25 11.75 10.25c2.5 0 3.5 1 4-1.25l1-4.25C17 3.75 17.75 3.25 18.75 3.25h1a1.5 1.5 0 0 1 0 3h-.75L18.5 11.5c0 2-.5 3.75-1.75 4.75v4.25h-2.5v-3h-4.5v3h-2.5v-4.25c-1.5-.25-3-.5-4.5-1z'/><circle cx='19' cy='4.75' r='.4' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
