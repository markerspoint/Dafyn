<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.72' y='3.85' width='9.78' height='8.85' rx='2.56'/><circle cx='6.76' cy='9.44' r='2.33'/><path d='M3.5 20.15v-2.1a3.49 3.49 0 0 1 3.49 -3.49h0a3.49 3.49 0 0 1 3.49 3.49v2.1z'/><path d='M9.56 15.49l3.26 -2.1'/><path d='M13.52 10.13l1.63 -1.63 1.4 1.16 1.63 -1.86'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.52 10.13l1.63 -1.63 1.4 1.16 1.63 -1.86' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.72' y='3.85' width='9.78' height='8.85' rx='2.56'/><circle cx='6.76' cy='9.44' r='2.33'/><path d='M3.5 20.15v-2.1a3.49 3.49 0 0 1 3.49 -3.49h0a3.49 3.49 0 0 1 3.49 3.49v2.1z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.56 15.49l3.26 -2.1'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='10.72' y='3.85' width='9.78' height='8.85' rx='2.56'/><circle cx='6.76' cy='9.44' r='2.33'/><path d='M3.5 20.15v-2.1a3.49 3.49 0 0 1 3.49 -3.49h0a3.49 3.49 0 0 1 3.49 3.49v2.1z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10.72' y='3.85' width='9.78' height='8.85' rx='2.56'/><circle cx='6.76' cy='9.44' r='2.33'/><path d='M3.5 20.15v-2.1a3.49 3.49 0 0 1 3.49 -3.49h0a3.49 3.49 0 0 1 3.49 3.49v2.1z'/><path d='M9.56 15.49l3.26 -2.1'/><path d='M13.52 10.13l1.63 -1.63 1.4 1.16 1.63 -1.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
