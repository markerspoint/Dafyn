<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5a4.75 4.75 0 0 1 9.5 0H18a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5z'/><path d='M8.84 11.5a3.25 3.25 0 0 0 6.32 0'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25'/><path d='M10.25 4.75V7M13.75 4.75V7'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M7.25 8.5a4.75 4.75 0 0 1 9.5 0H18a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5z'/><circle cx='12' cy='10.75' r='3.25'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7 11.1h10' stroke-width='1.3'/><path d='M10.25 4.75V7M13.75 4.75V7' stroke-width='1.5'/><path d='M9.75 17.5v3M14.25 17.5v3' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5a4.75 4.75 0 0 1 9.5 0H18a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5z'/><circle cx='12' cy='10.75' r='3.25'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M7.25 8.5a4.75 4.75 0 0 1 9.5 0H18a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5z'/><circle cx='12' cy='10.75' r='3.25'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M7.25 8.5a4.75 4.75 0 0 1 9.5 0H18a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5z'/><path d='M8.84 11.5a3.25 3.25 0 0 0 6.32 0'/><path d='M5 20.5v-.25A4.25 4.25 0 0 1 9.25 16h5.5A4.25 4.25 0 0 1 19 20.25v.25'/><path d='M10.25 4.75V7M13.75 4.75V7'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
