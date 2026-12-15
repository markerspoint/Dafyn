<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='6' width='14' height='7' rx='3.5' transform='rotate(-35 14 9.5)'/><path d='M7.25 14.75c-2 .25-1.25 2.5-3.25 3M9.25 16.5c-.5 2 1.5 2.25.75 4.25'/><circle cx='12.5' cy='11' r='.9' fill='currentColor'/><circle cx='16' cy='8.25' r='.9' fill='currentColor'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12.5' cy='11' r='1.3' fill='black'/><circle cx='16' cy='8.25' r='1.3' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='6' width='14' height='7' rx='3.5' transform='rotate(-35 14 9.5)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 14.75c-2 .25-1.25 2.5-3.25 3M9.25 16.5c-.5 2 1.5 2.25.75 4.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='7' y='6' width='14' height='7' rx='3.5' transform='rotate(-35 14 9.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7' y='6' width='14' height='7' rx='3.5' transform='rotate(-35 14 9.5)'/><path d='M7.25 14.75c-2 .25-1.25 2.5-3.25 3M9.25 16.5c-.5 2 1.5 2.25.75 4.25'/><circle cx='12.5' cy='11' r='.9' fill='currentColor'/><circle cx='16' cy='8.25' r='.9' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
