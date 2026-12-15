<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.03 3.14a2.15 2.15 0 0 1 1.93 0l7.35 3.7c0.75 0.38 0.75 1.45 0 1.82l-7.35 3.7a2.15 2.15 0 0 1 -1.93 0L3.68 8.67c-0.75 -0.38 -0.75 -1.45 0 -1.82z'/><path d='M3.14 12.59l7.89 3.97a2.15 2.15 0 0 0 1.93 0l7.89 -3.97M3.14 16.88l7.89 3.97a2.15 2.15 0 0 0 1.93 0l7.89 -3.97'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.1 3.75a2 2 0 0 1 1.8 0l6.85 3.45c0.7 0.35 0.7 1.35 0 1.7l-6.85 3.45a2 2 0 0 1 -1.8 0L4.25 8.9c-0.7 -0.35 -0.7 -1.35 0 -1.7z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 12.55l7.35 3.7a2 2 0 0 0 1.8 0l7.35 -3.7M3.75 16.55l7.35 3.7a2 2 0 0 0 1.8 0l7.35 -3.7' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.03 3.14a2.15 2.15 0 0 1 1.93 0l7.35 3.7c0.75 0.38 0.75 1.45 0 1.82l-7.35 3.7a2.15 2.15 0 0 1 -1.93 0L3.68 8.67c-0.75 -0.38 -0.75 -1.45 0 -1.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.03 3.14a2.15 2.15 0 0 1 1.93 0l7.35 3.7c0.75 0.38 0.75 1.45 0 1.82l-7.35 3.7a2.15 2.15 0 0 1 -1.93 0L3.68 8.67c-0.75 -0.38 -0.75 -1.45 0 -1.82z'/><path d='M3.14 12.59l7.89 3.97a2.15 2.15 0 0 0 1.93 0l7.89 -3.97M3.14 16.88l7.89 3.97a2.15 2.15 0 0 0 1.93 0l7.89 -3.97'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.1 3.75a2 2 0 0 1 1.8 0l6.85 3.45c0.7 0.35 0.7 1.35 0 1.7l-6.85 3.45a2 2 0 0 1 -1.8 0L4.25 8.9c-0.7 -0.35 -0.7 -1.35 0 -1.7z'/></g><g fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 12.55l7.35 3.7a2 2 0 0 0 1.8 0l7.35 -3.7M3.75 16.55l7.35 3.7a2 2 0 0 0 1.8 0l7.35 -3.7' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
