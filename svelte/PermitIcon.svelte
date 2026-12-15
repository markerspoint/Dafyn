<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.11 19.75H8.13A2.93 2.93 0 0 1 5.2 16.82V7.18A2.93 2.93 0 0 1 8.13 4.25H13.58a2.93 2.93 0 0 1 2.93 2.93V12.21'/><circle cx='16.09' cy='16.4' r='2.72'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M8.34 8.02h5.03M8.34 10.95h3.35'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><rect x='5.2' y='4.25' width='11.31' height='15.5' rx='2.93'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.09' cy='16.4' r='2.72' stroke-width='4.5' fill='black'/><path d='M8.34 8.02h5.03M8.34 10.95h3.35'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='5.2' y='4.25' width='11.31' height='15.5' rx='2.93'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='16.09' cy='16.4' r='2.72'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='5.2' y='4.25' width='11.31' height='15.5' rx='2.93'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.11 19.75H8.13A2.93 2.93 0 0 1 5.2 16.82V7.18A2.93 2.93 0 0 1 8.13 4.25H13.58a2.93 2.93 0 0 1 2.93 2.93V12.21'/><circle cx='16.09' cy='16.4' r='2.72'/><path d='M8.34 8.02h5.03M8.34 10.95h3.35'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
