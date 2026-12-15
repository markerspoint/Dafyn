<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12C4.65 8.32 7.41 6.03 10.39 6.03c2.99 0 5.05 1.84 6.43 4.36l2.76 -2.21a0.55 0.55 0 0 1 0.92 0.41v6.8a0.55 0.55 0 0 1 -0.92 0.41l-2.76 -2.21c-1.38 2.53 -3.45 4.36 -6.43 4.36-2.99 0 -5.74 -2.3 -6.89 -5.97z'/><path d='M11.31 9.24c0.83 1.61 0.83 3.91 0 5.51'/><circle cx='7.41' cy='11.08' r='0.55' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.31 9.24c0.83 1.61 0.83 3.91 0 5.51' stroke-width='1.6'/><circle cx='7.41' cy='11.08' r='1.06' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12C4.65 8.32 7.41 6.03 10.39 6.03c2.99 0 5.05 1.84 6.43 4.36l2.76 -2.21a0.55 0.55 0 0 1 0.92 0.41v6.8a0.55 0.55 0 0 1 -0.92 0.41l-2.76 -2.21c-1.38 2.53 -3.45 4.36 -6.43 4.36-2.99 0 -5.74 -2.3 -6.89 -5.97z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12C4.65 8.32 7.41 6.03 10.39 6.03c2.99 0 5.05 1.84 6.43 4.36l2.76 -2.21a0.55 0.55 0 0 1 0.92 0.41v6.8a0.55 0.55 0 0 1 -0.92 0.41l-2.76 -2.21c-1.38 2.53 -3.45 4.36 -6.43 4.36-2.99 0 -5.74 -2.3 -6.89 -5.97z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12C4.65 8.32 7.41 6.03 10.39 6.03c2.99 0 5.05 1.84 6.43 4.36l2.76 -2.21a0.55 0.55 0 0 1 0.92 0.41v6.8a0.55 0.55 0 0 1 -0.92 0.41l-2.76 -2.21c-1.38 2.53 -3.45 4.36 -6.43 4.36-2.99 0 -5.74 -2.3 -6.89 -5.97z'/><path d='M11.31 9.24c0.83 1.61 0.83 3.91 0 5.51'/><circle cx='7.41' cy='11.08' r='0.55' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
