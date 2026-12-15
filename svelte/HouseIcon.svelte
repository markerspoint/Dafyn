<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 18L4.5 12.6Q4.5 10.6 6.01 9.29L10.87 5.08Q12 4.1 13.14 5.08L14.8 6.51Q15.25 6.9 15.25 6.3L15.25 4.5Q15.25 3.5 16.25 3.5L17 3.5Q18 3.5 18 4.5L18 8.6Q18 9.2 18.44 9.61L18.75 9.9Q19.5 10.6 19.5 11.62L19.5 18Q19.5 20.5 17 20.5L7 20.5Q4.5 20.5 4.5 18z'/><path d='M10 20.5v-3.25a2 2 0 0 1 4 0v3.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 20.5v-3.25a2 2 0 0 1 4 0v3.25z' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 18L4.5 12.6Q4.5 10.6 6.01 9.29L10.87 5.08Q12 4.1 13.14 5.08L14.8 6.51Q15.25 6.9 15.25 6.3L15.25 4.5Q15.25 3.5 16.25 3.5L17 3.5Q18 3.5 18 4.5L18 8.6Q18 9.2 18.44 9.61L18.75 9.9Q19.5 10.6 19.5 11.62L19.5 18Q19.5 20.5 17 20.5L7 20.5Q4.5 20.5 4.5 18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.5 18L4.5 12.6Q4.5 10.6 6.01 9.29L10.87 5.08Q12 4.1 13.14 5.08L14.8 6.51Q15.25 6.9 15.25 6.3L15.25 4.5Q15.25 3.5 16.25 3.5L17 3.5Q18 3.5 18 4.5L18 8.6Q18 9.2 18.44 9.61L18.75 9.9Q19.5 10.6 19.5 11.62L19.5 18Q19.5 20.5 17 20.5L7 20.5Q4.5 20.5 4.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 18L4.5 12.6Q4.5 10.6 6.01 9.29L10.87 5.08Q12 4.1 13.14 5.08L14.8 6.51Q15.25 6.9 15.25 6.3L15.25 4.5Q15.25 3.5 16.25 3.5L17 3.5Q18 3.5 18 4.5L18 8.6Q18 9.2 18.44 9.61L18.75 9.9Q19.5 10.6 19.5 11.62L19.5 18Q19.5 20.5 17 20.5L7 20.5Q4.5 20.5 4.5 18z'/><path d='M10 20.5v-3.25a2 2 0 0 1 4 0v3.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
