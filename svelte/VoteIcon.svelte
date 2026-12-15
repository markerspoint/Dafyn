<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.39' y='3.5' width='9.23' height='7.04' rx='1.94'/><rect x='3.74' y='12.73' width='16.51' height='7.77' rx='2.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.3 7.14l1.21 1.21 2.19 -2.19'/><path d='M8.6 16.37h6.8'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='7.39' y='3.5' width='9.23' height='7.04' rx='1.94'/><rect x='3.74' y='12.73' width='16.51' height='7.77' rx='2.91'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 7.14l1.21 1.21 2.19 -2.19' stroke-width='1.6'/><path d='M8.6 16.37h6.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.39' y='3.5' width='9.23' height='7.04' rx='1.94'/><rect x='3.74' y='12.73' width='16.51' height='7.77' rx='2.91'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7.39' y='3.5' width='9.23' height='7.04' rx='1.94'/><rect x='3.74' y='12.73' width='16.51' height='7.77' rx='2.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.39' y='3.5' width='9.23' height='7.04' rx='1.94'/><rect x='3.74' y='12.73' width='16.51' height='7.77' rx='2.91'/><path d='M10.3 7.14l1.21 1.21 2.19 -2.19'/><path d='M8.6 16.37h6.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
