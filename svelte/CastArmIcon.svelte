<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.75a3 3 0 0 1 3-3h9.5v7.5h-9.5a3 3 0 0 1-3-3z' transform='rotate(-40 11.6 12.5)'/><path d='M15.25 9.25h2.25a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2.25z' transform='rotate(-40 11.6 12.5)'/><path d='M7.25 8.75v7.5M11 8.75v7.5' transform='rotate(-40 11.6 12.5)'/><path d='M17.5 9.25v2' transform='rotate(-40 11.6 12.5)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.75v7.5M11 8.75v7.5' transform='rotate(-40 11.6 12.5)' stroke-width='1.6'/><path d='M15.25 9v7' transform='rotate(-40 11.6 12.5)' stroke-width='1.3'/><path d='M17.5 9.25v2' transform='rotate(-40 11.6 12.5)' stroke-width='1.3'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.75a3 3 0 0 1 3-3h9.5v7.5h-9.5a3 3 0 0 1-3-3z' transform='rotate(-40 11.6 12.5)'/><path d='M15.25 9.25h2.25a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2.25z' transform='rotate(-40 11.6 12.5)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M2.75 11.75a3 3 0 0 1 3-3h9.5v7.5h-9.5a3 3 0 0 1-3-3z' transform='rotate(-40 11.6 12.5)'/><path d='M15.25 9.25h2.25a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2.25z' transform='rotate(-40 11.6 12.5)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 11.75a3 3 0 0 1 3-3h9.5v7.5h-9.5a3 3 0 0 1-3-3z' transform='rotate(-40 11.6 12.5)'/><path d='M15.25 9.25h2.25a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-2.25z' transform='rotate(-40 11.6 12.5)'/><path d='M7.25 8.75v7.5M11 8.75v7.5' transform='rotate(-40 11.6 12.5)'/><path d='M17.5 9.25v2' transform='rotate(-40 11.6 12.5)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
