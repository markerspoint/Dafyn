<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 11.4a1.15 1.15 0 0 1 0.6 -1.01l4.82 -2.57a1.15 1.15 0 0 1 1.1 0l4.82 2.57a1.15 1.15 0 0 1 0.6 1.01v4.27a1.38 1.38 0 0 1 -1.38 1.38h-9.19a1.38 1.38 0 0 1 -1.38 -1.38z'/><path d='M9.24 12.46h5.51M9.24 14.53h5.51'/><path d='M8.78 17.05v3.45M15.22 17.05v3.45'/><path d='M12 7.64V4.88M7.18 4.88h9.65M14.99 3.5 16.82 4.88l-1.84 1.38'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.24 12.46h5.51M9.24 14.53h5.51' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 11.4a1.15 1.15 0 0 1 0.6 -1.01l4.82 -2.57a1.15 1.15 0 0 1 1.1 0l4.82 2.57a1.15 1.15 0 0 1 0.6 1.01v4.27a1.38 1.38 0 0 1 -1.38 1.38h-9.19a1.38 1.38 0 0 1 -1.38 -1.38z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 17.05v3.45M15.22 17.05v3.45'/><path d='M12 7.64V4.88M7.18 4.88h9.65M14.99 3.5 16.82 4.88l-1.84 1.38'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.03 11.4a1.15 1.15 0 0 1 0.6 -1.01l4.82 -2.57a1.15 1.15 0 0 1 1.1 0l4.82 2.57a1.15 1.15 0 0 1 0.6 1.01v4.27a1.38 1.38 0 0 1 -1.38 1.38h-9.19a1.38 1.38 0 0 1 -1.38 -1.38z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.03 11.4a1.15 1.15 0 0 1 0.6 -1.01l4.82 -2.57a1.15 1.15 0 0 1 1.1 0l4.82 2.57a1.15 1.15 0 0 1 0.6 1.01v4.27a1.38 1.38 0 0 1 -1.38 1.38h-9.19a1.38 1.38 0 0 1 -1.38 -1.38z'/><path d='M9.24 12.46h5.51M9.24 14.53h5.51'/><path d='M8.78 17.05v3.45M15.22 17.05v3.45'/><path d='M12 7.64V4.88M7.18 4.88h9.65M14.99 3.5 16.82 4.88l-1.84 1.38'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
