<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 2.75h4v4.5c0 .75.4 1.4 1 1.85a5 5 0 0 1 2.25 4.15V18a2.5 2.5 0 0 1-2.5 2.5h-5.5A2.5 2.5 0 0 1 6.75 18v-4.75A5 5 0 0 1 9 9.1c.6-.45 1-1.1 1-1.85z'/><path d='M7 13.5h10M7 17h10'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 13.5h12M6 17h12' stroke-width='1.5'/><path d='M10 5.25h4' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 2.75h4v4.5c0 .75.4 1.4 1 1.85a5 5 0 0 1 2.25 4.15V18a2.5 2.5 0 0 1-2.5 2.5h-5.5A2.5 2.5 0 0 1 6.75 18v-4.75A5 5 0 0 1 9 9.1c.6-.45 1-1.1 1-1.85z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 2.75h4v4.5c0 .75.4 1.4 1 1.85a5 5 0 0 1 2.25 4.15V18a2.5 2.5 0 0 1-2.5 2.5h-5.5A2.5 2.5 0 0 1 6.75 18v-4.75A5 5 0 0 1 9 9.1c.6-.45 1-1.1 1-1.85z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 2.75h4v4.5c0 .75.4 1.4 1 1.85a5 5 0 0 1 2.25 4.15V18a2.5 2.5 0 0 1-2.5 2.5h-5.5A2.5 2.5 0 0 1 6.75 18v-4.75A5 5 0 0 1 9 9.1c.6-.45 1-1.1 1-1.85z'/><path d='M7 13.5h10M7 17h10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
