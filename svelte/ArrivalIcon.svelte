<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='5.5'/><path d='M8.2 5.26L9.18 5.72L9.75 8.76L16.27 11.81C17.58 12.41 18 13.21 17.7 13.86C17.39 14.51 16.51 14.7 15.21 14.09L8.36 10.89C7.38 10.44 6.95 9.64 6.93 8.84ZM10.97 12.11L12.92 13.02L9.6 15.05L8.62 14.59ZM11.71 9.68L13.66 10.59L13.27 8.02L12.46 7.64Z' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.2 5.26L9.18 5.72L9.75 8.76L16.27 11.81C17.58 12.41 18 13.21 17.7 13.86C17.39 14.51 16.51 14.7 15.21 14.09L8.36 10.89C7.38 10.44 6.95 9.64 6.93 8.84ZM10.97 12.11L12.92 13.02L9.6 15.05L8.62 14.59ZM11.71 9.68L13.66 10.59L13.27 8.02L12.46 7.64Z' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='5.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='3' width='18' height='18' rx='5.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='3' width='18' height='18' rx='5.5'/><path d='M8.2 5.26L9.18 5.72L9.75 8.76L16.27 11.81C17.58 12.41 18 13.21 17.7 13.86C17.39 14.51 16.51 14.7 15.21 14.09L8.36 10.89C7.38 10.44 6.95 9.64 6.93 8.84ZM10.97 12.11L12.92 13.02L9.6 15.05L8.62 14.59ZM11.71 9.68L13.66 10.59L13.27 8.02L12.46 7.64Z' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
