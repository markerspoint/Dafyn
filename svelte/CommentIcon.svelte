<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.71A4.83 4.83 0 0 1 7.71 2.88H16.29A4.83 4.83 0 0 1 21.12 7.71V12.81A4.83 4.83 0 0 1 16.29 17.64H14.68L12 20.86L9.32 17.64H7.71A4.83 4.83 0 0 1 2.88 12.81z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.88 7.71A4.83 4.83 0 0 1 7.71 2.88H16.29A4.83 4.83 0 0 1 21.12 7.71V12.81A4.83 4.83 0 0 1 16.29 17.64H14.68L12 20.86L9.32 17.64H7.71A4.83 4.83 0 0 1 2.88 12.81z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.88 7.71A4.83 4.83 0 0 1 7.71 2.88H16.29A4.83 4.83 0 0 1 21.12 7.71V12.81A4.83 4.83 0 0 1 16.29 17.64H14.68L12 20.86L9.32 17.64H7.71A4.83 4.83 0 0 1 2.88 12.81z'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g>", "tonal": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H14.5L12 20.25L9.5 17.25H8A4.5 4.5 0 0 1 3.5 12.75z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
