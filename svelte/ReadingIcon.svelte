<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.66C10.11 5.25 7.28 4.77 3.5 5.25v12.28c3.78 -0.47 6.61 0 8.5 1.42 1.89 -1.42 4.72 -1.89 8.5 -1.42v-12.28c-3.78 -0.47 -6.61 0 -8.5 1.42z'/><path d='M12 6.66v12.28M6.33 9.49h2.83M6.33 12.56h2.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 6.66C10.11 5.25 7.28 4.77 3.5 5.25v12.28c3.78 -0.47 6.61 0 8.5 1.42 1.89 -1.42 4.72 -1.89 8.5 -1.42v-12.28c-3.78 -0.47 -6.61 0 -8.5 1.42z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.66v12.28M6.33 9.49h2.83M6.33 12.56h2.83'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.66C10.11 5.25 7.28 4.77 3.5 5.25v12.28c3.78 -0.47 6.61 0 8.5 1.42 1.89 -1.42 4.72 -1.89 8.5 -1.42v-12.28c-3.78 -0.47 -6.61 0 -8.5 1.42z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.66C10.11 5.25 7.28 4.77 3.5 5.25v12.28c3.78 -0.47 6.61 0 8.5 1.42 1.89 -1.42 4.72 -1.89 8.5 -1.42v-12.28c-3.78 -0.47 -6.61 0 -8.5 1.42z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.66C10.11 5.25 7.28 4.77 3.5 5.25v12.28c3.78 -0.47 6.61 0 8.5 1.42 1.89 -1.42 4.72 -1.89 8.5 -1.42v-12.28c-3.78 -0.47 -6.61 0 -8.5 1.42z'/><path d='M12 6.66v12.28M6.33 9.49h2.83M6.33 12.56h2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
