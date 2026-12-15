<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.2 17.68A7.19 7.19 0 1 1 17.85 9.03'/><path d='M20.34 17.37A4.41 4.41 0 1 1 14.83 11.86a3.5 3.5 0 0 0 5.51 5.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M10.85 6.98v3.71H8.07'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='10.85' cy='10.68' r='7.19'/><path d='M20.34 17.37A4.41 4.41 0 1 1 14.83 11.86a3.5 3.5 0 0 0 5.51 5.51z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.85 6.98v3.71H8.07'/><circle cx='16.19' cy='16.02' r='6.03' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.85' cy='10.68' r='7.19'/><path d='M20.34 17.37A4.41 4.41 0 1 1 14.83 11.86a3.5 3.5 0 0 0 5.51 5.51z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.85' cy='10.68' r='7.19'/><path d='M20.34 17.37A4.41 4.41 0 1 1 14.83 11.86a3.5 3.5 0 0 0 5.51 5.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.2 17.68A7.19 7.19 0 1 1 17.85 9.03'/><path d='M10.85 6.98v3.71H8.07'/><path d='M20.34 17.37A4.41 4.41 0 1 1 14.83 11.86a3.5 3.5 0 0 0 5.51 5.51z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
