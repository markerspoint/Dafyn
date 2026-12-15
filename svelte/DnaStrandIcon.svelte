<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9'/><path d='M7.5 12h9M8.25 4.75h7.5M8.25 19.25h7.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.25 12h5.5M10 4.75h4M10 19.25h4' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.5C14.5 8.63 17 9.75 17 12S14.5 15.38 12 16.5C9.5 15.38 7 14.25 7 12S9.5 8.63 12 7.5z'/><path d='M7 3C7 5.25 9.5 6.38 12 7.5C14.5 6.38 17 5.25 17 3z'/><path d='M7 21C7 18.75 9.5 17.63 12 16.5C14.5 17.63 17 18.75 17 21z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 7.5C14.5 8.63 17 9.75 17 12S14.5 15.38 12 16.5C9.5 15.38 7 14.25 7 12S9.5 8.63 12 7.5z'/><path d='M7 3C7 5.25 9.5 6.38 12 7.5C14.5 6.38 17 5.25 17 3z'/><path d='M7 21C7 18.75 9.5 17.63 12 16.5C14.5 17.63 17 18.75 17 21z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 3c0 4.5 10 4.5 10 9s-10 4.5-10 9M17 3c0 4.5-10 4.5-10 9s10 4.5 10 9'/><path d='M7.5 12h9M8.25 4.75h7.5M8.25 19.25h7.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
