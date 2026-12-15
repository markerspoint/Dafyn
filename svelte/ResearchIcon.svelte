<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.75h-3a3.75 3.75 0 0 1-3.75-3.75V6.75A3.75 3.75 0 0 1 7.25 3h5.5a3.75 3.75 0 0 1 3.75 3.75V8.75'/><circle cx='15.75' cy='15' r='3.5'/><path d='M7.25 8h5.5M7.25 11.5h3'/><path d='M18.25 17.5l2.5 2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8h5.5M7.25 11.5h3'/><circle cx='15.75' cy='15' r='3.5' stroke-width='5' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3' width='13' height='17.75' rx='3.75'/><circle cx='15.75' cy='15' r='3.5'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='15.75' cy='15' r='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.25 17.5l2.5 2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3' width='13' height='17.75' rx='3.75'/><circle cx='15.75' cy='15' r='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.75h-3a3.75 3.75 0 0 1-3.75-3.75V6.75A3.75 3.75 0 0 1 7.25 3h5.5a3.75 3.75 0 0 1 3.75 3.75V8.75'/><circle cx='15.75' cy='15' r='3.5'/><path d='M7.25 8h5.5M7.25 11.5h3'/><path d='M18.25 17.5l2.5 2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
