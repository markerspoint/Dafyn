<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11c0-2.5 2.25-4.5 5.25-4.5h9a3.25 3.25 0 0 1 3.25 3.25V11a1.5 1.5 0 0 1-1.5 1.5H4.75A1.5 1.5 0 0 1 3.25 11z'/><rect x='4.5' y='12.5' width='15' height='7' rx='3.5'/><path d='M10.5 7.5l-1.25 3M14.75 7.5l-1.25 3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 12.5h18' stroke-width='1.5'/><path d='M10.5 7.5l-1.25 3M14.75 7.5l-1.25 3' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11c0-2.5 2.25-4.5 5.25-4.5h9a3.25 3.25 0 0 1 3.25 3.25V11a1.5 1.5 0 0 1-1.5 1.5H4.75A1.5 1.5 0 0 1 3.25 11z'/><rect x='4.5' y='12.5' width='15' height='7' rx='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.25 11c0-2.5 2.25-4.5 5.25-4.5h9a3.25 3.25 0 0 1 3.25 3.25V11a1.5 1.5 0 0 1-1.5 1.5H4.75A1.5 1.5 0 0 1 3.25 11z'/><rect x='4.5' y='12.5' width='15' height='7' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 11c0-2.5 2.25-4.5 5.25-4.5h9a3.25 3.25 0 0 1 3.25 3.25V11a1.5 1.5 0 0 1-1.5 1.5H4.75A1.5 1.5 0 0 1 3.25 11z'/><rect x='4.5' y='12.5' width='15' height='7' rx='3.5'/><path d='M10.5 7.5l-1.25 3M14.75 7.5l-1.25 3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
