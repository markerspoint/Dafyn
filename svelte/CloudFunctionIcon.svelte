<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 19.25A4.5 4.5 0 0 1 6.8 10.27A5.75 5.75 0 0 1 18.25 10.87A4.25 4.25 0 0 1 17.25 19.25z'/><path d='M14.5 11.25h-.5a1.75 1.75 0 0 0-1.75 1.75v2.75a1.75 1.75 0 0 1-1.75 1.75h-.5M10.25 14h3.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.5 11.25h-.5a1.75 1.75 0 0 0-1.75 1.75v2.75a1.75 1.75 0 0 1-1.75 1.75h-.5M10.25 14h3.5' stroke-width='1.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 19.25A4.5 4.5 0 0 1 6.8 10.27A5.75 5.75 0 0 1 18.25 10.87A4.25 4.25 0 0 1 17.25 19.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M7.25 19.25A4.5 4.5 0 0 1 6.8 10.27A5.75 5.75 0 0 1 18.25 10.87A4.25 4.25 0 0 1 17.25 19.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 19.25A4.5 4.5 0 0 1 6.8 10.27A5.75 5.75 0 0 1 18.25 10.87A4.25 4.25 0 0 1 17.25 19.25z'/><path d='M14.5 11.25h-.5a1.75 1.75 0 0 0-1.75 1.75v2.75a1.75 1.75 0 0 1-1.75 1.75h-.5M10.25 14h3.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
