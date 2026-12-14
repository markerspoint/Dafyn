<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.29 3.99Q12 3 13.71 3.99L18.08 6.51Q19.79 7.5 19.79 9.48L19.79 14.52Q19.79 16.5 18.08 17.49L13.71 20.01Q12 21 10.29 20.01L5.92 17.49Q4.21 16.5 4.21 14.52L4.21 9.48Q4.21 7.5 5.92 6.51z'/><circle cx='12' cy='12' r='3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='3' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.29 3.99Q12 3 13.71 3.99L18.08 6.51Q19.79 7.5 19.79 9.48L19.79 14.52Q19.79 16.5 18.08 17.49L13.71 20.01Q12 21 10.29 20.01L5.92 17.49Q4.21 16.5 4.21 14.52L4.21 9.48Q4.21 7.5 5.92 6.51z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M10.29 3.99Q12 3 13.71 3.99L18.08 6.51Q19.79 7.5 19.79 9.48L19.79 14.52Q19.79 16.5 18.08 17.49L13.71 20.01Q12 21 10.29 20.01L5.92 17.49Q4.21 16.5 4.21 14.52L4.21 9.48Q4.21 7.5 5.92 6.51z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.29 3.99Q12 3 13.71 3.99L18.08 6.51Q19.79 7.5 19.79 9.48L19.79 14.52Q19.79 16.5 18.08 17.49L13.71 20.01Q12 21 10.29 20.01L5.92 17.49Q4.21 16.5 4.21 14.52L4.21 9.48Q4.21 7.5 5.92 6.51z'/><circle cx='12' cy='12' r='3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
