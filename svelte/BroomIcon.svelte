<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10h5a1 1 0 0 1 1 1v1l2.25 7.25a1 1 0 0 1-1 1.25H7.25a1 1 0 0 1-1-1.25L8.5 12v-1a1 1 0 0 1 1-1z' transform='rotate(35 12 12)'/><path d='M12 2v8' transform='rotate(35 12 12)'/><path d='M8.5 13h7M10.25 16.5v4M13.75 16.5v4' transform='rotate(35 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 13h8M10.25 16.5v4.5M13.75 16.5v4.5' transform='rotate(35 12 12)' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10h5a1 1 0 0 1 1 1v1l2.25 7.25a1 1 0 0 1-1 1.25H7.25a1 1 0 0 1-1-1.25L8.5 12v-1a1 1 0 0 1 1-1z' transform='rotate(35 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2v8' transform='rotate(35 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M9.5 10h5a1 1 0 0 1 1 1v1l2.25 7.25a1 1 0 0 1-1 1.25H7.25a1 1 0 0 1-1-1.25L8.5 12v-1a1 1 0 0 1 1-1z' transform='rotate(35 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 10h5a1 1 0 0 1 1 1v1l2.25 7.25a1 1 0 0 1-1 1.25H7.25a1 1 0 0 1-1-1.25L8.5 12v-1a1 1 0 0 1 1-1z' transform='rotate(35 12 12)'/><path d='M12 2v8' transform='rotate(35 12 12)'/><path d='M8.5 13h7M10.25 16.5v4M13.75 16.5v4' transform='rotate(35 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
