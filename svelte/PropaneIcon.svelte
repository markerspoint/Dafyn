<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.86' y='7.04' width='12.28' height='13.46' rx='4.72'/><path d='M9.17 7.04V4.91a1.42 1.42 0 0 1 1.42 -1.42h2.83a1.42 1.42 0 0 1 1.42 1.42V7.04'/><path d='M12 10.34c1.65 1.51 2.6 2.83 2.6 4.16a2.6 2.6 0 0 1 -5.19 0c0 -0.85 0.38 -1.61 1.04 -2.22 0.14 0.71 0.47 1.04 0.9 1.13-0.14 -1.09 0.19 -2.12 0.66 -3.07z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.34c1.65 1.51 2.6 2.83 2.6 4.16a2.6 2.6 0 0 1 -5.19 0c0 -0.85 0.38 -1.61 1.04 -2.22 0.14 0.71 0.47 1.04 0.9 1.13-0.14 -1.09 0.19 -2.12 0.66 -3.07z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.86' y='7.04' width='12.28' height='13.46' rx='4.72'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 7.04V4.91a1.42 1.42 0 0 1 1.42 -1.42h2.83a1.42 1.42 0 0 1 1.42 1.42V7.04'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.86' y='7.04' width='12.28' height='13.46' rx='4.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.86' y='7.04' width='12.28' height='13.46' rx='4.72'/><path d='M9.17 7.04V4.91a1.42 1.42 0 0 1 1.42 -1.42h2.83a1.42 1.42 0 0 1 1.42 1.42V7.04'/><path d='M12 10.34c1.65 1.51 2.6 2.83 2.6 4.16a2.6 2.6 0 0 1 -5.19 0c0 -0.85 0.38 -1.61 1.04 -2.22 0.14 0.71 0.47 1.04 0.9 1.13-0.14 -1.09 0.19 -2.12 0.66 -3.07z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
