<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.94 0.56C16.94 3.06 16.94 17.06 8.94 19.56M8.94 0.56v19M4.94 10.06h13.5' transform='rotate(-45 13.94 10.06)'/><path d='M18.44 6.81 22.94 10.06l-4.5 3.25z' transform='rotate(-45 13.94 10.06)'/><rect x='13.44' y='7.56' width='2.75' height='5' rx='1.38' transform='rotate(-45 13.94 10.06)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.44 6.81 22.94 10.06l-4.5 3.25z' transform='rotate(-45 13.94 10.06)'/><rect x='13.44' y='7.56' width='2.75' height='5' rx='1.38' transform='rotate(-45 13.94 10.06)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.94 0.56C16.94 3.06 16.94 17.06 8.94 19.56M8.94 0.56v19M4.94 10.06h13.5' transform='rotate(-45 13.94 10.06)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.44 6.81 22.94 10.06l-4.5 3.25z' transform='rotate(-45 13.94 10.06)'/><rect x='13.44' y='7.56' width='2.75' height='5' rx='1.38' transform='rotate(-45 13.94 10.06)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.94 0.56C16.94 3.06 16.94 17.06 8.94 19.56M8.94 0.56v19M4.94 10.06h13.5' transform='rotate(-45 13.94 10.06)'/><path d='M18.44 6.81 22.94 10.06l-4.5 3.25z' transform='rotate(-45 13.94 10.06)'/><rect x='13.44' y='7.56' width='2.75' height='5' rx='1.38' transform='rotate(-45 13.94 10.06)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
