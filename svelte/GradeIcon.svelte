<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.4' r='5.9'/><path d='M8.69 14.36 7.75 20.5l4.25 -1.89 4.25 1.89-0.94 -6.14'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M9.88 11.76 12 6.57l2.12 5.19M10.58 10.11h2.83'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><circle cx='12' cy='9.4' r='5.9'/><path d='M8.69 14.36 7.75 20.5l4.25 -1.89 4.25 1.89-0.94 -6.14z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.88 11.76 12 6.57l2.12 5.19M10.58 10.11h2.83'/><path d='M7.99 15.4a6.37 6.37 0 0 0 8.03 0' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.4' r='5.9'/><path d='M8.69 14.36 7.75 20.5l4.25 -1.89 4.25 1.89-0.94 -6.14z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='9.4' r='5.9'/><path d='M8.69 14.36 7.75 20.5l4.25 -1.89 4.25 1.89-0.94 -6.14z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='9.4' r='5.9'/><path d='M8.69 14.36 7.75 20.5l4.25 -1.89 4.25 1.89-0.94 -6.14'/><path d='M9.88 11.76 12 6.57l2.12 5.19M10.58 10.11h2.83'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
