<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.15 20.5H7.21a3.59 3.59 0 0 1 -3.59 -3.59V7.09A3.59 3.59 0 0 1 7.21 3.5h7.18a3.59 3.59 0 0 1 3.59 3.59V8.77'/><path d='M18.46 10.44l1.92 1.92-6.46 6.46-2.63 0.72 0.72 -2.63z'/><path d='M7.45 8.29h6.7M7.45 11.88h3.83'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.45 8.29h6.7M7.45 11.88h3.83'/><path d='M18.46 10.44l1.92 1.92-6.46 6.46-2.63 0.72 0.72 -2.63z' stroke-width='4.5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.62' y='3.5' width='14.37' height='17' rx='3.59'/><path d='M18.46 10.44l1.92 1.92-6.46 6.46-2.63 0.72 0.72 -2.63z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.46 10.44l1.92 1.92-6.46 6.46-2.63 0.72 0.72 -2.63z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.62' y='3.5' width='14.37' height='17' rx='3.59'/><path d='M18.46 10.44l1.92 1.92-6.46 6.46-2.63 0.72 0.72 -2.63z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.15 20.5H7.21a3.59 3.59 0 0 1 -3.59 -3.59V7.09A3.59 3.59 0 0 1 7.21 3.5h7.18a3.59 3.59 0 0 1 3.59 3.59V8.77'/><path d='M18.46 10.44l1.92 1.92-6.46 6.46-2.63 0.72 0.72 -2.63z'/><path d='M7.45 8.29h6.7M7.45 11.88h3.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
