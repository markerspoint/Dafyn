<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.28 5.33A7.46 7.46 0 0 1 18.36 13.45M15.97 17.96A7.46 7.46 0 0 1 6.37 18.3M3.67 13.97A7.46 7.46 0 0 1 8.17 5.5'/><path d='M18.01 15.92L20.5 13.26L16.36 12.68z'/><path d='M4.41 16.77L5.48 20.25L8.05 16.96z'/><path d='M10.48 4.57L6.93 3.75L8.49 7.62z'/></g>", "solid": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.01 15.92L20.5 13.26L16.36 12.68z'/><path d='M4.41 16.77L5.48 20.25L8.05 16.96z'/><path d='M10.48 4.57L6.93 3.75L8.49 7.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.28 5.33A7.46 7.46 0 0 1 18.36 13.45M15.97 17.96A7.46 7.46 0 0 1 6.37 18.3M3.67 13.97A7.46 7.46 0 0 1 8.17 5.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M18.01 15.92L20.5 13.26L16.36 12.68z'/><path d='M4.41 16.77L5.48 20.25L8.05 16.96z'/><path d='M10.48 4.57L6.93 3.75L8.49 7.62z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.28 5.33A7.46 7.46 0 0 1 18.36 13.45M15.97 17.96A7.46 7.46 0 0 1 6.37 18.3M3.67 13.97A7.46 7.46 0 0 1 8.17 5.5'/><path d='M18.01 15.92L20.5 13.26L16.36 12.68z'/><path d='M4.41 16.77L5.48 20.25L8.05 16.96z'/><path d='M10.48 4.57L6.93 3.75L8.49 7.62z'/></g>", "color": "<g fill=\"#22c55e\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.01 15.92L20.5 13.26L16.36 12.68z'/><path d='M4.41 16.77L5.48 20.25L8.05 16.96z'/><path d='M10.48 4.57L6.93 3.75L8.49 7.62z'/></g><g fill=\"none\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.28 5.33A7.46 7.46 0 0 1 18.36 13.45M15.97 17.96A7.46 7.46 0 0 1 6.37 18.3M3.67 13.97A7.46 7.46 0 0 1 8.17 5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
