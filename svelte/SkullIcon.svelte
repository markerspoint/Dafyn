<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c4.5 0 7.5 3.25 7.5 7.5 0 2.5-1 4.25-2.5 5.25v2.75a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2.75C5.5 14.75 4.5 13 4.5 10.5 4.5 6.25 7.5 3 12 3z'/><circle cx='9' cy='11' r='1.75'/><circle cx='15' cy='11' r='1.75'/><path d='M10.5 18v2.5M13.5 18v2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9' cy='11' r='1.5' fill='black'/><circle cx='15' cy='11' r='1.5' fill='black'/><path d='M10.5 18.25v3M13.5 18.25v3' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c4.5 0 7.5 3.25 7.5 7.5 0 2.5-1 4.25-2.5 5.25v2.75a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2.75C5.5 14.75 4.5 13 4.5 10.5 4.5 6.25 7.5 3 12 3z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M12 3c4.5 0 7.5 3.25 7.5 7.5 0 2.5-1 4.25-2.5 5.25v2.75a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2.75C5.5 14.75 4.5 13 4.5 10.5 4.5 6.25 7.5 3 12 3z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 3c4.5 0 7.5 3.25 7.5 7.5 0 2.5-1 4.25-2.5 5.25v2.75a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2.75C5.5 14.75 4.5 13 4.5 10.5 4.5 6.25 7.5 3 12 3z'/><circle cx='9' cy='11' r='1.75'/><circle cx='15' cy='11' r='1.75'/><path d='M10.5 18v2.5M13.5 18v2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
