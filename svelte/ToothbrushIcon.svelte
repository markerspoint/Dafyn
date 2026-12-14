<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 13.5h15a2.5 2.5 0 0 1 2.5 2.5v.25a1.25 1.25 0 0 1-1.25 1.25H3.75a1.75 1.75 0 0 1 0-3.5z' transform='rotate(-40 12 12)'/><path d='M14 13.5V9.25M16.5 13.5V9.25M19 13.5V9.25' transform='rotate(-40 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 13.5h15a2.5 2.5 0 0 1 2.5 2.5v.25a1.25 1.25 0 0 1-1.25 1.25H3.75a1.75 1.75 0 0 1 0-3.5z' transform='rotate(-40 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 13.5V9.25M16.5 13.5V9.25M19 13.5V9.25' transform='rotate(-40 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.75 13.5h15a2.5 2.5 0 0 1 2.5 2.5v.25a1.25 1.25 0 0 1-1.25 1.25H3.75a1.75 1.75 0 0 1 0-3.5z' transform='rotate(-40 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 13.5h15a2.5 2.5 0 0 1 2.5 2.5v.25a1.25 1.25 0 0 1-1.25 1.25H3.75a1.75 1.75 0 0 1 0-3.5z' transform='rotate(-40 12 12)'/><path d='M14 13.5V9.25M16.5 13.5V9.25M19 13.5V9.25' transform='rotate(-40 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
