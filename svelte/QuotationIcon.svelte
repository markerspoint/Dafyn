<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 21.25H7a4 4 0 0 1-4-4V6.75a4 4 0 0 1 4-4h4.5a4 4 0 0 1 4 4v3.5'/><path d='M7 7.25h4.5M7 11h.5'/><path d='M13.5 13.25h3.75l3.25 3.5-3.25 3.5H13.5a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5z'/><circle cx='14.75' cy='16.75' r='.85' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 7.25h4.5M7 11h.5'/><circle cx='14.75' cy='16.75' r='1.1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 21.25H7a4 4 0 0 1-4-4V6.75a4 4 0 0 1 4-4h4.5a4 4 0 0 1 4 4v3.5H12a2.75 2.75 0 0 0-2.75 2.75z'/><path d='M13.5 13.25h3.75l3.25 3.5-3.25 3.5H13.5a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.25 21.25H7a4 4 0 0 1-4-4V6.75a4 4 0 0 1 4-4h4.5a4 4 0 0 1 4 4v3.5H12a2.75 2.75 0 0 0-2.75 2.75z'/><path d='M13.5 13.25h3.75l3.25 3.5-3.25 3.5H13.5a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 21.25H7a4 4 0 0 1-4-4V6.75a4 4 0 0 1 4-4h4.5a4 4 0 0 1 4 4v3.5'/><path d='M7 7.25h4.5M7 11h.5'/><path d='M13.5 13.25h3.75l3.25 3.5-3.25 3.5H13.5a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5z'/><circle cx='14.75' cy='16.75' r='.85' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
