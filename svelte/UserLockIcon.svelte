<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.5v-.25A6 6 0 0 1 8.5 14.25H11'/><rect x='13.25' y='16.25' width='8' height='5.25' rx='1.75'/><path d='M15.25 16.25v-1.5a2 2 0 0 1 4 0v1.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13.25 16.25v-1.5a4 4 0 0 1 8 0v1.5M11.75 15.5v6.5' stroke-width='1.6'/><path d='M17.25 18.5v.75'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.25A6 6 0 0 1 8.5 14.25H12.5v6.25H2.5z'/><rect x='13.25' y='16.25' width='8' height='5.25' rx='1.75'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M15.25 16.25v-1.5a2 2 0 0 1 4 0v1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.25A6 6 0 0 1 8.5 14.25H12.5v6.25H2.5z'/><rect x='13.25' y='16.25' width='8' height='5.25' rx='1.75'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.5v-.25A6 6 0 0 1 8.5 14.25H11'/><rect x='13.25' y='16.25' width='8' height='5.25' rx='1.75'/><path d='M15.25 16.25v-1.5a2 2 0 0 1 4 0v1.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
