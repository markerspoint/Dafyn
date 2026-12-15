<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 16.85Q20.75 17.75 19.85 17.75L14.9 17.75Q14 17.75 14.64 17.11L20.11 11.64Q20.75 11 20.75 11.9Z'/><path d='M3.25 6.25L9 12L12.75 8.25L18.75 14.25'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 16.85Q20.75 17.75 19.85 17.75L14.9 17.75Q14 17.75 14.64 17.11L20.11 11.64Q20.75 11 20.75 11.9Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.25 6.25L9 12L12.75 8.25L18.75 14.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M20.75 16.85Q20.75 17.75 19.85 17.75L14.9 17.75Q14 17.75 14.64 17.11L20.11 11.64Q20.75 11 20.75 11.9Z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M20.75 16.85Q20.75 17.75 19.85 17.75L14.9 17.75Q14 17.75 14.64 17.11L20.11 11.64Q20.75 11 20.75 11.9Z'/><path d='M3.25 6.25L9 12L12.75 8.25L18.75 14.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
