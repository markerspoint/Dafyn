<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.17 4.25h2.58a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76H13.17'/><path d='M9.18 8.48 12.7 12l-3.52 3.52M12.46 12H4.48'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><circle cx='16.36' cy='10.83' r='0.94' style='fill:var(--dafyn-secondary,currentColor)' stroke='none'/><path d='M16.36 11.53v2.11'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M13.17 4.25h2.58a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76H13.17z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.36' cy='10.83' r='1.27' fill='black' stroke='none'/><path d='M16.36 11.53v2.11' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.17 4.25h2.58a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76H13.17z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.18 8.48 12.7 12l-3.52 3.52M12.46 12H4.48'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.17 4.25h2.58a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76H13.17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.17 4.25h2.58a3.76 3.76 0 0 1 3.76 3.76v7.98a3.76 3.76 0 0 1 -3.76 3.76H13.17'/><path d='M9.18 8.48 12.7 12l-3.52 3.52M12.46 12H4.48'/><circle cx='16.36' cy='10.83' r='0.94' fill='currentColor' stroke='none'/><path d='M16.36 11.53v2.11'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
