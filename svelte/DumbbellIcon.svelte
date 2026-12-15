<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='5.5' width='4' height='13' rx='2'/><rect x='15' y='5.5' width='4' height='13' rx='2'/><path d='M5 8.25h-.75A1.75 1.75 0 0 0 2.5 10v4a1.75 1.75 0 0 0 1.75 1.75H5M19 8.25h.75A1.75 1.75 0 0 1 21.5 10v4a1.75 1.75 0 0 1-1.75 1.75H19'/><path d='M9 12h6'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 8.5v7M19 8.5v7' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='5.5' width='4' height='13' rx='2'/><rect x='15' y='5.5' width='4' height='13' rx='2'/><rect x='2.5' y='8.25' width='5' height='7.5' rx='1.75'/><rect x='16.5' y='8.25' width='5' height='7.5' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 12h6'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5' y='5.5' width='4' height='13' rx='2'/><rect x='15' y='5.5' width='4' height='13' rx='2'/><rect x='2.5' y='8.25' width='5' height='7.5' rx='1.75'/><rect x='16.5' y='8.25' width='5' height='7.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5' y='5.5' width='4' height='13' rx='2'/><rect x='15' y='5.5' width='4' height='13' rx='2'/><path d='M5 8.25h-.75A1.75 1.75 0 0 0 2.5 10v4a1.75 1.75 0 0 0 1.75 1.75H5M19 8.25h.75A1.75 1.75 0 0 1 21.5 10v4a1.75 1.75 0 0 1-1.75 1.75H19'/><path d='M9 12h6'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
