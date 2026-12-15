<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 12.12C7.25 12.12 4.75 9.62 4.75 5.62c4 0 6.5 2.5 6.5 6.5z'/><path d='M12.75 10.12c0 -4 2.5 -6.5 6.5 -6.5 0 4 -2.5 6.5 -6.5 6.5z'/><path d='M5.5 18.12a6.5 2.25 0 0 1 13 0 6.5 2.25 0 0 1 -13 0z'/><path d='M12 15.87V10.62'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 12.12C7.25 12.12 4.75 9.62 4.75 5.62c4 0 6.5 2.5 6.5 6.5z'/><path d='M12.75 10.12c0 -4 2.5 -6.5 6.5 -6.5 0 4 -2.5 6.5 -6.5 6.5z'/><path d='M5.5 18.12a6.5 2.25 0 0 1 13 0 6.5 2.25 0 0 1 -13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.87V10.62' stroke-width='1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.25 12.12C7.25 12.12 4.75 9.62 4.75 5.62c4 0 6.5 2.5 6.5 6.5z'/><path d='M12.75 10.12c0 -4 2.5 -6.5 6.5 -6.5 0 4 -2.5 6.5 -6.5 6.5z'/><path d='M5.5 18.12a6.5 2.25 0 0 1 13 0 6.5 2.25 0 0 1 -13 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 12.12C7.25 12.12 4.75 9.62 4.75 5.62c4 0 6.5 2.5 6.5 6.5z'/><path d='M12.75 10.12c0 -4 2.5 -6.5 6.5 -6.5 0 4 -2.5 6.5 -6.5 6.5z'/><path d='M5.5 18.12a6.5 2.25 0 0 1 13 0 6.5 2.25 0 0 1 -13 0z'/><path d='M12 15.87V10.62'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.25 12.12C7.25 12.12 4.75 9.62 4.75 5.62c4 0 6.5 2.5 6.5 6.5z'/><path d='M12.75 10.12c0 -4 2.5 -6.5 6.5 -6.5 0 4 -2.5 6.5 -6.5 6.5z'/><path d='M5.5 18.12a6.5 2.25 0 0 1 13 0 6.5 2.25 0 0 1 -13 0z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15.87V10.62' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
