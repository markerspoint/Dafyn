<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 15.57a6.89 6.89 0 0 1 13.78 0z'/><rect x='3.5' y='15.57' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.61' r='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.55 12.81a3.91 3.91 0 0 1 2.3 -2.53'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M5.11 15.57a6.89 6.89 0 0 1 13.78 0z'/><rect x='3.5' y='15.57' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.61' r='1.38'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.55 12.81a3.91 3.91 0 0 1 2.3 -2.53'/><path d='M5.11 15.79h13.78' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 15.57a6.89 6.89 0 0 1 13.78 0z'/><rect x='3.5' y='15.57' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.61' r='1.38'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.11 15.57a6.89 6.89 0 0 1 13.78 0z'/><rect x='3.5' y='15.57' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.61' r='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.11 15.57a6.89 6.89 0 0 1 13.78 0z'/><rect x='3.5' y='15.57' width='17' height='3.22' rx='1.61'/><circle cx='12' cy='6.61' r='1.38'/><path d='M8.55 12.81a3.91 3.91 0 0 1 2.3 -2.53'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
