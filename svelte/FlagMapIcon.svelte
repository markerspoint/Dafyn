<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4h10.2c.85 0 1.35.95.85 1.65L17.5 8l1.55 2.35c.5.7 0 1.65-.85 1.65H8z'/><path d='M8 19.75V3.25'/><path d='M5.75 18.55c-1.4.3-2.25.75-2.25 1.2 0 .85 2.25 1.5 4.5 1.5s4.5-.65 4.5-1.5c0-.45-.85-.9-2.25-1.2'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4h10.2c.85 0 1.35.95.85 1.65L17.5 8l1.55 2.35c.5.7 0 1.65-.85 1.65H8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 19.75V3.25'/><path d='M5.75 18.55c-1.4.3-2.25.75-2.25 1.2 0 .85 2.25 1.5 4.5 1.5s4.5-.65 4.5-1.5c0-.45-.85-.9-2.25-1.2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8 4h10.2c.85 0 1.35.95.85 1.65L17.5 8l1.55 2.35c.5.7 0 1.65-.85 1.65H8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 4h10.2c.85 0 1.35.95.85 1.65L17.5 8l1.55 2.35c.5.7 0 1.65-.85 1.65H8z'/><path d='M8 19.75V3.25'/><path d='M5.75 18.55c-1.4.3-2.25.75-2.25 1.2 0 .85 2.25 1.5 4.5 1.5s4.5-.65 4.5-1.5c0-.45-.85-.9-2.25-1.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
