<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 9.12h8.5a1.77 1.77 0 0 1 1.73 1.37l1.51 6.64a2.21 2.21 0 0 1 -2.17 2.61H6.69a2.21 2.21 0 0 1 -2.17 -2.61l1.51 -6.64A1.77 1.77 0 0 1 7.75 9.12z'/><circle cx='12' cy='6.24' r='1.99'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.79 14.43h4.43'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.75 9.12h8.5a1.77 1.77 0 0 1 1.73 1.37l1.51 6.64a2.21 2.21 0 0 1 -2.17 2.61H6.69a2.21 2.21 0 0 1 -2.17 -2.61l1.51 -6.64A1.77 1.77 0 0 1 7.75 9.12z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.79 14.43h4.43'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 9.12h8.5a1.77 1.77 0 0 1 1.73 1.37l1.51 6.64a2.21 2.21 0 0 1 -2.17 2.61H6.69a2.21 2.21 0 0 1 -2.17 -2.61l1.51 -6.64A1.77 1.77 0 0 1 7.75 9.12z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='6.24' r='1.99'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.75 9.12h8.5a1.77 1.77 0 0 1 1.73 1.37l1.51 6.64a2.21 2.21 0 0 1 -2.17 2.61H6.69a2.21 2.21 0 0 1 -2.17 -2.61l1.51 -6.64A1.77 1.77 0 0 1 7.75 9.12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 9.12h8.5a1.77 1.77 0 0 1 1.73 1.37l1.51 6.64a2.21 2.21 0 0 1 -2.17 2.61H6.69a2.21 2.21 0 0 1 -2.17 -2.61l1.51 -6.64A1.77 1.77 0 0 1 7.75 9.12z'/><circle cx='12' cy='6.24' r='1.99'/><path d='M9.79 14.43h4.43'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
