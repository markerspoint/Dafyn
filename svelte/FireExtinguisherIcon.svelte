<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.74' y='8.93' width='9.44' height='11.57' rx='3.31'/><rect x='8.57' y='5.15' width='3.78' height='3.78' rx='0.94'/><path d='M7.16 3.5h6.14'/><path d='M12.35 6.57h2.83a3.07 3.07 0 0 1 3.07 3.07v3.31'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.57 13.65h3.78'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.74' y='8.93' width='9.44' height='11.57' rx='3.31'/><rect x='8.57' y='5.15' width='3.78' height='3.78' rx='0.94'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.57 13.65h3.78'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.74' y='8.93' width='9.44' height='11.57' rx='3.31'/><rect x='8.57' y='5.15' width='3.78' height='3.78' rx='0.94'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.16 3.5h6.14'/><path d='M12.35 6.57h2.83a3.07 3.07 0 0 1 3.07 3.07v3.31'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.74' y='8.93' width='9.44' height='11.57' rx='3.31'/><rect x='8.57' y='5.15' width='3.78' height='3.78' rx='0.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.74' y='8.93' width='9.44' height='11.57' rx='3.31'/><rect x='8.57' y='5.15' width='3.78' height='3.78' rx='0.94'/><path d='M7.16 3.5h6.14'/><path d='M12.35 6.57h2.83a3.07 3.07 0 0 1 3.07 3.07v3.31'/><path d='M8.57 13.65h3.78'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
