<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.75 8.5h6.25l3.25 3.5-3.25 3.5H3.75z'/><path d='M12.75 8.5h4.5l3 3.5-3 3.5H12.75l3 -3.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
