<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.1 10.21V7.39a3.89 3.89 0 0 0 -3.89 -3.89h-5.83a3.89 3.89 0 0 0 -3.89 3.89v8.74a3.89 3.89 0 0 0 3.89 3.89h2.82'/><circle cx='16.62' cy='16.62' r='3.89'/><path d='M16.62 14.67v1.94l1.21 0.97'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M7.39 8.12h5.83M7.39 11.76h3.4'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='3.5' y='3.5' width='13.6' height='16.51' rx='3.89'/><circle cx='16.62' cy='16.62' r='3.89'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.39 8.12h5.83M7.39 11.76h3.4'/><circle cx='16.62' cy='16.62' r='5.59' stroke-width='2'/><path d='M16.62 14.67v1.94l1.21 0.97'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='13.6' height='16.51' rx='3.89'/><circle cx='16.62' cy='16.62' r='3.89'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='13.6' height='16.51' rx='3.89'/><circle cx='16.62' cy='16.62' r='3.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.1 10.21V7.39a3.89 3.89 0 0 0 -3.89 -3.89h-5.83a3.89 3.89 0 0 0 -3.89 3.89v8.74a3.89 3.89 0 0 0 3.89 3.89h2.82'/><path d='M7.39 8.12h5.83M7.39 11.76h3.4'/><circle cx='16.62' cy='16.62' r='3.89'/><path d='M16.62 14.67v1.94l1.21 0.97'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
