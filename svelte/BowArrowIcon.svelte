<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.5C15 5 15 19 7 21.5M7 2.5v19M3 12h13.5' transform='rotate(-45 12 12)'/><path d='M16.5 8.75 21 12l-4.5 3.25z' transform='rotate(-45 12 12)'/><rect x='11.5' y='9.5' width='2.75' height='5' rx='1.375' transform='rotate(-45 12 12)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 8.75 21 12l-4.5 3.25z' transform='rotate(-45 12 12)'/><rect x='11.5' y='9.5' width='2.75' height='5' rx='1.375' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.5C15 5 15 19 7 21.5M7 2.5v19M3 12h13.5' transform='rotate(-45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.5 8.75 21 12l-4.5 3.25z' transform='rotate(-45 12 12)'/><rect x='11.5' y='9.5' width='2.75' height='5' rx='1.375' transform='rotate(-45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 2.5C15 5 15 19 7 21.5M7 2.5v19M3 12h13.5' transform='rotate(-45 12 12)'/><path d='M16.5 8.75 21 12l-4.5 3.25z' transform='rotate(-45 12 12)'/><rect x='11.5' y='9.5' width='2.75' height='5' rx='1.375' transform='rotate(-45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
