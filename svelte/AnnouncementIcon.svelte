<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H9.75L5.75 20.25V16.65A4.5 4.5 0 0 1 3.5 12.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--dafyn-secondary,currentColor)\"><path d='M12 7.25v4.25'/><circle cx='12' cy='14.25' r='0.6' style='fill:var(--dafyn-secondary,currentColor)'/></g>", "solid": "<g fill=\"none\" stroke=\"none\" style=\"fill:var(--dafyn-secondary,transparent)\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H9.75L5.75 20.25V16.65A4.5 4.5 0 0 1 3.5 12.75z'/></g><mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12 7.25v4.25' stroke-width='2.2'/><circle cx='12' cy='14.25' r='1.3' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H9.75L5.75 20.25V16.65A4.5 4.5 0 0 1 3.5 12.75z'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H9.75L5.75 20.25V16.65A4.5 4.5 0 0 1 3.5 12.75z'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 8A4.5 4.5 0 0 1 8 3.5H16A4.5 4.5 0 0 1 20.5 8V12.75A4.5 4.5 0 0 1 16 17.25H9.75L5.75 20.25V16.65A4.5 4.5 0 0 1 3.5 12.75z'/><path d='M12 7.25v4.25'/><circle cx='12' cy='14.25' r='0.6' fill='currentColor'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
