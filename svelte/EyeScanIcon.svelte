<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.5a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/><path d='M6.25 12c1.35-2.6 3.35-3.9 5.75-3.9s4.4 1.3 5.75 3.9c-1.35 2.6-3.35 3.9-5.75 3.9S7.6 14.6 6.25 12z'/><circle cx='12' cy='12' r='1.4' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='1.75' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 12c1.35-2.6 3.35-3.9 5.75-3.9s4.4 1.3 5.75 3.9c-1.35 2.6-3.35 3.9-5.75 3.9S7.6 14.6 6.25 12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.5a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 12c1.35-2.6 3.35-3.9 5.75-3.9s4.4 1.3 5.75 3.9c-1.35 2.6-3.35 3.9-5.75 3.9S7.6 14.6 6.25 12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.5a4 4 0 0 1 4-4h1M15.5 3.5h1a4 4 0 0 1 4 4v1M20.5 15.5v1a4 4 0 0 1-4 4h-1M8.5 20.5h-1a4 4 0 0 1-4-4v-1'/><path d='M6.25 12c1.35-2.6 3.35-3.9 5.75-3.9s4.4 1.3 5.75 3.9c-1.35 2.6-3.35 3.9-5.75 3.9S7.6 14.6 6.25 12z'/><circle cx='12' cy='12' r='1.4' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
