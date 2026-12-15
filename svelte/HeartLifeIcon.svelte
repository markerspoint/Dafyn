<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.65c-0.39 0 -0.78 -0.15 -1.07 -0.39C6.75 15.82 3.5 12.81 3.5 9.11A4.76 4.76 0 0 1 8.21 4.35c1.55 0 2.91 0.78 3.79 1.94 0.87 -1.17 2.23 -1.94 3.79 -1.94a4.76 4.76 0 0 1 4.71 4.76c0 3.69 -3.25 6.7 -7.43 10.15-0.29 0.24 -0.68 0.39 -1.07 0.39z'/><path d='M12 9.21v4.86M9.57 11.64h4.86'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 9.21v4.86M9.57 11.64h4.86'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.65c-0.39 0 -0.78 -0.15 -1.07 -0.39C6.75 15.82 3.5 12.81 3.5 9.11A4.76 4.76 0 0 1 8.21 4.35c1.55 0 2.91 0.78 3.79 1.94 0.87 -1.17 2.23 -1.94 3.79 -1.94a4.76 4.76 0 0 1 4.71 4.76c0 3.69 -3.25 6.7 -7.43 10.15-0.29 0.24 -0.68 0.39 -1.07 0.39z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 19.65c-0.39 0 -0.78 -0.15 -1.07 -0.39C6.75 15.82 3.5 12.81 3.5 9.11A4.76 4.76 0 0 1 8.21 4.35c1.55 0 2.91 0.78 3.79 1.94 0.87 -1.17 2.23 -1.94 3.79 -1.94a4.76 4.76 0 0 1 4.71 4.76c0 3.69 -3.25 6.7 -7.43 10.15-0.29 0.24 -0.68 0.39 -1.07 0.39z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 19.65c-0.39 0 -0.78 -0.15 -1.07 -0.39C6.75 15.82 3.5 12.81 3.5 9.11A4.76 4.76 0 0 1 8.21 4.35c1.55 0 2.91 0.78 3.79 1.94 0.87 -1.17 2.23 -1.94 3.79 -1.94a4.76 4.76 0 0 1 4.71 4.76c0 3.69 -3.25 6.7 -7.43 10.15-0.29 0.24 -0.68 0.39 -1.07 0.39z'/><path d='M12 9.21v4.86M9.57 11.64h4.86'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
