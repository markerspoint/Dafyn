<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.5H19.75a1.25 1.25 0 0 1 0 2.5H10.5V19a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V10H4.25a1.25 1.25 0 0 1 0-2.5z'/><path d='M3 10v2a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1V10'/><path d='M17.5 10v4.5M17.5 14.5v1.75a1.75 1.75 0 1 1-3.5 0'/><path d='M3.5 7.5l5-4.5 11.25 4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.5H19.75a1.25 1.25 0 0 1 0 2.5H10.5V19a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V10H4.25a1.25 1.25 0 0 1 0-2.5z'/><rect x='3' y='10' width='3.5' height='3' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 10v4.5M17.5 14.5v1.75a1.75 1.75 0 1 1-3.5 0'/><path d='M3.5 7.5l5-4.5 11.25 4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M4.25 7.5H19.75a1.25 1.25 0 0 1 0 2.5H10.5V19a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V10H4.25a1.25 1.25 0 0 1 0-2.5z'/><rect x='3' y='10' width='3.5' height='3' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 7.5H19.75a1.25 1.25 0 0 1 0 2.5H10.5V19a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V10H4.25a1.25 1.25 0 0 1 0-2.5z'/><path d='M3 10v2a1 1 0 0 0 1 1h1.5a1 1 0 0 0 1-1V10'/><path d='M17.5 10v4.5M17.5 14.5v1.75a1.75 1.75 0 1 1-3.5 0'/><path d='M3.5 7.5l5-4.5 11.25 4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
