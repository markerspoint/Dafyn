<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 20.5c.5-4.75 4.25-8 9.25-8s8.75 3.25 9.25 8z'/><rect x='16.5' y='2.25' width='4.5' height='2.75' rx='1.375' transform='rotate(25 18.75 3.6)'/><path d='M7.5 17.5h1.5M11.25 15.75h1.5M15 18h1.5'/><path d='M14.25 13.25 18.25 5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 17.5h1.5M11.25 15.75h1.5M15 18h1.5' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 20.5c.5-4.75 4.25-8 9.25-8s8.75 3.25 9.25 8z'/><rect x='16.5' y='2.25' width='4.5' height='2.75' rx='1.375' transform='rotate(25 18.75 3.6)'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M14.25 13.25 18.25 5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M2.75 20.5c.5-4.75 4.25-8 9.25-8s8.75 3.25 9.25 8z'/><rect x='16.5' y='2.25' width='4.5' height='2.75' rx='1.375' transform='rotate(25 18.75 3.6)'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.75 20.5c.5-4.75 4.25-8 9.25-8s8.75 3.25 9.25 8z'/><rect x='16.5' y='2.25' width='4.5' height='2.75' rx='1.375' transform='rotate(25 18.75 3.6)'/><path d='M7.5 17.5h1.5M11.25 15.75h1.5M15 18h1.5'/><path d='M14.25 13.25 18.25 5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
