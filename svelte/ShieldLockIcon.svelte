<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 3.25a4 4 0 0 1 2.8 0l4.7 1.75A3 3 0 0 1 20 7.8v3.7c0 4.6-3.2 8.25-8 9.75-4.8-1.5-8-5.15-8-9.75V7.8a3 3 0 0 1 1.9-2.8z'/><rect x='8.75' y='11' width='6.5' height='5' rx='1.5'/><path d='M10.25 11V9.75a1.75 1.75 0 0 1 3.5 0V11'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='8.75' y='11' width='6.5' height='5' rx='1.5' fill='black' stroke-width='1.5'/><path d='M10.25 11V9.75a1.75 1.75 0 0 1 3.5 0V11' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 3.25a4 4 0 0 1 2.8 0l4.7 1.75A3 3 0 0 1 20 7.8v3.7c0 4.6-3.2 8.25-8 9.75-4.8-1.5-8-5.15-8-9.75V7.8a3 3 0 0 1 1.9-2.8z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.6 3.25a4 4 0 0 1 2.8 0l4.7 1.75A3 3 0 0 1 20 7.8v3.7c0 4.6-3.2 8.25-8 9.75-4.8-1.5-8-5.15-8-9.75V7.8a3 3 0 0 1 1.9-2.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 3.25a4 4 0 0 1 2.8 0l4.7 1.75A3 3 0 0 1 20 7.8v3.7c0 4.6-3.2 8.25-8 9.75-4.8-1.5-8-5.15-8-9.75V7.8a3 3 0 0 1 1.9-2.8z'/><rect x='8.75' y='11' width='6.5' height='5' rx='1.5'/><path d='M10.25 11V9.75a1.75 1.75 0 0 1 3.5 0V11'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
