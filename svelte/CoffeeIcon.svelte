<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.28 10.23h13.07v6.26a4.63 4.63 0 0 1 -4.63 4.63h-3.81A4.63 4.63 0 0 1 3.28 16.5z'/><path d='M16.36 11.86h1.37a2.99 2.99 0 0 1 0 5.99H16.36'/><path d='M7.64 2.88c-0.81 0.81 -0.81 1.64 0 2.45s0.81 1.64 0 2.45M12 2.88c-0.81 0.81 -0.81 1.64 0 2.45s0.81 1.64 0 2.45'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.39 10.26h12.89v6.18a4.56 4.56 0 0 1 -4.56 4.56h-3.76A4.56 4.56 0 0 1 3.39 16.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.3 11.86h1.35a2.95 2.95 0 0 1 0 5.91H16.3' stroke-width='1.5'/><path d='M7.7 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42M12 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.28 10.23h13.07v6.26a4.63 4.63 0 0 1 -4.63 4.63h-3.81A4.63 4.63 0 0 1 3.28 16.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.28 10.23h13.07v6.26a4.63 4.63 0 0 1 -4.63 4.63h-3.81A4.63 4.63 0 0 1 3.28 16.5z'/><path d='M16.36 11.86h1.37a2.99 2.99 0 0 1 0 5.99H16.36'/><path d='M7.64 2.88c-0.81 0.81 -0.81 1.64 0 2.45s0.81 1.64 0 2.45M12 2.88c-0.81 0.81 -0.81 1.64 0 2.45s0.81 1.64 0 2.45'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.39 10.26h12.89v6.18a4.56 4.56 0 0 1 -4.56 4.56h-3.76A4.56 4.56 0 0 1 3.39 16.44z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.3 11.86h1.35a2.95 2.95 0 0 1 0 5.91H16.3' stroke-width='1.5'/><path d='M7.7 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42M12 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
