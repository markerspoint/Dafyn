<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M7 8.5v7a4.75 4.75 0 0 0 9.5 0V6.5a2.375 2.375 0 0 0-4.75 0V15'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M6.25 8.5V15.5A5.5 5.5 0 0 0 17.25 15.5V6.5A3.125 3.125 0 0 0 11 6.5V15A.75 .75 0 0 0 12.5 15V6.5A1.625 1.625 0 0 1 15.75 6.5V15.5A4 4 0 0 1 7.75 15.5V8.5A.75 .75 0 0 0 6.25 8.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path transform='rotate(45 12 12)' d='M6.25 8.5V15.5A5.5 5.5 0 0 0 17.25 15.5V6.5A3.125 3.125 0 0 0 11 6.5V15A.75 .75 0 0 0 12.5 15V6.5A1.625 1.625 0 0 1 15.75 6.5V15.5A4 4 0 0 1 7.75 15.5V8.5A.75 .75 0 0 0 6.25 8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(45 12 12)' d='M7 8.5v7a4.75 4.75 0 0 0 9.5 0V6.5a2.375 2.375 0 0 0-4.75 0V15'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
