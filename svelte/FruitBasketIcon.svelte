<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.5h17l-1.4 6.6a2.5 2.5 0 0 1 -2.45 1.9H7.35a2.5 2.5 0 0 1 -2.45 -1.9z'/><path d='M5 10.5a3.25 3.25 0 0 1 6.5 0'/><path d='M12 10.5a3.75 3.75 0 0 1 7.5 0'/><path d='M9 13.5v2.5M15 13.5v2.5'/><path d='M15.75 6.75l1 -1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 10.5h16' stroke-width='1.4'/><path d='M9 13.5v2.5M15 13.5v2.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.5h17l-1.4 6.6a2.5 2.5 0 0 1 -2.45 1.9H7.35a2.5 2.5 0 0 1 -2.45 -1.9z'/><path d='M5 10.5a3.25 3.25 0 0 1 6.5 0z'/><path d='M12 10.5a3.75 3.75 0 0 1 7.5 0z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.75 6.75l1 -1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 10.5h17l-1.4 6.6a2.5 2.5 0 0 1 -2.45 1.9H7.35a2.5 2.5 0 0 1 -2.45 -1.9z'/><path d='M5 10.5a3.25 3.25 0 0 1 6.5 0z'/><path d='M12 10.5a3.75 3.75 0 0 1 7.5 0z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.5h17l-1.4 6.6a2.5 2.5 0 0 1 -2.45 1.9H7.35a2.5 2.5 0 0 1 -2.45 -1.9z'/><path d='M5 10.5a3.25 3.25 0 0 1 6.5 0'/><path d='M12 10.5a3.75 3.75 0 0 1 7.5 0'/><path d='M9 13.5v2.5M15 13.5v2.5'/><path d='M15.75 6.75l1 -1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
