<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.35 2.88h7.3a1.61 1.61 0 0 1 1.5 1.07l2.68 6.44a1.61 1.61 0 0 1 -1.5 2.15H5.67a1.61 1.61 0 0 1 -1.5 -2.15l2.68 -6.44a1.61 1.61 0 0 1 1.5 -1.07z'/><rect x='7.17' y='19.25' width='9.66' height='1.88' rx='0.94'/><path d='M12 12.54v6.71'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.5h6.8a1.5 1.5 0 0 1 1.4 1l2.5 6a1.5 1.5 0 0 1-1.4 2H6.1a1.5 1.5 0 0 1-1.4-2l2.5-6a1.5 1.5 0 0 1 1.4-1z'/><rect x='7.5' y='18.75' width='9' height='1.75' rx='.875'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5v6.25' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.35 2.88h7.3a1.61 1.61 0 0 1 1.5 1.07l2.68 6.44a1.61 1.61 0 0 1 -1.5 2.15H5.67a1.61 1.61 0 0 1 -1.5 -2.15l2.68 -6.44a1.61 1.61 0 0 1 1.5 -1.07z'/><rect x='7.17' y='19.25' width='9.66' height='1.88' rx='0.94'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.35 2.88h7.3a1.61 1.61 0 0 1 1.5 1.07l2.68 6.44a1.61 1.61 0 0 1 -1.5 2.15H5.67a1.61 1.61 0 0 1 -1.5 -2.15l2.68 -6.44a1.61 1.61 0 0 1 1.5 -1.07z'/><rect x='7.17' y='19.25' width='9.66' height='1.88' rx='0.94'/><path d='M12 12.54v6.71'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.6 3.5h6.8a1.5 1.5 0 0 1 1.4 1l2.5 6a1.5 1.5 0 0 1-1.4 2H6.1a1.5 1.5 0 0 1-1.4-2l2.5-6a1.5 1.5 0 0 1 1.4-1z'/><rect x='7.5' y='18.75' width='9' height='1.75' rx='.875'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.5v6.25' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
