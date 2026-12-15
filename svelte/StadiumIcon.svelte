<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.79c2.09 -1.89 4.82 -2.93 7.75 -2.93s5.66 1.05 7.75 2.93v5.24a2.09 2.09 0 0 1 -2.09 2.09h-11.31a2.09 2.09 0 0 1 -2.09 -2.09z'/><path d='M4.46 13.47c2.09 -1.47 4.61 -2.09 7.54 -2.09s5.45 0.63 7.54 2.09'/><path d='M9.7 19.12v-1.89a2.3 2.3 0 0 1 4.61 0v1.89'/><path d='M12 8.86V4.88l2.51 1.05-2.51 1.05'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.46 13.47c2.09 -1.47 4.61 -2.09 7.54 -2.09s5.45 0.63 7.54 2.09' stroke-width='1.5'/><path d='M9.7 19.12v-1.89a2.3 2.3 0 0 1 4.61 0v1.89z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.79c2.09 -1.89 4.82 -2.93 7.75 -2.93s5.66 1.05 7.75 2.93v5.24a2.09 2.09 0 0 1 -2.09 2.09h-11.31a2.09 2.09 0 0 1 -2.09 -2.09z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 8.86V4.88l2.51 1.05-2.51 1.05'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.25 11.79c2.09 -1.89 4.82 -2.93 7.75 -2.93s5.66 1.05 7.75 2.93v5.24a2.09 2.09 0 0 1 -2.09 2.09h-11.31a2.09 2.09 0 0 1 -2.09 -2.09z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.25 11.79c2.09 -1.89 4.82 -2.93 7.75 -2.93s5.66 1.05 7.75 2.93v5.24a2.09 2.09 0 0 1 -2.09 2.09h-11.31a2.09 2.09 0 0 1 -2.09 -2.09z'/><path d='M4.46 13.47c2.09 -1.47 4.61 -2.09 7.54 -2.09s5.45 0.63 7.54 2.09'/><path d='M9.7 19.12v-1.89a2.3 2.3 0 0 1 4.61 0v1.89'/><path d='M12 8.86V4.88l2.51 1.05-2.51 1.05'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
