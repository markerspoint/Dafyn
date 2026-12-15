<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 10.25A3.25 3.25 0 1 1 11.5 10.5c1.75.75 3.75.75 5.75-.5l2.5-1.5a.5.5 0 0 1 .75.45V13.5a6 6 0 0 1-6 6H9.75a6.25 6.25 0 0 1-6.25-6.25c0-1.35.85-2.55 2.25-3z'/><path d='M5.4 6.75H3.5a1.25 1.25 0 0 0 0 2.5h1.9'/><path d='M9.25 14.5c1.5 1.75 4.5 1.75 6 0'/><path d='M9 7.25v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 14.5c1.5 1.75 4.5 1.75 6 0'/><path d='M9 7.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 10.25A3.25 3.25 0 1 1 11.5 10.5c1.75.75 3.75.75 5.75-.5l2.5-1.5a.5.5 0 0 1 .75.45V13.5a6 6 0 0 1-6 6H9.75a6.25 6.25 0 0 1-6.25-6.25c0-1.35.85-2.55 2.25-3z'/><path d='M5.5 6.75H3.5a1.25 1.25 0 0 0 0 2.5h2z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.75 10.25A3.25 3.25 0 1 1 11.5 10.5c1.75.75 3.75.75 5.75-.5l2.5-1.5a.5.5 0 0 1 .75.45V13.5a6 6 0 0 1-6 6H9.75a6.25 6.25 0 0 1-6.25-6.25c0-1.35.85-2.55 2.25-3z'/><path d='M5.5 6.75H3.5a1.25 1.25 0 0 0 0 2.5h2z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 10.25A3.25 3.25 0 1 1 11.5 10.5c1.75.75 3.75.75 5.75-.5l2.5-1.5a.5.5 0 0 1 .75.45V13.5a6 6 0 0 1-6 6H9.75a6.25 6.25 0 0 1-6.25-6.25c0-1.35.85-2.55 2.25-3z'/><path d='M5.4 6.75H3.5a1.25 1.25 0 0 0 0 2.5h1.9'/><path d='M9.25 14.5c1.5 1.75 4.5 1.75 6 0'/><path d='M9 7.25v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
