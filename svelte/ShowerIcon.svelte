<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.18 12.27a4.69 4.69 0 0 1 9.38 0z'/><path d='M14.87 7.05V6.53a3.65 3.65 0 0 0 -3.65 -3.65h-3.12A3.65 3.65 0 0 0 4.44 6.53v14.6'/><path d='M11.74 15.65l-0.78 3.12M14.87 15.65v3.65M18 15.65l0.78 3.12'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 12.25a4.37 4.37 0 0 1 8.74 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.67 7.39V6.9a3.4 3.4 0 0 0 -3.4 -3.4h-2.91A3.4 3.4 0 0 0 4.96 6.9v13.6'/><path d='M11.76 15.4l-0.73 2.91M14.67 15.4v3.4M17.59 15.4l0.73 2.91'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.18 12.27a4.69 4.69 0 0 1 9.38 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.18 12.27a4.69 4.69 0 0 1 9.38 0z'/><path d='M14.87 7.05V6.53a3.65 3.65 0 0 0 -3.65 -3.65h-3.12A3.65 3.65 0 0 0 4.44 6.53v14.6'/><path d='M11.74 15.65l-0.78 3.12M14.87 15.65v3.65M18 15.65l0.78 3.12'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 12.25a4.37 4.37 0 0 1 8.74 0z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.67 7.39V6.9a3.4 3.4 0 0 0 -3.4 -3.4h-2.91A3.4 3.4 0 0 0 4.96 6.9v13.6'/><path d='M11.76 15.4l-0.73 2.91M14.67 15.4v3.4M17.59 15.4l0.73 2.91'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.3 12.25a4.37 4.37 0 0 1 8.74 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.67 7.39V6.9a3.4 3.4 0 0 0 -3.4 -3.4h-2.91A3.4 3.4 0 0 0 4.96 6.9v13.6'/><path d='M11.76 15.4l-0.73 2.91M14.67 15.4v3.4M17.59 15.4l0.73 2.91'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
