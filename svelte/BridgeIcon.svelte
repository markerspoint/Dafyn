<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 11.5a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1.75a1 1 0 0 1-1-1v-1.25a4.75 4.75 0 0 0-9.5 0v1.25a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1z'/><path d='M6 10.5V3.5M18 10.5V3.5M2.5 7.5c1.5 0 2.75-1.5 3.5-3.5 1.5 3.25 4 4.5 6 4.5s4.5-1.25 6-4.5c.75 2 2 3.5 3.5 3.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 11.5a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1.75a1 1 0 0 1-1-1v-1.25a4.75 4.75 0 0 0-9.5 0v1.25a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 10.5V3.5M18 10.5V3.5M2.5 7.5c1.5 0 2.75-1.5 3.5-3.5 1.5 3.25 4 4.5 6 4.5s4.5-1.25 6-4.5c.75 2 2 3.5 3.5 3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 11.5a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1.75a1 1 0 0 1-1-1v-1.25a4.75 4.75 0 0 0-9.5 0v1.25a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 11.5a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1.75a1 1 0 0 1-1-1v-1.25a4.75 4.75 0 0 0-9.5 0v1.25a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1z'/><path d='M6 10.5V3.5M18 10.5V3.5M2.5 7.5c1.5 0 2.75-1.5 3.5-3.5 1.5 3.25 4 4.5 6 4.5s4.5-1.25 6-4.5c.75 2 2 3.5 3.5 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
