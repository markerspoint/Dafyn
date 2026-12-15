<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 6.5V5a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5z'/><path d='M6.5 6.5h11A2.5 2.5 0 0 1 20 9v8.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a2.5 2.5 0 0 1 2.5-2.5z'/><path d='M14.81 15.38L12.00 17.00L9.19 15.38L9.19 12.12L12.00 10.50L14.81 12.12z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 6.5h18' stroke-width='1.5'/><path d='M14.81 15.38L12.00 17.00L9.19 15.38L9.19 12.12L12.00 10.50L14.81 12.12z' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 6.5V5a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5z'/><path d='M6.5 6.5h11A2.5 2.5 0 0 1 20 9v8.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a2.5 2.5 0 0 1 2.5-2.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.25 6.5V5a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5z'/><path d='M6.5 6.5h11A2.5 2.5 0 0 1 20 9v8.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a2.5 2.5 0 0 1 2.5-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 6.5V5a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5z'/><path d='M6.5 6.5h11A2.5 2.5 0 0 1 20 9v8.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a2.5 2.5 0 0 1 2.5-2.5z'/><path d='M14.81 15.38L12.00 17.00L9.19 15.38L9.19 12.12L12.00 10.50L14.81 12.12z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
