<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.71 4.63A9.14 9.14 0 0 1 16.29 4.63L13.6 9.7A3.39 3.39 0 0 0 10.4 9.7z'/><path d='M21.12 13.02A9.14 9.14 0 0 1 16.84 20.45L13.79 15.57A3.39 3.39 0 0 0 15.39 12.82z'/><path d='M7.16 20.45A9.14 9.14 0 0 1 2.88 13.02L8.61 12.82A3.39 3.39 0 0 0 10.21 15.57z'/><circle cx='12' cy='12.7' r='0.78' fill='currentColor'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 5.13A8.51 8.51 0 0 1 16 5.13L13.49 9.86A3.16 3.16 0 0 0 10.51 9.86z'/><path d='M20.5 12.95A8.51 8.51 0 0 1 16.51 19.87L13.67 15.33A3.16 3.16 0 0 0 15.16 12.76z'/><path d='M7.49 19.87A8.51 8.51 0 0 1 3.5 12.95L8.84 12.76A3.16 3.16 0 0 0 10.33 15.33z'/><circle cx='12' cy='12.65' r='0.73'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.71 4.63A9.14 9.14 0 0 1 16.29 4.63L13.6 9.7A3.39 3.39 0 0 0 10.4 9.7z'/><path d='M21.12 13.02A9.14 9.14 0 0 1 16.84 20.45L13.79 15.57A3.39 3.39 0 0 0 15.39 12.82z'/><path d='M7.16 20.45A9.14 9.14 0 0 1 2.88 13.02L8.61 12.82A3.39 3.39 0 0 0 10.21 15.57z'/><circle cx='12' cy='12.7' r='0.78'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.71 4.63A9.14 9.14 0 0 1 16.29 4.63L13.6 9.7A3.39 3.39 0 0 0 10.4 9.7z'/><path d='M21.12 13.02A9.14 9.14 0 0 1 16.84 20.45L13.79 15.57A3.39 3.39 0 0 0 15.39 12.82z'/><path d='M7.16 20.45A9.14 9.14 0 0 1 2.88 13.02L8.61 12.82A3.39 3.39 0 0 0 10.21 15.57z'/><circle cx='12' cy='12.7' r='0.78' fill='currentColor'/></g>", "color": "<g fill=\"#f97316\" stroke=\"#f97316\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 5.13A8.51 8.51 0 0 1 16 5.13L13.49 9.86A3.16 3.16 0 0 0 10.51 9.86z'/><path d='M20.5 12.95A8.51 8.51 0 0 1 16.51 19.87L13.67 15.33A3.16 3.16 0 0 0 15.16 12.76z'/><path d='M7.49 19.87A8.51 8.51 0 0 1 3.5 12.95L8.84 12.76A3.16 3.16 0 0 0 10.33 15.33z'/><circle cx='12' cy='12.65' r='0.73'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
