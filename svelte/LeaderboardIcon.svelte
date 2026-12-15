<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.29A1.42 1.42 0 0 1 4.92 9.88H9.17V6.57A1.42 1.42 0 0 1 10.58 5.15h2.83A1.42 1.42 0 0 1 14.83 6.57v5.67h4.25A1.42 1.42 0 0 1 20.5 13.65v3.78a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 17.43z'/><path d='M9.17 9.88v8.97M14.83 12.24v6.61'/><path d='M11.29 8.7l0.71 -0.47v3.31'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.17 9.88v8.97M14.83 12.24v6.61' stroke-width='1.5'/><path d='M11.29 8.7l0.71 -0.47v3.31' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.29A1.42 1.42 0 0 1 4.92 9.88H9.17V6.57A1.42 1.42 0 0 1 10.58 5.15h2.83A1.42 1.42 0 0 1 14.83 6.57v5.67h4.25A1.42 1.42 0 0 1 20.5 13.65v3.78a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 17.43z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11.29A1.42 1.42 0 0 1 4.92 9.88H9.17V6.57A1.42 1.42 0 0 1 10.58 5.15h2.83A1.42 1.42 0 0 1 14.83 6.57v5.67h4.25A1.42 1.42 0 0 1 20.5 13.65v3.78a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 17.43z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.29A1.42 1.42 0 0 1 4.92 9.88H9.17V6.57A1.42 1.42 0 0 1 10.58 5.15h2.83A1.42 1.42 0 0 1 14.83 6.57v5.67h4.25A1.42 1.42 0 0 1 20.5 13.65v3.78a1.42 1.42 0 0 1 -1.42 1.42h-14.17A1.42 1.42 0 0 1 3.5 17.43z'/><path d='M9.17 9.88v8.97M14.83 12.24v6.61'/><path d='M11.29 8.7l0.71 -0.47v3.31'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
