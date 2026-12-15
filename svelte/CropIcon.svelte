<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 2.88V14.96a2.46 2.46 0 0 0 2.46 2.46h12.08M2.88 6.57H14.96a2.46 2.46 0 0 1 2.46 2.46v12.08'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.65' y='6.65' width='10.71' height='10.71' rx='2.43'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.65 3V14.91a2.43 2.43 0 0 0 2.43 2.43h11.91M3 6.65H14.91a2.43 2.43 0 0 1 2.43 2.43v11.91' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.57' y='6.57' width='10.86' height='10.86' rx='2.46'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.57 2.88V14.96a2.46 2.46 0 0 0 2.46 2.46h12.08M2.88 6.57H14.96a2.46 2.46 0 0 1 2.46 2.46v12.08'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.65' y='6.65' width='10.71' height='10.71' rx='2.43'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.65 3V14.91a2.43 2.43 0 0 0 2.43 2.43h11.91M3 6.65H14.91a2.43 2.43 0 0 1 2.43 2.43v11.91' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.65' y='6.65' width='10.71' height='10.71' rx='2.43'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.65 3V14.91a2.43 2.43 0 0 0 2.43 2.43h11.91M3 6.65H14.91a2.43 2.43 0 0 1 2.43 2.43v11.91' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
