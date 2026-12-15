<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.96A8.5 8.5 0 0 1 4.49 11.97A1.61 1.61 0 0 1 6.39 9.58A1.61 1.61 0 0 1 9 8.01A1.61 1.61 0 0 1 12 7.47A1.61 1.61 0 0 1 15 8.01A1.61 1.61 0 0 1 17.61 9.58A1.61 1.61 0 0 1 19.51 11.97A8.5 8.5 0 0 1 20.5 15.96a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 15.96z'/><path d='M6.1 13.6a6.37 6.37 0 0 1 11.81 0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.1 13.6a6.37 6.37 0 0 1 11.81 0' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.96A8.5 8.5 0 0 1 4.49 11.97A1.61 1.61 0 0 1 6.39 9.58A1.61 1.61 0 0 1 9 8.01A1.61 1.61 0 0 1 12 7.47A1.61 1.61 0 0 1 15 8.01A1.61 1.61 0 0 1 17.61 9.58A1.61 1.61 0 0 1 19.51 11.97A8.5 8.5 0 0 1 20.5 15.96a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 15.96z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 15.96A8.5 8.5 0 0 1 4.49 11.97A1.61 1.61 0 0 1 6.39 9.58A1.61 1.61 0 0 1 9 8.01A1.61 1.61 0 0 1 12 7.47A1.61 1.61 0 0 1 15 8.01A1.61 1.61 0 0 1 17.61 9.58A1.61 1.61 0 0 1 19.51 11.97A8.5 8.5 0 0 1 20.5 15.96a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 15.96z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 15.96A8.5 8.5 0 0 1 4.49 11.97A1.61 1.61 0 0 1 6.39 9.58A1.61 1.61 0 0 1 9 8.01A1.61 1.61 0 0 1 12 7.47A1.61 1.61 0 0 1 15 8.01A1.61 1.61 0 0 1 17.61 9.58A1.61 1.61 0 0 1 19.51 11.97A8.5 8.5 0 0 1 20.5 15.96a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 15.96z'/><path d='M6.1 13.6a6.37 6.37 0 0 1 11.81 0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
