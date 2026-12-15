<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.81V7.9a3.65 3.65 0 0 1 3.65 -3.65h0.91M15.19 4.25h0.91a3.65 3.65 0 0 1 3.65 3.65v0.91M19.75 15.19v0.91a3.65 3.65 0 0 1 -3.65 3.65h-0.91M8.81 19.75h-0.91a3.65 3.65 0 0 1 -3.65 -3.65v-0.91'/><path d='M9.49 9.72v4.56M12 9.72v4.56M14.51 9.72v4.56'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.9' y='8.12' width='8.21' height='7.75' rx='1.82'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.95 10.18v3.65M12 10.18v3.65M14.05 10.18v3.65' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.9' y='8.12' width='8.21' height='7.75' rx='1.82'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.81V7.9a3.65 3.65 0 0 1 3.65 -3.65h0.91M15.19 4.25h0.91a3.65 3.65 0 0 1 3.65 3.65v0.91M19.75 15.19v0.91a3.65 3.65 0 0 1 -3.65 3.65h-0.91M8.81 19.75h-0.91a3.65 3.65 0 0 1 -3.65 -3.65v-0.91'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.9' y='8.12' width='8.21' height='7.75' rx='1.82'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 8.81V7.9a3.65 3.65 0 0 1 3.65 -3.65h0.91M15.19 4.25h0.91a3.65 3.65 0 0 1 3.65 3.65v0.91M19.75 15.19v0.91a3.65 3.65 0 0 1 -3.65 3.65h-0.91M8.81 19.75h-0.91a3.65 3.65 0 0 1 -3.65 -3.65v-0.91'/><path d='M9.49 9.72v4.56M12 9.72v4.56M14.51 9.72v4.56'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
