<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.64 17.01V13.05a5.36 5.36 0 0 1 10.71 0v3.96'/><rect x='4.32' y='17.01' width='15.37' height='3.49' rx='1.75'/><path d='M12 3.5v1.63M5.01 6.53l1.16 1.16M18.99 6.53l-1.16 1.16'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.9 13.05a2.1 2.1 0 0 1 2.1 -2.1'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.64 17.01V13.05a5.36 5.36 0 0 1 10.71 0v3.96z'/><rect x='4.32' y='17.01' width='15.37' height='3.49' rx='1.75'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.48 17.01h13.04' stroke-width='1.5'/><path d='M9.9 13.05a2.1 2.1 0 0 1 2.1 -2.1' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.64 17.01V13.05a5.36 5.36 0 0 1 10.71 0v3.96z'/><rect x='4.32' y='17.01' width='15.37' height='3.49' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5v1.63M5.01 6.53l1.16 1.16M18.99 6.53l-1.16 1.16'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.64 17.01V13.05a5.36 5.36 0 0 1 10.71 0v3.96z'/><rect x='4.32' y='17.01' width='15.37' height='3.49' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.64 17.01V13.05a5.36 5.36 0 0 1 10.71 0v3.96'/><rect x='4.32' y='17.01' width='15.37' height='3.49' rx='1.75'/><path d='M12 3.5v1.63M5.01 6.53l1.16 1.16M18.99 6.53l-1.16 1.16'/><path d='M9.9 13.05a2.1 2.1 0 0 1 2.1 -2.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
