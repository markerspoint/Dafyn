<script>
    import { escape, nextId } from './id.js';

    export let variant = 'line';
    export let size = 24;
    export let title = undefined;

    const drawings = {"line": "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5a2.5 2.5 0 0 1 2-2.45l1.4-3.65A2.5 2.5 0 0 1 9.2 4.75h5.6a2.5 2.5 0 0 1 2.3 1.65l1.4 3.65a2.5 2.5 0 0 1 2 2.45V15a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 15z'/><path d='M5.75 17.5v1.25a1.25 1.25 0 0 0 2.5 0V17.5M15.75 17.5v1.25a1.25 1.25 0 0 0 2.5 0V17.5'/><path d='M6.25 13.5h1.5M16.25 13.5h1.5M5.5 10.25h13'/></g>", "solid": "<mask id=\"MASK\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"24\" height=\"24\"><rect width=\"24\" height=\"24\" fill=\"white\"/><g fill=\"none\" stroke=\"black\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M6.25 13.5h1.5M16.25 13.5h1.5'/><path d='M5.5 10.25h13' stroke-width='1.6'/><path d='M4 17.5h16' stroke-width='1.5'/></g></mask><g mask=\"url(#MASK)\"><g fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5a2.5 2.5 0 0 1 2-2.45l1.4-3.65A2.5 2.5 0 0 1 9.2 4.75h5.6a2.5 2.5 0 0 1 2.3 1.65l1.4 3.65a2.5 2.5 0 0 1 2 2.45V15a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 15z'/><rect x='5.75' y='16' width='2.5' height='4' rx='1.25'/><rect x='15.75' y='16' width='2.5' height='4' rx='1.25'/></g></g>", "duo": "<g fill=\"currentColor\" stroke=\"none\" fill-opacity=\".18\" style=\"fill:var(--dafyn-secondary,currentColor);fill-opacity:var(--dafyn-secondary-opacity,.18)\"><path d='M3.5 12.5a2.5 2.5 0 0 1 2-2.45l1.4-3.65A2.5 2.5 0 0 1 9.2 4.75h5.6a2.5 2.5 0 0 1 2.3 1.65l1.4 3.65a2.5 2.5 0 0 1 2 2.45V15a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 15z'/><rect x='5.75' y='16' width='2.5' height='4' rx='1.25'/><rect x='15.75' y='16' width='2.5' height='4' rx='1.25'/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d='M3.5 12.5a2.5 2.5 0 0 1 2-2.45l1.4-3.65A2.5 2.5 0 0 1 9.2 4.75h5.6a2.5 2.5 0 0 1 2.3 1.65l1.4 3.65a2.5 2.5 0 0 1 2 2.45V15a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3.5 15z'/><path d='M5.75 17.5v1.25a1.25 1.25 0 0 0 2.5 0V17.5M15.75 17.5v1.25a1.25 1.25 0 0 0 2.5 0V17.5'/><path d='M6.25 13.5h1.5M16.25 13.5h1.5M5.5 10.25h13'/></g>"};
    const id = nextId();

    $: markup = (title ? '<title>' + escape(title) + '</title>' : '') + (drawings[variant] ?? drawings.line).split('MASK').join(id);
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" role={title ? 'img' : undefined} aria-hidden={title ? undefined : 'true'} focusable="false" {...$$restProps}>{@html markup}</svg>
