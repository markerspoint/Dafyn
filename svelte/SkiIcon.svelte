<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 15.79V6.83a1.84 1.84 0 0 1 1.84 -1.84h3.45a1.38 1.38 0 0 1 1.38 1.38v4.36l3.54 1.24a2.3 2.3 0 0 1 1.52 2.16v1.65z'/><path d='M3.5 19h14.24a2.76 2.76 0 0 0 2.76 -2.76'/><path d='M8.78 8.66h4.14M8.78 12.11h4.14'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.26 15.79V6.83a1.84 1.84 0 0 1 1.84 -1.84h3.45a1.38 1.38 0 0 1 1.38 1.38v4.36l3.54 1.24a2.3 2.3 0 0 1 1.52 2.16v1.65z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.78 8.66h4.14M8.78 12.11h4.14' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 15.79V6.83a1.84 1.84 0 0 1 1.84 -1.84h3.45a1.38 1.38 0 0 1 1.38 1.38v4.36l3.54 1.24a2.3 2.3 0 0 1 1.52 2.16v1.65z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 19h14.24a2.76 2.76 0 0 0 2.76 -2.76'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.26 15.79V6.83a1.84 1.84 0 0 1 1.84 -1.84h3.45a1.38 1.38 0 0 1 1.38 1.38v4.36l3.54 1.24a2.3 2.3 0 0 1 1.52 2.16v1.65z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.26 15.79V6.83a1.84 1.84 0 0 1 1.84 -1.84h3.45a1.38 1.38 0 0 1 1.38 1.38v4.36l3.54 1.24a2.3 2.3 0 0 1 1.52 2.16v1.65z'/><path d='M3.5 19h14.24a2.76 2.76 0 0 0 2.76 -2.76'/><path d='M8.78 8.66h4.14M8.78 12.11h4.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
