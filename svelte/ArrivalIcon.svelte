<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/><path d='M8.73 6.2L9.57 6.59L10.06 9.21L15.68 11.84C16.8 12.35 17.17 13.04 16.91 13.6C16.64 14.16 15.88 14.32 14.76 13.8L8.87 11.04C8.02 10.66 7.65 9.97 7.63 9.28ZM11.11 12.09L12.79 12.88L9.93 14.63L9.09 14.23ZM11.75 10L13.43 10.79L13.09 8.57L12.4 8.25Z' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.73 6.2L9.57 6.59L10.06 9.21L15.68 11.84C16.8 12.35 17.17 13.04 16.91 13.6C16.64 14.16 15.88 14.32 14.76 13.8L8.87 11.04C8.02 10.66 7.65 9.97 7.63 9.28ZM11.11 12.09L12.79 12.88L9.93 14.63L9.09 14.23ZM11.75 10L13.43 10.79L13.09 8.57L12.4 8.25Z' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/><path d='M8.73 6.2L9.57 6.59L10.06 9.21L15.68 11.84C16.8 12.35 17.17 13.04 16.91 13.6C16.64 14.16 15.88 14.32 14.76 13.8L8.87 11.04C8.02 10.66 7.65 9.97 7.63 9.28ZM11.11 12.09L12.79 12.88L9.93 14.63L9.09 14.23ZM11.75 10L13.43 10.79L13.09 8.57L12.4 8.25Z' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
