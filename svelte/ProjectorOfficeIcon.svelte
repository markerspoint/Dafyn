<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 7.5H5.5a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3H13'/><circle cx='16.5' cy='12.5' r='4.5'/><circle cx='16.5' cy='12.5' r='1.75'/><path d='M6 12.5h3.5'/><path d='M6.5 17.5V20M13 17.5V20'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 9.67a4.5 4.5 0 0 0 0 5.66' stroke-width='1.5'/><circle cx='16.5' cy='12.5' r='1.75' stroke-width='1.6'/><path d='M6 12.5h3.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M16.5 7.5h-11a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h11z'/><circle cx='16.5' cy='12.5' r='4.5'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 17.5V20M13 17.5V20'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M16.5 7.5h-11a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3h11z'/><circle cx='16.5' cy='12.5' r='4.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M13 7.5H5.5a3 3 0 0 0-3 3v4a3 3 0 0 0 3 3H13'/><circle cx='16.5' cy='12.5' r='4.5'/><circle cx='16.5' cy='12.5' r='1.75'/><path d='M6 12.5h3.5'/><path d='M6.5 17.5V20M13 17.5V20'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
