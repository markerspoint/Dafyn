<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.37' y='3.5' width='11.01' height='11.73' rx='3.59'/><path d='M11.88 15.23v2.87c0 1.44 0.96 2.39 2.39 2.39H17.63'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M11.88 6.37c-0.96 1.2 -2.15 2.3 -2.15 3.59a2.15 2.15 0 0 0 4.31 0c0 -1.29 -1.2 -2.39 -2.15 -3.59z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='6.37' y='3.5' width='11.01' height='11.73' rx='3.59'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.88 6.37c-0.96 1.2 -2.15 2.3 -2.15 3.59a2.15 2.15 0 0 0 4.31 0c0 -1.29 -1.2 -2.39 -2.15 -3.59z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.37' y='3.5' width='11.01' height='11.73' rx='3.59'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.88 15.23v2.87c0 1.44 0.96 2.39 2.39 2.39H17.63'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.37' y='3.5' width='11.01' height='11.73' rx='3.59'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.37' y='3.5' width='11.01' height='11.73' rx='3.59'/><path d='M11.88 6.37c-0.96 1.2 -2.15 2.3 -2.15 3.59a2.15 2.15 0 0 0 4.31 0c0 -1.29 -1.2 -2.39 -2.15 -3.59z'/><path d='M11.88 15.23v2.87c0 1.44 0.96 2.39 2.39 2.39H17.63'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
