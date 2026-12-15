<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 6.49h4.14v1.15l2.39 2.16c0.51 0.46 0.83 1.1 0.83 1.79v6.62a2.3 2.3 0 0 1 -2.3 2.3h-5.97a2.3 2.3 0 0 1 -2.3 -2.3v-6.62c0 -0.69 0.32 -1.33 0.83 -1.79l2.39 -2.16z'/><rect x='9.24' y='3.5' width='5.51' height='2.99' rx='1.15'/><path d='M10.16 12.69l3.68 3.68M13.84 12.69l-3.68 3.68'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.16 12.69l3.68 3.68M13.84 12.69l-3.68 3.68' stroke-width='2'/><path d='M8.78 6.49h6.43' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 6.49h4.14v1.15l2.39 2.16c0.51 0.46 0.83 1.1 0.83 1.79v6.62a2.3 2.3 0 0 1 -2.3 2.3h-5.97a2.3 2.3 0 0 1 -2.3 -2.3v-6.62c0 -0.69 0.32 -1.33 0.83 -1.79l2.39 -2.16z'/><rect x='9.24' y='3.5' width='5.51' height='2.99' rx='1.15'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.93 6.49h4.14v1.15l2.39 2.16c0.51 0.46 0.83 1.1 0.83 1.79v6.62a2.3 2.3 0 0 1 -2.3 2.3h-5.97a2.3 2.3 0 0 1 -2.3 -2.3v-6.62c0 -0.69 0.32 -1.33 0.83 -1.79l2.39 -2.16z'/><rect x='9.24' y='3.5' width='5.51' height='2.99' rx='1.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.93 6.49h4.14v1.15l2.39 2.16c0.51 0.46 0.83 1.1 0.83 1.79v6.62a2.3 2.3 0 0 1 -2.3 2.3h-5.97a2.3 2.3 0 0 1 -2.3 -2.3v-6.62c0 -0.69 0.32 -1.33 0.83 -1.79l2.39 -2.16z'/><rect x='9.24' y='3.5' width='5.51' height='2.99' rx='1.15'/><path d='M10.16 12.69l3.68 3.68M13.84 12.69l-3.68 3.68'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
