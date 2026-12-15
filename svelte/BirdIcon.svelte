<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5l3.25 1.25A5.5 5.5 0 0 1 12 5.5a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V12a7 7 0 0 1-7 7H7.5a4 4 0 0 1-4-4z'/><path d='M7.75 13.5c1.25 1.75 3.75 2.25 5.75 1.25'/><path d='M12.75 9.25v0.25'/><path d='M9.5 19v2.5M12.5 18.5v3'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.75 13.5c1.25 1.75 3.75 2.25 5.75 1.25'/><path d='M12.75 9.25v0.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5l3.25 1.25A5.5 5.5 0 0 1 12 5.5a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V12a7 7 0 0 1-7 7H7.5a4 4 0 0 1-4-4z'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M9.5 19v2.5M12.5 18.5v3'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 9.5l3.25 1.25A5.5 5.5 0 0 1 12 5.5a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V12a7 7 0 0 1-7 7H7.5a4 4 0 0 1-4-4z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 9.5l3.25 1.25A5.5 5.5 0 0 1 12 5.5a4.25 4.25 0 0 1 4.15 3.3l3.85 1.45-3.75 1.3V12a7 7 0 0 1-7 7H7.5a4 4 0 0 1-4-4z'/><path d='M7.75 13.5c1.25 1.75 3.75 2.25 5.75 1.25'/><path d='M12.75 9.25v0.25'/><path d='M9.5 19v2.5M12.5 18.5v3'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
