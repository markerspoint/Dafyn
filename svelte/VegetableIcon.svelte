<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 10.38a3.25 3.25 0 0 1 6.5 0c0 4.25 -1.5 8.25 -3.25 11.25-1.75 -3 -3.25 -7 -3.25 -11.25z' transform='rotate(40 11.61 12.13)'/><path d='M9.36 12.38h1.75M12.36 15.38h1.5' transform='rotate(40 11.61 12.13)'/><path d='M11.61 7.13V2.88M11.61 7.13 9.11 4.38M11.61 7.13l2.5 -2.75' transform='rotate(40 11.61 12.13)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.36 12.38h1.75M12.36 15.38h1.5' transform='rotate(40 11.61 12.13)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 10.38a3.25 3.25 0 0 1 6.5 0c0 4.25 -1.5 8.25 -3.25 11.25-1.75 -3 -3.25 -7 -3.25 -11.25z' transform='rotate(40 11.61 12.13)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.61 7.13V2.88M11.61 7.13 9.11 4.38M11.61 7.13l2.5 -2.75' transform='rotate(40 11.61 12.13)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M8.36 10.38a3.25 3.25 0 0 1 6.5 0c0 4.25 -1.5 8.25 -3.25 11.25-1.75 -3 -3.25 -7 -3.25 -11.25z' transform='rotate(40 11.61 12.13)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.36 10.38a3.25 3.25 0 0 1 6.5 0c0 4.25 -1.5 8.25 -3.25 11.25-1.75 -3 -3.25 -7 -3.25 -11.25z' transform='rotate(40 11.61 12.13)'/><path d='M9.36 12.38h1.75M12.36 15.38h1.5' transform='rotate(40 11.61 12.13)'/><path d='M11.61 7.13V2.88M11.61 7.13 9.11 4.38M11.61 7.13l2.5 -2.75' transform='rotate(40 11.61 12.13)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
