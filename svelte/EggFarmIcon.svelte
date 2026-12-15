<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 13h18c-.5 4.25-4.25 7.5-9 7.5S3.5 17.25 3 13z'/><path d='M4.5 13c0-4.5 1.5-8.5 3.25-8.5S11 8.5 11 13'/><path d='M13 13c0-4.5 1.5-8.5 3.25-8.5S19.5 8.5 19.5 13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11.9h17' stroke-width='1.4'/><path d='M12 4v8' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 13h18c-.5 4.25-4.25 7.5-9 7.5S3.5 17.25 3 13z'/><path d='M4.5 13c0-4.5 1.5-8.5 3.25-8.5S11 8.5 11 13z'/><path d='M13 13c0-4.5 1.5-8.5 3.25-8.5S19.5 8.5 19.5 13z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 13h18c-.5 4.25-4.25 7.5-9 7.5S3.5 17.25 3 13z'/><path d='M4.5 13c0-4.5 1.5-8.5 3.25-8.5S11 8.5 11 13z'/><path d='M13 13c0-4.5 1.5-8.5 3.25-8.5S19.5 8.5 19.5 13z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 13h18c-.5 4.25-4.25 7.5-9 7.5S3.5 17.25 3 13z'/><path d='M4.5 13c0-4.5 1.5-8.5 3.25-8.5S11 8.5 11 13'/><path d='M13 13c0-4.5 1.5-8.5 3.25-8.5S19.5 8.5 19.5 13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
