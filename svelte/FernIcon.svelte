<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.25L10.75 17L5.5 15.25L10.75 14.25L5 12.5L10.75 11.5L5.75 9.75L10.75 8.75L7 7L10.75 6.25L8.75 4.5L12 2.75L15.25 4.5L13.25 6.25L17 7L13.25 8.75L18.25 9.75L13.25 11.5L19 12.5L13.25 14.25L18.5 15.25L13.25 17z'/><path d='M12 21.5V7'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.25V7' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.25L10.75 17L5.5 15.25L10.75 14.25L5 12.5L10.75 11.5L5.75 9.75L10.75 8.75L7 7L10.75 6.25L8.75 4.5L12 2.75L15.25 4.5L13.25 6.25L17 7L13.25 8.75L18.25 9.75L13.25 11.5L19 12.5L13.25 14.25L18.5 15.25L13.25 17z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.25v3.25'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 18.25L10.75 17L5.5 15.25L10.75 14.25L5 12.5L10.75 11.5L5.75 9.75L10.75 8.75L7 7L10.75 6.25L8.75 4.5L12 2.75L15.25 4.5L13.25 6.25L17 7L13.25 8.75L18.25 9.75L13.25 11.5L19 12.5L13.25 14.25L18.5 15.25L13.25 17z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 18.25L10.75 17L5.5 15.25L10.75 14.25L5 12.5L10.75 11.5L5.75 9.75L10.75 8.75L7 7L10.75 6.25L8.75 4.5L12 2.75L15.25 4.5L13.25 6.25L17 7L13.25 8.75L18.25 9.75L13.25 11.5L19 12.5L13.25 14.25L18.5 15.25L13.25 17z'/><path d='M12 21.5V7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
