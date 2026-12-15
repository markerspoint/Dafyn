<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 12.92V6.95a1.38 1.38 0 0 1 2.76 0V11.08V4.88a1.38 1.38 0 0 1 2.76 0V11.08V5.8a1.38 1.38 0 0 1 2.76 0V11.08V7.86a1.38 1.38 0 0 1 2.76 0v6.2a6.43 6.43 0 0 1 -6.43 6.43h-0.69c-2.07 0 -3.45 -0.92 -4.59 -2.3L5 14.39c-0.64 -0.83 -0.46 -1.93 0.37 -2.48 0.83 -0.51 1.84 -0.37 2.48 0.41z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.11 6.95v4.14M13.87 5.8v5.28M16.63 7.64v3.45' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 12.92V6.95a1.38 1.38 0 0 1 2.76 0V11.08V4.88a1.38 1.38 0 0 1 2.76 0V11.08V5.8a1.38 1.38 0 0 1 2.76 0V11.08V7.86a1.38 1.38 0 0 1 2.76 0v6.2a6.43 6.43 0 0 1 -6.43 6.43h-0.69c-2.07 0 -3.45 -0.92 -4.59 -2.3L5 14.39c-0.64 -0.83 -0.46 -1.93 0.37 -2.48 0.83 -0.51 1.84 -0.37 2.48 0.41z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.36 12.92V6.95a1.38 1.38 0 0 1 2.76 0V11.08V4.88a1.38 1.38 0 0 1 2.76 0V11.08V5.8a1.38 1.38 0 0 1 2.76 0V11.08V7.86a1.38 1.38 0 0 1 2.76 0v6.2a6.43 6.43 0 0 1 -6.43 6.43h-0.69c-2.07 0 -3.45 -0.92 -4.59 -2.3L5 14.39c-0.64 -0.83 -0.46 -1.93 0.37 -2.48 0.83 -0.51 1.84 -0.37 2.48 0.41z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 12.92V6.95a1.38 1.38 0 0 1 2.76 0V11.08V4.88a1.38 1.38 0 0 1 2.76 0V11.08V5.8a1.38 1.38 0 0 1 2.76 0V11.08V7.86a1.38 1.38 0 0 1 2.76 0v6.2a6.43 6.43 0 0 1 -6.43 6.43h-0.69c-2.07 0 -3.45 -0.92 -4.59 -2.3L5 14.39c-0.64 -0.83 -0.46 -1.93 0.37 -2.48 0.83 -0.51 1.84 -0.37 2.48 0.41z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
