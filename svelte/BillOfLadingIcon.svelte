<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/><path d='M14 3v3.5a2 2 0 0 0 2 2h3.5'/><path d='M8 8h3M8 11.25h5'/><path d='M8 14.75h8l-1.2 2.5H9.2z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3v3.5a2 2 0 0 0 2 2h3.5' stroke-width='1.6'/><path d='M8 8h3M8 11.25h5'/><path d='M8 14.75h8l-1.2 2.5H9.2z' fill='black' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14 3H8a3.5 3.5 0 0 0-3.5 3.5v11A3.5 3.5 0 0 0 8 21h8a3.5 3.5 0 0 0 3.5-3.5V8.5z'/><path d='M14 3v3.5a2 2 0 0 0 2 2h3.5'/><path d='M8 8h3M8 11.25h5'/><path d='M8 14.75h8l-1.2 2.5H9.2z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
