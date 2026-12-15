<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 20.5c2.5-3 3.75-5.5 3-10h8c-.75 4.5.5 7 3 10z'/><path d='M8.5 7.5h8.25a2.1 2.1 0 0 0 .1-4.2 3.1 3.1 0 0 0-5.65-.35A2.3 2.3 0 0 0 8.5 7.5z'/><path d='M8.4 14h7.2'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 14h10' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 20.5c2.5-3 3.75-5.5 3-10h8c-.75 4.5.5 7 3 10z'/><path d='M8.5 7.5h8.25a2.1 2.1 0 0 0 .1-4.2 3.1 3.1 0 0 0-5.65-.35A2.3 2.3 0 0 0 8.5 7.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5 20.5c2.5-3 3.75-5.5 3-10h8c-.75 4.5.5 7 3 10z'/><path d='M8.5 7.5h8.25a2.1 2.1 0 0 0 .1-4.2 3.1 3.1 0 0 0-5.65-.35A2.3 2.3 0 0 0 8.5 7.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5 20.5c2.5-3 3.75-5.5 3-10h8c-.75 4.5.5 7 3 10z'/><path d='M8.5 7.5h8.25a2.1 2.1 0 0 0 .1-4.2 3.1 3.1 0 0 0-5.65-.35A2.3 2.3 0 0 0 8.5 7.5z'/><path d='M8.4 14h7.2'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
