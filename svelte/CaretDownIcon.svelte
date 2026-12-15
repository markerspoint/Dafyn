<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.11 15.97Q12 17.29 10.89 15.97L4.79 8.68Q3.68 7.36 5.4 7.36L18.6 7.36Q20.32 7.36 19.21 8.68Z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.11 15.97Q12 17.29 10.89 15.97L4.79 8.68Q3.68 7.36 5.4 7.36L18.6 7.36Q20.32 7.36 19.21 8.68Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.11 15.97Q12 17.29 10.89 15.97L4.79 8.68Q3.68 7.36 5.4 7.36L18.6 7.36Q20.32 7.36 19.21 8.68Z'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.03 15.7Q12 16.93 10.97 15.7L5.28 8.91Q4.25 7.68 5.85 7.68L18.15 7.68Q19.75 7.68 18.72 8.91Z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
