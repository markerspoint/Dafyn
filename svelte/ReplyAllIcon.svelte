<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.4 8.89Q9.71 8.27 10.4 7.66L13.86 4.57Q14.53 3.97 14.53 4.88L14.53 11.67Q14.53 12.58 13.86 11.98Z'/><path d='M14.53 8.27C18.33 8.27 21.12 10.3 21.12 19.69'/><path d='M6.42 4.73L2.88 8.27L6.42 11.83'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.51 9.1Q9.87 8.53 10.51 7.96L13.73 5.08Q14.36 4.52 14.36 5.37L14.36 11.69Q14.36 12.54 13.73 11.98Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 8.53C17.9 8.53 20.5 10.42 20.5 19.16'/><path d='M6.8 5.23L3.5 8.53L6.8 11.84'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.4 8.89Q9.71 8.27 10.4 7.66L13.86 4.57Q14.53 3.97 14.53 4.88L14.53 11.67Q14.53 12.58 13.86 11.98Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.4 8.89Q9.71 8.27 10.4 7.66L13.86 4.57Q14.53 3.97 14.53 4.88L14.53 11.67Q14.53 12.58 13.86 11.98Z'/><path d='M14.53 8.27C18.33 8.27 21.12 10.3 21.12 19.69'/><path d='M6.42 4.73L2.88 8.27L6.42 11.83'/></g>", "color": "<g fill=\"#14b8a6\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.51 9.1Q9.87 8.53 10.51 7.96L13.73 5.08Q14.36 4.52 14.36 5.37L14.36 11.69Q14.36 12.54 13.73 11.98Z'/></g><g fill=\"none\" stroke=\"#14b8a6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.36 8.53C17.9 8.53 20.5 10.42 20.5 19.16'/><path d='M6.8 5.23L3.5 8.53L6.8 11.84'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
