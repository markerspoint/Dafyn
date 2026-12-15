<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5L7.25 9A7.5 7.5 0 0 0 15 16.75z'/><path d='M5.4 14.75l3.85 3.85'/><path d='M12.25 6.5c.75-1.25.5-2.5-.5-3.25M17.5 12.75c1.25-.75 2.5-.5 3.25.5M15.5 8.75l3.75-3.75'/><circle cx='20.25' cy='9.25' r='1' fill='currentColor' stroke='none'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6 15.4l2.6 2.6' stroke-width='1.6'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5L7.25 9A7.5 7.5 0 0 0 15 16.75z'/><circle cx='20.25' cy='9.25' r='1' fill='currentColor' stroke='none'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M12.25 6.5c.75-1.25.5-2.5-.5-3.25M17.5 12.75c1.25-.75 2.5-.5 3.25.5M15.5 8.75l3.75-3.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 20.5L7.25 9A7.5 7.5 0 0 0 15 16.75z'/><circle cx='20.25' cy='9.25' r='1' fill='currentColor' stroke='none'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 20.5L7.25 9A7.5 7.5 0 0 0 15 16.75z'/><path d='M5.4 14.75l3.85 3.85'/><path d='M12.25 6.5c.75-1.25.5-2.5-.5-3.25M17.5 12.75c1.25-.75 2.5-.5 3.25.5M15.5 8.75l3.75-3.75'/><circle cx='20.25' cy='9.25' r='1' fill='currentColor' stroke='none'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
