<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5' width='17' height='15.5' rx='3.5'/><path d='M3.5 9.5h17'/><path d='M8 3v3.5M16 3v3.5'/><path d='M12 11L13.03 13.33L15.57 13.59L13.66 15.29L14.2 17.78L12 16.5L9.8 17.78L10.34 15.29L8.43 13.59L10.97 13.33z'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.5 9.5h15' stroke-width='1.5'/><path d='M12 11L13.03 13.33L15.57 13.59L13.66 15.29L14.2 17.78L12 16.5L9.8 17.78L10.34 15.29L8.43 13.59L10.97 13.33z' fill='black' stroke-width='1.4'/><path d='M8 3v3.5M16 3v3.5' stroke-width='4.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5' width='17' height='15.5' rx='3.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 3v3.5M16 3v3.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3.5' y='5' width='17' height='15.5' rx='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3.5' y='5' width='17' height='15.5' rx='3.5'/><path d='M3.5 9.5h17'/><path d='M8 3v3.5M16 3v3.5'/><path d='M12 11L13.03 13.33L15.57 13.59L13.66 15.29L14.2 17.78L12 16.5L9.8 17.78L10.34 15.29L8.43 13.59L10.97 13.33z'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
