<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.64' width='10.86' height='10.86' rx='2.83'/><path d='M9.64 9.64V6.33a2.83 2.83 0 0 1 2.83 -2.83H17.67a2.83 2.83 0 0 1 2.83 2.83v5.19a2.83 2.83 0 0 1 -2.83 2.83h-3.31'/><path d='M6.57 17.9 8.93 12.24l2.36 5.67M7.37 16.01h3.12'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='9.64' width='10.86' height='10.86' rx='2.83'/><rect x='9.64' y='3.5' width='10.86' height='10.86' rx='2.83'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 17.9 8.93 12.24l2.36 5.67M7.37 16.01h3.12'/><path d='M8.93 8.46h2.83a4.01 4.01 0 0 1 4.01 4.01v2.83' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.64' width='10.86' height='10.86' rx='2.83'/><rect x='9.64' y='3.5' width='10.86' height='10.86' rx='2.83'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='9.64' width='10.86' height='10.86' rx='2.83'/><rect x='9.64' y='3.5' width='10.86' height='10.86' rx='2.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='9.64' width='10.86' height='10.86' rx='2.83'/><path d='M9.64 9.64V6.33a2.83 2.83 0 0 1 2.83 -2.83H17.67a2.83 2.83 0 0 1 2.83 2.83v5.19a2.83 2.83 0 0 1 -2.83 2.83h-3.31'/><path d='M6.57 17.9 8.93 12.24l2.36 5.67M7.37 16.01h3.12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
