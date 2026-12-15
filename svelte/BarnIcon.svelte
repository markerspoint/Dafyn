<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.59 18.12L4.59 11.64Q4.59 10.71 5.05 9.91L6.67 7.12Q7.14 6.31 7.97 5.91L10.95 4.5Q12 3.99 13.05 4.5L16.03 5.91Q16.86 6.31 17.33 7.12L18.95 9.91Q19.41 10.71 19.41 11.64L19.41 18.12Q19.41 19.75 17.79 19.75L6.21 19.75Q4.59 19.75 4.59 18.12z'/><path d='M9.22 19.75v-6.02h5.56v6.02'/><path d='M9.22 13.72l5.56 6.02M14.78 13.72l-5.56 6.02'/><path d='M10.61 9.55h2.78'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.22 19.75v-6.02h5.56v6.02'/><path d='M9.22 13.72l5.56 6.02M14.78 13.72l-5.56 6.02' stroke-width='1.5'/><path d='M10.61 9.55h2.78'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.59 18.12L4.59 11.64Q4.59 10.71 5.05 9.91L6.67 7.12Q7.14 6.31 7.97 5.91L10.95 4.5Q12 3.99 13.05 4.5L16.03 5.91Q16.86 6.31 17.33 7.12L18.95 9.91Q19.41 10.71 19.41 11.64L19.41 18.12Q19.41 19.75 17.79 19.75L6.21 19.75Q4.59 19.75 4.59 18.12z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.59 18.12L4.59 11.64Q4.59 10.71 5.05 9.91L6.67 7.12Q7.14 6.31 7.97 5.91L10.95 4.5Q12 3.99 13.05 4.5L16.03 5.91Q16.86 6.31 17.33 7.12L18.95 9.91Q19.41 10.71 19.41 11.64L19.41 18.12Q19.41 19.75 17.79 19.75L6.21 19.75Q4.59 19.75 4.59 18.12z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.59 18.12L4.59 11.64Q4.59 10.71 5.05 9.91L6.67 7.12Q7.14 6.31 7.97 5.91L10.95 4.5Q12 3.99 13.05 4.5L16.03 5.91Q16.86 6.31 17.33 7.12L18.95 9.91Q19.41 10.71 19.41 11.64L19.41 18.12Q19.41 19.75 17.79 19.75L6.21 19.75Q4.59 19.75 4.59 18.12z'/><path d='M9.22 19.75v-6.02h5.56v6.02'/><path d='M9.22 13.72l5.56 6.02M14.78 13.72l-5.56 6.02'/><path d='M10.61 9.55h2.78'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
