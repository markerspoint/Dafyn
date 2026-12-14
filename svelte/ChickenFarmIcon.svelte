<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 8.25a2.75 2.75 0 0 1 5.5 0V10a1.5 1.5 0 0 0 1.5 1.5h2.5l3.6-4.1a.75.75 0 0 1 1.3.45l.4 5.15a6.5 6.5 0 0 1-6.5 6.5H11a5.75 5.75 0 0 1-5.75-5.75V10.5L3.25 9.4z'/><path d='M6.75 5.75 6.5 3.75a.6.6 0 0 1 1-.5l.75.75.75-.9a.6.6 0 0 1 1.05.35v2.3z'/><path d='M9.5 14.25c1.25 1.5 3.5 1.75 5 .5'/><path d='M8 8v0.01'/><path d='M10.5 19.5v2M13.5 19.5v2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 14.25c1.25 1.5 3.5 1.75 5 .5'/><path d='M8 8v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 8.25a2.75 2.75 0 0 1 5.5 0V10a1.5 1.5 0 0 0 1.5 1.5h2.5l3.6-4.1a.75.75 0 0 1 1.3.45l.4 5.15a6.5 6.5 0 0 1-6.5 6.5H11a5.75 5.75 0 0 1-5.75-5.75V10.5L3.25 9.4z'/><path d='M6.75 5.75 6.5 3.75a.6.6 0 0 1 1-.5l.75.75.75-.9a.6.6 0 0 1 1.05.35v2.3z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.5 19.5v2M13.5 19.5v2'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M5.25 8.25a2.75 2.75 0 0 1 5.5 0V10a1.5 1.5 0 0 0 1.5 1.5h2.5l3.6-4.1a.75.75 0 0 1 1.3.45l.4 5.15a6.5 6.5 0 0 1-6.5 6.5H11a5.75 5.75 0 0 1-5.75-5.75V10.5L3.25 9.4z'/><path d='M6.75 5.75 6.5 3.75a.6.6 0 0 1 1-.5l.75.75.75-.9a.6.6 0 0 1 1.05.35v2.3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.25 8.25a2.75 2.75 0 0 1 5.5 0V10a1.5 1.5 0 0 0 1.5 1.5h2.5l3.6-4.1a.75.75 0 0 1 1.3.45l.4 5.15a6.5 6.5 0 0 1-6.5 6.5H11a5.75 5.75 0 0 1-5.75-5.75V10.5L3.25 9.4z'/><path d='M6.75 5.75 6.5 3.75a.6.6 0 0 1 1-.5l.75.75.75-.9a.6.6 0 0 1 1.05.35v2.3z'/><path d='M9.5 14.25c1.25 1.5 3.5 1.75 5 .5'/><path d='M8 8v0.01'/><path d='M10.5 19.5v2M13.5 19.5v2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
