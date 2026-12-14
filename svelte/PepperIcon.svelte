<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='2.5' width='4' height='2.75' rx='1.25'/><path d='M8.25 5.25h7.5l-1.25 5c1.6 1.1 2.5 2.9 2.5 4.75v3a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18v-3c0-1.85.9-3.65 2.5-4.75z'/><path d='M9.25 10.25h5.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 5.25h8' stroke-width='1.5'/><path d='M9.5 10.25h5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='2.5' width='4' height='2.75' rx='1.25'/><path d='M8.25 5.25h7.5l-1.25 5c1.6 1.1 2.5 2.9 2.5 4.75v3a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18v-3c0-1.85.9-3.65 2.5-4.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><rect x='10' y='2.5' width='4' height='2.75' rx='1.25'/><path d='M8.25 5.25h7.5l-1.25 5c1.6 1.1 2.5 2.9 2.5 4.75v3a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18v-3c0-1.85.9-3.65 2.5-4.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='10' y='2.5' width='4' height='2.75' rx='1.25'/><path d='M8.25 5.25h7.5l-1.25 5c1.6 1.1 2.5 2.9 2.5 4.75v3a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18v-3c0-1.85.9-3.65 2.5-4.75z'/><path d='M9.25 10.25h5.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
