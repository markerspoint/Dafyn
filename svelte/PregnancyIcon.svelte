<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='4.75' r='2.5'/><path d='M8.5 8.75h3.5c1.5 0 2.6 1 2.9 2.3.2.8.8 1.3 1.6 1.75 1.8 1 2.75 2.5 2.75 4.25 0 2.25-1.6 3.6-3.75 3.85l-.4 1.1H8.6c-.9-3-1.85-5.25-1.85-8.6V10.75a2 2 0 0 1 1.75-2z'/><path d='M10 11.75v3.25c0 1 .75 1.75 1.75 1.75h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 11.75v3.25c0 1 .75 1.75 1.75 1.75h2.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='4.75' r='2.5'/><path d='M8.5 8.75h3.5c1.5 0 2.6 1 2.9 2.3.2.8.8 1.3 1.6 1.75 1.8 1 2.75 2.5 2.75 4.25 0 2.25-1.6 3.6-3.75 3.85l-.4 1.1H8.6c-.9-3-1.85-5.25-1.85-8.6V10.75a2 2 0 0 1 1.75-2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.5' cy='4.75' r='2.5'/><path d='M8.5 8.75h3.5c1.5 0 2.6 1 2.9 2.3.2.8.8 1.3 1.6 1.75 1.8 1 2.75 2.5 2.75 4.25 0 2.25-1.6 3.6-3.75 3.85l-.4 1.1H8.6c-.9-3-1.85-5.25-1.85-8.6V10.75a2 2 0 0 1 1.75-2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='4.75' r='2.5'/><path d='M8.5 8.75h3.5c1.5 0 2.6 1 2.9 2.3.2.8.8 1.3 1.6 1.75 1.8 1 2.75 2.5 2.75 4.25 0 2.25-1.6 3.6-3.75 3.85l-.4 1.1H8.6c-.9-3-1.85-5.25-1.85-8.6V10.75a2 2 0 0 1 1.75-2z'/><path d='M10 11.75v3.25c0 1 .75 1.75 1.75 1.75h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
