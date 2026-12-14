<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3C16.25 6 16.25 18 7.75 21 13.75 17 13.75 7 7.75 3z' transform='rotate(-45 12 12)'/><path d='M16.5 9 20.5 12l-4 3z' transform='rotate(-45 12 12)'/><path d='M7.75 3v18M3.5 12h13.25' transform='rotate(-45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3C16.25 6 16.25 18 7.75 21 13.75 17 13.75 7 7.75 3z' transform='rotate(-45 12 12)'/><path d='M16.5 9 20.5 12l-4 3z' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3v18M3.5 12h13.25' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M7.75 3C16.25 6 16.25 18 7.75 21 13.75 17 13.75 7 7.75 3z' transform='rotate(-45 12 12)'/><path d='M16.5 9 20.5 12l-4 3z' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 3C16.25 6 16.25 18 7.75 21 13.75 17 13.75 7 7.75 3z' transform='rotate(-45 12 12)'/><path d='M16.5 9 20.5 12l-4 3z' transform='rotate(-45 12 12)'/><path d='M7.75 3v18M3.5 12h13.25' transform='rotate(-45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
