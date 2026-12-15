<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4.75 8.5 8h7L20 4.75V11c0 1-.35 1.95-1 2.65l-5.6 6.1a1.9 1.9 0 0 1-2.8 0L5 13.65A3.9 3.9 0 0 1 4 11z'/><path d='M7 13.25 12 15l5-1.75'/><path d='M12 18.25v.01'/><path d='M9 10.75v0.01M15 10.75v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 13.25 12 15l5-1.75'/><path d='M12 18.25v.01'/><path d='M9 10.75v0.01M15 10.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4.75 8.5 8h7L20 4.75V11c0 1-.35 1.95-1 2.65l-5.6 6.1a1.9 1.9 0 0 1-2.8 0L5 13.65A3.9 3.9 0 0 1 4 11z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 4.75 8.5 8h7L20 4.75V11c0 1-.35 1.95-1 2.65l-5.6 6.1a1.9 1.9 0 0 1-2.8 0L5 13.65A3.9 3.9 0 0 1 4 11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 4.75 8.5 8h7L20 4.75V11c0 1-.35 1.95-1 2.65l-5.6 6.1a1.9 1.9 0 0 1-2.8 0L5 13.65A3.9 3.9 0 0 1 4 11z'/><path d='M7 13.25 12 15l5-1.75'/><path d='M12 18.25v.01'/><path d='M9 10.75v0.01M15 10.75v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
