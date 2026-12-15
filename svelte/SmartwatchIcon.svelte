<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='5.75' width='12.5' height='12.5' rx='4'/><path d='M8.75 6.75 9.5 3h5l.75 3.75M8.75 17.25 9.5 21h5l.75-3.75'/><path d='M8.75 12.25h1.75l1.1-2 1.6 4 1.1-2h1.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 12.25h1.75l1.1-2 1.6 4 1.1-2h1.2' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='5.75' width='12.5' height='12.5' rx='4'/><path d='M8.75 6.75 9.5 3h5l.75 3.75zM8.75 17.25 9.5 21h5l.75-3.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.75' y='5.75' width='12.5' height='12.5' rx='4'/><path d='M8.75 6.75 9.5 3h5l.75 3.75zM8.75 17.25 9.5 21h5l.75-3.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.75' y='5.75' width='12.5' height='12.5' rx='4'/><path d='M8.75 6.75 9.5 3h5l.75 3.75M8.75 17.25 9.5 21h5l.75-3.75'/><path d='M8.75 12.25h1.75l1.1-2 1.6 4 1.1-2h1.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
