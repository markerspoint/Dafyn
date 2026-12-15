<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.9 2.95C13.85 2.42 7.52 4.79 4.1 9.8c4.74 -2.9 10.27 -4.22 15.54 -3.69z'/><path d='M19.9 3.48 13.05 21.12M15.17 14.28l3.42 1.58'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.36 3.57C13.72 3.08 7.83 5.28 4.64 9.95c4.42 -2.7 9.57 -3.93 14.48 -3.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.36 4.06 12.98 20.5M14.95 14.12l3.19 1.47' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.9 2.95C13.85 2.42 7.52 4.79 4.1 9.8c4.74 -2.9 10.27 -4.22 15.54 -3.69z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.9 2.95C13.85 2.42 7.52 4.79 4.1 9.8c4.74 -2.9 10.27 -4.22 15.54 -3.69z'/><path d='M19.9 3.48 13.05 21.12M15.17 14.28l3.42 1.58'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.36 3.57C13.72 3.08 7.83 5.28 4.64 9.95c4.42 -2.7 9.57 -3.93 14.48 -3.44z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.36 4.06 12.98 20.5M14.95 14.12l3.19 1.47' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.36 3.57C13.72 3.08 7.83 5.28 4.64 9.95c4.42 -2.7 9.57 -3.93 14.48 -3.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.36 4.06 12.98 20.5M14.95 14.12l3.19 1.47' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
