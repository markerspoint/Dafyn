<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 11.25A4.25 4.25 0 0 1 8 3.5h8a4.25 4.25 0 0 1 1.75 7.75V18a2.5 2.5 0 0 1-2.5 2.5h-6.5A2.5 2.5 0 0 1 6.25 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><rect x='9.5' y='10.5' width='5' height='5' rx='1.25' transform='rotate(45 12 13)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M6.25 11.25A4.25 4.25 0 0 1 8 3.5h8a4.25 4.25 0 0 1 1.75 7.75V18a2.5 2.5 0 0 1-2.5 2.5h-6.5A2.5 2.5 0 0 1 6.25 18z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='9.5' y='10.5' width='5' height='5' rx='1.25' transform='rotate(45 12 13)' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 11.25A4.25 4.25 0 0 1 8 3.5h8a4.25 4.25 0 0 1 1.75 7.75V18a2.5 2.5 0 0 1-2.5 2.5h-6.5A2.5 2.5 0 0 1 6.25 18z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.25 11.25A4.25 4.25 0 0 1 8 3.5h8a4.25 4.25 0 0 1 1.75 7.75V18a2.5 2.5 0 0 1-2.5 2.5h-6.5A2.5 2.5 0 0 1 6.25 18z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 11.25A4.25 4.25 0 0 1 8 3.5h8a4.25 4.25 0 0 1 1.75 7.75V18a2.5 2.5 0 0 1-2.5 2.5h-6.5A2.5 2.5 0 0 1 6.25 18z'/><rect x='9.5' y='10.5' width='5' height='5' rx='1.25' transform='rotate(45 12 13)'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
