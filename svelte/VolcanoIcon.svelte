<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5l5.2-10.6a1.5 1.5 0 0 1 1.35-.84h4.9a1.5 1.5 0 0 1 1.35.84L21 20.5z'/><path d='M12 6.25V2.5M8.25 6.75 6.75 4.25M15.75 6.75l1.5-2.5'/><path d='M10.25 9.06v2.69a1 1 0 0 0 2 0v-.5a1 1 0 0 1 2 0v1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 9.06v2.69a1 1 0 0 0 2 0v-.5a1 1 0 0 1 2 0v1.75' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5l5.2-10.6a1.5 1.5 0 0 1 1.35-.84h4.9a1.5 1.5 0 0 1 1.35.84L21 20.5z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 6.25V2.5M8.25 6.75 6.75 4.25M15.75 6.75l1.5-2.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 20.5l5.2-10.6a1.5 1.5 0 0 1 1.35-.84h4.9a1.5 1.5 0 0 1 1.35.84L21 20.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 20.5l5.2-10.6a1.5 1.5 0 0 1 1.35-.84h4.9a1.5 1.5 0 0 1 1.35.84L21 20.5z'/><path d='M12 6.25V2.5M8.25 6.75 6.75 4.25M15.75 6.75l1.5-2.5'/><path d='M10.25 9.06v2.69a1 1 0 0 0 2 0v-.5a1 1 0 0 1 2 0v1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
