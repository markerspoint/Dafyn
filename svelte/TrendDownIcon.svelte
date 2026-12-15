<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21.12 17.06Q21.12 18 20.19 18L15.03 18Q14.08 18 14.75 17.32L20.46 11.62Q21.12 10.96 21.12 11.89Z'/><path d='M2.88 6L8.88 12L12.78 8.09L19.04 14.35'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 16.71Q20.5 17.59 19.63 17.59L14.82 17.59Q13.94 17.59 14.56 16.96L19.88 11.65Q20.5 11.03 20.5 11.9Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.41L9.09 12L12.73 8.36L18.56 14.19'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M21.12 17.06Q21.12 18 20.19 18L15.03 18Q14.08 18 14.75 17.32L20.46 11.62Q21.12 10.96 21.12 11.89Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21.12 17.06Q21.12 18 20.19 18L15.03 18Q14.08 18 14.75 17.32L20.46 11.62Q21.12 10.96 21.12 11.89Z'/><path d='M2.88 6L8.88 12L12.78 8.09L19.04 14.35'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 16.71Q20.5 17.59 19.63 17.59L14.82 17.59Q13.94 17.59 14.56 16.96L19.88 11.65Q20.5 11.03 20.5 11.9Z'/></g><g fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.41L9.09 12L12.73 8.36L18.56 14.19'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 16.71Q20.5 17.59 19.63 17.59L14.82 17.59Q13.94 17.59 14.56 16.96L19.88 11.65Q20.5 11.03 20.5 11.9Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 6.41L9.09 12L12.73 8.36L18.56 14.19'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
