<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.59 10.5h11.1v5.32a3.93 3.93 0 0 1 -3.93 3.93h-3.24A3.93 3.93 0 0 1 4.59 15.82z'/><path d='M15.7 11.88h1.16a2.54 2.54 0 0 1 0 5.09H15.7'/><path d='M8.3 4.25c-0.69 0.69 -0.69 1.39 0 2.08s0.69 1.39 0 2.08M12 4.25c-0.69 0.69 -0.69 1.39 0 2.08s0.69 1.39 0 2.08'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.39 10.26h12.89v6.18a4.56 4.56 0 0 1 -4.56 4.56h-3.76A4.56 4.56 0 0 1 3.39 16.44z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.3 11.86h1.35a2.95 2.95 0 0 1 0 5.91H16.3' stroke-width='1.5'/><path d='M7.7 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42M12 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.59 10.5h11.1v5.32a3.93 3.93 0 0 1 -3.93 3.93h-3.24A3.93 3.93 0 0 1 4.59 15.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.59 10.5h11.1v5.32a3.93 3.93 0 0 1 -3.93 3.93h-3.24A3.93 3.93 0 0 1 4.59 15.82z'/><path d='M15.7 11.88h1.16a2.54 2.54 0 0 1 0 5.09H15.7'/><path d='M8.3 4.25c-0.69 0.69 -0.69 1.39 0 2.08s0.69 1.39 0 2.08M12 4.25c-0.69 0.69 -0.69 1.39 0 2.08s0.69 1.39 0 2.08'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.39 10.26h12.89v6.18a4.56 4.56 0 0 1 -4.56 4.56h-3.76A4.56 4.56 0 0 1 3.39 16.44z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.3 11.86h1.35a2.95 2.95 0 0 1 0 5.91H16.3' stroke-width='1.5'/><path d='M7.7 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42M12 3c-0.8 0.8 -0.8 1.61 0 2.42s0.8 1.61 0 2.42' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
