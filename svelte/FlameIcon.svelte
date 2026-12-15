<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.25 3.31 6.61 6.61 6.61 10.39a6.61 6.61 0 0 1 -13.22 0c0 -2.12 0.94 -4.01 2.36 -5.43 0.24 1.89 1.18 3.07 2.36 3.54 0 -3.07 0.71 -5.9 1.89 -8.5z'/><path d='M12 20.5a2.6 2.6 0 0 1 -2.6 -2.6c0 -1.65 1.18 -3.07 2.6 -4.49 1.42 1.42 2.6 2.83 2.6 4.49A2.6 2.6 0 0 1 12 20.5z'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M12 3.5c4.25 3.31 6.61 6.61 6.61 10.39a6.61 6.61 0 0 1 -13.22 0c0 -2.12 0.94 -4.01 2.36 -5.43 0.24 1.89 1.18 3.07 2.36 3.54 0 -3.07 0.71 -5.9 1.89 -8.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 20.5a2.6 2.6 0 0 1 -2.6 -2.6c0 -1.65 1.18 -3.07 2.6 -4.49 1.42 1.42 2.6 2.83 2.6 4.49A2.6 2.6 0 0 1 12 20.5z' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.25 3.31 6.61 6.61 6.61 10.39a6.61 6.61 0 0 1 -13.22 0c0 -2.12 0.94 -4.01 2.36 -5.43 0.24 1.89 1.18 3.07 2.36 3.54 0 -3.07 0.71 -5.9 1.89 -8.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3.5c4.25 3.31 6.61 6.61 6.61 10.39a6.61 6.61 0 0 1 -13.22 0c0 -2.12 0.94 -4.01 2.36 -5.43 0.24 1.89 1.18 3.07 2.36 3.54 0 -3.07 0.71 -5.9 1.89 -8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3.5c4.25 3.31 6.61 6.61 6.61 10.39a6.61 6.61 0 0 1 -13.22 0c0 -2.12 0.94 -4.01 2.36 -5.43 0.24 1.89 1.18 3.07 2.36 3.54 0 -3.07 0.71 -5.9 1.89 -8.5z'/><path d='M12 20.5a2.6 2.6 0 0 1 -2.6 -2.6c0 -1.65 1.18 -3.07 2.6 -4.49 1.42 1.42 2.6 2.83 2.6 4.49A2.6 2.6 0 0 1 12 20.5z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
