<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.5h12.75A2.75 2.75 0 0 1 21 10.25V17h-4v-3.5H5.5a3 3 0 0 1 0-6z'/><rect x='2.5' y='17' width='19' height='3.5' rx='1.75'/><path d='M6.25 10.5h7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 10.5h7' stroke-width='1.7'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.5h12.75A2.75 2.75 0 0 1 21 10.25V17h-4v-3.5H5.5a3 3 0 0 1 0-6z'/><rect x='2.5' y='17' width='19' height='3.5' rx='1.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.5 7.5h12.75A2.75 2.75 0 0 1 21 10.25V17h-4v-3.5H5.5a3 3 0 0 1 0-6z'/><rect x='2.5' y='17' width='19' height='3.5' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 7.5h12.75A2.75 2.75 0 0 1 21 10.25V17h-4v-3.5H5.5a3 3 0 0 1 0-6z'/><rect x='2.5' y='17' width='19' height='3.5' rx='1.75'/><path d='M6.25 10.5h7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
