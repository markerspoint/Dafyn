<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/><path d='M2.5 8.25H6.5M2.5 15.75H6.5M15.25 8.25 21 12l-5.75 3.75'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 8.25H6.5M2.5 15.75H6.5M15.25 8.25 21 12l-5.75 3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 3.5c1.75 2.5 2.75 5.5 2.75 8.5s-1 6-2.75 8.5c-1.75-2.5-2.75-5.5-2.75-8.5s1-6 2.75-8.5z'/><path d='M2.5 8.25H6.5M2.5 15.75H6.5M15.25 8.25 21 12l-5.75 3.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
