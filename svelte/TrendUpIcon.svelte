<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21.12 6.94Q21.12 6 20.19 6L15.03 6Q14.08 6 14.75 6.68L20.46 12.38Q21.12 13.04 21.12 12.11Z'/><path d='M2.88 18L8.88 12L12.78 15.91L19.04 9.65'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 7.29Q20.5 6.41 19.63 6.41L14.82 6.41Q13.94 6.41 14.56 7.04L19.88 12.35Q20.5 12.97 20.5 12.1Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.59L9.09 12L12.73 15.64L18.56 9.81'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M21.12 6.94Q21.12 6 20.19 6L15.03 6Q14.08 6 14.75 6.68L20.46 12.38Q21.12 13.04 21.12 12.11Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21.12 6.94Q21.12 6 20.19 6L15.03 6Q14.08 6 14.75 6.68L20.46 12.38Q21.12 13.04 21.12 12.11Z'/><path d='M2.88 18L8.88 12L12.78 15.91L19.04 9.65'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 7.29Q20.5 6.41 19.63 6.41L14.82 6.41Q13.94 6.41 14.56 7.04L19.88 12.35Q20.5 12.97 20.5 12.1Z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.59L9.09 12L12.73 15.64L18.56 9.81'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.5 7.29Q20.5 6.41 19.63 6.41L14.82 6.41Q13.94 6.41 14.56 7.04L19.88 12.35Q20.5 12.97 20.5 12.1Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 17.59L9.09 12L12.73 15.64L18.56 9.81'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
