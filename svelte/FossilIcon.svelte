<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M12.73 12.33L12.75 12.6L12.65 12.9L12.43 13.19L12.08 13.4L11.63 13.5L11.13 13.44L10.61 13.2L10.15 12.8L9.81 12.22L9.64 11.52L9.68 10.75L9.95 9.97L10.47 9.26L11.21 8.69L12.14 8.33L13.19 8.23L14.26 8.44L15.29 8.97L16.18 9.8L16.82 10.89L17.16 12.17L17.13 13.54L16.7 14.91L15.89 16.16L14.73 17.18L13.28 17.86L11.64 18.12L9.95 17.93L8.31 17.26L6.88 16.14'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.73 12.33L12.75 12.6L12.65 12.9L12.43 13.19L12.08 13.4L11.63 13.5L11.13 13.44L10.61 13.2L10.15 12.8L9.81 12.22L9.64 11.52L9.68 10.75L9.95 9.97L10.47 9.26L11.21 8.69L12.14 8.33L13.19 8.23L14.26 8.44L15.29 8.97L16.18 9.8L16.82 10.89L17.16 12.17L17.13 13.54L16.7 14.91L15.89 16.16L14.73 17.18L13.28 17.86L11.64 18.12L9.95 17.93L8.31 17.26L6.88 16.14' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='8.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='8.5'/><path d='M12.73 12.33L12.75 12.6L12.65 12.9L12.43 13.19L12.08 13.4L11.63 13.5L11.13 13.44L10.61 13.2L10.15 12.8L9.81 12.22L9.64 11.52L9.68 10.75L9.95 9.97L10.47 9.26L11.21 8.69L12.14 8.33L13.19 8.23L14.26 8.44L15.29 8.97L16.18 9.8L16.82 10.89L17.16 12.17L17.13 13.54L16.7 14.91L15.89 16.16L14.73 17.18L13.28 17.86L11.64 18.12L9.95 17.93L8.31 17.26L6.88 16.14'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
