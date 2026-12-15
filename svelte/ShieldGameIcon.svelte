<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.26 3.62a2.31 2.31 0 0 1 1.48 0l4.85 1.71A1.85 1.85 0 0 1 18.84 7.09v4.21c0 4.16 -2.77 7.3 -6.38 9.11a1.11 1.11 0 0 1 -0.92 0c-3.61 -1.8 -6.38 -4.95 -6.38 -9.11V7.09a1.85 1.85 0 0 1 1.25 -1.76z'/><path d='M12 7.37v8.32M9 10.6h6.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.37v8.32M9 10.6h6.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.26 3.62a2.31 2.31 0 0 1 1.48 0l4.85 1.71A1.85 1.85 0 0 1 18.84 7.09v4.21c0 4.16 -2.77 7.3 -6.38 9.11a1.11 1.11 0 0 1 -0.92 0c-3.61 -1.8 -6.38 -4.95 -6.38 -9.11V7.09a1.85 1.85 0 0 1 1.25 -1.76z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M11.26 3.62a2.31 2.31 0 0 1 1.48 0l4.85 1.71A1.85 1.85 0 0 1 18.84 7.09v4.21c0 4.16 -2.77 7.3 -6.38 9.11a1.11 1.11 0 0 1 -0.92 0c-3.61 -1.8 -6.38 -4.95 -6.38 -9.11V7.09a1.85 1.85 0 0 1 1.25 -1.76z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.26 3.62a2.31 2.31 0 0 1 1.48 0l4.85 1.71A1.85 1.85 0 0 1 18.84 7.09v4.21c0 4.16 -2.77 7.3 -6.38 9.11a1.11 1.11 0 0 1 -0.92 0c-3.61 -1.8 -6.38 -4.95 -6.38 -9.11V7.09a1.85 1.85 0 0 1 1.25 -1.76z'/><path d='M12 7.37v8.32M9 10.6h6.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
