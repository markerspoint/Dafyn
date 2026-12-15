<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.5' transform='rotate(-35 12 12)'/><path d='M7.5 12 3.25 8.5v7z' transform='rotate(-35 12 12)'/><path d='M16.5 12l4.25-3.5v7z' transform='rotate(-35 12 12)'/><path d='M10.5 8.25c1.25 2.25 1.25 5.25 0 7.5' transform='rotate(-35 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 8.25c1.25 2.25 1.25 5.25 0 7.5' stroke-width='1.6' transform='rotate(-35 12 12)'/><circle cx='12' cy='12' r='4.5' stroke-width='1.4' transform='rotate(-35 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.5' transform='rotate(-35 12 12)'/><path d='M7.5 12 3.25 8.5v7z' transform='rotate(-35 12 12)'/><path d='M16.5 12l4.25-3.5v7z' transform='rotate(-35 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='4.5' transform='rotate(-35 12 12)'/><path d='M7.5 12 3.25 8.5v7z' transform='rotate(-35 12 12)'/><path d='M16.5 12l4.25-3.5v7z' transform='rotate(-35 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='4.5' transform='rotate(-35 12 12)'/><path d='M7.5 12 3.25 8.5v7z' transform='rotate(-35 12 12)'/><path d='M16.5 12l4.25-3.5v7z' transform='rotate(-35 12 12)'/><path d='M10.5 8.25c1.25 2.25 1.25 5.25 0 7.5' transform='rotate(-35 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
