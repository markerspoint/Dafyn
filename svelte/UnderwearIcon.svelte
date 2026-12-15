<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7Q3.5 5.5 5 5.5L19 5.5Q20.5 5.5 20.5 7L20.5 8.5Q20.5 10 19.63 11.23L15.22 17.48Q14.5 18.5 13.25 18.5L10.75 18.5Q9.5 18.5 8.78 17.48L4.37 11.23Q3.5 10 3.5 8.5z'/><path d='M3.5 8.75h17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 7Q3.5 5.5 5 5.5L19 5.5Q20.5 5.5 20.5 7L20.5 8.5Q20.5 10 19.63 11.23L15.22 17.48Q14.5 18.5 13.25 18.5L10.75 18.5Q9.5 18.5 8.78 17.48L4.37 11.23Q3.5 10 3.5 8.5z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 8.75h19' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7Q3.5 5.5 5 5.5L19 5.5Q20.5 5.5 20.5 7L20.5 8.5Q20.5 10 19.63 11.23L15.22 17.48Q14.5 18.5 13.25 18.5L10.75 18.5Q9.5 18.5 8.78 17.48L4.37 11.23Q3.5 10 3.5 8.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 7Q3.5 5.5 5 5.5L19 5.5Q20.5 5.5 20.5 7L20.5 8.5Q20.5 10 19.63 11.23L15.22 17.48Q14.5 18.5 13.25 18.5L10.75 18.5Q9.5 18.5 8.78 17.48L4.37 11.23Q3.5 10 3.5 8.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 7Q3.5 5.5 5 5.5L19 5.5Q20.5 5.5 20.5 7L20.5 8.5Q20.5 10 19.63 11.23L15.22 17.48Q14.5 18.5 13.25 18.5L10.75 18.5Q9.5 18.5 8.78 17.48L4.37 11.23Q3.5 10 3.5 8.5z'/><path d='M3.5 8.75h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
