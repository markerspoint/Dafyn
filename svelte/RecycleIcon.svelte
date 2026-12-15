<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.32 4.87A7.5 7.5 0 0 1 19.43 13.04M17.02 17.57A7.5 7.5 0 0 1 7.38 17.91M4.66 13.56A7.5 7.5 0 0 1 9.19 5.05'/><path d='M19.08 15.52L21.58 12.84L17.42 12.26z'/><path d='M5.41 16.37L6.48 19.87L9.07 16.56z'/><path d='M11.51 4.11L7.94 3.29L9.51 7.18z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M19.08 15.52L21.58 12.84L17.42 12.26z'/><path d='M5.41 16.37L6.48 19.87L9.07 16.56z'/><path d='M11.51 4.11L7.94 3.29L9.51 7.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.32 4.87A7.5 7.5 0 0 1 19.43 13.04M17.02 17.57A7.5 7.5 0 0 1 7.38 17.91M4.66 13.56A7.5 7.5 0 0 1 9.19 5.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M19.08 15.52L21.58 12.84L17.42 12.26z'/><path d='M5.41 16.37L6.48 19.87L9.07 16.56z'/><path d='M11.51 4.11L7.94 3.29L9.51 7.18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.32 4.87A7.5 7.5 0 0 1 19.43 13.04M17.02 17.57A7.5 7.5 0 0 1 7.38 17.91M4.66 13.56A7.5 7.5 0 0 1 9.19 5.05'/><path d='M19.08 15.52L21.58 12.84L17.42 12.26z'/><path d='M5.41 16.37L6.48 19.87L9.07 16.56z'/><path d='M11.51 4.11L7.94 3.29L9.51 7.18z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
