<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.25a3.25 3.25 0 0 1 3.25 -3.25h2.5a3.25 3.25 0 0 1 3.25 3.25V8.5h4.25a3.75 3.75 0 0 1 3.75 3.75v4a3.75 3.75 0 0 1 -3.75 3.75H7.25a3.75 3.75 0 0 1 -3.75 -3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.5 14.5h9'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 8.5V7.25a3.25 3.25 0 0 1 3.25 -3.25h2.5a3.25 3.25 0 0 1 3.25 3.25V8.5h4.25a3.75 3.75 0 0 1 3.75 3.75v4a3.75 3.75 0 0 1 -3.75 3.75H7.25a3.75 3.75 0 0 1 -3.75 -3.75z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 14.5h9'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.25a3.25 3.25 0 0 1 3.25 -3.25h2.5a3.25 3.25 0 0 1 3.25 3.25V8.5h4.25a3.75 3.75 0 0 1 3.75 3.75v4a3.75 3.75 0 0 1 -3.75 3.75H7.25a3.75 3.75 0 0 1 -3.75 -3.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.5V7.25a3.25 3.25 0 0 1 3.25 -3.25h2.5a3.25 3.25 0 0 1 3.25 3.25V8.5h4.25a3.75 3.75 0 0 1 3.75 3.75v4a3.75 3.75 0 0 1 -3.75 3.75H7.25a3.75 3.75 0 0 1 -3.75 -3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.5V7.25a3.25 3.25 0 0 1 3.25 -3.25h2.5a3.25 3.25 0 0 1 3.25 3.25V8.5h4.25a3.75 3.75 0 0 1 3.75 3.75v4a3.75 3.75 0 0 1 -3.75 3.75H7.25a3.75 3.75 0 0 1 -3.75 -3.75z'/><path d='M7.5 14.5h9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
