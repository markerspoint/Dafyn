<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 2.75h9a2 2 0 0 1 2 2v16.5l-2.17-1.25-2.16 1.25L12 20l-2.17 1.25L7.67 20 5.5 21.25V4.75a2 2 0 0 1 2-2z'/><path d='M9 7.5h6M9 11h6M9 14.5h3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 7.5h6M9 11h6M9 14.5h3.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 2.75h9a2 2 0 0 1 2 2v16.5l-2.17-1.25-2.16 1.25L12 20l-2.17 1.25L7.67 20 5.5 21.25V4.75a2 2 0 0 1 2-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.5 2.75h9a2 2 0 0 1 2 2v16.5l-2.17-1.25-2.16 1.25L12 20l-2.17 1.25L7.67 20 5.5 21.25V4.75a2 2 0 0 1 2-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 2.75h9a2 2 0 0 1 2 2v16.5l-2.17-1.25-2.16 1.25L12 20l-2.17 1.25L7.67 20 5.5 21.25V4.75a2 2 0 0 1 2-2z'/><path d='M9 7.5h6M9 11h6M9 14.5h3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
