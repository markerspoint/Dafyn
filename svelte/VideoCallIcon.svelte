<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='6' width='13' height='12' rx='3.75'/><path d='M15.75 10.5l3.95-2.45c.6-.38 1.3.05 1.3.75v6.4c0 .7-.7 1.13-1.3.75l-3.95-2.45z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.75 9.75v4.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='6' width='13' height='12' rx='3.75'/><path d='M15.75 10.5l3.95-2.45c.6-.38 1.3.05 1.3.75v6.4c0 .7-.7 1.13-1.3.75l-3.95-2.45z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.75' y='6' width='13' height='12' rx='3.75'/><path d='M15.75 10.5l3.95-2.45c.6-.38 1.3.05 1.3.75v6.4c0 .7-.7 1.13-1.3.75l-3.95-2.45z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.75' y='6' width='13' height='12' rx='3.75'/><path d='M15.75 10.5l3.95-2.45c.6-.38 1.3.05 1.3.75v6.4c0 .7-.7 1.13-1.3.75l-3.95-2.45z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
