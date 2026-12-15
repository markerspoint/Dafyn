<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.77 3.37v10.85H4.7a0.74 0.74 0 0 1 -0.59 -1.18z'/><path d='M13.23 6.09l5.53 7a0.74 0.74 0 0 1 -0.59 1.14h-4.93z'/><path d='M2.88 16.69h18.25l-1.58 2.96a1.98 1.98 0 0 1 -1.73 0.99H6.18a1.98 1.98 0 0 1 -1.73 -0.99z'/><path d='M12 14.22v2.47'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.85 3.96v10.11H5.2a0.69 0.69 0 0 1 -0.55 -1.1z'/><path d='M13.15 6.49l5.15 6.52a0.69 0.69 0 0 1 -0.55 1.06h-4.59z'/><path d='M3.5 16.37h17l-1.47 2.76a1.84 1.84 0 0 1 -1.61 0.92H6.58a1.84 1.84 0 0 1 -1.61 -0.92z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.07v2.3' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.77 3.37v10.85H4.7a0.74 0.74 0 0 1 -0.59 -1.18z'/><path d='M13.23 6.09l5.53 7a0.74 0.74 0 0 1 -0.59 1.14h-4.93z'/><path d='M2.88 16.69h18.25l-1.58 2.96a1.98 1.98 0 0 1 -1.73 0.99H6.18a1.98 1.98 0 0 1 -1.73 -0.99z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.77 3.37v10.85H4.7a0.74 0.74 0 0 1 -0.59 -1.18z'/><path d='M13.23 6.09l5.53 7a0.74 0.74 0 0 1 -0.59 1.14h-4.93z'/><path d='M2.88 16.69h18.25l-1.58 2.96a1.98 1.98 0 0 1 -1.73 0.99H6.18a1.98 1.98 0 0 1 -1.73 -0.99z'/><path d='M12 14.22v2.47'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.85 3.96v10.11H5.2a0.69 0.69 0 0 1 -0.55 -1.1z'/><path d='M13.15 6.49l5.15 6.52a0.69 0.69 0 0 1 -0.55 1.06h-4.59z'/><path d='M3.5 16.37h17l-1.47 2.76a1.84 1.84 0 0 1 -1.61 0.92H6.58a1.84 1.84 0 0 1 -1.61 -0.92z'/></g><g fill=\"none\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.07v2.3' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
