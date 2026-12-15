<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='6.5' width='18' height='3' rx='1.5'/><rect x='3' y='13.5' width='18' height='3' rx='1.5'/><path d='M5.5 3.5v3M18.5 3.5v3M5.5 9.5v4M18.5 9.5v4M5.5 16.5v4M18.5 16.5v4'/><path d='M8 13.5l8-4M8 20.5l8-4'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='6.5' width='18' height='3' rx='1.5'/><rect x='3' y='13.5' width='18' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 3.5v3M18.5 3.5v3M5.5 9.5v4M18.5 9.5v4M5.5 16.5v4M18.5 16.5v4'/><path d='M8 13.5l8-4M8 20.5l8-4'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='6.5' width='18' height='3' rx='1.5'/><rect x='3' y='13.5' width='18' height='3' rx='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='6.5' width='18' height='3' rx='1.5'/><rect x='3' y='13.5' width='18' height='3' rx='1.5'/><path d='M5.5 3.5v3M18.5 3.5v3M5.5 9.5v4M18.5 9.5v4M5.5 16.5v4M18.5 16.5v4'/><path d='M8 13.5l8-4M8 20.5l8-4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
