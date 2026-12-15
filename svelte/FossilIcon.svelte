<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><path d='M12.75 12.34L12.77 12.62L12.67 12.93L12.44 13.22L12.08 13.44L11.62 13.54L11.10 13.48L10.57 13.24L10.10 12.82L9.75 12.23L9.57 11.51L9.61 10.71L9.89 9.91L10.43 9.18L11.19 8.59L12.14 8.22L13.22 8.12L14.33 8.34L15.39 8.88L16.30 9.74L16.96 10.86L17.31 12.17L17.28 13.59L16.84 15.00L16.00 16.28L14.81 17.33L13.32 18.03L11.63 18.30L9.89 18.10L8.20 17.41L6.73 16.26'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.75 12.34L12.77 12.62L12.67 12.93L12.44 13.22L12.08 13.44L11.62 13.54L11.10 13.48L10.57 13.24L10.10 12.82L9.75 12.23L9.57 11.51L9.61 10.71L9.89 9.91L10.43 9.18L11.19 8.59L12.14 8.22L13.22 8.12L14.33 8.34L15.39 8.88L16.30 9.74L16.96 10.86L17.31 12.17L17.28 13.59L16.84 15.00L16.00 16.28L14.81 17.33L13.32 18.03L11.63 18.30L9.89 18.10L8.20 17.41L6.73 16.26' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='8.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.75'/><path d='M12.75 12.34L12.77 12.62L12.67 12.93L12.44 13.22L12.08 13.44L11.62 13.54L11.10 13.48L10.57 13.24L10.10 12.82L9.75 12.23L9.57 11.51L9.61 10.71L9.89 9.91L10.43 9.18L11.19 8.59L12.14 8.22L13.22 8.12L14.33 8.34L15.39 8.88L16.30 9.74L16.96 10.86L17.31 12.17L17.28 13.59L16.84 15.00L16.00 16.28L14.81 17.33L13.32 18.03L11.63 18.30L9.89 18.10L8.20 17.41L6.73 16.26'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
