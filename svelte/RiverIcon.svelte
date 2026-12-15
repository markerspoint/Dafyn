<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.5C4 7 11 9.5 8.5 14 7 16.75 7.5 19.5 9 21.5'/><path d='M13.5 2.5C11 7 18 9.5 15.5 14 14 16.75 14.5 19.5 16 21.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.5C4 7 11 9.5 8.5 14 7 16.75 7.5 19.5 9 21.5L16 21.5C14.5 19.5 14 16.75 15.5 14 18 9.5 11 7 13.5 2.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 2.5C4 7 11 9.5 8.5 14 7 16.75 7.5 19.5 9 21.5L16 21.5C14.5 19.5 14 16.75 15.5 14 18 9.5 11 7 13.5 2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 2.5C4 7 11 9.5 8.5 14 7 16.75 7.5 19.5 9 21.5'/><path d='M13.5 2.5C11 7 18 9.5 15.5 14 14 16.75 14.5 19.5 16 21.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
