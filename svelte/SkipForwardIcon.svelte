<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.51 5.34L14.47 10.87Q16.29 12 14.47 13.13L5.51 18.66Q3.68 19.78 3.68 17.64L3.68 6.36Q3.68 4.22 5.51 5.34z'/><path d='M20.32 4.49v15.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.75 5v14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.51 5.34L14.47 10.87Q16.29 12 14.47 13.13L5.51 18.66Q3.68 19.78 3.68 17.64L3.68 6.36Q3.68 4.22 5.51 5.34z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.51 5.34L14.47 10.87Q16.29 12 14.47 13.13L5.51 18.66Q3.68 19.78 3.68 17.64L3.68 6.36Q3.68 4.22 5.51 5.34z'/><path d='M20.32 4.49v15.03'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/></g><g fill=\"none\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.75 5v14' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.95 5.8L14.3 10.95Q16 12 14.3 13.05L5.95 18.2Q4.25 19.25 4.25 17.25L4.25 6.75Q4.25 4.75 5.95 5.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.75 5v14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
