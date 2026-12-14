<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V16h-6.5z' transform='rotate(45 12 12)'/><path d='M9.75 16h4.5v2.5a2.25 2.25 0 0 1-4.5 0z' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 6.25h6.5' transform='rotate(45 12 12)' stroke-width='1.6'/><path d='M8.75 15.1h6.5' transform='rotate(45 12 12)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V16h-6.5z' transform='rotate(45 12 12)'/><path d='M9.75 16h4.5v2.5a2.25 2.25 0 0 1-4.5 0z' transform='rotate(45 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M8.75 3.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V16h-6.5z' transform='rotate(45 12 12)'/><path d='M9.75 16h4.5v2.5a2.25 2.25 0 0 1-4.5 0z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.75 3.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V16h-6.5z' transform='rotate(45 12 12)'/><path d='M9.75 16h4.5v2.5a2.25 2.25 0 0 1-4.5 0z' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
