<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='3' width='8.5' height='8.5' rx='2.25'/><rect x='3' y='12.5' width='8.5' height='8.5' rx='2.25'/><rect x='12.5' y='12.5' width='8.5' height='8.5' rx='2.25'/><path d='M10.6 9.25 12 5.75l1.4 3.5'/><path d='M5.5 18.75l1.75-3.5 1.75 3.5'/><path d='M14.75 18.75h3.5M16.5 15.25v3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.6 9.25 12 5.75l1.4 3.5'/><path d='M5.5 18.75l1.75-3.5 1.75 3.5'/><path d='M14.75 18.75h3.5M16.5 15.25v3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='3' width='8.5' height='8.5' rx='2.25'/><rect x='3' y='12.5' width='8.5' height='8.5' rx='2.25'/><rect x='12.5' y='12.5' width='8.5' height='8.5' rx='2.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='7.75' y='3' width='8.5' height='8.5' rx='2.25'/><rect x='3' y='12.5' width='8.5' height='8.5' rx='2.25'/><rect x='12.5' y='12.5' width='8.5' height='8.5' rx='2.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='7.75' y='3' width='8.5' height='8.5' rx='2.25'/><rect x='3' y='12.5' width='8.5' height='8.5' rx='2.25'/><rect x='12.5' y='12.5' width='8.5' height='8.5' rx='2.25'/><path d='M10.6 9.25 12 5.75l1.4 3.5'/><path d='M5.5 18.75l1.75-3.5 1.75 3.5'/><path d='M14.75 18.75h3.5M16.5 15.25v3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
