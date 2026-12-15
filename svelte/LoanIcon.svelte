<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.02 16.5H5.5a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H16.5a3 3 0 0 1 3 3V10.82'/><circle cx='9.5' cy='10.5' r='2.25'/><circle cx='17.5' cy='17' r='3.5'/><path d='M17.5 15.5v1.75l1.1.8'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.5' cy='17' r='5.25' stroke-width='1.5'/><circle cx='9.5' cy='10.5' r='2.25'/><path d='M17.5 15.5v1.75l1.1.8' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x='2.5' y='4.5' width='17' height='12' rx='3'/><circle cx='17.5' cy='17' r='3.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><rect x='2.5' y='4.5' width='17' height='12' rx='3'/><circle cx='17.5' cy='17' r='3.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.02 16.5H5.5a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H16.5a3 3 0 0 1 3 3V10.82'/><circle cx='9.5' cy='10.5' r='2.25'/><circle cx='17.5' cy='17' r='3.5'/><path d='M17.5 15.5v1.75l1.1.8'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
