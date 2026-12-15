<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 18.11A4.16 4.16 0 0 1 7.07 9.83A5.47 5.47 0 0 1 17.71 10.4A3.94 3.94 0 0 1 16.49 18.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M14.52 10.01h-0.66a1.97 1.97 0 0 0 -1.97 1.97v2.41a1.97 1.97 0 0 1 -1.97 1.97H9.26M9.92 12.85h3.94'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.51 18.11A4.16 4.16 0 0 1 7.07 9.83A5.47 5.47 0 0 1 17.71 10.4A3.94 3.94 0 0 1 16.49 18.11z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.52 10.01h-0.66a1.97 1.97 0 0 0 -1.97 1.97v2.41a1.97 1.97 0 0 1 -1.97 1.97H9.26M9.92 12.85h3.94'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 18.11A4.16 4.16 0 0 1 7.07 9.83A5.47 5.47 0 0 1 17.71 10.4A3.94 3.94 0 0 1 16.49 18.11z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.51 18.11A4.16 4.16 0 0 1 7.07 9.83A5.47 5.47 0 0 1 17.71 10.4A3.94 3.94 0 0 1 16.49 18.11z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.51 18.11A4.16 4.16 0 0 1 7.07 9.83A5.47 5.47 0 0 1 17.71 10.4A3.94 3.94 0 0 1 16.49 18.11z'/><path d='M14.52 10.01h-0.66a1.97 1.97 0 0 0 -1.97 1.97v2.41a1.97 1.97 0 0 1 -1.97 1.97H9.26M9.92 12.85h3.94'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
