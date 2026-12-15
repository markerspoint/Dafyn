<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.94a3.55 3.55 0 0 1 3.55 -3.55h2.64a2.03 2.03 0 0 1 1.52 0.69l1.37 1.59H17.57A3.55 3.55 0 0 1 21.12 10.23V16.06a3.55 3.55 0 0 1 -3.55 3.55h-11.15A3.55 3.55 0 0 1 2.88 16.06z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 7.94a3.55 3.55 0 0 1 3.55 -3.55h2.64a2.03 2.03 0 0 1 1.52 0.69l1.37 1.59H17.57A3.55 3.55 0 0 1 21.12 10.23V16.06a3.55 3.55 0 0 1 -3.55 3.55h-11.15A3.55 3.55 0 0 1 2.88 16.06z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.94a3.55 3.55 0 0 1 3.55 -3.55h2.64a2.03 2.03 0 0 1 1.52 0.69l1.37 1.59H17.57A3.55 3.55 0 0 1 21.12 10.23V16.06a3.55 3.55 0 0 1 -3.55 3.55h-11.15A3.55 3.55 0 0 1 2.88 16.06z'/></g>", "color": "<g fill=\"#3b82f6\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8.22a3.31 3.31 0 0 1 3.31 -3.31h2.46a1.89 1.89 0 0 1 1.42 0.64l1.28 1.48H17.19A3.31 3.31 0 0 1 20.5 10.35V15.78a3.31 3.31 0 0 1 -3.31 3.31h-10.39A3.31 3.31 0 0 1 3.5 15.78z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
