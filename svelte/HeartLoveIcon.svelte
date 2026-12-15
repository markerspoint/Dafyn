<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.42 20.5C5.71 17.55 3.55 14.81 3.55 11.86A3.54 3.54 0 0 1 10.42 10.29A3.54 3.54 0 0 1 17.29 11.86C17.29 14.81 15.13 17.55 10.42 20.5z'/><path d='M18.09 7.9C16.47 6.89 15.72 5.94 15.72 4.92A1.22 1.22 0 0 1 18.09 4.39A1.22 1.22 0 0 1 20.47 4.92C20.47 5.94 19.72 6.89 18.09 7.9z' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.42 20.5C5.71 17.55 3.55 14.81 3.55 11.86A3.54 3.54 0 0 1 10.42 10.29A3.54 3.54 0 0 1 17.29 11.86C17.29 14.81 15.13 17.55 10.42 20.5z'/><path d='M18.09 7.9C16.47 6.89 15.72 5.94 15.72 4.92A1.22 1.22 0 0 1 18.09 4.39A1.22 1.22 0 0 1 20.47 4.92C20.47 5.94 19.72 6.89 18.09 7.9z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.42 20.5C5.71 17.55 3.55 14.81 3.55 11.86A3.54 3.54 0 0 1 10.42 10.29A3.54 3.54 0 0 1 17.29 11.86C17.29 14.81 15.13 17.55 10.42 20.5z'/><path d='M18.09 7.9C16.47 6.89 15.72 5.94 15.72 4.92A1.22 1.22 0 0 1 18.09 4.39A1.22 1.22 0 0 1 20.47 4.92C20.47 5.94 19.72 6.89 18.09 7.9z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.42 20.5C5.71 17.55 3.55 14.81 3.55 11.86A3.54 3.54 0 0 1 10.42 10.29A3.54 3.54 0 0 1 17.29 11.86C17.29 14.81 15.13 17.55 10.42 20.5z'/><path d='M18.09 7.9C16.47 6.89 15.72 5.94 15.72 4.92A1.22 1.22 0 0 1 18.09 4.39A1.22 1.22 0 0 1 20.47 4.92C20.47 5.94 19.72 6.89 18.09 7.9z' fill='currentColor'/></g>", "color": "<g fill=\"#ef4444\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.42 20.5C5.71 17.55 3.55 14.81 3.55 11.86A3.54 3.54 0 0 1 10.42 10.29A3.54 3.54 0 0 1 17.29 11.86C17.29 14.81 15.13 17.55 10.42 20.5z'/><path d='M18.09 7.9C16.47 6.89 15.72 5.94 15.72 4.92A1.22 1.22 0 0 1 18.09 4.39A1.22 1.22 0 0 1 20.47 4.92C20.47 5.94 19.72 6.89 18.09 7.9z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
