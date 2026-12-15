<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 3h9.5a1 1 0 0 1 1 1.1L16.5 14.5h-9L6.25 4.1a1 1 0 0 1 1-1.1z'/><path d='M7.5 14.5h9a2.5 2.5 0 0 1 2.5 2.5v1a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18v-1a2.5 2.5 0 0 1 2.5-2.5z'/><path d='M9.75 7h2.75M10 10.25h2.5'/><circle cx='12' cy='17.5' r='.6' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 14.5h16' stroke-width='1.5'/><path d='M9.75 7h2.75M10 10.25h2.5' stroke-width='1.6'/><circle cx='12' cy='17.5' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 3h9.5a1 1 0 0 1 1 1.1L16.5 14.5h-9L6.25 4.1a1 1 0 0 1 1-1.1z'/><path d='M7.5 14.5h9a2.5 2.5 0 0 1 2.5 2.5v1a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18v-1a2.5 2.5 0 0 1 2.5-2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 3h9.5a1 1 0 0 1 1 1.1L16.5 14.5h-9L6.25 4.1a1 1 0 0 1 1-1.1z'/><path d='M7.5 14.5h9a2.5 2.5 0 0 1 2.5 2.5v1a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18v-1a2.5 2.5 0 0 1 2.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 3h9.5a1 1 0 0 1 1 1.1L16.5 14.5h-9L6.25 4.1a1 1 0 0 1 1-1.1z'/><path d='M7.5 14.5h9a2.5 2.5 0 0 1 2.5 2.5v1a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18v-1a2.5 2.5 0 0 1 2.5-2.5z'/><path d='M9.75 7h2.75M10 10.25h2.5'/><circle cx='12' cy='17.5' r='.6' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
