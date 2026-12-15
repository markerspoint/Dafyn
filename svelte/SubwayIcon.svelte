<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.15' y='3.5' width='13.69' height='14.17' rx='5.19'/><path d='M8.69 17.67 7.28 20.5h9.44l-1.42 -2.83'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.22 7.75a1.42 1.42 0 0 1 1.42 -1.42h4.72a1.42 1.42 0 0 1 1.42 1.42v3.31H8.22z'/><path d='M8.46 14.13h0.94M14.6 14.13h0.94'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.15' y='3.5' width='13.69' height='14.17' rx='5.19'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.22 7.75a1.42 1.42 0 0 1 1.42 -1.42h4.72a1.42 1.42 0 0 1 1.42 1.42v3.31H8.22z' fill='black'/><path d='M8.46 14.13h0.94M14.6 14.13h0.94'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.15' y='3.5' width='13.69' height='14.17' rx='5.19'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.69 17.67 7.28 20.5h9.44l-1.42 -2.83'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.15' y='3.5' width='13.69' height='14.17' rx='5.19'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.15' y='3.5' width='13.69' height='14.17' rx='5.19'/><path d='M8.22 7.75a1.42 1.42 0 0 1 1.42 -1.42h4.72a1.42 1.42 0 0 1 1.42 1.42v3.31H8.22z'/><path d='M8.46 14.13h0.94M14.6 14.13h0.94'/><path d='M8.69 17.67 7.28 20.5h9.44l-1.42 -2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
