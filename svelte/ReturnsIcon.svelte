<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.88' y='11.37' width='10.89' height='8.38' rx='2.09'/><path d='M19.12 15.14V9.7a3.35 3.35 0 0 0 -3.35 -3.35H9.07M11.16 4.25 9.07 6.35 11.16 8.44'/><path d='M10.32 11.37v2.51'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.88' y='11.37' width='10.89' height='8.38' rx='2.09'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.32 11.79v2.09'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.88' y='11.37' width='10.89' height='8.38' rx='2.09'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.12 15.14V9.7a3.35 3.35 0 0 0 -3.35 -3.35H9.07M11.16 4.25 9.07 6.35 11.16 8.44'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.88' y='11.37' width='10.89' height='8.38' rx='2.09'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.88' y='11.37' width='10.89' height='8.38' rx='2.09'/><path d='M19.12 15.14V9.7a3.35 3.35 0 0 0 -3.35 -3.35H9.07M11.16 4.25 9.07 6.35 11.16 8.44'/><path d='M10.32 11.37v2.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
