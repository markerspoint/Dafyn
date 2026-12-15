<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.1 9.53V6.83a3.95 3.95 0 0 1 3.95 -3.95h5.91a3.95 3.95 0 0 1 3.95 3.95V9.53'/><path d='M5.1 14.47v2.72a3.95 3.95 0 0 0 3.95 3.95h5.91a3.95 3.95 0 0 0 3.95 -3.95V14.47'/><path d='M3.12 12h2.47M10.77 12h2.47M18.41 12h2.47'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 9.7V7.18a3.68 3.68 0 0 1 3.68 -3.68h5.51a3.68 3.68 0 0 1 3.68 3.68V9.7z'/><path d='M5.57 14.3v2.53a3.68 3.68 0 0 0 3.68 3.68h5.51a3.68 3.68 0 0 0 3.68 -3.68V14.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.73 12h2.3M10.85 12h2.3M17.97 12h2.3' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.1 9.53V6.83a3.95 3.95 0 0 1 3.95 -3.95h5.91a3.95 3.95 0 0 1 3.95 3.95V9.53z'/><path d='M5.1 14.47v2.72a3.95 3.95 0 0 0 3.95 3.95h5.91a3.95 3.95 0 0 0 3.95 -3.95V14.47z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.1 9.53V6.83a3.95 3.95 0 0 1 3.95 -3.95h5.91a3.95 3.95 0 0 1 3.95 3.95V9.53'/><path d='M5.1 14.47v2.72a3.95 3.95 0 0 0 3.95 3.95h5.91a3.95 3.95 0 0 0 3.95 -3.95V14.47'/><path d='M3.12 12h2.47M10.77 12h2.47M18.41 12h2.47'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.57 9.7V7.18a3.68 3.68 0 0 1 3.68 -3.68h5.51a3.68 3.68 0 0 1 3.68 3.68V9.7z'/><path d='M5.57 14.3v2.53a3.68 3.68 0 0 0 3.68 3.68h5.51a3.68 3.68 0 0 0 3.68 -3.68V14.3z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.73 12h2.3M10.85 12h2.3M17.97 12h2.3' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
