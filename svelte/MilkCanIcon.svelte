<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4.75h4v2.5l3.25 3.25c.5.5.75 1.1.75 1.8v6.2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.2c0-.7.25-1.3.75-1.8L10 7.25z'/><rect x='8.75' y='2.5' width='6.5' height='2.25' rx='1.125'/><path d='M6 14.25h12'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 4.75h6' stroke-width='1.4'/><path d='M6 14.25h12'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4.75h4v2.5l3.25 3.25c.5.5.75 1.1.75 1.8v6.2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.2c0-.7.25-1.3.75-1.8L10 7.25z'/><rect x='8.75' y='2.5' width='6.5' height='2.25' rx='1.125'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10 4.75h4v2.5l3.25 3.25c.5.5.75 1.1.75 1.8v6.2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.2c0-.7.25-1.3.75-1.8L10 7.25z'/><rect x='8.75' y='2.5' width='6.5' height='2.25' rx='1.125'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 4.75h4v2.5l3.25 3.25c.5.5.75 1.1.75 1.8v6.2a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.2c0-.7.25-1.3.75-1.8L10 7.25z'/><rect x='8.75' y='2.5' width='6.5' height='2.25' rx='1.125'/><path d='M6 14.25h12'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
