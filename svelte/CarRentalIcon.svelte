<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.5a2.5 2.5 0 0 1 2-2.45l1.2-3.05A2.5 2.5 0 0 1 9 3.5h6a2.5 2.5 0 0 1 2.3 1.5l1.2 3.05a2.5 2.5 0 0 1 2 2.45V12a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 12z'/><path d='M5.5 8h13'/><path d='M6.75 11.25h1.5M15.75 11.25h1.5'/><circle cx='6.5' cy='19' r='2'/><path d='M8.5 19h11M16 19v2M18.25 19v1.75'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M5.5 8h13' stroke-width='1.6'/><path d='M6.75 11.25h1.5M15.75 11.25h1.5'/><circle cx='6.5' cy='19' r='0.8' fill='black' stroke='none'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.5a2.5 2.5 0 0 1 2-2.45l1.2-3.05A2.5 2.5 0 0 1 9 3.5h6a2.5 2.5 0 0 1 2.3 1.5l1.2 3.05a2.5 2.5 0 0 1 2 2.45V12a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 12z'/><circle cx='6.5' cy='19' r='2'/></g></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M8.5 19h11M16 19v2M18.25 19v1.75'/></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 10.5a2.5 2.5 0 0 1 2-2.45l1.2-3.05A2.5 2.5 0 0 1 9 3.5h6a2.5 2.5 0 0 1 2.3 1.5l1.2 3.05a2.5 2.5 0 0 1 2 2.45V12a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 12z'/><circle cx='6.5' cy='19' r='2'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 10.5a2.5 2.5 0 0 1 2-2.45l1.2-3.05A2.5 2.5 0 0 1 9 3.5h6a2.5 2.5 0 0 1 2.3 1.5l1.2 3.05a2.5 2.5 0 0 1 2 2.45V12a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 12z'/><path d='M5.5 8h13'/><path d='M6.75 11.25h1.5M15.75 11.25h1.5'/><circle cx='6.5' cy='19' r='2'/><path d='M8.5 19h11M16 19v2M18.25 19v1.75'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
