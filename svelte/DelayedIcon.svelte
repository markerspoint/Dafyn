<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.76 17.89A7.5 7.5 0 1 1 17.89 11.76'/><circle cx='17.5' cy='17.5' r='4'/><path d='M10.5 6.75v3.75l2.25 1.5'/><path d='M17.5 15.75v1.75'/><circle cx='17.5' cy='19.6' r='0.35' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='17.5' cy='17.5' r='5.75' stroke-width='1.5'/><path d='M10.5 6.75v3.75l2.25 1.5'/><path d='M17.5 15.6v1.9' stroke-width='1.8'/><circle cx='17.5' cy='19.6' r='1' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='10.5' cy='10.5' r='7.5'/><circle cx='17.5' cy='17.5' r='4'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='10.5' cy='10.5' r='7.5'/><circle cx='17.5' cy='17.5' r='4'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11.76 17.89A7.5 7.5 0 1 1 17.89 11.76'/><circle cx='17.5' cy='17.5' r='4'/><path d='M10.5 6.75v3.75l2.25 1.5'/><path d='M17.5 15.75v1.75'/><circle cx='17.5' cy='19.6' r='0.35' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
