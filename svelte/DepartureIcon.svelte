<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='5.5'/><path d='M4.7 11.23L5.68 10.78L8.38 12.3L14.9 9.26C16.21 8.65 17.09 8.83 17.39 9.49C17.7 10.14 17.27 10.93 15.97 11.54L9.12 14.74C8.14 15.19 7.26 15.01 6.63 14.51ZM11.73 13.52L13.69 12.61L13.1 16.46L12.12 16.91ZM10.34 11.39L12.29 10.48L10.08 9.13L9.26 9.51Z' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.7 11.23L5.68 10.78L8.38 12.3L14.9 9.26C16.21 8.65 17.09 8.83 17.39 9.49C17.7 10.14 17.27 10.93 15.97 11.54L9.12 14.74C8.14 15.19 7.26 15.01 6.63 14.51ZM11.73 13.52L13.69 12.61L13.1 16.46L12.12 16.91ZM10.34 11.39L12.29 10.48L10.08 9.13L9.26 9.51Z' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='5.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3' width='18' height='18' rx='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='5.5'/><path d='M4.7 11.23L5.68 10.78L8.38 12.3L14.9 9.26C16.21 8.65 17.09 8.83 17.39 9.49C17.7 10.14 17.27 10.93 15.97 11.54L9.12 14.74C8.14 15.19 7.26 15.01 6.63 14.51ZM11.73 13.52L13.69 12.61L13.1 16.46L12.12 16.91ZM10.34 11.39L12.29 10.48L10.08 9.13L9.26 9.51Z' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
