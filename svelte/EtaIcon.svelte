<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.99 12.7A7.5 7.5 0 1 1 11.37 5.55'/><path d='M17.25 13.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75z'/><circle cx='17.25' cy='6.5' r='1.1'/><path d='M10.5 9.5v3.5l2.25 1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.25 13.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75z' stroke-width='3.5' fill='black'/><path d='M10.5 9.5v3.5l2.25 1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='13' r='7.5'/><path d='M17.25 13.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75z'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.25 13.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75zM17.25 4.4a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 1 0 0-4.2z'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.5' cy='13' r='7.5'/><path d='M17.25 13.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M17.99 12.7A7.5 7.5 0 1 1 11.37 5.55'/><path d='M17.25 13.25s-4.25-3.6-4.25-6.75a4.25 4.25 0 0 1 8.5 0c0 3.15-4.25 6.75-4.25 6.75z'/><circle cx='17.25' cy='6.5' r='1.1'/><path d='M10.5 9.5v3.5l2.25 1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
