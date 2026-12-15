<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.25C4.25 9.25 7.25 3.5 13 3.5c4.25 0 7.5 3.25 7.5 7.25-1.5-2.25-4-3.75-7-3.75-4.25 0-7 3.25-7 7.25z'/><rect x='4.25' y='13.75' width='3' height='7.5' rx='1.5' transform='rotate(35 5.75 17.5)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 15.25h3.5' transform='rotate(35 5.75 17.5)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.25C4.25 9.25 7.25 3.5 13 3.5c4.25 0 7.5 3.25 7.5 7.25-1.5-2.25-4-3.75-7-3.75-4.25 0-7 3.25-7 7.25z'/><rect x='4.25' y='13.75' width='3' height='7.5' rx='1.5' transform='rotate(35 5.75 17.5)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 14.25C4.25 9.25 7.25 3.5 13 3.5c4.25 0 7.5 3.25 7.5 7.25-1.5-2.25-4-3.75-7-3.75-4.25 0-7 3.25-7 7.25z'/><rect x='4.25' y='13.75' width='3' height='7.5' rx='1.5' transform='rotate(35 5.75 17.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 14.25C4.25 9.25 7.25 3.5 13 3.5c4.25 0 7.5 3.25 7.5 7.25-1.5-2.25-4-3.75-7-3.75-4.25 0-7 3.25-7 7.25z'/><rect x='4.25' y='13.75' width='3' height='7.5' rx='1.5' transform='rotate(35 5.75 17.5)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
