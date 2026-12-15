<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 4.39H8.42A3.13 3.13 0 0 0 5.29 7.53v9.84A3.13 3.13 0 0 0 8.42 20.5h7.16a3.13 3.13 0 0 0 3.13 -3.13V7.53A3.13 3.13 0 0 0 15.58 4.39h-0.45'/><path d='M8.87 3.5h6.26v2.46a1.34 1.34 0 0 1 -1.34 1.34h-3.58a1.34 1.34 0 0 1 -1.34 -1.34z'/><path d='M8.87 12.22l1.57 1.57 2.91 -3.13M8.87 16.7h6.26'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 3.5h6.26v2.46a1.34 1.34 0 0 1 -1.34 1.34h-3.58a1.34 1.34 0 0 1 -1.34 -1.34z' stroke-width='4' fill='black'/><path d='M8.87 12.22l1.57 1.57 2.91 -3.13M8.87 16.7h6.26'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.29' y='4.39' width='13.42' height='16.11' rx='3.13'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 3.5h6.26v2.46a1.34 1.34 0 0 1 -1.34 1.34h-3.58a1.34 1.34 0 0 1 -1.34 -1.34z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.29' y='4.39' width='13.42' height='16.11' rx='3.13'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.87 4.39H8.42A3.13 3.13 0 0 0 5.29 7.53v9.84A3.13 3.13 0 0 0 8.42 20.5h7.16a3.13 3.13 0 0 0 3.13 -3.13V7.53A3.13 3.13 0 0 0 15.58 4.39h-0.45'/><path d='M8.87 3.5h6.26v2.46a1.34 1.34 0 0 1 -1.34 1.34h-3.58a1.34 1.34 0 0 1 -1.34 -1.34z'/><path d='M8.87 12.22l1.57 1.57 2.91 -3.13M8.87 16.7h6.26'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
