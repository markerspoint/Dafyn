<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5C3 10.25 6.25 6.5 10 6.5s7 3.75 7 9z'/><path d='M16.75 11.25a2.5 2.5 0 1 1 .25 2.5'/><path d='M5 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5M12 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5'/><path d='M4.25 12h11.5'/><path d='M19.5 11.75v0.01'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5h14' stroke-width='1.5'/><path d='M4.25 12h11.5'/><path d='M19.5 11.75v0.01'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5C3 10.25 6.25 6.5 10 6.5s7 3.75 7 9z'/><circle cx='19' cy='12.25' r='2.5'/><path d='M5 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5z'/><path d='M12 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3 15.5C3 10.25 6.25 6.5 10 6.5s7 3.75 7 9z'/><circle cx='19' cy='12.25' r='2.5'/><path d='M5 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5z'/><path d='M12 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3 15.5C3 10.25 6.25 6.5 10 6.5s7 3.75 7 9z'/><path d='M16.75 11.25a2.5 2.5 0 1 1 .25 2.5'/><path d='M5 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5M12 15.5v2.25a1.5 1.5 0 0 0 3 0V15.5'/><path d='M4.25 12h11.5'/><path d='M19.5 11.75v0.01'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
