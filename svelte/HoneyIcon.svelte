<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.02 7.35V6.02a1.77 1.77 0 0 1 1.77 -1.77h8.41a1.77 1.77 0 0 1 1.77 1.77v1.33z'/><path d='M7.13 7.35h9.74A2.21 2.21 0 0 1 19.09 9.56v7.53a2.66 2.66 0 0 1 -2.66 2.66H7.57a2.66 2.66 0 0 1 -2.66 -2.66V9.56a2.21 2.21 0 0 1 2.21 -2.21z'/><path d='M14.49 15.21L12 16.65L9.51 15.21L9.51 12.33L12 10.89L14.49 12.33z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.03 7.35h15.94' stroke-width='1.5'/><path d='M14.49 15.21L12 16.65L9.51 15.21L9.51 12.33L12 10.89L14.49 12.33z' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.02 7.35V6.02a1.77 1.77 0 0 1 1.77 -1.77h8.41a1.77 1.77 0 0 1 1.77 1.77v1.33z'/><path d='M7.13 7.35h9.74A2.21 2.21 0 0 1 19.09 9.56v7.53a2.66 2.66 0 0 1 -2.66 2.66H7.57a2.66 2.66 0 0 1 -2.66 -2.66V9.56a2.21 2.21 0 0 1 2.21 -2.21z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.02 7.35V6.02a1.77 1.77 0 0 1 1.77 -1.77h8.41a1.77 1.77 0 0 1 1.77 1.77v1.33z'/><path d='M7.13 7.35h9.74A2.21 2.21 0 0 1 19.09 9.56v7.53a2.66 2.66 0 0 1 -2.66 2.66H7.57a2.66 2.66 0 0 1 -2.66 -2.66V9.56a2.21 2.21 0 0 1 2.21 -2.21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.02 7.35V6.02a1.77 1.77 0 0 1 1.77 -1.77h8.41a1.77 1.77 0 0 1 1.77 1.77v1.33z'/><path d='M7.13 7.35h9.74A2.21 2.21 0 0 1 19.09 9.56v7.53a2.66 2.66 0 0 1 -2.66 2.66H7.57a2.66 2.66 0 0 1 -2.66 -2.66V9.56a2.21 2.21 0 0 1 2.21 -2.21z'/><path d='M14.49 15.21L12 16.65L9.51 15.21L9.51 12.33L12 10.89L14.49 12.33z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
