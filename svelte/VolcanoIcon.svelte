<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5l4.91 -10.01a1.42 1.42 0 0 1 1.27 -0.79h4.63a1.42 1.42 0 0 1 1.27 0.79L20.5 20.5z'/><path d='M12 7.04V3.5M8.46 7.51 7.04 5.15M15.54 7.51l1.42 -2.36'/><path d='M10.35 9.69v2.54a0.94 0.94 0 0 0 1.89 0v-0.47a0.94 0.94 0 0 1 1.89 0v1.65'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 20.5l4.91 -10.01a1.42 1.42 0 0 1 1.27 -0.79h4.63a1.42 1.42 0 0 1 1.27 0.79L20.5 20.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.35 9.69v2.54a0.94 0.94 0 0 0 1.89 0v-0.47a0.94 0.94 0 0 1 1.89 0v1.65' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5l4.91 -10.01a1.42 1.42 0 0 1 1.27 -0.79h4.63a1.42 1.42 0 0 1 1.27 0.79L20.5 20.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.04V3.5M8.46 7.51 7.04 5.15M15.54 7.51l1.42 -2.36'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.5l4.91 -10.01a1.42 1.42 0 0 1 1.27 -0.79h4.63a1.42 1.42 0 0 1 1.27 0.79L20.5 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5l4.91 -10.01a1.42 1.42 0 0 1 1.27 -0.79h4.63a1.42 1.42 0 0 1 1.27 0.79L20.5 20.5z'/><path d='M12 7.04V3.5M8.46 7.51 7.04 5.15M15.54 7.51l1.42 -2.36'/><path d='M10.35 9.69v2.54a0.94 0.94 0 0 0 1.89 0v-0.47a0.94 0.94 0 0 1 1.89 0v1.65'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
