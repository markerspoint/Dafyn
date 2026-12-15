<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13 9 10.25 14M13 9 9.75 8.25 7.75 10.75M13 9l2.25 3.25 3 .5M10.25 14l3.75 2.5-1 4.5M10.25 14l-2 3.75H4.5'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13.88 9.48 12.12 8.52 9.37 13.52 11.13 14.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9 10.25 14M13 9 9.75 8.25 7.75 10.75M13 9l2.25 3.25 3 .5M10.25 14l3.75 2.5-1 4.5M10.25 14l-2 3.75H4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13.88 9.48 12.12 8.52 9.37 13.52 11.13 14.48z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.25' cy='4.75' r='2.25'/><path d='M13 9 10.25 14M13 9 9.75 8.25 7.75 10.75M13 9l2.25 3.25 3 .5M10.25 14l3.75 2.5-1 4.5M10.25 14l-2 3.75H4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
