<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20.5V13a8 8 0 0 1 16 0v7.5z'/><path d='M4.7 9.75c4.5 1.25 10.1 1.25 14.6 0M4 14.75c5 1.5 11 1.5 16 0'/><path d='M10 20.5v-1.25a2 2 0 0 1 4 0v1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.7 9.75c4.5 1.25 10.1 1.25 14.6 0M4 14.75c5 1.5 11 1.5 16 0' stroke-width='1.6'/><path d='M10 20.5v-1.25a2 2 0 0 1 4 0v1.25z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20.5V13a8 8 0 0 1 16 0v7.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M4 20.5V13a8 8 0 0 1 16 0v7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 20.5V13a8 8 0 0 1 16 0v7.5z'/><path d='M4.7 9.75c4.5 1.25 10.1 1.25 14.6 0M4 14.75c5 1.5 11 1.5 16 0'/><path d='M10 20.5v-1.25a2 2 0 0 1 4 0v1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
