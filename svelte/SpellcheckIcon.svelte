<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 14.11 7.64 3.27 12.4 14.11M4.57 10.41h6.14'/><path d='M11.6 17.55l3.18 3.18 6.34 -6.88'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72' fill='none' stroke-width='3'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41' fill='none' stroke-width='3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 14.11 7.64 3.27 12.4 14.11M4.57 10.41h6.14' fill='none' stroke-width='3'/><path d='M11.6 17.55l3.18 3.18 6.34 -6.88' fill='none' stroke-width='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 14.11 7.64 3.27 12.4 14.11M4.57 10.41h6.14'/><path d='M11.6 17.55l3.18 3.18 6.34 -6.88'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 13.97 7.94 3.87 12.37 13.97M5.08 10.52h5.72' fill='none' stroke-width='3'/><path d='M11.63 17.17l2.96 2.96 5.91 -6.41' fill='none' stroke-width='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
