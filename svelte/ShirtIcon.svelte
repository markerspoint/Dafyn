<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 3.5 3.25 6.25a1 1 0 0 0-.45 1.3l1.6 3.3a1 1 0 0 0 1.3.45L7 10.6v8.9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8.9l1.3.65a1 1 0 0 0 1.3-.45l1.6-3.3a1 1 0 0 0-.45-1.3L15 3.5c-.5 1.25-1.6 2-3 2s-2.5-.75-3-2z'/><path d='M7 8v2.6M17 8v2.6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 7.5v3.5M17 7.5v3.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 3.5 3.25 6.25a1 1 0 0 0-.45 1.3l1.6 3.3a1 1 0 0 0 1.3.45L7 10.6v8.9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8.9l1.3.65a1 1 0 0 0 1.3-.45l1.6-3.3a1 1 0 0 0-.45-1.3L15 3.5c-.5 1.25-1.6 2-3 2s-2.5-.75-3-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9 3.5 3.25 6.25a1 1 0 0 0-.45 1.3l1.6 3.3a1 1 0 0 0 1.3.45L7 10.6v8.9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8.9l1.3.65a1 1 0 0 0 1.3-.45l1.6-3.3a1 1 0 0 0-.45-1.3L15 3.5c-.5 1.25-1.6 2-3 2s-2.5-.75-3-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 3.5 3.25 6.25a1 1 0 0 0-.45 1.3l1.6 3.3a1 1 0 0 0 1.3.45L7 10.6v8.9a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8.9l1.3.65a1 1 0 0 0 1.3-.45l1.6-3.3a1 1 0 0 0-.45-1.3L15 3.5c-.5 1.25-1.6 2-3 2s-2.5-.75-3-2z'/><path d='M7 8v2.6M17 8v2.6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
