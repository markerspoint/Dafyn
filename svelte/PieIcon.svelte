<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.82a8.5 5.19 0 0 1 17 0z'/><path d='M3.97 10.82h16.06l-1.42 6.14a1.89 1.89 0 0 1 -1.84 1.42H7.23A1.89 1.89 0 0 1 5.39 16.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.17 8.7l0.94 -1.42M13.89 8.7l0.94 -1.42'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 10.82a8.5 5.19 0 0 1 17 0z'/><path d='M3.97 10.82h16.06l-1.42 6.14a1.89 1.89 0 0 1 -1.84 1.42H7.23A1.89 1.89 0 0 1 5.39 16.96z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.56 10.82h18.89' stroke-width='1.5'/><path d='M9.17 8.7l0.94 -1.42M13.89 8.7l0.94 -1.42' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.82a8.5 5.19 0 0 1 17 0z'/><path d='M3.97 10.82h16.06l-1.42 6.14a1.89 1.89 0 0 1 -1.84 1.42H7.23A1.89 1.89 0 0 1 5.39 16.96z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 10.82a8.5 5.19 0 0 1 17 0z'/><path d='M3.97 10.82h16.06l-1.42 6.14a1.89 1.89 0 0 1 -1.84 1.42H7.23A1.89 1.89 0 0 1 5.39 16.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.82a8.5 5.19 0 0 1 17 0z'/><path d='M3.97 10.82h16.06l-1.42 6.14a1.89 1.89 0 0 1 -1.84 1.42H7.23A1.89 1.89 0 0 1 5.39 16.96z'/><path d='M9.17 8.7l0.94 -1.42M13.89 8.7l0.94 -1.42'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
