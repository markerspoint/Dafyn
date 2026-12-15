<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11a3 3 0 0 1 3 -3h11a3 3 0 0 1 3 3v3.5a5 5 0 0 1 -5 5h-7a5 5 0 0 1 -5 -5z'/><circle cx='10.5' cy='6' r='1.5'/><circle cx='13.5' cy='6' r='1.5'/><path d='M3.5 11.5h17'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 11a3 3 0 0 1 3 -3h11a3 3 0 0 1 3 3v3.5a5 5 0 0 1 -5 5h-7a5 5 0 0 1 -5 -5z'/><circle cx='10.5' cy='6' r='1.5'/><circle cx='13.5' cy='6' r='1.5'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M2.5 11.5h19' stroke-width='1.5'/><path d='M12 4v4' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11a3 3 0 0 1 3 -3h11a3 3 0 0 1 3 3v3.5a5 5 0 0 1 -5 5h-7a5 5 0 0 1 -5 -5z'/><circle cx='10.5' cy='6' r='1.5'/><circle cx='13.5' cy='6' r='1.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 11a3 3 0 0 1 3 -3h11a3 3 0 0 1 3 3v3.5a5 5 0 0 1 -5 5h-7a5 5 0 0 1 -5 -5z'/><circle cx='10.5' cy='6' r='1.5'/><circle cx='13.5' cy='6' r='1.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 11a3 3 0 0 1 3 -3h11a3 3 0 0 1 3 3v3.5a5 5 0 0 1 -5 5h-7a5 5 0 0 1 -5 -5z'/><circle cx='10.5' cy='6' r='1.5'/><circle cx='13.5' cy='6' r='1.5'/><path d='M3.5 11.5h17'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
