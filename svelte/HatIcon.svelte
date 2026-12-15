<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.5L7.32 6.49Q7.5 4.75 9.25 4.75L14.75 4.75Q16.5 4.75 16.68 6.49L17.5 14.5z'/><rect x='2.5' y='14.5' width='19' height='4' rx='2'/><path d='M7 11h10'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 11h11'/><path d='M2 14.5h20' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.5L7.32 6.49Q7.5 4.75 9.25 4.75L14.75 4.75Q16.5 4.75 16.68 6.49L17.5 14.5z'/><rect x='2.5' y='14.5' width='19' height='4' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 14.5L7.32 6.49Q7.5 4.75 9.25 4.75L14.75 4.75Q16.5 4.75 16.68 6.49L17.5 14.5z'/><rect x='2.5' y='14.5' width='19' height='4' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.5L7.32 6.49Q7.5 4.75 9.25 4.75L14.75 4.75Q16.5 4.75 16.68 6.49L17.5 14.5z'/><rect x='2.5' y='14.5' width='19' height='4' rx='2'/><path d='M7 11h10'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
