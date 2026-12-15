<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.90 9.25L12.00 11.50L8.10 9.25L8.10 4.75L12.00 2.50L15.90 4.75z'/><rect x='10.25' y='12.25' width='3.5' height='5.75' rx='1'/><path d='M10.25 18 6.25 20.75M13.75 18l4 2.75'/><path d='M10.5 15h3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 12.4h5' stroke-width='1.2'/><path d='M9.5 15h5' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.90 9.25L12.00 11.50L8.10 9.25L8.10 4.75L12.00 2.50L15.90 4.75z'/><rect x='10.25' y='12.25' width='3.5' height='5.75' rx='1'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 18 6.25 20.75M13.75 18l4 2.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M15.90 9.25L12.00 11.50L8.10 9.25L8.10 4.75L12.00 2.50L15.90 4.75z'/><rect x='10.25' y='12.25' width='3.5' height='5.75' rx='1'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.90 9.25L12.00 11.50L8.10 9.25L8.10 4.75L12.00 2.50L15.90 4.75z'/><rect x='10.25' y='12.25' width='3.5' height='5.75' rx='1'/><path d='M10.25 18 6.25 20.75M13.75 18l4 2.75'/><path d='M10.5 15h3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
