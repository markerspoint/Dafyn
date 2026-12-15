<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 15.3a6.61 6.61 0 0 1 13.22 0z'/><rect x='3.5' y='15.3' width='17' height='3.31' rx='1.65'/><path d='M12 8.69V5.86M10.35 5.39h3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.46 12.94a3.78 3.78 0 0 1 1.89 -2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.39 15.3a6.61 6.61 0 0 1 13.22 0z'/><rect x='3.5' y='15.3' width='17' height='3.31' rx='1.65'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.92 15.3h14.17' stroke-width='1.5'/><path d='M8.46 12.94a3.78 3.78 0 0 1 1.89 -2.36' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 15.3a6.61 6.61 0 0 1 13.22 0z'/><rect x='3.5' y='15.3' width='17' height='3.31' rx='1.65'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.69V5.86M10.35 5.39h3.31'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.39 15.3a6.61 6.61 0 0 1 13.22 0z'/><rect x='3.5' y='15.3' width='17' height='3.31' rx='1.65'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.39 15.3a6.61 6.61 0 0 1 13.22 0z'/><rect x='3.5' y='15.3' width='17' height='3.31' rx='1.65'/><path d='M12 8.69V5.86M10.35 5.39h3.31'/><path d='M8.46 12.94a3.78 3.78 0 0 1 1.89 -2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
