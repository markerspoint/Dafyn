<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.5l5.75 3.25a1.5 1.5 0 0 1 .5 2.1L13.2 21a1.5 1.5 0 0 1-2.4 0l-5.05-5.15a1.5 1.5 0 0 1 .5-2.1z' transform='rotate(45 12 12)'/><rect x='10.5' y='2.25' width='3' height='5.5' rx='1.5' transform='rotate(45 12 12)'/><path d='M12 7.75v2.75' transform='rotate(45 12 12)'/><path d='M12 14v4' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 14v4' transform='rotate(45 12 12)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.5l5.75 3.25a1.5 1.5 0 0 1 .5 2.1L13.2 21a1.5 1.5 0 0 1-2.4 0l-5.05-5.15a1.5 1.5 0 0 1 .5-2.1z' transform='rotate(45 12 12)'/><rect x='10.5' y='2.25' width='3' height='5.5' rx='1.5' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.75v2.75' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 10.5l5.75 3.25a1.5 1.5 0 0 1 .5 2.1L13.2 21a1.5 1.5 0 0 1-2.4 0l-5.05-5.15a1.5 1.5 0 0 1 .5-2.1z' transform='rotate(45 12 12)'/><rect x='10.5' y='2.25' width='3' height='5.5' rx='1.5' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 10.5l5.75 3.25a1.5 1.5 0 0 1 .5 2.1L13.2 21a1.5 1.5 0 0 1-2.4 0l-5.05-5.15a1.5 1.5 0 0 1 .5-2.1z' transform='rotate(45 12 12)'/><rect x='10.5' y='2.25' width='3' height='5.5' rx='1.5' transform='rotate(45 12 12)'/><path d='M12 7.75v2.75' transform='rotate(45 12 12)'/><path d='M12 14v4' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
