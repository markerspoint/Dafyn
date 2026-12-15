<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 5.5a2.1 2.1 0 0 1 4.2 0v9.5L15.35 18.5 13.25 15z' transform='rotate(45 15.35 12)'/><path d='M3.5 5.5h7.5M3.5 10.25h4'/><path d='M3.5 20.25h6.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 7.75h4.2' transform='rotate(45 15.35 12)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 5.5a2.1 2.1 0 0 1 4.2 0v9.5L15.35 18.5 13.25 15z' transform='rotate(45 15.35 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 5.5h7.5M3.5 10.25h4'/><path d='M3.5 20.25h6.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M13.25 5.5a2.1 2.1 0 0 1 4.2 0v9.5L15.35 18.5 13.25 15z' transform='rotate(45 15.35 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 5.5a2.1 2.1 0 0 1 4.2 0v9.5L15.35 18.5 13.25 15z' transform='rotate(45 15.35 12)'/><path d='M3.5 5.5h7.5M3.5 10.25h4'/><path d='M3.5 20.25h6.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
