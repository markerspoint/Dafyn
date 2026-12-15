<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/><path d='M12 16.39C11.7 16.39 11.43 16.25 11.25 15.99C9.69 13.84 8.49 12.19 8.49 10.63A3.51 3.51 0 0 1 15.51 10.63C15.51 12.19 14.31 13.84 12.75 15.99C12.57 16.25 12.3 16.39 12 16.39z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.39C11.7 16.39 11.43 16.25 11.25 15.99C9.69 13.84 8.49 12.19 8.49 10.63A3.51 3.51 0 0 1 15.51 10.63C15.51 12.19 14.31 13.84 12.75 15.99C12.57 16.25 12.3 16.39 12 16.39z' fill='black' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 16.39C11.7 16.39 11.43 16.25 11.25 15.99C9.69 13.84 8.49 12.19 8.49 10.63A3.51 3.51 0 0 1 15.51 10.63C15.51 12.19 14.31 13.84 12.75 15.99C12.57 16.25 12.3 16.39 12 16.39z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='5.01'/><path d='M12 16.39C11.7 16.39 11.43 16.25 11.25 15.99C9.69 13.84 8.49 12.19 8.49 10.63A3.51 3.51 0 0 1 15.51 10.63C15.51 12.19 14.31 13.84 12.75 15.99C12.57 16.25 12.3 16.39 12 16.39z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
