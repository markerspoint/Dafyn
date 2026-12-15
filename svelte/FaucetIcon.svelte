<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.08 7.58h10.47a5.37 5.37 0 0 1 5.37 5.37v1.34h-4.56V13.48a1.07 1.07 0 0 0 -1.07 -1.07H4.08z'/><path d='M17.66 16.97c0.91 1.02 1.5 1.77 1.5 2.52a1.5 1.5 0 0 1 -3.01 0c0 -0.75 0.59 -1.5 1.5 -2.52z'/><path d='M9.71 7.58V4.36M6.22 3.01h6.98'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.62 7.88h9.75a5 5 0 0 1 5 5v1.25h-4.25V13.38a1 1 0 0 0 -1 -1H4.62z'/><path d='M17.27 16.63c0.85 0.95 1.4 1.65 1.4 2.35a1.4 1.4 0 0 1 -2.8 0c0 -0.7 0.55 -1.4 1.4 -2.35z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.87 7.88V4.88M6.62 3.63h6.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.08 7.58h10.47a5.37 5.37 0 0 1 5.37 5.37v1.34h-4.56V13.48a1.07 1.07 0 0 0 -1.07 -1.07H4.08z'/><path d='M17.66 16.97c0.91 1.02 1.5 1.77 1.5 2.52a1.5 1.5 0 0 1 -3.01 0c0 -0.75 0.59 -1.5 1.5 -2.52z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.08 7.58h10.47a5.37 5.37 0 0 1 5.37 5.37v1.34h-4.56V13.48a1.07 1.07 0 0 0 -1.07 -1.07H4.08z'/><path d='M17.66 16.97c0.91 1.02 1.5 1.77 1.5 2.52a1.5 1.5 0 0 1 -3.01 0c0 -0.75 0.59 -1.5 1.5 -2.52z'/><path d='M9.71 7.58V4.36M6.22 3.01h6.98'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.62 7.88h9.75a5 5 0 0 1 5 5v1.25h-4.25V13.38a1 1 0 0 0 -1 -1H4.62z'/><path d='M17.27 16.63c0.85 0.95 1.4 1.65 1.4 2.35a1.4 1.4 0 0 1 -2.8 0c0 -0.7 0.55 -1.4 1.4 -2.35z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.87 7.88V4.88M6.62 3.63h6.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
