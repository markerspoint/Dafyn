<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/><rect x='7.67' y='4.25' width='1.37' height='6.84' rx='0.68' fill='currentColor'/><rect x='13.14' y='4.25' width='1.37' height='6.84' rx='0.68' fill='currentColor'/><path d='M8.35 13.37v6.38M13.82 13.37v6.38'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.3 5.39v5.93a1.37 1.37 0 0 0 1.37 1.37h1.37a1.37 1.37 0 0 0 1.37 -1.37v-5.93M11.77 5.39v5.93a1.37 1.37 0 0 0 1.37 1.37h1.37a1.37 1.37 0 0 0 1.37 -1.37v-5.93' stroke-width='1.5'/><path d='M8.35 14.05v6.38M13.82 14.05v6.38' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.1'/><rect x='7.67' y='4.25' width='1.37' height='6.84' rx='0.68' fill='currentColor'/><rect x='13.14' y='4.25' width='1.37' height='6.84' rx='0.68' fill='currentColor'/><path d='M8.35 13.37v6.38M13.82 13.37v6.38'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
