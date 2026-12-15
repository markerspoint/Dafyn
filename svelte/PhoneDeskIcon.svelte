<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 15 8V7H9v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 3 8z'/><path d='M8.25 12.5h7.5l3.75 5.75v.25A2.5 2.5 0 0 1 17 21H7a2.5 2.5 0 0 1-2.5-2.5v-.25z'/><circle cx='12' cy='16.75' r='1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx='12' cy='16.75' r='1.75' fill='black' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 15 8V7H9v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 3 8z'/><path d='M8.25 12.5h7.5l3.75 5.75v.25A2.5 2.5 0 0 1 17 21H7a2.5 2.5 0 0 1-2.5-2.5v-.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 15 8V7H9v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 3 8z'/><path d='M8.25 12.5h7.5l3.75 5.75v.25A2.5 2.5 0 0 1 17 21H7a2.5 2.5 0 0 1-2.5-2.5v-.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 15 8V7H9v1a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 3 8z'/><path d='M8.25 12.5h7.5l3.75 5.75v.25A2.5 2.5 0 0 1 17 21H7a2.5 2.5 0 0 1-2.5-2.5v-.25z'/><circle cx='12' cy='16.75' r='1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
