<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 17.88a3.83 3.83 0 0 1 -0.51 -7.63 5.11 5.11 0 0 1 9.79 -0.89A4.26 4.26 0 0 1 15.85 17.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.89 12.14a1.36 1.36 0 1 0 0 2.21'/><circle cx='12.23' cy='13.24' r='1.23'/><path d='M14.57 13.63a0.72 0.72 0 0 1 1.4 0.26c0 0.55 -1.4 1.45 -1.4 1.45h1.53' stroke-width='1.5'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.33 17.88a3.83 3.83 0 0 1 -0.51 -7.63 5.11 5.11 0 0 1 9.79 -0.89A4.26 4.26 0 0 1 15.85 17.88z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.89 12.14a1.36 1.36 0 1 0 0 2.21' stroke-width='1.5'/><circle cx='12.23' cy='13.24' r='1.23' stroke-width='1.5'/><path d='M14.57 13.63a0.72 0.72 0 0 1 1.4 0.26c0 0.55 -1.4 1.45 -1.4 1.45h1.53' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 17.88a3.83 3.83 0 0 1 -0.51 -7.63 5.11 5.11 0 0 1 9.79 -0.89A4.26 4.26 0 0 1 15.85 17.88z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.33 17.88a3.83 3.83 0 0 1 -0.51 -7.63 5.11 5.11 0 0 1 9.79 -0.89A4.26 4.26 0 0 1 15.85 17.88z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.33 17.88a3.83 3.83 0 0 1 -0.51 -7.63 5.11 5.11 0 0 1 9.79 -0.89A4.26 4.26 0 0 1 15.85 17.88z'/><path d='M9.89 12.14a1.36 1.36 0 1 0 0 2.21'/><circle cx='12.23' cy='13.24' r='1.23'/><path d='M14.57 13.63a0.72 0.72 0 0 1 1.4 0.26c0 0.55 -1.4 1.45 -1.4 1.45h1.53' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
