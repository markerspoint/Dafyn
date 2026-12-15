<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.37 0 -0.74 -0.14 -1.01 -0.41C8.78 18.06 5.34 14.39 5.34 10.16a6.66 6.66 0 0 1 13.32 0c0 4.23 -3.45 7.9 -5.65 9.92-0.28 0.28 -0.64 0.41 -1.01 0.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.47 13.15v-2.39l2.53 -1.98 2.53 1.98v2.39z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 20.5c-0.37 0 -0.74 -0.14 -1.01 -0.41C8.78 18.06 5.34 14.39 5.34 10.16a6.66 6.66 0 0 1 13.32 0c0 4.23 -3.45 7.9 -5.65 9.92-0.28 0.28 -0.64 0.41 -1.01 0.41z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.47 13.15v-2.39l2.53 -1.98 2.53 1.98v2.39z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.37 0 -0.74 -0.14 -1.01 -0.41C8.78 18.06 5.34 14.39 5.34 10.16a6.66 6.66 0 0 1 13.32 0c0 4.23 -3.45 7.9 -5.65 9.92-0.28 0.28 -0.64 0.41 -1.01 0.41z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 20.5c-0.37 0 -0.74 -0.14 -1.01 -0.41C8.78 18.06 5.34 14.39 5.34 10.16a6.66 6.66 0 0 1 13.32 0c0 4.23 -3.45 7.9 -5.65 9.92-0.28 0.28 -0.64 0.41 -1.01 0.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5c-0.37 0 -0.74 -0.14 -1.01 -0.41C8.78 18.06 5.34 14.39 5.34 10.16a6.66 6.66 0 0 1 13.32 0c0 4.23 -3.45 7.9 -5.65 9.92-0.28 0.28 -0.64 0.41 -1.01 0.41z'/><path d='M9.47 13.15v-2.39l2.53 -1.98 2.53 1.98v2.39z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
