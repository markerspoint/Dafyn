<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 3.5h9.25a2.31 2.31 0 0 1 2.31 2.31v13.78c0 0.74 -0.83 1.16 -1.43 0.74L12 16.45 6.5 20.34c-0.6 0.42 -1.43 0 -1.43 -0.74V5.82A2.31 2.31 0 0 1 7.38 3.5z'/><path d='M12 12.98c-1.94 -1.29 -2.91 -2.36 -2.91 -3.51 0 -0.92 0.69 -1.57 1.53 -1.57 0.6 0 1.06 0.32 1.39 0.83 0.32 -0.51 0.79 -0.83 1.39 -0.83 0.83 0 1.53 0.65 1.53 1.57 0 1.16 -0.97 2.22 -2.91 3.51z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 12.98c-1.94 -1.29 -2.91 -2.36 -2.91 -3.51 0 -0.92 0.69 -1.57 1.53 -1.57 0.6 0 1.06 0.32 1.39 0.83 0.32 -0.51 0.79 -0.83 1.39 -0.83 0.83 0 1.53 0.65 1.53 1.57 0 1.16 -0.97 2.22 -2.91 3.51z' fill='black' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 3.5h9.25a2.31 2.31 0 0 1 2.31 2.31v13.78c0 0.74 -0.83 1.16 -1.43 0.74L12 16.45 6.5 20.34c-0.6 0.42 -1.43 0 -1.43 -0.74V5.82A2.31 2.31 0 0 1 7.38 3.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.38 3.5h9.25a2.31 2.31 0 0 1 2.31 2.31v13.78c0 0.74 -0.83 1.16 -1.43 0.74L12 16.45 6.5 20.34c-0.6 0.42 -1.43 0 -1.43 -0.74V5.82A2.31 2.31 0 0 1 7.38 3.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.38 3.5h9.25a2.31 2.31 0 0 1 2.31 2.31v13.78c0 0.74 -0.83 1.16 -1.43 0.74L12 16.45 6.5 20.34c-0.6 0.42 -1.43 0 -1.43 -0.74V5.82A2.31 2.31 0 0 1 7.38 3.5z'/><path d='M12 12.98c-1.94 -1.29 -2.91 -2.36 -2.91 -3.51 0 -0.92 0.69 -1.57 1.53 -1.57 0.6 0 1.06 0.32 1.39 0.83 0.32 -0.51 0.79 -0.83 1.39 -0.83 0.83 0 1.53 0.65 1.53 1.57 0 1.16 -0.97 2.22 -2.91 3.51z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
