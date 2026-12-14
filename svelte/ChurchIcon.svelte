<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.5L4 15.5Q4 14 5.29 13.23L8.49 11.31Q9 11 9 10.4L9 9.5Q9 8.5 9.74 7.82L11.26 6.43Q12 5.75 12.74 6.43L14.26 7.82Q15 8.5 15 9.5L15 10.4Q15 11 15.51 11.31L18.71 13.23Q20 14 20 15.5L20 18.5Q20 20.5 18 20.5L6 20.5Q4 20.5 4 18.5z'/><path d='M10.25 20.5v-3.25a1.75 1.75 0 0 1 3.5 0v3.25'/><path d='M12 5.75V2.5M10.5 4h3'/><path d='M6.75 16.75v1M17.25 16.75v1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 20.5v-3.25a1.75 1.75 0 0 1 3.5 0v3.25z' fill='black'/><path d='M6.75 16.75v1M17.25 16.75v1'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.5L4 15.5Q4 14 5.29 13.23L8.49 11.31Q9 11 9 10.4L9 9.5Q9 8.5 9.74 7.82L11.26 6.43Q12 5.75 12.74 6.43L14.26 7.82Q15 8.5 15 9.5L15 10.4Q15 11 15.51 11.31L18.71 13.23Q20 14 20 15.5L20 18.5Q20 20.5 18 20.5L6 20.5Q4 20.5 4 18.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.75V2.5M10.5 4h3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\"><path d='M4 18.5L4 15.5Q4 14 5.29 13.23L8.49 11.31Q9 11 9 10.4L9 9.5Q9 8.5 9.74 7.82L11.26 6.43Q12 5.75 12.74 6.43L14.26 7.82Q15 8.5 15 9.5L15 10.4Q15 11 15.51 11.31L18.71 13.23Q20 14 20 15.5L20 18.5Q20 20.5 18 20.5L6 20.5Q4 20.5 4 18.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 18.5L4 15.5Q4 14 5.29 13.23L8.49 11.31Q9 11 9 10.4L9 9.5Q9 8.5 9.74 7.82L11.26 6.43Q12 5.75 12.74 6.43L14.26 7.82Q15 8.5 15 9.5L15 10.4Q15 11 15.51 11.31L18.71 13.23Q20 14 20 15.5L20 18.5Q20 20.5 18 20.5L6 20.5Q4 20.5 4 18.5z'/><path d='M10.25 20.5v-3.25a1.75 1.75 0 0 1 3.5 0v3.25'/><path d='M12 5.75V2.5M10.5 4h3'/><path d='M6.75 16.75v1M17.25 16.75v1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
