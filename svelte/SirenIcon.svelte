<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 16.72V12.94a5.19 5.19 0 0 1 10.39 0v3.78z'/><rect x='4.44' y='16.72' width='15.11' height='3.78' rx='1.89'/><path d='M12 3.5v1.65M4.68 6.33l1.18 1.18M19.32 6.33 18.14 7.51'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.64 13.41a2.36 2.36 0 0 1 2.36 -2.36'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.81 16.72V12.94a5.19 5.19 0 0 1 10.39 0v3.78z'/><rect x='4.44' y='16.72' width='15.11' height='3.78' rx='1.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.64 13.41a2.36 2.36 0 0 1 2.36 -2.36' stroke-width='1.6'/><path d='M5.86 16.72h12.28' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 16.72V12.94a5.19 5.19 0 0 1 10.39 0v3.78z'/><rect x='4.44' y='16.72' width='15.11' height='3.78' rx='1.89'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v1.65M4.68 6.33l1.18 1.18M19.32 6.33 18.14 7.51'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.81 16.72V12.94a5.19 5.19 0 0 1 10.39 0v3.78z'/><rect x='4.44' y='16.72' width='15.11' height='3.78' rx='1.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 16.72V12.94a5.19 5.19 0 0 1 10.39 0v3.78z'/><rect x='4.44' y='16.72' width='15.11' height='3.78' rx='1.89'/><path d='M12 3.5v1.65M4.68 6.33l1.18 1.18M19.32 6.33 18.14 7.51'/><path d='M9.64 13.41a2.36 2.36 0 0 1 2.36 -2.36'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
