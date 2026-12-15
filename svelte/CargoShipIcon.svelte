<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.12h17l-1.92 4.65A1.79 1.79 0 0 1 16.92 18.94h-9.84a1.79 1.79 0 0 1 -1.66 -1.16z'/><rect x='5.74' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='11.11' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='8.42' y='5.07' width='5.37' height='4.03' rx='0.89'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.39 13.12h15.21' stroke-width='1.5'/><path d='M11.11 9.54v3.13' stroke-width='1.5'/><path d='M7.97 9.1h8.05' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.12h17l-1.92 4.65A1.79 1.79 0 0 1 16.92 18.94h-9.84a1.79 1.79 0 0 1 -1.66 -1.16z'/><rect x='5.74' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='11.11' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='8.42' y='5.07' width='5.37' height='4.03' rx='0.89'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 13.12h17l-1.92 4.65A1.79 1.79 0 0 1 16.92 18.94h-9.84a1.79 1.79 0 0 1 -1.66 -1.16z'/><rect x='5.74' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='11.11' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='8.42' y='5.07' width='5.37' height='4.03' rx='0.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.12h17l-1.92 4.65A1.79 1.79 0 0 1 16.92 18.94h-9.84a1.79 1.79 0 0 1 -1.66 -1.16z'/><rect x='5.74' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='11.11' y='9.1' width='5.37' height='4.03' rx='0.89'/><rect x='8.42' y='5.07' width='5.37' height='4.03' rx='0.89'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
