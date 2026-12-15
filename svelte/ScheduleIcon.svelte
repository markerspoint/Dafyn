<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 10.4V7.5a4 4 0 0 0-4-4h-6a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h2.9'/><path d='M7.5 8.25h6M7.5 12h3.5'/><circle cx='17' cy='17' r='4'/><path d='M17 15v2l1.25 1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 8.25h6M7.5 12h3.5'/><circle cx='17' cy='17' r='5.75' stroke-width='2'/><path d='M17 15v2l1.25 1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='3.5' width='14' height='17' rx='4'/><circle cx='17' cy='17' r='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='3.5' width='14' height='17' rx='4'/><circle cx='17' cy='17' r='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.5 10.4V7.5a4 4 0 0 0-4-4h-6a4 4 0 0 0-4 4v9a4 4 0 0 0 4 4h2.9'/><path d='M7.5 8.25h6M7.5 12h3.5'/><circle cx='17' cy='17' r='4'/><path d='M17 15v2l1.25 1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
