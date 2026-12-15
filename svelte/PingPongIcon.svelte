<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='7' transform='rotate(-45 12 12)'/><path d='M10.25 15.4v4.6a1.75 1.75 0 0 0 3.5 0v-4.6' transform='rotate(-45 12 12)'/><circle cx='19.25' cy='4.75' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 15.75h4' stroke-width='1.5' transform='rotate(-45 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='7' transform='rotate(-45 12 12)'/><rect x='10.25' y='14' width='3.5' height='7.75' rx='1.75' transform='rotate(-45 12 12)'/><circle cx='19.25' cy='4.75' r='1.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='8.5' r='7' transform='rotate(-45 12 12)'/><rect x='10.25' y='14' width='3.5' height='7.75' rx='1.75' transform='rotate(-45 12 12)'/><circle cx='19.25' cy='4.75' r='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='8.5' r='7' transform='rotate(-45 12 12)'/><path d='M10.25 15.4v4.6a1.75 1.75 0 0 0 3.5 0v-4.6' transform='rotate(-45 12 12)'/><circle cx='19.25' cy='4.75' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
