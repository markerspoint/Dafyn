<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21 12c-1.6-3.6-4.6-5.75-8-5.75-3 0-5.4 1.6-7 3.85L3.25 8v8L6 13.9c1.6 2.25 4 3.85 7 3.85 3.4 0 6.4-2.15 8-5.75z'/><path d='M11 9.25c-.75 1.75-.75 3.75 0 5.5'/><path d='M16.25 11.25v0.25'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M11 9.25c-.75 1.75-.75 3.75 0 5.5'/><path d='M16.25 11.25v0.25'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21 12c-1.6-3.6-4.6-5.75-8-5.75-3 0-5.4 1.6-7 3.85L3.25 8v8L6 13.9c1.6 2.25 4 3.85 7 3.85 3.4 0 6.4-2.15 8-5.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M21 12c-1.6-3.6-4.6-5.75-8-5.75-3 0-5.4 1.6-7 3.85L3.25 8v8L6 13.9c1.6 2.25 4 3.85 7 3.85 3.4 0 6.4-2.15 8-5.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M21 12c-1.6-3.6-4.6-5.75-8-5.75-3 0-5.4 1.6-7 3.85L3.25 8v8L6 13.9c1.6 2.25 4 3.85 7 3.85 3.4 0 6.4-2.15 8-5.75z'/><path d='M11 9.25c-.75 1.75-.75 3.75 0 5.5'/><path d='M16.25 11.25v0.25'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
