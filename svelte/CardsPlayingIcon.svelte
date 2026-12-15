<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 6.02 5.42 6.31a2.43 2.43 0 0 0 -1.72 2.97l2.26 8.45a2.43 2.43 0 0 0 0.57 1.03'/><rect x='8.72' y='3.5' width='11.66' height='17' rx='2.91'/><path d='M14.55 15.64c-1.65 -1.21 -2.82 -2.33 -2.82 -3.59a1.46 1.46 0 0 1 2.82 -0.63 1.46 1.46 0 0 1 2.82 0.63c0 1.26 -1.17 2.38 -2.82 3.59z' fill='currentColor' stroke-width='1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.55 15.64c-1.65 -1.21 -2.82 -2.33 -2.82 -3.59a1.46 1.46 0 0 1 2.82 -0.63 1.46 1.46 0 0 1 2.82 0.63c0 1.26 -1.17 2.38 -2.82 3.59z' fill='black' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 6.02 5.42 6.31a2.43 2.43 0 0 0 -1.72 2.97l2.26 8.45a2.43 2.43 0 0 0 0.57 1.03L6.53 6.02z'/><rect x='8.72' y='3.5' width='11.66' height='17' rx='2.91'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.53 6.02 5.42 6.31a2.43 2.43 0 0 0 -1.72 2.97l2.26 8.45a2.43 2.43 0 0 0 0.57 1.03L6.53 6.02z'/><rect x='8.72' y='3.5' width='11.66' height='17' rx='2.91'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.53 6.02 5.42 6.31a2.43 2.43 0 0 0 -1.72 2.97l2.26 8.45a2.43 2.43 0 0 0 0.57 1.03'/><rect x='8.72' y='3.5' width='11.66' height='17' rx='2.91'/><path d='M14.55 15.64c-1.65 -1.21 -2.82 -2.33 -2.82 -3.59a1.46 1.46 0 0 1 2.82 -0.63 1.46 1.46 0 0 1 2.82 0.63c0 1.26 -1.17 2.38 -2.82 3.59z' fill='currentColor' stroke-width='1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
