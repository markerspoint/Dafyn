<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.49 5.34L9.53 10.87Q7.71 12 9.53 13.13L18.49 18.66Q20.32 19.78 20.32 17.64L20.32 6.36Q20.32 4.22 18.49 5.34z'/><path d='M3.68 4.49v15.03'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.05 5.8L9.7 10.95Q8 12 9.7 13.05L18.05 18.2Q19.75 19.25 19.75 17.25L19.75 6.75Q19.75 4.75 18.05 5.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5v14' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.49 5.34L9.53 10.87Q7.71 12 9.53 13.13L18.49 18.66Q20.32 19.78 20.32 17.64L20.32 6.36Q20.32 4.22 18.49 5.34z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.49 5.34L9.53 10.87Q7.71 12 9.53 13.13L18.49 18.66Q20.32 19.78 20.32 17.64L20.32 6.36Q20.32 4.22 18.49 5.34z'/><path d='M3.68 4.49v15.03'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.05 5.8L9.7 10.95Q8 12 9.7 13.05L18.05 18.2Q19.75 19.25 19.75 17.25L19.75 6.75Q19.75 4.75 18.05 5.8z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5v14' stroke-width='1.5'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.05 5.8L9.7 10.95Q8 12 9.7 13.05L18.05 18.2Q19.75 19.25 19.75 17.25L19.75 6.75Q19.75 4.75 18.05 5.8z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 5v14' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
