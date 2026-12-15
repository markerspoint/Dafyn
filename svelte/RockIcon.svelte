<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.66 6.49 10.85 10.39 6.26 14.3 7.86 17.28 5.34 20.5 12.23V18.66z'/><path d='M10.39 6.26 11.77 11.77 6.49 10.85M11.77 11.77 14.76 18.66M11.77 11.77l4.59 -1.38'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 18.66 6.49 10.85 10.39 6.26 14.3 7.86 17.28 5.34 20.5 12.23V18.66z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.39 6.26 11.77 11.77 6.49 10.85M11.77 11.77 14.76 18.66M11.77 11.77l4.59 -1.38' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.66 6.49 10.85 10.39 6.26 14.3 7.86 17.28 5.34 20.5 12.23V18.66z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 18.66 6.49 10.85 10.39 6.26 14.3 7.86 17.28 5.34 20.5 12.23V18.66z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18.66 6.49 10.85 10.39 6.26 14.3 7.86 17.28 5.34 20.5 12.23V18.66z'/><path d='M10.39 6.26 11.77 11.77 6.49 10.85M11.77 11.77 14.76 18.66M11.77 11.77l4.59 -1.38'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
