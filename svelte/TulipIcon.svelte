<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.43 3.64 9.21 6.17 12 2.88 14.79 6.17 17.57 3.64V8.96a5.57 5.57 0 0 1 -11.15 0z'/><path d='M12 20.62c-0.26 -2.79 -2.28 -5.07 -5.57 -5.32 0.26 3.04 2.53 5.32 5.57 5.32z'/><path d='M12 14.53v6.59'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 4.21 9.4 6.57 12 3.5 14.6 6.57 17.19 4.21V9.17a5.19 5.19 0 0 1 -10.39 0z'/><path d='M12 20.03c-0.24 -2.6 -2.12 -4.72 -5.19 -4.96 0.24 2.83 2.36 4.96 5.19 4.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.36v6.14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.43 3.64 9.21 6.17 12 2.88 14.79 6.17 17.57 3.64V8.96a5.57 5.57 0 0 1 -11.15 0z'/><path d='M12 20.62c-0.26 -2.79 -2.28 -5.07 -5.57 -5.32 0.26 3.04 2.53 5.32 5.57 5.32z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.43 3.64 9.21 6.17 12 2.88 14.79 6.17 17.57 3.64V8.96a5.57 5.57 0 0 1 -11.15 0z'/><path d='M12 20.62c-0.26 -2.79 -2.28 -5.07 -5.57 -5.32 0.26 3.04 2.53 5.32 5.57 5.32z'/><path d='M12 14.53v6.59'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.81 4.21 9.4 6.57 12 3.5 14.6 6.57 17.19 4.21V9.17a5.19 5.19 0 0 1 -10.39 0z'/><path d='M12 20.03c-0.24 -2.6 -2.12 -4.72 -5.19 -4.96 0.24 2.83 2.36 4.96 5.19 4.96z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14.36v6.14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
