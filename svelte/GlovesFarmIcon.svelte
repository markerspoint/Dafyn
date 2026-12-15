<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 20.5v-3.78L6.45 13.65a1.65 1.65 0 0 1 2.36 -2.31l0.47 0.42V7.04A3.54 3.54 0 0 1 12.82 3.5h1.65a3.54 3.54 0 0 1 3.54 3.54V20.5z'/><path d='M12.35 3.73V9.16M15.19 3.73V9.16M9.28 16.72h8.74'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M9.28 20.5v-3.78L6.45 13.65a1.65 1.65 0 0 1 2.36 -2.31l0.47 0.42V7.04A3.54 3.54 0 0 1 12.82 3.5h1.65a3.54 3.54 0 0 1 3.54 3.54V20.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.35 3.73V9.16M15.19 3.73V9.16M9.28 16.72h8.74' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 20.5v-3.78L6.45 13.65a1.65 1.65 0 0 1 2.36 -2.31l0.47 0.42V7.04A3.54 3.54 0 0 1 12.82 3.5h1.65a3.54 3.54 0 0 1 3.54 3.54V20.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.28 20.5v-3.78L6.45 13.65a1.65 1.65 0 0 1 2.36 -2.31l0.47 0.42V7.04A3.54 3.54 0 0 1 12.82 3.5h1.65a3.54 3.54 0 0 1 3.54 3.54V20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.28 20.5v-3.78L6.45 13.65a1.65 1.65 0 0 1 2.36 -2.31l0.47 0.42V7.04A3.54 3.54 0 0 1 12.82 3.5h1.65a3.54 3.54 0 0 1 3.54 3.54V20.5z'/><path d='M12.35 3.73V9.16M15.19 3.73V9.16M9.28 16.72h8.74'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
