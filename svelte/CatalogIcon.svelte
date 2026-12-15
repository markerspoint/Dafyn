<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.69C10.45 5.36 8.24 4.92 6.02 4.92H5.36c-0.62 0 -1.11 0.49 -1.11 1.11v10.19c0 0.62 0.49 1.11 1.11 1.11h0.89c2.13 0 4.21 0.53 5.76 1.77 1.55 -1.24 3.63 -1.77 5.76 -1.77h0.89c0.62 0 1.11 -0.49 1.11 -1.11V6.02c0 -0.62 -0.49 -1.11 -1.11 -1.11h-0.66c-2.21 0 -4.43 0.44 -5.98 1.77z'/><path d='M12 6.69v11.51'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.13v11.07' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.69C10.45 5.36 8.24 4.92 6.02 4.92H5.36c-0.62 0 -1.11 0.49 -1.11 1.11v10.19c0 0.62 0.49 1.11 1.11 1.11h0.89c2.13 0 4.21 0.53 5.76 1.77 1.55 -1.24 3.63 -1.77 5.76 -1.77h0.89c0.62 0 1.11 -0.49 1.11 -1.11V6.02c0 -0.62 -0.49 -1.11 -1.11 -1.11h-0.66c-2.21 0 -4.43 0.44 -5.98 1.77z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 6.69C10.45 5.36 8.24 4.92 6.02 4.92H5.36c-0.62 0 -1.11 0.49 -1.11 1.11v10.19c0 0.62 0.49 1.11 1.11 1.11h0.89c2.13 0 4.21 0.53 5.76 1.77 1.55 -1.24 3.63 -1.77 5.76 -1.77h0.89c0.62 0 1.11 -0.49 1.11 -1.11V6.02c0 -0.62 -0.49 -1.11 -1.11 -1.11h-0.66c-2.21 0 -4.43 0.44 -5.98 1.77z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.69C10.45 5.36 8.24 4.92 6.02 4.92H5.36c-0.62 0 -1.11 0.49 -1.11 1.11v10.19c0 0.62 0.49 1.11 1.11 1.11h0.89c2.13 0 4.21 0.53 5.76 1.77 1.55 -1.24 3.63 -1.77 5.76 -1.77h0.89c0.62 0 1.11 -0.49 1.11 -1.11V6.02c0 -0.62 -0.49 -1.11 -1.11 -1.11h-0.66c-2.21 0 -4.43 0.44 -5.98 1.77z'/><path d='M12 6.69v11.51'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
