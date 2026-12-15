<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.5v-.25A6 6 0 0 1 8.5 14.25H11'/><rect x='14' y='12.5' width='7' height='9' rx='2'/><path d='M16.25 15.25h2.5M16.5 18.5h0M18.5 18.5h0'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.75 13v9' stroke-width='1.6'/><path d='M16.25 15.25h2.5' stroke-width='1.6'/><path d='M16.5 18.5h0M18.5 18.5h0' stroke-width='1.8'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.25A6 6 0 0 1 8.5 14.25H12.5v6.25H2.5z'/><rect x='14' y='12.5' width='7' height='9' rx='2'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.25A6 6 0 0 1 8.5 14.25H12.5v6.25H2.5z'/><rect x='14' y='12.5' width='7' height='9' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='9.25' cy='7.5' r='4'/><path d='M2.5 20.5v-.25A6 6 0 0 1 8.5 14.25H11'/><rect x='14' y='12.5' width='7' height='9' rx='2'/><path d='M16.25 15.25h2.5M16.5 18.5h0M18.5 18.5h0'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
