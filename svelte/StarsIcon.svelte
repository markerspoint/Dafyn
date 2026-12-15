<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.45 6.64L12.54 11.07L17.4 11.7L13.84 15.06L14.75 19.86L10.45 17.51L6.16 19.86L7.06 15.06L3.5 11.7L8.36 11.07z'/><path d='M17.99 4.13c0.5 1.88 0.63 2.01 2.51 2.51c-1.88 0.5 -2.01 0.63 -2.51 2.51c-0.5 -1.88 -0.63 -2.01 -2.51 -2.51c1.88 -0.5 2.01 -0.63 2.51 -2.51z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.45 6.64L12.54 11.07L17.4 11.7L13.84 15.06L14.75 19.86L10.45 17.51L6.16 19.86L7.06 15.06L3.5 11.7L8.36 11.07z'/><path d='M17.99 4.13c0.5 1.88 0.63 2.01 2.51 2.51c-1.88 0.5 -2.01 0.63 -2.51 2.51c-0.5 -1.88 -0.63 -2.01 -2.51 -2.51c1.88 -0.5 2.01 -0.63 2.51 -2.51z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.45 6.64L12.54 11.07L17.4 11.7L13.84 15.06L14.75 19.86L10.45 17.51L6.16 19.86L7.06 15.06L3.5 11.7L8.36 11.07z'/><path d='M17.99 4.13c0.5 1.88 0.63 2.01 2.51 2.51c-1.88 0.5 -2.01 0.63 -2.51 2.51c-0.5 -1.88 -0.63 -2.01 -2.51 -2.51c1.88 -0.5 2.01 -0.63 2.51 -2.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.45 6.64L12.54 11.07L17.4 11.7L13.84 15.06L14.75 19.86L10.45 17.51L6.16 19.86L7.06 15.06L3.5 11.7L8.36 11.07z'/><path d='M17.99 4.13c0.5 1.88 0.63 2.01 2.51 2.51c-1.88 0.5 -2.01 0.63 -2.51 2.51c-0.5 -1.88 -0.63 -2.01 -2.51 -2.51c1.88 -0.5 2.01 -0.63 2.51 -2.51z'/></g>", "color": "<g fill=\"#ec4899\" stroke=\"#ec4899\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.45 6.64L12.54 11.07L17.4 11.7L13.84 15.06L14.75 19.86L10.45 17.51L6.16 19.86L7.06 15.06L3.5 11.7L8.36 11.07z'/><path d='M17.99 4.13c0.5 1.88 0.63 2.01 2.51 2.51c-1.88 0.5 -2.01 0.63 -2.51 2.51c-0.5 -1.88 -0.63 -2.01 -2.51 -2.51c1.88 -0.5 2.01 -0.63 2.51 -2.51z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
