<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 9.57a5.83 5.83 0 0 1 11.66 0v3.16c0 0.97 0.39 1.85 1.07 2.53l0.39 0.39c0.49 0.49 0.15 1.21 -0.53 1.21H5.25c-0.68 0 -1.02 -0.73 -0.53 -1.21l0.39 -0.39A3.59 3.59 0 0 0 6.17 12.72z'/><path d='M10.06 19.52c0.49 0.58 1.17 0.97 1.94 0.97s1.46 -0.39 1.94 -0.97'/><path d='M3.99 3.5 20.01 19.52'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.99 3.5 20.01 19.52' stroke-width='5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 9.57a5.83 5.83 0 0 1 11.66 0v3.16c0 0.97 0.39 1.85 1.07 2.53l0.39 0.39c0.49 0.49 0.15 1.21 -0.53 1.21H5.25c-0.68 0 -1.02 -0.73 -0.53 -1.21l0.39 -0.39A3.59 3.59 0 0 0 6.17 12.72z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.06 19.52c0.49 0.58 1.17 0.97 1.94 0.97s1.46 -0.39 1.94 -0.97'/><path d='M3.99 3.5 20.01 19.52'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.17 9.57a5.83 5.83 0 0 1 11.66 0v3.16c0 0.97 0.39 1.85 1.07 2.53l0.39 0.39c0.49 0.49 0.15 1.21 -0.53 1.21H5.25c-0.68 0 -1.02 -0.73 -0.53 -1.21l0.39 -0.39A3.59 3.59 0 0 0 6.17 12.72z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.17 9.57a5.83 5.83 0 0 1 11.66 0v3.16c0 0.97 0.39 1.85 1.07 2.53l0.39 0.39c0.49 0.49 0.15 1.21 -0.53 1.21H5.25c-0.68 0 -1.02 -0.73 -0.53 -1.21l0.39 -0.39A3.59 3.59 0 0 0 6.17 12.72z'/><path d='M10.06 19.52c0.49 0.58 1.17 0.97 1.94 0.97s1.46 -0.39 1.94 -0.97'/><path d='M3.99 3.5 20.01 19.52'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
