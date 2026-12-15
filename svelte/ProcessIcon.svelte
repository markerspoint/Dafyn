<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 5.02h4.83l3.76 6.98-3.76 6.98H2.88l3.76 -6.98z'/><path d='M12.54 5.02h4.83l3.76 6.98-3.76 6.98H12.54l3.76 -6.98z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 5.02h4.83l3.76 6.98-3.76 6.98H2.88l3.76 -6.98z'/><path d='M12.54 5.02h4.83l3.76 6.98-3.76 6.98H12.54l3.76 -6.98z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 5.02h4.83l3.76 6.98-3.76 6.98H2.88l3.76 -6.98z'/><path d='M12.54 5.02h4.83l3.76 6.98-3.76 6.98H12.54l3.76 -6.98z'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h4.5l3.5 6.5-3.5 6.5H3.5l3.5-6.5z'/><path d='M12.5 5.5h4.5l3.5 6.5-3.5 6.5H12.5l3.5-6.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
