<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 16.5V12.5a5.5 5.5 0 0 1 11 0v4z'/><rect x='4' y='16.5' width='16' height='4' rx='2'/><path d='M12 2.5v1.75M4.25 5.5l1.25 1.25M19.75 5.5 18.5 6.75'/><path d='M9.5 13a2.5 2.5 0 0 1 2.5-2.5'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 13a2.5 2.5 0 0 1 2.5-2.5' stroke-width='1.6'/><path d='M5.5 16.5h13' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 16.5V12.5a5.5 5.5 0 0 1 11 0v4z'/><rect x='4' y='16.5' width='16' height='4' rx='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 2.5v1.75M4.25 5.5l1.25 1.25M19.75 5.5 18.5 6.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M6.5 16.5V12.5a5.5 5.5 0 0 1 11 0v4z'/><rect x='4' y='16.5' width='16' height='4' rx='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.5 16.5V12.5a5.5 5.5 0 0 1 11 0v4z'/><rect x='4' y='16.5' width='16' height='4' rx='2'/><path d='M12 2.5v1.75M4.25 5.5l1.25 1.25M19.75 5.5 18.5 6.75'/><path d='M9.5 13a2.5 2.5 0 0 1 2.5-2.5'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
