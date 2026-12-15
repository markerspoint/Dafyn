<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 19.75a1.75 1.75 0 0 0 3.5.25L12.25 5C12.1 3.25 14.6 2.5 15 4.25C15.5 6.5 13 8.25 10.75 10C8.75 11.6 7.75 13 7.75 14.75C7.75 17.25 9.75 18.75 12.25 18.75C14.75 18.75 16.5 17.25 16.5 15C16.5 12.9 15 11.75 13.25 11.75C11.5 11.75 10.5 12.9 10.5 14.25C10.5 15.4 11.25 16 12 16.1'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 11.75C11.5 11.75 10.5 12.9 10.5 14.25C10.5 15.4 11.25 16 12 16.1' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.75 10C8.75 11.6 7.75 13 7.75 14.75C7.75 17.25 9.75 18.75 12.25 18.75C14.75 18.75 16.5 17.25 16.5 15C16.5 12.9 15 11.75 13.25 11.75C12.5 11.75 11.5 10.75 10.75 10z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 19.75a1.75 1.75 0 0 0 3.5.25L12.25 5C12.1 3.25 14.6 2.5 15 4.25C15.5 6.5 13 8.25 10.75 10'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M10.75 10C8.75 11.6 7.75 13 7.75 14.75C7.75 17.25 9.75 18.75 12.25 18.75C14.75 18.75 16.5 17.25 16.5 15C16.5 12.9 15 11.75 13.25 11.75C12.5 11.75 11.5 10.75 10.75 10z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 19.75a1.75 1.75 0 0 0 3.5.25L12.25 5C12.1 3.25 14.6 2.5 15 4.25C15.5 6.5 13 8.25 10.75 10C8.75 11.6 7.75 13 7.75 14.75C7.75 17.25 9.75 18.75 12.25 18.75C14.75 18.75 16.5 17.25 16.5 15C16.5 12.9 15 11.75 13.25 11.75C11.5 11.75 10.5 12.9 10.5 14.25C10.5 15.4 11.25 16 12 16.1'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
