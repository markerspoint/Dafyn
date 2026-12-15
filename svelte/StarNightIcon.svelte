<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.46 5.56A7.48 7.48 0 1 0 18.41 13.94A5.89 5.89 0 0 1 10.46 5.56z'/><path d='M17.78 3.5c0.54 2.04 0.68 2.18 2.72 2.72c-2.04 0.54 -2.18 0.68 -2.72 2.72c-0.54 -2.04 -0.68 -2.18 -2.72 -2.72c2.04 -0.54 2.18 -0.68 2.72 -2.72z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.46 5.56A7.48 7.48 0 1 0 18.41 13.94A5.89 5.89 0 0 1 10.46 5.56z'/><path d='M17.78 3.5c0.54 2.04 0.68 2.18 2.72 2.72c-2.04 0.54 -2.18 0.68 -2.72 2.72c-0.54 -2.04 -0.68 -2.18 -2.72 -2.72c2.04 -0.54 2.18 -0.68 2.72 -2.72z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.46 5.56A7.48 7.48 0 1 0 18.41 13.94A5.89 5.89 0 0 1 10.46 5.56z'/><path d='M17.78 3.5c0.54 2.04 0.68 2.18 2.72 2.72c-2.04 0.54 -2.18 0.68 -2.72 2.72c-0.54 -2.04 -0.68 -2.18 -2.72 -2.72c2.04 -0.54 2.18 -0.68 2.72 -2.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.46 5.56A7.48 7.48 0 1 0 18.41 13.94A5.89 5.89 0 0 1 10.46 5.56z'/><path d='M17.78 3.5c0.54 2.04 0.68 2.18 2.72 2.72c-2.04 0.54 -2.18 0.68 -2.72 2.72c-0.54 -2.04 -0.68 -2.18 -2.72 -2.72c2.04 -0.54 2.18 -0.68 2.72 -2.72z'/></g>", "color": "<g fill=\"#f59e0b\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.46 5.56A7.48 7.48 0 1 0 18.41 13.94A5.89 5.89 0 0 1 10.46 5.56z'/><path d='M17.78 3.5c0.54 2.04 0.68 2.18 2.72 2.72c-2.04 0.54 -2.18 0.68 -2.72 2.72c-0.54 -2.04 -0.68 -2.18 -2.72 -2.72c2.04 -0.54 2.18 -0.68 2.72 -2.72z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
