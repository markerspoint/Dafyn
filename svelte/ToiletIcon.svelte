<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='7' height='8.75' rx='2'/><path d='M4 11.5h15.5a.75.75 0 0 1 .75.75 6.25 6.25 0 0 1-6.25 6.25H8.5A4.5 4.5 0 0 1 4 14z'/><path d='M8.5 18.5 8 20.5h7l-.5-2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.5h8' stroke-width='1.5'/><path d='M7 6h1' stroke-width='1.8'/><path d='M8 18.5h7' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='7' height='8.75' rx='2'/><path d='M4 11.5h15.5a.75.75 0 0 1 .75.75 6.25 6.25 0 0 1-6.25 6.25H8.5A4.5 4.5 0 0 1 4 14z'/><path d='M8.5 18.5 8 20.5h7l-.5-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='4' y='2.75' width='7' height='8.75' rx='2'/><path d='M4 11.5h15.5a.75.75 0 0 1 .75.75 6.25 6.25 0 0 1-6.25 6.25H8.5A4.5 4.5 0 0 1 4 14z'/><path d='M8.5 18.5 8 20.5h7l-.5-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4' y='2.75' width='7' height='8.75' rx='2'/><path d='M4 11.5h15.5a.75.75 0 0 1 .75.75 6.25 6.25 0 0 1-6.25 6.25H8.5A4.5 4.5 0 0 1 4 14z'/><path d='M8.5 18.5 8 20.5h7l-.5-2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
