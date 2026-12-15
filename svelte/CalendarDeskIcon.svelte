<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.01' y='5.56' width='13.97' height='11.79' rx='3.06'/><path d='M8.94 4.25v3.06M15.06 4.25v3.06'/><path d='M5.67 17.35 4.58 19.75h14.85L18.33 17.35'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='9.38' y='9.71' width='5.24' height='4.37' rx='1.31'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.01' y='5.56' width='13.97' height='11.79' rx='3.06'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.94 4.25v3.06M15.06 4.25v3.06' stroke-width='3.75'/><rect x='9.38' y='9.71' width='5.24' height='4.37' rx='1.31' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.01' y='5.56' width='13.97' height='11.79' rx='3.06'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.94 4.25v3.06M15.06 4.25v3.06'/><path d='M5.67 17.35 4.58 19.75h14.85L18.33 17.35'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.01' y='5.56' width='13.97' height='11.79' rx='3.06'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.01' y='5.56' width='13.97' height='11.79' rx='3.06'/><path d='M8.94 4.25v3.06M15.06 4.25v3.06'/><rect x='9.38' y='9.71' width='5.24' height='4.37' rx='1.31'/><path d='M5.67 17.35 4.58 19.75h14.85L18.33 17.35'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
