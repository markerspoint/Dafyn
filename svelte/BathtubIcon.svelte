<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11.5h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z'/><path d='M5.5 11.5V6.25a2.5 2.5 0 0 1 4.75-1.1'/><path d='M7 19.5l-.75 1.25M17 19.5l.75 1.25'/><path d='M7 14.75h10'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14.75h10' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11.5h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 11.5V6.25a2.5 2.5 0 0 1 4.75-1.1'/><path d='M7 19.5l-.75 1.25M17 19.5l.75 1.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 11.5h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 11.5h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z'/><path d='M5.5 11.5V6.25a2.5 2.5 0 0 1 4.75-1.1'/><path d='M7 19.5l-.75 1.25M17 19.5l.75 1.25'/><path d='M7 14.75h10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
