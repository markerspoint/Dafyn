<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.75' width='4.25' height='9.75' rx='1.75' transform='rotate(180 12 12)'/><path d='M7.25 10.75l3.4-6.1c.4-.7 1.25-1.05 2-.75 1.05.4 1.6 1.55 1.3 2.6l-.85 3h4.6a2.75 2.75 0 0 1 2.7 3.3l-1.15 5.5a2.75 2.75 0 0 1-2.7 2.2h-9.3z' transform='rotate(180 12 12)'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 11.5v8.25' stroke-width='1.6' transform='rotate(180 12 12)'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.75' width='4.25' height='9.75' rx='1.75' transform='rotate(180 12 12)'/><path d='M7.25 10.75l3.4-6.1c.4-.7 1.25-1.05 2-.75 1.05.4 1.6 1.55 1.3 2.6l-.85 3h4.6a2.75 2.75 0 0 1 2.7 3.3l-1.15 5.5a2.75 2.75 0 0 1-2.7 2.2h-9.3z' transform='rotate(180 12 12)'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='3' y='10.75' width='4.25' height='9.75' rx='1.75' transform='rotate(180 12 12)'/><path d='M7.25 10.75l3.4-6.1c.4-.7 1.25-1.05 2-.75 1.05.4 1.6 1.55 1.3 2.6l-.85 3h4.6a2.75 2.75 0 0 1 2.7 3.3l-1.15 5.5a2.75 2.75 0 0 1-2.7 2.2h-9.3z' transform='rotate(180 12 12)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='3' y='10.75' width='4.25' height='9.75' rx='1.75' transform='rotate(180 12 12)'/><path d='M7.25 10.75l3.4-6.1c.4-.7 1.25-1.05 2-.75 1.05.4 1.6 1.55 1.3 2.6l-.85 3h4.6a2.75 2.75 0 0 1 2.7 3.3l-1.15 5.5a2.75 2.75 0 0 1-2.7 2.2h-9.3z' transform='rotate(180 12 12)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
