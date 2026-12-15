<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 7.25c0-1.9 2.8-3.75 6.25-3.75s6.25 1.85 6.25 3.75V9H5.75z'/><path d='M8.5 9h7l-1.25 1.75h-4.5z'/><path d='M9.2 11.75a3 3 0 0 0 5.6 0'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25'/><path d='M10 6.25h4'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M10 6.25h4' stroke-width='1.5'/><path d='M7 11.9h10' stroke-width='1.2'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 7.25c0-1.9 2.8-3.75 6.25-3.75s6.25 1.85 6.25 3.75V9H5.75z'/><path d='M8.5 9h7l-1.25 1.75h-4.5z'/><circle cx='12' cy='11.5' r='3'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M5.75 7.25c0-1.9 2.8-3.75 6.25-3.75s6.25 1.85 6.25 3.75V9H5.75z'/><path d='M8.5 9h7l-1.25 1.75h-4.5z'/><circle cx='12' cy='11.5' r='3'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.75 7.25c0-1.9 2.8-3.75 6.25-3.75s6.25 1.85 6.25 3.75V9H5.75z'/><path d='M8.5 9h7l-1.25 1.75h-4.5z'/><path d='M9.2 11.75a3 3 0 0 0 5.6 0'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25'/><path d='M10 6.25h4'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
