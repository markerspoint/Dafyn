<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 17.41A7.25 5.75 0 1 1 17.78 9.88L19.5 10.25a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1L17.78 15.63A7.25 5.75 0 0 1 15.75 17.41V20.5h-2.5v-2.17A7.25 5.75 0 0 1 9.75 18.33V20.5h-2.5z'/><path d='M7.75 8.1 7.4 4.6l3.2 2.65'/><path d='M10.25 9.75h3'/><path d='M15.75 11.5h.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 9.75h3'/><path d='M15.75 11.5h.01' stroke-width='2.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 17.41A7.25 5.75 0 1 1 17.78 9.88L19.5 10.25a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1L17.78 15.63A7.25 5.75 0 0 1 15.75 17.41V20.5h-2.5v-2.17A7.25 5.75 0 0 1 9.75 18.33V20.5h-2.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 8.1 7.4 4.6l3.2 2.65'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 17.41A7.25 5.75 0 1 1 17.78 9.88L19.5 10.25a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1L17.78 15.63A7.25 5.75 0 0 1 15.75 17.41V20.5h-2.5v-2.17A7.25 5.75 0 0 1 9.75 18.33V20.5h-2.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 17.41A7.25 5.75 0 1 1 17.78 9.88L19.5 10.25a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1L17.78 15.63A7.25 5.75 0 0 1 15.75 17.41V20.5h-2.5v-2.17A7.25 5.75 0 0 1 9.75 18.33V20.5h-2.5z'/><path d='M7.75 8.1 7.4 4.6l3.2 2.65'/><path d='M10.25 9.75h3'/><path d='M15.75 11.5h.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
