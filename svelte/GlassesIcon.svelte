<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.65' width='7.16' height='6.71' rx='3.13'/><rect x='13.34' y='8.65' width='7.16' height='6.71' rx='3.13'/><path d='M10.66 10.89c0.89 -0.89 1.79 -0.89 2.68 0'/><path d='M5.96 11.78a1.79 1.79 0 0 1 1.34 -1.34M15.8 11.78a1.79 1.79 0 0 1 1.34 -1.34'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.96 11.78a1.79 1.79 0 0 1 1.34 -1.34M15.8 11.78a1.79 1.79 0 0 1 1.34 -1.34' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.65' width='7.16' height='6.71' rx='3.13'/><rect x='13.34' y='8.65' width='7.16' height='6.71' rx='3.13'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.66 10.89c0.89 -0.89 1.79 -0.89 2.68 0'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='8.65' width='7.16' height='6.71' rx='3.13'/><rect x='13.34' y='8.65' width='7.16' height='6.71' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='8.65' width='7.16' height='6.71' rx='3.13'/><rect x='13.34' y='8.65' width='7.16' height='6.71' rx='3.13'/><path d='M10.66 10.89c0.89 -0.89 1.79 -0.89 2.68 0'/><path d='M5.96 11.78a1.79 1.79 0 0 1 1.34 -1.34M15.8 11.78a1.79 1.79 0 0 1 1.34 -1.34'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
