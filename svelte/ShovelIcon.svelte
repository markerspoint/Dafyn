<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.25' y='2.25' width='5.5' height='3' rx='1.5' transform='rotate(45 12 12)'/><path d='M7.5 12.5h9v3.75c0 2.25-2 4.25-4.5 5.25-2.5-1-4.5-3-4.5-5.25z' transform='rotate(45 12 12)'/><path d='M12 5.25v7.25' transform='rotate(45 12 12)'/><path d='M12 15v3' transform='rotate(45 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 15v3' transform='rotate(45 12 12)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.25' y='2.25' width='5.5' height='3' rx='1.5' transform='rotate(45 12 12)'/><path d='M7.5 12.5h9v3.75c0 2.25-2 4.25-4.5 5.25-2.5-1-4.5-3-4.5-5.25z' transform='rotate(45 12 12)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 5.25v7.25' transform='rotate(45 12 12)'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='9.25' y='2.25' width='5.5' height='3' rx='1.5' transform='rotate(45 12 12)'/><path d='M7.5 12.5h9v3.75c0 2.25-2 4.25-4.5 5.25-2.5-1-4.5-3-4.5-5.25z' transform='rotate(45 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.25' y='2.25' width='5.5' height='3' rx='1.5' transform='rotate(45 12 12)'/><path d='M7.5 12.5h9v3.75c0 2.25-2 4.25-4.5 5.25-2.5-1-4.5-3-4.5-5.25z' transform='rotate(45 12 12)'/><path d='M12 5.25v7.25' transform='rotate(45 12 12)'/><path d='M12 15v3' transform='rotate(45 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
