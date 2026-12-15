<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='6.31' height='6.31' rx='2.19'/><rect x='3.5' y='13.94' width='6.31' height='6.31' rx='2.19'/><path d='M13.21 6.9h7.29M13.21 17.1h7.29'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M5.05 7l1.17 1.17 2.04 -2.23M5.05 17.2l1.17 1.17 2.04 -2.23'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.74' width='6.31' height='6.31' rx='2.19'/><rect x='3.5' y='13.94' width='6.31' height='6.31' rx='2.19'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.05 7l1.17 1.17 2.04 -2.23M5.05 17.2l1.17 1.17 2.04 -2.23' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='6.31' height='6.31' rx='2.19'/><rect x='3.5' y='13.94' width='6.31' height='6.31' rx='2.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.21 6.9h7.29M13.21 17.1h7.29'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.74' width='6.31' height='6.31' rx='2.19'/><rect x='3.5' y='13.94' width='6.31' height='6.31' rx='2.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.74' width='6.31' height='6.31' rx='2.19'/><rect x='3.5' y='13.94' width='6.31' height='6.31' rx='2.19'/><path d='M5.05 7l1.17 1.17 2.04 -2.23M5.05 17.2l1.17 1.17 2.04 -2.23'/><path d='M13.21 6.9h7.29M13.21 17.1h7.29'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
