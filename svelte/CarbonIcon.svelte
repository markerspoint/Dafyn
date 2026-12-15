<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 19.5a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5-1.04A5 5 0 0 1 17 19.5z'/><path d='M10 12.75a1.6 1.6 0 1 0 0 2.6'/><circle cx='12.75' cy='14.05' r='1.45'/><path d='M15.5 14.5a.85.85 0 0 1 1.65.3c0 .65-1.65 1.7-1.65 1.7h1.8' stroke-width='1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 12.75a1.6 1.6 0 1 0 0 2.6' stroke-width='1.5'/><circle cx='12.75' cy='14.05' r='1.45' stroke-width='1.5'/><path d='M15.5 14.5a.85.85 0 0 1 1.65.3c0 .65-1.65 1.7-1.65 1.7h1.8' stroke-width='1.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 19.5a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5-1.04A5 5 0 0 1 17 19.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7 19.5a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5-1.04A5 5 0 0 1 17 19.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 19.5a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5-1.04A5 5 0 0 1 17 19.5z'/><path d='M10 12.75a1.6 1.6 0 1 0 0 2.6'/><circle cx='12.75' cy='14.05' r='1.45'/><path d='M15.5 14.5a.85.85 0 0 1 1.65.3c0 .65-1.65 1.7-1.65 1.7h1.8' stroke-width='1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
