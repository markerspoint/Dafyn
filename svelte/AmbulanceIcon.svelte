<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3h9.6a2 2 0 0 1 1.6.8l3.6 4.7.3.1a2 2 0 0 1 .9 1.7V15a2 2 0 0 1-2 2H19M8.5 17h6.5'/><circle cx='6.5' cy='17' r='2'/><circle cx='17' cy='17' r='2'/><path d='M9.25 8.5v4.5M7 10.75h4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='17' r='2' stroke-width='5' fill='black'/><circle cx='17' cy='17' r='2' stroke-width='5' fill='black'/><path d='M9.25 8.5v4.5M7 10.75h4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3h9.6a2 2 0 0 1 1.6.8l3.6 4.7.3.1a2 2 0 0 1 .9 1.7V15a2 2 0 0 1-2 2z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='6.5' cy='17' r='2'/><circle cx='17' cy='17' r='2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 17a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3h9.6a2 2 0 0 1 1.6.8l3.6 4.7.3.1a2 2 0 0 1 .9 1.7V15a2 2 0 0 1-2 2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 17a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3h9.6a2 2 0 0 1 1.6.8l3.6 4.7.3.1a2 2 0 0 1 .9 1.7V15a2 2 0 0 1-2 2H19M8.5 17h6.5'/><circle cx='6.5' cy='17' r='2'/><circle cx='17' cy='17' r='2'/><path d='M9.25 8.5v4.5M7 10.75h4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
