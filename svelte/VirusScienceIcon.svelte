<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.63 9.79L12 11.88L8.37 9.79L8.37 5.6L12 3.5L15.63 5.6z'/><rect x='10.37' y='12.58' width='3.26' height='5.36' rx='0.93'/><path d='M10.37 17.94 6.64 20.5M13.63 17.94l3.73 2.56'/><path d='M10.6 15.14h2.79'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M15.63 9.79L12 11.88L8.37 9.79L8.37 5.6L12 3.5L15.63 5.6z'/><rect x='10.37' y='12.58' width='3.26' height='5.36' rx='0.93'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.67 12.72h4.66' stroke-width='1.2'/><path d='M9.67 15.14h4.66' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.63 9.79L12 11.88L8.37 9.79L8.37 5.6L12 3.5L15.63 5.6z'/><rect x='10.37' y='12.58' width='3.26' height='5.36' rx='0.93'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.37 17.94 6.64 20.5M13.63 17.94l3.73 2.56'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.63 9.79L12 11.88L8.37 9.79L8.37 5.6L12 3.5L15.63 5.6z'/><rect x='10.37' y='12.58' width='3.26' height='5.36' rx='0.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.63 9.79L12 11.88L8.37 9.79L8.37 5.6L12 3.5L15.63 5.6z'/><rect x='10.37' y='12.58' width='3.26' height='5.36' rx='0.93'/><path d='M10.37 17.94 6.64 20.5M13.63 17.94l3.73 2.56'/><path d='M10.6 15.14h2.79'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
