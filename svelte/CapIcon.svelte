<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5v-1a7.75 7.75 0 0 1 15.5 0v1z'/><rect x='10.5' y='15.5' width='11' height='3.5' rx='1.75'/><path d='M10.75 6.75c-1.75 2.25-2.25 5.5-2.25 8.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 6.75c-1.75 2.25-2.25 5.5-2.25 8.75' stroke-width='1.5'/><path d='M2.5 15.5h16.5' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5v-1a7.75 7.75 0 0 1 15.5 0v1z'/><rect x='10.5' y='15.5' width='11' height='3.5' rx='1.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3 15.5v-1a7.75 7.75 0 0 1 15.5 0v1z'/><rect x='10.5' y='15.5' width='11' height='3.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5v-1a7.75 7.75 0 0 1 15.5 0v1z'/><rect x='10.5' y='15.5' width='11' height='3.5' rx='1.75'/><path d='M10.75 6.75c-1.75 2.25-2.25 5.5-2.25 8.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
