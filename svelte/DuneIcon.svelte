<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 15C6 11 10 10.5 13 12.5c2.5-2.5 6-2.75 8.5-1.5v7.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'/><circle cx='7.5' cy='5.75' r='2.75'/><path d='M8 20.5c2.5-3.5 7-5 13.5-4.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 20.5c2.5-3.5 7-5 13.5-4.5' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 15C6 11 10 10.5 13 12.5c2.5-2.5 6-2.75 8.5-1.5v7.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'/><circle cx='7.5' cy='5.75' r='2.75'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.5 15C6 11 10 10.5 13 12.5c2.5-2.5 6-2.75 8.5-1.5v7.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'/><circle cx='7.5' cy='5.75' r='2.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 15C6 11 10 10.5 13 12.5c2.5-2.5 6-2.75 8.5-1.5v7.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z'/><circle cx='7.5' cy='5.75' r='2.75'/><path d='M8 20.5c2.5-3.5 7-5 13.5-4.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
