<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.45' width='15.5' height='3.66' rx='1.51'/><path d='M5.33 11.11v5.81a2.15 2.15 0 0 0 2.15 2.15h9.04a2.15 2.15 0 0 0 2.15 -2.15v-5.81'/><path d='M12 7.45v11.62'/><path d='M12 7.45C10.71 4.66 7.91 4.23 7.91 5.95 7.91 7.02 9.2 7.45 12 7.45zM12 7.45c1.29 -2.8 4.09 -3.23 4.09 -1.51 0 1.08 -1.29 1.51 -4.09 1.51z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.88v11.19' stroke-width='1.8'/><path d='M5.54 11.54h12.92' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.45' width='15.5' height='3.66' rx='1.51'/><rect x='5.33' y='11.11' width='13.35' height='7.97' rx='2.15'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.45C10.71 4.66 7.91 4.23 7.91 5.95 7.91 7.02 9.2 7.45 12 7.45zM12 7.45c1.29 -2.8 4.09 -3.23 4.09 -1.51 0 1.08 -1.29 1.51 -4.09 1.51z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='7.45' width='15.5' height='3.66' rx='1.51'/><rect x='5.33' y='11.11' width='13.35' height='7.97' rx='2.15'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='7.45' width='15.5' height='3.66' rx='1.51'/><path d='M5.33 11.11v5.81a2.15 2.15 0 0 0 2.15 2.15h9.04a2.15 2.15 0 0 0 2.15 -2.15v-5.81'/><path d='M12 7.45v11.62'/><path d='M12 7.45C10.71 4.66 7.91 4.23 7.91 5.95 7.91 7.02 9.2 7.45 12 7.45zM12 7.45c1.29 -2.8 4.09 -3.23 4.09 -1.51 0 1.08 -1.29 1.51 -4.09 1.51z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
