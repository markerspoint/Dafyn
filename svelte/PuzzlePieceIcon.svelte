<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 7.28h3.07a2.36 2.36 0 1 1 3.78 0H14.83a2.36 2.36 0 0 1 2.36 2.36v1.65a2.36 2.36 0 1 1 0 3.78V17.67a2.36 2.36 0 0 1 -2.36 2.36H6.33A2.36 2.36 0 0 1 3.97 17.67V9.64A2.36 2.36 0 0 1 6.33 7.28z' transform='translate(-0.47 0.24)'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 7.28h3.07a2.36 2.36 0 1 1 3.78 0H14.83a2.36 2.36 0 0 1 2.36 2.36v1.65a2.36 2.36 0 1 1 0 3.78V17.67a2.36 2.36 0 0 1 -2.36 2.36H6.33A2.36 2.36 0 0 1 3.97 17.67V9.64A2.36 2.36 0 0 1 6.33 7.28z' transform='translate(-0.47 0.24)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.33 7.28h3.07a2.36 2.36 0 1 1 3.78 0H14.83a2.36 2.36 0 0 1 2.36 2.36v1.65a2.36 2.36 0 1 1 0 3.78V17.67a2.36 2.36 0 0 1 -2.36 2.36H6.33A2.36 2.36 0 0 1 3.97 17.67V9.64A2.36 2.36 0 0 1 6.33 7.28z' transform='translate(-0.47 0.24)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 7.28h3.07a2.36 2.36 0 1 1 3.78 0H14.83a2.36 2.36 0 0 1 2.36 2.36v1.65a2.36 2.36 0 1 1 0 3.78V17.67a2.36 2.36 0 0 1 -2.36 2.36H6.33A2.36 2.36 0 0 1 3.97 17.67V9.64A2.36 2.36 0 0 1 6.33 7.28z' transform='translate(-0.47 0.24)'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.33 7.28h3.07a2.36 2.36 0 1 1 3.78 0H14.83a2.36 2.36 0 0 1 2.36 2.36v1.65a2.36 2.36 0 1 1 0 3.78V17.67a2.36 2.36 0 0 1 -2.36 2.36H6.33A2.36 2.36 0 0 1 3.97 17.67V9.64A2.36 2.36 0 0 1 6.33 7.28z' transform='translate(-0.47 0.24)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
