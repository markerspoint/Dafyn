<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.98 6h8.3a1.75 1.75 0 0 1 1.27 0.52l1.88 1.92a1.09 1.09 0 0 1 0 1.57l-1.88 1.92a1.75 1.75 0 0 1 -1.27 0.52h-8.3a1.75 1.75 0 0 1 -1.75 -1.75v-2.97a1.75 1.75 0 0 1 1.75 -1.75z'/><path d='M11.13 12.46v7.29M11.13 4.25v1.75M8.07 19.75h6.11'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.98 6h8.3a1.75 1.75 0 0 1 1.27 0.52l1.88 1.92a1.09 1.09 0 0 1 0 1.57l-1.88 1.92a1.75 1.75 0 0 1 -1.27 0.52h-8.3a1.75 1.75 0 0 1 -1.75 -1.75v-2.97a1.75 1.75 0 0 1 1.75 -1.75z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.29 9.23h5.46' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.98 6h8.3a1.75 1.75 0 0 1 1.27 0.52l1.88 1.92a1.09 1.09 0 0 1 0 1.57l-1.88 1.92a1.75 1.75 0 0 1 -1.27 0.52h-8.3a1.75 1.75 0 0 1 -1.75 -1.75v-2.97a1.75 1.75 0 0 1 1.75 -1.75z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.13 12.46v7.29M11.13 4.25v1.75M8.07 19.75h6.11'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.98 6h8.3a1.75 1.75 0 0 1 1.27 0.52l1.88 1.92a1.09 1.09 0 0 1 0 1.57l-1.88 1.92a1.75 1.75 0 0 1 -1.27 0.52h-8.3a1.75 1.75 0 0 1 -1.75 -1.75v-2.97a1.75 1.75 0 0 1 1.75 -1.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.98 6h8.3a1.75 1.75 0 0 1 1.27 0.52l1.88 1.92a1.09 1.09 0 0 1 0 1.57l-1.88 1.92a1.75 1.75 0 0 1 -1.27 0.52h-8.3a1.75 1.75 0 0 1 -1.75 -1.75v-2.97a1.75 1.75 0 0 1 1.75 -1.75z'/><path d='M11.13 12.46v7.29M11.13 4.25v1.75M8.07 19.75h6.11'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
