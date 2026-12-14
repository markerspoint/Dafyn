<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18L3.5 11.24Q3.5 9 5.74 9L7.4 9Q8 9 8 8.4L8 5.5Q8 3.5 10 3.5L14 3.5Q16 3.5 16 5.5L16 8.4Q16 9 16.6 9L18.26 9Q20.5 9 20.5 11.24L20.5 18Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.5 18z'/><path d='M7.25 13h2.5M14.25 13h2.5M7.25 16.75h2.5M14.25 16.75h2.5'/><path d='M10.75 6.5h2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 13h2.5M14.25 13h2.5M7.25 16.75h2.5M14.25 16.75h2.5'/><path d='M10.75 6.5h2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18L3.5 11.24Q3.5 9 5.74 9L7.4 9Q8 9 8 8.4L8 5.5Q8 3.5 10 3.5L14 3.5Q16 3.5 16 5.5L16 8.4Q16 9 16.6 9L18.26 9Q20.5 9 20.5 11.24L20.5 18Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.5 18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\".18\" stroke-opacity=\".18\"><path d='M3.5 18L3.5 11.24Q3.5 9 5.74 9L7.4 9Q8 9 8 8.4L8 5.5Q8 3.5 10 3.5L14 3.5Q16 3.5 16 5.5L16 8.4Q16 9 16.6 9L18.26 9Q20.5 9 20.5 11.24L20.5 18Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.5 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 18L3.5 11.24Q3.5 9 5.74 9L7.4 9Q8 9 8 8.4L8 5.5Q8 3.5 10 3.5L14 3.5Q16 3.5 16 5.5L16 8.4Q16 9 16.6 9L18.26 9Q20.5 9 20.5 11.24L20.5 18Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.5 18z'/><path d='M7.25 13h2.5M14.25 13h2.5M7.25 16.75h2.5M14.25 16.75h2.5'/><path d='M10.75 6.5h2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
