<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='6.98' height='6.98' rx='2.42'/><rect x='14.15' y='14.15' width='6.98' height='6.98' rx='2.42'/><path d='M9.85 6.36h4.83a2.95 2.95 0 0 1 2.95 2.95v1.34M14.95 9.05l2.68 2.68 2.68 -2.68'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='14' y='14' width='6.5' height='6.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 6.75h4.5a2.75 2.75 0 0 1 2.75 2.75v1.25M14.75 9.25l2.5 2.5 2.5-2.5' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.88' y='2.88' width='6.98' height='6.98' rx='2.42'/><rect x='14.15' y='14.15' width='6.98' height='6.98' rx='2.42'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.88' y='2.88' width='6.98' height='6.98' rx='2.42'/><rect x='14.15' y='14.15' width='6.98' height='6.98' rx='2.42'/><path d='M9.85 6.36h4.83a2.95 2.95 0 0 1 2.95 2.95v1.34M14.95 9.05l2.68 2.68 2.68 -2.68'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='6.5' height='6.5' rx='2.25'/><rect x='14' y='14' width='6.5' height='6.5' rx='2.25'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 6.75h4.5a2.75 2.75 0 0 1 2.75 2.75v1.25M14.75 9.25l2.5 2.5 2.5-2.5' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
