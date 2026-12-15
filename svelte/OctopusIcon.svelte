<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a6.23 6.23 0 0 1 6.23 6.23V12.12c0 1.68 -1.44 3.11 -3.11 3.11h-6.23A3.11 3.11 0 0 1 5.77 12.12V9.73A6.23 6.23 0 0 1 12 3.5z'/><path d='M9.85 10.2v0.48M14.15 10.2v0.48'/><path d='M6.97 14.51c0 2.39 -0.96 4.07 -2.87 4.55M10.08 15.23c0 2.39 -0.24 4.07 -1.44 5.27M13.92 15.23c0 2.39 0.24 4.07 1.44 5.27M17.03 14.51c0 2.39 0.96 4.07 2.87 4.55'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.85 10.2v0.48M14.15 10.2v0.48'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a6.23 6.23 0 0 1 6.23 6.23V12.12c0 1.68 -1.44 3.11 -3.11 3.11h-6.23A3.11 3.11 0 0 1 5.77 12.12V9.73A6.23 6.23 0 0 1 12 3.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.97 14.51c0 2.39 -0.96 4.07 -2.87 4.55M10.08 15.23c0 2.39 -0.24 4.07 -1.44 5.27M13.92 15.23c0 2.39 0.24 4.07 1.44 5.27M17.03 14.51c0 2.39 0.96 4.07 2.87 4.55'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5a6.23 6.23 0 0 1 6.23 6.23V12.12c0 1.68 -1.44 3.11 -3.11 3.11h-6.23A3.11 3.11 0 0 1 5.77 12.12V9.73A6.23 6.23 0 0 1 12 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5a6.23 6.23 0 0 1 6.23 6.23V12.12c0 1.68 -1.44 3.11 -3.11 3.11h-6.23A3.11 3.11 0 0 1 5.77 12.12V9.73A6.23 6.23 0 0 1 12 3.5z'/><path d='M9.85 10.2v0.48M14.15 10.2v0.48'/><path d='M6.97 14.51c0 2.39 -0.96 4.07 -2.87 4.55M10.08 15.23c0 2.39 -0.24 4.07 -1.44 5.27M13.92 15.23c0 2.39 0.24 4.07 1.44 5.27M17.03 14.51c0 2.39 0.96 4.07 2.87 4.55'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
