<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/><path d='M5.71 11.34L6.56 10.95L8.88 12.26L14.5 9.64C15.63 9.12 16.38 9.27 16.64 9.84C16.91 10.4 16.54 11.08 15.42 11.6L9.52 14.36C8.68 14.75 7.92 14.59 7.38 14.16ZM11.77 13.31L13.46 12.53L12.95 15.84L12.1 16.23ZM10.57 11.47L12.25 10.69L10.35 9.53L9.64 9.86Z' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.71 11.34L6.56 10.95L8.88 12.26L14.5 9.64C15.63 9.12 16.38 9.27 16.64 9.84C16.91 10.4 16.54 11.08 15.42 11.6L9.52 14.36C8.68 14.75 7.92 14.59 7.38 14.16ZM11.77 13.31L13.46 12.53L12.95 15.84L12.1 16.23ZM10.57 11.47L12.25 10.69L10.35 9.53L9.64 9.86Z' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='4.25' y='4.25' width='15.5' height='15.5' rx='4.74'/><path d='M5.71 11.34L6.56 10.95L8.88 12.26L14.5 9.64C15.63 9.12 16.38 9.27 16.64 9.84C16.91 10.4 16.54 11.08 15.42 11.6L9.52 14.36C8.68 14.75 7.92 14.59 7.38 14.16ZM11.77 13.31L13.46 12.53L12.95 15.84L12.1 16.23ZM10.57 11.47L12.25 10.69L10.35 9.53L9.64 9.86Z' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
