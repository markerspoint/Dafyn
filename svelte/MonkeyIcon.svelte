<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6.75'/><path d='M5.84 14.75A2.5 2.5 0 1 1 5.52 10.12'/><path d='M18.48 10.12A2.5 2.5 0 1 1 18.16 14.75'/><path d='M12 10.25c-1.25-1.5-4.5-1.25-4.5 1.5 0 3 2 5.5 4.5 5.5s4.5-2.5 4.5-5.5c0-2.75-3.25-3-4.5-1.5z'/><path d='M10.25 12.25v0.01M13.75 12.25v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.84 14.75A6.75 6.75 0 0 0 5.52 10.12' stroke-width='1.5'/><path d='M18.48 10.12A6.75 6.75 0 0 0 18.16 14.75' stroke-width='1.5'/><path d='M12 10.25c-1.25-1.5-4.5-1.25-4.5 1.5 0 3 2 5.5 4.5 5.5s4.5-2.5 4.5-5.5c0-2.75-3.25-3-4.5-1.5z'/><path d='M10.25 12.25v0.01M13.75 12.25v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6.75'/><circle cx='4.75' cy='12.5' r='2.5'/><circle cx='19.25' cy='12.5' r='2.5'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><circle cx='12' cy='12' r='6.75'/><circle cx='4.75' cy='12.5' r='2.5'/><circle cx='19.25' cy='12.5' r='2.5'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='12' r='6.75'/><path d='M5.84 14.75A2.5 2.5 0 1 1 5.52 10.12'/><path d='M18.48 10.12A2.5 2.5 0 1 1 18.16 14.75'/><path d='M12 10.25c-1.25-1.5-4.5-1.25-4.5 1.5 0 3 2 5.5 4.5 5.5s4.5-2.5 4.5-5.5c0-2.75-3.25-3-4.5-1.5z'/><path d='M10.25 12.25v0.01M13.75 12.25v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
