<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.69h7.08v3.07a3.54 3.54 0 0 1 -3.54 3.54A3.54 3.54 0 0 1 3.5 11.76z'/><path d='M13.42 8.69H20.5v3.07a3.54 3.54 0 0 1 -3.54 3.54 3.54 3.54 0 0 1 -3.54 -3.54z'/><path d='M10.58 10.11c0.94 -0.66 1.89 -0.66 2.83 0'/><path d='M5.86 12.24l1.65 -1.65M15.78 12.24l1.65 -1.65'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.86 12.24l1.65 -1.65M15.78 12.24l1.65 -1.65' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.69h7.08v3.07a3.54 3.54 0 0 1 -3.54 3.54A3.54 3.54 0 0 1 3.5 11.76z'/><path d='M13.42 8.69H20.5v3.07a3.54 3.54 0 0 1 -3.54 3.54 3.54 3.54 0 0 1 -3.54 -3.54z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.58 10.11c0.94 -0.66 1.89 -0.66 2.83 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8.69h7.08v3.07a3.54 3.54 0 0 1 -3.54 3.54A3.54 3.54 0 0 1 3.5 11.76z'/><path d='M13.42 8.69H20.5v3.07a3.54 3.54 0 0 1 -3.54 3.54 3.54 3.54 0 0 1 -3.54 -3.54z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.69h7.08v3.07a3.54 3.54 0 0 1 -3.54 3.54A3.54 3.54 0 0 1 3.5 11.76z'/><path d='M13.42 8.69H20.5v3.07a3.54 3.54 0 0 1 -3.54 3.54 3.54 3.54 0 0 1 -3.54 -3.54z'/><path d='M10.58 10.11c0.94 -0.66 1.89 -0.66 2.83 0'/><path d='M5.86 12.24l1.65 -1.65M15.78 12.24l1.65 -1.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
