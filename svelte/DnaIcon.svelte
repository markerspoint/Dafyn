<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 2.75C7.25 5 9.5 6 12 7.5 14.5 9 16.75 10 16.75 12 16.75 14 14.5 15 12 16.5 9.5 18 7.25 19 7.25 21.25'/><path d='M16.75 2.75C16.75 5 14.5 6 12 7.5 9.5 9 7.25 10 7.25 12 7.25 14 9.5 15 12 16.5 14.5 18 16.75 19 16.75 21.25'/><path d='M9.75 4.75h4.5M9.5 10.25h5M9.5 13.75h5M9.75 19.25h4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10.25h5M9.5 13.75h5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5C14.5 9 16.75 10 16.75 12 16.75 14 14.5 15 12 16.5 9.5 15 7.25 14 7.25 12 7.25 10 9.5 9 12 7.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 2.75C7.25 5 9.5 6 12 7.5 14.5 9 16.75 10 16.75 12 16.75 14 14.5 15 12 16.5 9.5 18 7.25 19 7.25 21.25'/><path d='M16.75 2.75C16.75 5 14.5 6 12 7.5 9.5 9 7.25 10 7.25 12 7.25 14 9.5 15 12 16.5 14.5 18 16.75 19 16.75 21.25'/><path d='M9.75 4.75h4.5M9.75 19.25h4.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7.5C14.5 9 16.75 10 16.75 12 16.75 14 14.5 15 12 16.5 9.5 15 7.25 14 7.25 12 7.25 10 9.5 9 12 7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 2.75C7.25 5 9.5 6 12 7.5 14.5 9 16.75 10 16.75 12 16.75 14 14.5 15 12 16.5 9.5 18 7.25 19 7.25 21.25'/><path d='M16.75 2.75C16.75 5 14.5 6 12 7.5 9.5 9 7.25 10 7.25 12 7.25 14 9.5 15 12 16.5 14.5 18 16.75 19 16.75 21.25'/><path d='M9.75 4.75h4.5M9.5 10.25h5M9.5 13.75h5M9.75 19.25h4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
