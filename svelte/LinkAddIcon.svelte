<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 7.75 12.8)' x='2.94' y='9.92' width='9.62' height='5.77' rx='2.89'/><rect transform='rotate(-45 12.56 7.99)' x='7.75' y='5.1' width='9.62' height='5.77' rx='2.89'/><path d='M17.86 14.97v5.29M15.21 17.61h5.29'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(-45 7.75 12.8)' d='M6.55 12.8h2.41'/><path transform='rotate(-45 12.56 7.99)' d='M11.36 7.99h2.41'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 7.75 12.8)' x='2.94' y='9.92' width='9.62' height='5.77' rx='2.89'/><rect transform='rotate(-45 12.56 7.99)' x='7.75' y='5.1' width='9.62' height='5.77' rx='2.89'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.86 14.97v5.29M15.21 17.61h5.29'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect transform='rotate(-45 7.75 12.8)' x='2.94' y='9.92' width='9.62' height='5.77' rx='2.89'/><rect transform='rotate(-45 12.56 7.99)' x='7.75' y='5.1' width='9.62' height='5.77' rx='2.89'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 7.75 12.8)' x='2.94' y='9.92' width='9.62' height='5.77' rx='2.89'/><rect transform='rotate(-45 12.56 7.99)' x='7.75' y='5.1' width='9.62' height='5.77' rx='2.89'/><path d='M17.86 14.97v5.29M15.21 17.61h5.29'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
