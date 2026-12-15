<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='11.5' width='4.5' height='5.5' rx='1.5'/><path d='M11 15h9.25a1.375 1.375 0 0 1 0 2.75H11'/><path d='M8 11.5 4.5 4M2.75 4.75l3.5-1.5'/><circle cx='8.75' cy='19.5' r='1.25'/><circle cx='19.25' cy='19.5' r='1.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 15v2.5' stroke-width='1.5'/><circle cx='8.75' cy='19.5' r='1.25' stroke-width='4' fill='black'/><circle cx='19.25' cy='19.5' r='1.25' stroke-width='4' fill='black'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='11.5' width='4.5' height='5.5' rx='1.5'/><rect x='6.5' y='15' width='15' height='2.75' rx='1.38'/></g></g><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='8.75' cy='19.5' r='1.25'/><circle cx='19.25' cy='19.5' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8 11.5 4.5 4M2.75 4.75l3.5-1.5'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='6.5' y='11.5' width='4.5' height='5.5' rx='1.5'/><rect x='6.5' y='15' width='15' height='2.75' rx='1.38'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='6.5' y='11.5' width='4.5' height='5.5' rx='1.5'/><path d='M11 15h9.25a1.375 1.375 0 0 1 0 2.75H11'/><path d='M8 11.5 4.5 4M2.75 4.75l3.5-1.5'/><circle cx='8.75' cy='19.5' r='1.25'/><circle cx='19.25' cy='19.5' r='1.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
