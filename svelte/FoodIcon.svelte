<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 16.5a8 8 0 0 1 16 0z'/><rect x='2.75' y='16.5' width='18.5' height='3.5' rx='1.75'/><circle cx='12' cy='6.75' r='1.25'/><path d='M7.5 14a4.75 4.75 0 0 1 2.5-3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.5 14a4.75 4.75 0 0 1 2.5-3'/><path d='M3 16.5h18' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 16.5a8 8 0 0 1 16 0z'/><rect x='2.75' y='16.5' width='18.5' height='3.5' rx='1.75'/><circle cx='12' cy='6.75' r='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M4 16.5a8 8 0 0 1 16 0z'/><rect x='2.75' y='16.5' width='18.5' height='3.5' rx='1.75'/><circle cx='12' cy='6.75' r='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M4 16.5a8 8 0 0 1 16 0z'/><rect x='2.75' y='16.5' width='18.5' height='3.5' rx='1.75'/><circle cx='12' cy='6.75' r='1.25'/><path d='M7.5 14a4.75 4.75 0 0 1 2.5-3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
