<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 15V7.5a1.5 1.5 0 0 1 3 0V11 5.25a1.5 1.5 0 0 1 3 0V11 6a1.5 1.5 0 0 1 3 0v5.5V8.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.75a5 5 0 0 1-4.1-2.15L3.9 15.6a1.5 1.5 0 0 1 2.3-1.9z' transform='rotate(-18 12 12)'/><path d='M18.5 2.75c1.4.4 2.5 1.5 2.9 2.9M3.25 18.5c.4 1.4 1.5 2.5 2.9 2.9'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10.25 7.5v3.25M13.25 6v4.75M16.25 8.5v3' transform='rotate(-18 12 12)' stroke-width='1.4'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 15V7.5a1.5 1.5 0 0 1 3 0V11 5.25a1.5 1.5 0 0 1 3 0V11 6a1.5 1.5 0 0 1 3 0v5.5V8.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.75a5 5 0 0 1-4.1-2.15L3.9 15.6a1.5 1.5 0 0 1 2.3-1.9z' transform='rotate(-18 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M18.5 2.75c1.4.4 2.5 1.5 2.9 2.9M3.25 18.5c.4 1.4 1.5 2.5 2.9 2.9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 15V7.5a1.5 1.5 0 0 1 3 0V11 5.25a1.5 1.5 0 0 1 3 0V11 6a1.5 1.5 0 0 1 3 0v5.5V8.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.75a5 5 0 0 1-4.1-2.15L3.9 15.6a1.5 1.5 0 0 1 2.3-1.9z' transform='rotate(-18 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 15V7.5a1.5 1.5 0 0 1 3 0V11 5.25a1.5 1.5 0 0 1 3 0V11 6a1.5 1.5 0 0 1 3 0v5.5V8.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.75a5 5 0 0 1-4.1-2.15L3.9 15.6a1.5 1.5 0 0 1 2.3-1.9z' transform='rotate(-18 12 12)'/><path d='M18.5 2.75c1.4.4 2.5 1.5 2.9 2.9M3.25 18.5c.4 1.4 1.5 2.5 2.9 2.9'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
