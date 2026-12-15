<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.53 6.82h6.94a4.33 4.33 0 0 1 4.25 3.47l0.74 3.81a2.6 2.6 0 0 1 -4.47 2.25L14.6 15.05H9.4l-1.39 1.3a2.6 2.6 0 0 1 -4.47 -2.25L4.28 10.29A4.33 4.33 0 0 1 8.53 6.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.53 9.64v3.03M7.01 11.15h3.03M15.03 10.29h0M16.77 12.02h0'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M8.53 6.82h6.94a4.33 4.33 0 0 1 4.25 3.47l0.74 3.81a2.6 2.6 0 0 1 -4.47 2.25L14.6 15.05H9.4l-1.39 1.3a2.6 2.6 0 0 1 -4.47 -2.25L4.28 10.29A4.33 4.33 0 0 1 8.53 6.82z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.53 9.64v3.03M7.01 11.15h3.03M15.03 10.29h0M16.77 12.02h0'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.53 6.82h6.94a4.33 4.33 0 0 1 4.25 3.47l0.74 3.81a2.6 2.6 0 0 1 -4.47 2.25L14.6 15.05H9.4l-1.39 1.3a2.6 2.6 0 0 1 -4.47 -2.25L4.28 10.29A4.33 4.33 0 0 1 8.53 6.82z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.53 6.82h6.94a4.33 4.33 0 0 1 4.25 3.47l0.74 3.81a2.6 2.6 0 0 1 -4.47 2.25L14.6 15.05H9.4l-1.39 1.3a2.6 2.6 0 0 1 -4.47 -2.25L4.28 10.29A4.33 4.33 0 0 1 8.53 6.82z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.53 6.82h6.94a4.33 4.33 0 0 1 4.25 3.47l0.74 3.81a2.6 2.6 0 0 1 -4.47 2.25L14.6 15.05H9.4l-1.39 1.3a2.6 2.6 0 0 1 -4.47 -2.25L4.28 10.29A4.33 4.33 0 0 1 8.53 6.82z'/><path d='M8.53 9.64v3.03M7.01 11.15h3.03M15.03 10.29h0M16.77 12.02h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
