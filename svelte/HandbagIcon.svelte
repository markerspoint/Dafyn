<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 10.49Q4.5 9 6 9L18 9Q19.5 9 19.63 10.49L20.28 18.01Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.72 18.01z'/><path d='M8.5 9V7.5a3.5 3.5 0 0 1 7 0V9'/><path d='M4.75 9.5 12 14l7.25-4.5'/><circle cx='12' cy='14' r='0.9' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.75 9.5 12 14l7.25-4.5' stroke-width='1.5'/><circle cx='12' cy='15.25' r='1.2' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 10.49Q4.5 9 6 9L18 9Q19.5 9 19.63 10.49L20.28 18.01Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.72 18.01z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 9V7.5a3.5 3.5 0 0 1 7 0V9'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4.37 10.49Q4.5 9 6 9L18 9Q19.5 9 19.63 10.49L20.28 18.01Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.72 18.01z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4.37 10.49Q4.5 9 6 9L18 9Q19.5 9 19.63 10.49L20.28 18.01Q20.5 20.5 18 20.5L6 20.5Q3.5 20.5 3.72 18.01z'/><path d='M8.5 9V7.5a3.5 3.5 0 0 1 7 0V9'/><path d='M4.75 9.5 12 14l7.25-4.5'/><circle cx='12' cy='14' r='0.9' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
