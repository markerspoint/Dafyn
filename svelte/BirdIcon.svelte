<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8l3.25 1.25A5.5 5.5 0 0 1 12.25 4a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V10.5a7 7 0 0 1 -7 7H7.75a4 4 0 0 1 -4 -4z'/><path d='M9.75 17.5v2.5M12.75 17v3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8 12c1.25 1.75 3.75 2.25 5.75 1.25'/><path d='M13 7.75v0.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.75 8l3.25 1.25A5.5 5.5 0 0 1 12.25 4a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V10.5a7 7 0 0 1 -7 7H7.75a4 4 0 0 1 -4 -4z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 12c1.25 1.75 3.75 2.25 5.75 1.25'/><path d='M13 7.75v0.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8l3.25 1.25A5.5 5.5 0 0 1 12.25 4a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V10.5a7 7 0 0 1 -7 7H7.75a4 4 0 0 1 -4 -4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.75 17.5v2.5M12.75 17v3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 8l3.25 1.25A5.5 5.5 0 0 1 12.25 4a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V10.5a7 7 0 0 1 -7 7H7.75a4 4 0 0 1 -4 -4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8l3.25 1.25A5.5 5.5 0 0 1 12.25 4a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V10.5a7 7 0 0 1 -7 7H7.75a4 4 0 0 1 -4 -4z'/><path d='M8 12c1.25 1.75 3.75 2.25 5.75 1.25'/><path d='M13 7.75v0.25'/><path d='M9.75 17.5v2.5M12.75 17v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
