<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7.25' width='18' height='13' rx='3.5'/><path d='M5.5 7.25V5a1 1 0 0 1 1-1H8a1 1 0 0 1 1 1v2.25M15 7.25V5a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1v2.25'/><path d='M6.5 13.75h3.5M8.25 12v3.5M14 13.75h3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 13.75h3.5M8.25 12v3.5M14 13.75h3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7.25' width='18' height='13' rx='3.5'/><rect x='5.5' y='4' width='3.5' height='3.5' rx='1'/><rect x='15' y='4' width='3.5' height='3.5' rx='1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='7.25' width='18' height='13' rx='3.5'/><rect x='5.5' y='4' width='3.5' height='3.5' rx='1'/><rect x='15' y='4' width='3.5' height='3.5' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='7.25' width='18' height='13' rx='3.5'/><path d='M5.5 7.25V5a1 1 0 0 1 1-1H8a1 1 0 0 1 1 1v2.25M15 7.25V5a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1v2.25'/><path d='M6.5 13.75h3.5M8.25 12v3.5M14 13.75h3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
