<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='4.25' width='11' height='15.5' rx='3'/><path d='M3 7.5v9M21 7.5v9'/><path d='M11.16 9.7L13.84 11.55Q14.5 12 13.84 12.45L11.16 14.3Q10.5 14.75 10.5 13.95L10.5 10.05Q10.5 9.25 11.16 9.7z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.16 9.7L13.84 11.55Q14.5 12 13.84 12.45L11.16 14.3Q10.5 14.75 10.5 13.95L10.5 10.05Q10.5 9.25 11.16 9.7z' fill='black' stroke-width='1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='4.25' width='11' height='15.5' rx='3'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 7.5v9M21 7.5v9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.5' y='4.25' width='11' height='15.5' rx='3'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='4.25' width='11' height='15.5' rx='3'/><path d='M3 7.5v9M21 7.5v9'/><path d='M11.16 9.7L13.84 11.55Q14.5 12 13.84 12.45L11.16 14.3Q10.5 14.75 10.5 13.95L10.5 10.05Q10.5 9.25 11.16 9.7z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
