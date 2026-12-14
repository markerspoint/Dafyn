<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5A3.5 3.5 0 0 1 7 9H12A3.5 3.5 0 0 1 15.5 12.5V14.5A3.5 3.5 0 0 1 12 18H9.75L5.75 21V17.77A3.5 3.5 0 0 1 3.5 14.5z'/><path d='M9 9V7a3.5 3.5 0 0 1 3.5-3.5h4.5A3.5 3.5 0 0 1 20.5 7v3.5a3.5 3.5 0 0 1-1.75 3.03v2.97l-3.25-3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5A3.5 3.5 0 0 1 7 9H12A3.5 3.5 0 0 1 15.5 12.5V14.5A3.5 3.5 0 0 1 12 18H9.75L5.75 21V17.77A3.5 3.5 0 0 1 3.5 14.5z' fill='black' stroke-width='5.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9 9V7a3.5 3.5 0 0 1 3.5-3.5h4.5A3.5 3.5 0 0 1 20.5 7v3.5a3.5 3.5 0 0 1-1.75 3.03v2.97l-3.25-3V12.5A3.5 3.5 0 0 0 12 9z'/><path d='M3.5 12.5A3.5 3.5 0 0 1 7 9H12A3.5 3.5 0 0 1 15.5 12.5V14.5A3.5 3.5 0 0 1 12 18H9.75L5.75 21V17.77A3.5 3.5 0 0 1 3.5 14.5z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5A3.5 3.5 0 0 1 7 9H12A3.5 3.5 0 0 1 15.5 12.5V14.5A3.5 3.5 0 0 1 12 18H9.75L5.75 21V17.77A3.5 3.5 0 0 1 3.5 14.5z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M9 9V7a3.5 3.5 0 0 1 3.5-3.5h4.5A3.5 3.5 0 0 1 20.5 7v3.5a3.5 3.5 0 0 1-1.75 3.03v2.97l-3.25-3V12.5A3.5 3.5 0 0 0 12 9z'/><path d='M3.5 12.5A3.5 3.5 0 0 1 7 9H12A3.5 3.5 0 0 1 15.5 12.5V14.5A3.5 3.5 0 0 1 12 18H9.75L5.75 21V17.77A3.5 3.5 0 0 1 3.5 14.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5A3.5 3.5 0 0 1 7 9H12A3.5 3.5 0 0 1 15.5 12.5V14.5A3.5 3.5 0 0 1 12 18H9.75L5.75 21V17.77A3.5 3.5 0 0 1 3.5 14.5z'/><path d='M9 9V7a3.5 3.5 0 0 1 3.5-3.5h4.5A3.5 3.5 0 0 1 20.5 7v3.5a3.5 3.5 0 0 1-1.75 3.03v2.97l-3.25-3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
