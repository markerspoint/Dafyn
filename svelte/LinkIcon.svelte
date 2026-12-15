<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 9.25 14.75)' x='3.75' y='11.5' width='11' height='6.5' rx='3.25'/><rect transform='rotate(-45 14.75 9.25)' x='9.25' y='6' width='11' height='6.5' rx='3.25'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect transform='rotate(-45 9.25 14.75)' x='3.75' y='11.5' width='11' height='6.5' rx='3.25'/><rect transform='rotate(-45 14.75 9.25)' x='9.25' y='6' width='11' height='6.5' rx='3.25'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path transform='rotate(-45 9.25 14.75)' d='M7.75 14.75h3' stroke-width='2'/><path transform='rotate(-45 14.75 9.25)' d='M13.25 9.25h3' stroke-width='2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 9.25 14.75)' x='3.75' y='11.5' width='11' height='6.5' rx='3.25'/><rect transform='rotate(-45 14.75 9.25)' x='9.25' y='6' width='11' height='6.5' rx='3.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect transform='rotate(-45 9.25 14.75)' x='3.75' y='11.5' width='11' height='6.5' rx='3.25'/><rect transform='rotate(-45 14.75 9.25)' x='9.25' y='6' width='11' height='6.5' rx='3.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect transform='rotate(-45 9.25 14.75)' x='3.75' y='11.5' width='11' height='6.5' rx='3.25'/><rect transform='rotate(-45 14.75 9.25)' x='9.25' y='6' width='11' height='6.5' rx='3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
