<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 7V12.75L5.2 15.8a3.25 3.25 0 0 0 4.6 4.6l4.55-4.55A3 3 0 0 0 15.25 13.7V7z'/><rect x='7' y='2.75' width='9.5' height='4.25' rx='1.75'/><path d='M6.75 15.5l3.5 3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 7h8' stroke-width='1.5'/><path d='M7.5 16.25l2 2' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 7V12.75L5.2 15.8a3.25 3.25 0 0 0 4.6 4.6l4.55-4.55A3 3 0 0 0 15.25 13.7V7z'/><rect x='7' y='2.75' width='9.5' height='4.25' rx='1.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.25 7V12.75L5.2 15.8a3.25 3.25 0 0 0 4.6 4.6l4.55-4.55A3 3 0 0 0 15.25 13.7V7z'/><rect x='7' y='2.75' width='9.5' height='4.25' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.25 7V12.75L5.2 15.8a3.25 3.25 0 0 0 4.6 4.6l4.55-4.55A3 3 0 0 0 15.25 13.7V7z'/><rect x='7' y='2.75' width='9.5' height='4.25' rx='1.75'/><path d='M6.75 15.5l3.5 3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
